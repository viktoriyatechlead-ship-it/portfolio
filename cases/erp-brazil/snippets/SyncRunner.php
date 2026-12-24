<?php

declare(strict_types=1);

namespace App\Services\Sync;

use App\Enums\SyncJobStatus;
use App\Enums\SyncType;
use App\Exceptions\MlApiException;
use App\Models\Account;
use App\Models\SyncJob;
use App\Services\Audit;
use Closure;
use Illuminate\Support\Facades\Auth;

/**
 * Отказоустойчивая обёртка синхронизации с API маркетплейса:
 * фиксирует статус и метрики каждого запуска, отслеживает серии ошибок (≥3 подряд)
 * и автоматически выставляет флаг переподключения OAuth при 401.
 */
final class SyncRunner
{
    public const ERROR_THRESHOLD = 3;

    /**
     * @param  Closure():array<string, mixed>  $work  возвращает статистику синхронизации
     */
    public function run(Account $account, SyncType $type, Closure $work): SyncJob
    {
        $job = SyncJob::create([
            'type' => $type,
            'account_id' => $account->id,
            'status' => SyncJobStatus::RUNNING,
            'started_at' => now(),
            'triggered_by' => Auth::id(),
        ]);

        try {
            $stats = $work();

            $job->fill(['status' => SyncJobStatus::SUCCESS, 'finished_at' => now(), 'stats' => $stats])->save();
            $this->onSuccess($account);
            Audit::log('SYNC_SUCCESS', 'sync_jobs', $job->getKey(), ['type' => $type->value, 'stats' => $stats]);
        } catch (\Throwable $e) {
            $job->fill([
                'status' => SyncJobStatus::FAILED,
                'finished_at' => now(),
                'error_message' => $e->getMessage(),
            ])->save();
            $this->onFailure($account, $e, $job);
        }

        return $job->refresh();
    }

    private function onSuccess(Account $account): void
    {
        $cred = $account->credentials;
        if ($cred !== null && ($cred->consecutive_errors > 0 || $cred->needs_reconnect)) {
            $cred->fill(['consecutive_errors' => 0, 'needs_reconnect' => false])->save();
        }
    }

    private function onFailure(Account $account, \Throwable $e, SyncJob $job): void
    {
        $cred = $account->credentials;
        if ($cred === null) {
            Audit::log('SYNC_FAILED', 'sync_jobs', $job->getKey(), ['error' => $e->getMessage()]);

            return;
        }

        $errors = $cred->consecutive_errors + 1;
        $needsReconnect = $cred->needs_reconnect || ($e instanceof MlApiException && $e->isAuth());
        $cred->fill(['consecutive_errors' => $errors, 'needs_reconnect' => $needsReconnect])->save();

        Audit::log('SYNC_FAILED', 'sync_jobs', $job->getKey(), [
            'error' => $e->getMessage(),
            'consecutive' => $errors,
        ]);

        if ($errors >= self::ERROR_THRESHOLD) {
            Audit::log('SYNC_ERROR_THRESHOLD', 'account', $account->getKey(), ['consecutive' => $errors]);
        }
    }
}
