<?php

declare(strict_types=1);

namespace App\Spds\Journal;

use App\BusinessLogic\ArchiveProjects\SpdsManualDocumentService;
use App\BusinessLogic\CudService\CUDFactory;
use App\BusinessLogic\Exceptions\ValidationException;
use App\Entity\ArchiveProject;
use App\Entity\JournalAudit;
use App\Entity\JournalNode;
use App\Entity\SpdsDocumentZone;
use App\Entity\SpdsUserTab;
use PDO;

/**
 * Безопасное удаление узла дерева или целого проекта в инженерном архиве.
 *
 * Перед удалением строит полный план ветви и собирает все блокеры (документы
 * в работе, активные маршруты согласования, выпущенные извещения).
 * Удаление выполняется поэтапно с защитой от гонок и записью аудита.
 */
final class JournalBranchRemoval
{
    private const STATUS = [
        1 => 'В работе',
        3 => 'На редактировании',
        4 => 'На согласовании',
        5 => 'Утверждён',
        6 => 'Аннулирован',
    ];

    public function __construct(
        private PDO $db,
        private ?SpdsManualDocumentService $documents = null,
    ) {}

    /**
     * Предпросмотр операции: сколько узлов, документов и листов затронуто и что мешает удалению.
     *
     * @return array{nodes:int,documents:int,sheets:int,blockers:list<string>}
     */
    public function preview(int $project, ?int $node): array
    {
        $plan = $this->plan($project, $node);

        return [
            'nodes' => count($plan['nodes']),
            'documents' => count($plan['main']),
            'sheets' => count($plan['sheets']),
            'blockers' => $plan['blockers'],
        ];
    }

    /** Безопасное удаление узла со всем содержимым или проекта ($node === null). */
    public function remove(int $project, ?int $node, int $user): array
    {
        // Шаг 1: под блокировкой проекта проверяем блокеры и снимаем вспомогательные связи
        $plan = $this->atomic($project, function () use ($project, $node): array {
            $plan = $this->plan($project, $node);
            if ($plan['blockers'] !== []) {
                $prefix = $node === null ? 'Проект не удаляется' : 'Узел не удаляется';
                throw new JournalError($prefix . ': ' . implode('; ', $plan['blockers']), 409);
            }

            $documents = [...$plan['sheets'], ...$plan['main']];
            $this->detachZonesAndTabs($project, $node, $plan['nodes'], $documents);

            return $plan;
        });

        // Шаг 2: удаляем документы и файлы (листы группы — раньше первого листа)
        $removed = 0;
        $total = count($plan['sheets']) + count($plan['main']);
        foreach ([...$plan['sheets'], ...$plan['main']] as $id) {
            try {
                $revision = $this->documents()->card($id)['file']->Revision;
                $this->documents()->remove($id, $user, $revision);
                $removed++;
            } catch (ValidationException $error) {
                $symbol = $plan['symbols'][$id] ?? $id;
                throw new JournalError(
                    "Удаление остановлено на документе «{$symbol}»: {$error->getMessage()}. "
                    . "Удалено {$removed} из {$total}; операцию можно безопасно повторить.",
                    409,
                    $error,
                );
            }
        }

        // Шаг 3: повторная проверка под блокировкой и удаление узлов снизу вверх
        return $this->atomic($project, function () use ($project, $node, $plan, $user): array {
            $check = $this->plan($project, $node);
            if ($check['main'] !== [] || $check['sheets'] !== []) {
                throw new JournalError('Пока шло удаление, в ветвь добавлены документы; повторите операцию.', 409);
            }

            $this->deleteNodesBottomUp($project, $check['nodes']);
            $this->writeRemovalAudit($project, $node, $plan, $user);

            return [
                'deleted' => true,
                'nodes' => count($plan['nodes']),
                'documents' => count($plan['main']),
                'sheets' => count($plan['sheets']),
            ];
        });
    }
}
