<?php

declare(strict_types=1);

namespace App\Services\Catalog;

use App\Enums\CostComponentKind;
use App\Enums\PriceType;
use App\Exceptions\BusinessRuleException;
use App\Models\CurrencyRate;
use App\Models\Price;
use App\Models\Product;
use App\Models\ProductCostComponent;
use App\Services\Audit;
use App\Services\WriteService;

/**
 * Сборка мультивалютной себестоимости товара из компонент (закупка, логистика,
 * упаковка в CNY/USD/…) в базовую валюту, запись в историю цен и расчёт маржи.
 */
final class CostService extends WriteService
{
    public function __construct(private readonly PriceService $prices) {}

    private function baseCurrency(): string
    {
        return strtoupper((string) config('catalog.base_currency', 'RUB'));
    }

    /** Курс валюты к базовой; при отсутствии курса выбрасывает бизнес-исключение. */
    public function rateToBase(string $currency): float
    {
        $currency = strtoupper($currency);
        if ($currency === $this->baseCurrency()) {
            return 1.0;
        }
        $rate = CurrencyRate::query()->where('currency_code', $currency)->value('rate_to_base');
        if ($rate === null) {
            throw new BusinessRuleException("Не задан курс {$currency} → {$this->baseCurrency()}.");
        }

        return (float) $rate;
    }

    public function convert(float $amount, string $currency): float
    {
        return round($amount * $this->rateToBase($currency), 2);
    }

    public function addComponent(
        Product $product,
        CostComponentKind $kind,
        float $amount,
        string $currency,
    ): ProductCostComponent {
        return $this->transaction(function () use ($product, $kind, $amount, $currency): ProductCostComponent {
            $component = ProductCostComponent::create([
                'product_id' => $product->getKey(),
                'kind' => $kind,
                'amount' => $amount,
                'currency_code' => strtoupper($currency),
            ]);
            $this->applyCost($product);
            Audit::log('COST_COMPONENT_ADDED', 'product', $product->getKey(), [
                'kind' => $kind->value,
                'amount' => $amount,
                'currency' => strtoupper($currency),
            ]);

            return $component;
        });
    }

    /** Сборка себестоимости из активных компонент в базовой валюте. */
    public function assembleCostBase(Product $product): float
    {
        $sum = 0.0;
        foreach ($product->costComponents()->get() as $c) {
            $sum += $this->convert((float) $c->amount, $c->currency_code);
        }

        return round($sum, 2);
    }

    /** Сохранение пересчитанной себестоимости в таблицу цен с журналированием. */
    public function applyCost(Product $product): float
    {
        $assembled = $this->assembleCostBase($product);
        $this->prices->setPrice($product, PriceType::COST, $assembled, $this->baseCurrency());

        return $assembled;
    }

    /** Массовый пересчёт себестоимости при изменении курса выбранной валюты. */
    public function recalcForCurrency(string $currency): void
    {
        $currency = strtoupper($currency);
        Product::query()
            ->whereHas('costComponents', fn ($q) => $q->where('currency_code', $currency))
            ->get()
            ->each(fn (Product $p) => $this->applyCost($p));
    }

    /** Расчёт маржи (SALE − COST) в базовой валюте. */
    public function margin(Product $product): array
    {
        $cost = $this->priceOf($product, PriceType::COST);
        $sale = $this->priceOf($product, PriceType::SALE);

        $costBase = $cost !== null
            ? $this->convert((float) $cost->value, $cost->currency_code)
            : $this->assembleCostBase($product);
        $saleBase = $sale !== null ? $this->convert((float) $sale->value, $sale->currency_code) : null;
        $margin = $saleBase !== null ? round($saleBase - $costBase, 2) : null;
        $marginPct = ($margin !== null && $saleBase > 0) ? round(($margin / $saleBase) * 100, 1) : null;

        return [
            'base_currency' => $this->baseCurrency(),
            'cost_base' => $costBase,
            'sale_base' => $saleBase,
            'margin' => $margin,
            'margin_pct' => $marginPct,
        ];
    }
}
