<?php

declare(strict_types=1);

namespace App\Services\Orders;

use App\Enums\PostingStatus;
use App\Enums\StockOwnerType;
use App\Enums\StockType;
use App\Exceptions\BusinessRuleException;
use App\Models\Order;
use App\Models\OrderPosting;
use App\Models\OrderPostingItem;
use App\Models\Product;
use App\Services\Audit;
use App\Services\Stock\StockService;
use App\Services\System\SettingService;
use App\Services\WriteService;
use App\Support\ExternalUuid;
use Illuminate\Support\Str;

/**
 * Идемпотентное создание отгрузок (по external_uuid) и транзакционное проведение:
 * предпроверка дефицита по всем SKU, списание резерва или доступного остатка
 * и запись движений склада + аудит.
 */
final class OrderPostingService extends WriteService
{
    public function __construct(
        private readonly StockService $stock,
        private readonly SettingService $settings,
    ) {}

    public function create(Order $order, array $data): OrderPosting
    {
        $items = $data['items'] ?? [];
        if ($items === []) {
            throw new BusinessRuleException('Нельзя создать отгрузку без позиций.');
        }

        $this->assertWithinOrdered($order, $items);

        // Идемпотентность: повторный запрос с тем же external_uuid не создаёт дубль
        if (! empty($data['external_uuid'])) {
            $existing = OrderPosting::query()->where('external_uuid', $data['external_uuid'])->first();
            if ($existing !== null) {
                return $existing;
            }
        }

        return $this->transaction(function () use ($order, $data, $items): OrderPosting {
            $posting = OrderPosting::create([
                'order_id' => $order->id,
                'external_uuid' => $data['external_uuid'] ?? ExternalUuid::make('ORD', 'POSTING', (string) Str::uuid()),
                'status' => PostingStatus::NEW,
                'registered_at' => now(),
                'from_warehouse_id' => $data['from_warehouse_id'] ?? $order->from_warehouse_id,
                'to_warehouse_id' => $data['to_warehouse_id'] ?? $order->to_warehouse_id,
            ]);

            foreach ($items as $item) {
                OrderPostingItem::create([
                    'posting_id' => $posting->id,
                    'external_uuid' => $item['external_uuid'] ?? ExternalUuid::make('ORD', 'POSTITEM', (string) Str::uuid()),
                    'product_id' => (int) $item['product_id'],
                    'linker_id' => (int) $item['linker_id'],
                    'quantity' => (int) $item['quantity'],
                ]);
            }

            Audit::log('ORDER_POSTING_CREATED', 'order_postings', $posting->getKey(), ['order_id' => $order->id]);

            return $posting->refresh();
        });
    }

    /** Проведение отгрузки: проверка остатков по каждому SKU и атомарное списание. */
    public function complete(OrderPosting $posting): OrderPosting
    {
        if ($posting->status !== PostingStatus::NEW) {
            throw new BusinessRuleException('Отгрузка уже проведена или отменена.');
        }

        $reserved = $this->settings->get('stock.reservation.enabled') === 'true';
        $type = $reserved ? StockType::RESERVED : StockType::AVAILABLE;
        $warehouseId = $posting->from_warehouse_id;
        $items = $posting->items()->get();

        $deficits = [];
        foreach ($items as $item) {
            $have = $this->stock->currentStock($item->product_id, null, $warehouseId, $type);
            if ($have < $item->quantity) {
                $code = Product::query()->whereKey($item->product_id)->value('code') ?? (string) $item->product_id;
                $deficits[] = "{$code} (нужно {$item->quantity}, есть {$have})";
            }
        }
        if ($deficits !== []) {
            throw new BusinessRuleException('Недостаточно остатка: '.implode('; ', $deficits));
        }

        return $this->transaction(function () use ($posting, $items, $type, $warehouseId): OrderPosting {
            foreach ($items as $item) {
                $this->stock->recordMovement(
                    productId: $item->product_id,
                    linkerId: null,
                    warehouseId: $warehouseId,
                    type: $type,
                    delta: -$item->quantity,
                    owner: StockOwnerType::ORDER_POSTING,
                    ownerUuid: $posting->external_uuid,
                    comment: 'Отгрузка по заказу',
                );
            }

            $posting->fill(['status' => PostingStatus::COMPLETED, 'completed_at' => now()])->save();
            Audit::log('ORDER_POSTING_COMPLETED', 'order_postings', $posting->getKey(), ['items' => $items->count()]);

            return $posting->refresh();
        });
    }
}
