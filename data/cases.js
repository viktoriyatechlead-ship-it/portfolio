/**
 * ============================================================================
 * ГЛАВНЫЙ ФАЙЛ ПОРТФОЛИО — редактируйте только этот файл, чтобы менять имя,
 * контакты, тексты и добавлять новые кейсы со скриншотами, видео и кодом.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: {
      ru: 'Виктория Турковская',
      en: 'Viktoria Turkovskaya',
    },
    role: {
      ru: 'Примеры работ',
      en: 'Selected Work',
    },
    headline: {
      ru: 'Разработка сервисов, интеграций и приложений под задачи бизнеса',
      en: 'Web apps, integrations, and software built for real business workflows',
    },
    subheadline: {
      ru: 'Здесь собраны реальные проекты со скриншотами интерфейсов, понятными результатами для бизнеса и нарезками кода для технических специалистов.',
      en: 'Real products with live UI screenshots, plain-language business outcomes, and curated code excerpts for technical reviewers.',
    },
    highlights: {
      ru: [
        'Под ключ: от архитектуры до запуска',
        'Настоящие экраны проектов без жаргона',
        'Реальные фрагменты кода внутри карточек',
      ],
      en: [
        'End-to-end delivery from architecture to launch',
        'Real product screens & plain-language walkthroughs',
        'Curated production code excerpts inside cards',
      ],
    },
    contact: {
      label: {
        ru: 'Написать в Telegram',
        en: 'Message on Telegram',
      },
      url: 'https://t.me/ViktoriyaTech',
      secondaryLabel: {
        ru: 'GitHub',
        en: 'GitHub',
      },
      secondaryUrl: 'https://github.com/viktoriyatechlead-ship-it',
    },
  },

  categories: [
    {
      id: 'all',
      label: { ru: 'Все работы', en: 'All Work' },
      shortLabel: { ru: 'Все', en: 'All' },
    },
    {
      id: 'web-erp',
      label: { ru: 'Веб-сервисы, CRM / ERP, админки', en: 'Web Apps, CRM / ERP & Admin' },
      shortLabel: { ru: 'Веб / ERP', en: 'Web / ERP' },
    },
    {
      id: 'integrations',
      label: { ru: 'Учёт товаров, маркетплейсы, аналитика', en: 'Inventory, Marketplaces & Analytics' },
      shortLabel: { ru: 'Склад и WB/Ozon', en: 'E-Commerce' },
    },
    {
      id: 'mobile',
      label: { ru: 'Мобильные приложения', en: 'Mobile Apps' },
      shortLabel: { ru: 'Мобильные', en: 'Mobile' },
    },
    {
      id: 'desktop',
      label: { ru: 'Корпоративные и инженерные системы', en: 'Enterprise & Engineering Systems' },
      shortLabel: { ru: 'Корп. и архивы', en: 'Enterprise' },
    },
    {
      id: 'sites',
      label: { ru: 'Сайты, порталы и маркетплейсы', en: 'Websites, Portals & Marketplaces' },
      shortLabel: { ru: 'Сайты и порталы', en: 'Websites' },
    },
    {
      id: 'bots-ai',
      label: { ru: 'Боты, парсеры, AI-инструменты', en: 'Bots, Scrapers & AI Tools' },
      shortLabel: { ru: 'Боты и AI', en: 'Bots & AI' },
    },
  ],

  cases: [
    {
      id: 'erp-brazil',
      category: 'web-erp',
      year: '2026',
      status: 'nda',
      title: {
        ru: 'ERP-система под NDA для продавца бразильского рынка',
        en: 'E-Commerce ERP (NDA) for a Brazilian Marketplace Seller',
      },
      subtitle: {
        ru: 'Единый рабочий кабинет для управления каталогом, складом, отгрузками, мультивалютной себестоимостью и реальной чистой прибылью.',
        en: 'Unified operational ERP replacing spreadsheets for catalog, stock, fulfillment, multi-currency landed cost, and net profit analytics.',
      },
      forWhom: {
        ru: 'Коммерческий проект (NDA) · продавец бразильского рынка',
        en: 'Commercial project (NDA) · Brazilian e-commerce seller',
      },
      outcome: {
        ru: 'Точный расчёт чистой прибыли по каждому SKU, автосинхронизация остатков и отгрузки без ошибок',
        en: 'Accurate per-SKU net profit, automated stock sync & error-free fulfillment',
      },
      challenge: {
        ru: 'Закупки идут в разных валютах, комиссии и возвраты маркетплейса «съедают» часть выручки, а ручной учёт остатков и заказов приводил к расхождениям и потере понимания реальной маржи.',
        en: 'Purchasing spans multiple currencies while marketplace fees and returns eat into revenue; manual tracking caused stock mismatches and hid real product margins.',
      },
      solution: {
        ru: [
          'Собрала единый дашборд прибыли: сразу видны выручка, себестоимость, комиссии, возвраты, структура заказов и топ прибыльных товаров за любой период.',
          'Сделала мультивалютную сборку себестоимости: при изменении курса валюты система сама пересчитывает маржу по всем товарам.',
          'Реализовала безопасные отгрузки с проверкой остатков по каждому артикулу и защитой от дублей при повторных кликах.',
          'Подключила автоматическую синхронизацию заказов, цен и остатков с маркетплейсом, контролем сбоев OAuth и гибкими ролями доступа.',
        ],
        en: [
          'Built a live financial dashboard tracking revenue, landed cost, marketplace fees, returns, and top profitable SKUs.',
          'Implemented multi-currency landed cost assembly: updating an exchange rate recalculates margins across the entire catalog.',
          'Added idempotent order fulfillment with per-SKU stock validation and complete audit logging.',
          'Integrated scheduled marketplace sync for orders, prices, and stock with automatic OAuth reconnect alerts and RBAC roles.',
        ],
      },
      media: [
        {
          type: 'image',
          src: 'assets/cases/erp-brazil/dashboard.png',
          caption: {
            ru: 'Дашборд ERP-системы (обезличенные демо-данные): выручка, чистая прибыль, комиссии, структура выручки и динамика по дням на одном экране.',
            en: 'ERP dashboard (anonymized demo data): revenue, net profit, marketplace commissions, and daily trend charts in one view.',
          },
        },
        {
          type: 'image',
          src: 'assets/cases/erp-brazil/catalog.png',
          caption: {
            ru: 'Каталог товаров и остатков: быстрый поиск по артикулу, привязки к объявлениям площадки, себестоимость и свободный остаток.',
            en: 'Product catalog: fast SKU search, marketplace listing counts, landed cost, and available stock.',
          },
        },
      ],
      stack: ['Laravel 13', 'PHP 8.4', 'Next.js', 'React', 'TypeScript', 'MariaDB', 'Docker'],
      links: {
        caseDoc: 'cases/erp-brazil/README.md',
      },
      codeSnippets: [
        {
          filename: 'CostService.php',
          language: 'PHP 8.4 · Laravel 13',
          summary: {
            ru: 'Сборка мультивалютной себестоимости товара из компонент (закупка, логистика и т.д.), массовый пересчёт при смене курса и расчёт маржи.',
            en: 'Multi-currency landed cost assembly from components, bulk recalculation on exchange rate updates, and margin breakdown.',
          },
          repoPath: 'cases/erp-brazil/snippets/CostService.php',
          code: `<?php
declare(strict_types=1);

namespace App\\Services\\Catalog;

final class CostService extends WriteService
{
    public function __construct(private readonly PriceService $prices) {}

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

    public function recalcForCurrency(string $currency): void
    {
        $currency = strtoupper($currency);
        Product::query()
            ->whereHas('costComponents', fn ($q) => $q->where('currency_code', $currency))
            ->get()
            ->each(fn (Product $p) => $this->applyCost($p));
    }
}`,
        },
        {
          filename: 'OrderPostingService.php',
          language: 'PHP 8.4 · Transactions & Idempotency',
          summary: {
            ru: 'Идемпотентное создание отгрузок по external_uuid и атомарное списание складских остатков с детальной проверкой дефицита по каждому SKU.',
            en: 'Idempotent shipment creation via external_uuid and transactional stock deduction with per-SKU deficit validation.',
          },
          repoPath: 'cases/erp-brazil/snippets/OrderPostingService.php',
          code: `<?php
declare(strict_types=1);

namespace App\\Services\\Orders;

final class OrderPostingService extends WriteService
{
    public function complete(OrderPosting $posting): OrderPosting
    {
        if ($posting->status !== PostingStatus::NEW) {
            throw new BusinessRuleException('Отгрузка уже проведена или отменена.');
        }

        $reserved = $this->settings->get('stock.reservation.enabled') === 'true';
        $type = $reserved ? StockType::RESERVED : StockType::AVAILABLE;
        $warehouseId = $posting->from_warehouse_id;
        $items = $posting->items()->get();

        // Предпроверка дефицита с детализацией по каждому артикулу
        $deficits = [];
        foreach ($items as $item) {
            $have = $this->stock->currentStock($item->product_id, null, $warehouseId, $type);
            if ($have < $item->quantity) {
                $code = Product::query()->whereKey($item->product_id)->value('code') ?? (string) $item->product_id;
                $deficits[] = "{$code} (нужно {$item->quantity}, есть {$have})";
            }
        }
        if ($deficits !== []) {
            throw new BusinessRuleException('Недостаточно остатка: ' . implode('; ', $deficits));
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
}`,
        },
        {
          filename: 'SyncRunner.php',
          language: 'PHP 8.4 · Marketplace API Resilience',
          summary: {
            ru: 'Отказоустойчивая обёртка синхронизации с API маркетплейса: журнал запусков, подсчёт серий ошибок и автофлаг переподключения OAuth при 401.',
            en: 'Resilient marketplace sync wrapper tracking run metrics, consecutive failure thresholds, and OAuth reconnect flags.',
          },
          repoPath: 'cases/erp-brazil/snippets/SyncRunner.php',
          code: `<?php
declare(strict_types=1);

namespace App\\Services\\Sync;

final class SyncRunner
{
    public const ERROR_THRESHOLD = 3;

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
        } catch (\\Throwable $e) {
            $job->fill([
                'status' => SyncJobStatus::FAILED,
                'finished_at' => now(),
                'error_message' => $e->getMessage(),
            ])->save();
            $this->onFailure($account, $e, $job);
        }

        return $job->refresh();
    }
}`,
        },
      ],
    },

    {
      id: 'fleetway-go',
      category: 'web-erp',
      year: '2026',
      status: 'nda',
      title: {
        ru: 'FleetWay Go: логистика автопарка и приложение для водителей',
        en: 'FleetWay Go: Fleet TMS & Offline Driver App',
      },
      subtitle: {
        ru: 'Единый операционный центр логиста с картой транспорта, заявками с бирж, умным подбором обратных грузов и офлайн-PWA для водителей.',
        en: 'Dispatcher operations center with live fleet map, freight exchange feeds, backhaul recommendations, and an offline-first driver PWA.',
      },
      forWhom: {
        ru: 'Транспортно-логистическая компания · диспетчеры, собственник и водители',
        en: 'Logistics & fleet operator · dispatchers, owner & drivers',
      },
      outcome: {
        ru: 'За 5 секунд видно, где каждая машина, какая заявка выгоднее и как закрыть обратный рейс без простоя',
        en: '5-second fleet visibility, automated backhaul matching & offline-ready driver workflow',
      },
      challenge: {
        ru: 'Логистам приходилось вручную сводить данные из GPS-трекеров, таблиц планирования, бирж грузов и звонков водителям — из-за этого машины простаивали или шли порожняком.',
        en: 'Dispatchers had to manually juggle GPS trackers, planning spreadsheets, freight boards, and driver calls, causing idle time and empty backhauls.',
      },
      solution: {
        ru: [
          'Собрала «Операционный центр»: KPI парка, карточки машин, живая карта с координатами GPS и лента свежих заявок с оценкой приоритета.',
          'Сделала визуальный таймлайн планирования по машинам и панель рекомендаций системы — она сама предлагает выгодные обратные грузы.',
          'Реализовала мобильное приложение водителя (PWA), которое сохраняет отметки рейса на телефоне без интернета и само синхронизируется при появлении связи.',
          'Заложила мультитенантность (PostgreSQL RLS), строгие роли доступа и неизменяемый журнал действий.',
        ],
        en: [
          'Built the Operations Center with fleet KPIs, live GPS map markers, vehicle cards, and prioritized freight exchange offers.',
          'Added a multi-day vehicle planning timeline and system recommendations that suggest profitable backhaul loads.',
          'Implemented an offline-first Driver PWA using IndexedDB outbox queuing with idempotency keys and backoff retries.',
          'Designed multi-tenant isolation (PostgreSQL RLS), granular RBAC permissions, and an append-only audit log.',
        ],
      },
      media: [
        {
          type: 'image',
          src: 'assets/cases/fleetway-go/ops-center.png',
          caption: {
            ru: 'Операционный центр FleetWay Go: KPI автопарка, статусы машин, карта с GPS-метками и свежие заявки с расчётом лучшего совпадения.',
            en: 'FleetWay Go Operations Center: fleet KPIs, vehicle status cards, live GPS map, and scored freight offers.',
          },
        },
        {
          type: 'image',
          src: 'assets/cases/fleetway-go/planning.png',
          caption: {
            ru: 'Рекомендации системы и таймлайн загрузок по машинам на несколько дней вперёд — сразу видны свободные окна и обратные грузы.',
            en: 'System recommendations and multi-day vehicle timeline highlighting free windows and backhaul opportunities.',
          },
        },
      ],
      stack: ['React 19', 'TypeScript', 'Laravel 13', 'PostgreSQL RLS', 'PWA / IndexedDB', 'Python', 'Leaflet'],
      links: {
        caseDoc: 'cases/fleetway-go/README.md',
      },
      codeSnippets: [
        {
          filename: 'sync.ts',
          language: 'TypeScript · Offline-First Driver PWA',
          summary: {
            ru: 'Офлайн-движок синхронизации приложения водителя: отправляет накопленные действия в строгом порядке с ключами идемпотентности и экспоненциальными повторами.',
            en: 'Offline-first outbox sync engine for the driver PWA with strict ordering, idempotency keys, and exponential backoff.',
          },
          repoPath: 'cases/fleetway-go/snippets/sync.ts',
          code: `export type SyncOutcome = 'done' | 'retry' | 'rejected';

const BASE_DELAY_MS = 5_000;
const MAX_DELAY_MS = 15 * 60_000;

export function backoffDelay(attempts: number): number {
  return Math.min(MAX_DELAY_MS, BASE_DELAY_MS * 2 ** Math.max(0, attempts - 1));
}

export class SyncEngine {
  private readonly handlers = new Map<string, SyncHandler>();
  private running: Promise<SyncReport> | null = null;

  constructor(
    private readonly outbox: Outbox,
    private readonly isOnline: () => boolean = () => navigator.onLine,
  ) {}

  flush(): Promise<SyncReport> {
    this.running ??= this.run().finally(() => {
      this.running = null;
    });
    return this.running;
  }

  private async run(): Promise<SyncReport> {
    const report: SyncReport = { sent: 0, retried: 0, rejected: 0, skipped: 0 };
    if (!this.isOnline()) return report;

    await this.outbox.releaseInterrupted();

    for (const item of await this.outbox.due()) {
      const handler = this.handlers.get(item.type);
      if (!handler) { report.skipped++; continue; }

      await this.outbox.update(item.id, { status: 'syncing' });
      let outcome: SyncOutcome;
      let error: string | undefined;
      try {
        outcome = await handler(item, item.id);
      } catch (e) {
        outcome = 'retry';
        error = e instanceof Error ? e.message : String(e);
      }

      if (outcome === 'done') {
        await this.outbox.remove(item.id);
        report.sent++;
        continue;
      }

      const attempts = item.attempts + 1;
      if (outcome === 'rejected') {
        await this.outbox.update(item.id, { status: 'rejected', attempts, lastError: error });
        report.rejected++;
      } else {
        await this.outbox.update(item.id, {
          status: 'failed',
          attempts,
          lastError: error,
          nextAttemptAt: Date.now() + backoffDelay(attempts),
        });
        report.retried++;
        break;
      }
    }
    return report;
  }
}`,
        },
      ],
    },

    {
      id: 'kennelbook',
      category: 'mobile',
      year: '2026',
      status: 'live',
      title: {
        ru: 'KennelBook — мобильное приложение заводчика (iOS и Android)',
        en: 'KennelBook — Breeder Companion App (iOS & Android)',
      },
      subtitle: {
        ru: 'Весь питомник в одном телефоне: карточки собак, графики прогестерона и течек, календарь родов, взвешивание щенков и push-напоминания.',
        en: 'Complete kennel journal on iPhone and Android: dog profiles, progesterone & heat tracking, whelping calendar, puppy weights, and push alerts.',
      },
      forWhom: {
        ru: 'Заводчики и владельцы питомников · опубликовано в App Store и Google Play',
        en: 'Dog breeders & kennels · published on App Store & Google Play',
      },
      outcome: {
        ru: 'Вышло в App Store и Google Play, работает без интернета и синхронизируется с BreedWorld',
        en: 'Shipped to App Store & Google Play with offline support and BreedWorld sync',
      },
      challenge: {
        ru: 'Заводчики вели течки, вязки, температуру перед родами и ежедневный вес щенков в бумажных тетрадях и заметках — в стрессовый момент данные терялись, а прогнозы приходилось считать вручную.',
        en: 'Breeders tracked heat cycles, progesterone tests, whelping dates, and daily puppy weights in paper notebooks, leading to manual calculation errors and lost notes.',
      },
      solution: {
        ru: [
          'Спроектировала тёплый и понятный интерфейс: на главном экране «Сегодня» за секунду видны все события питомника и быстрые кнопки внесения данных.',
          'Сделала карточку собаки, график прогестерона с окном овуляции и автоматический расчёт коридора родов (58–69-й день).',
          'Реализовала учёт помётов с таблицей веса щенков (утро/день/вечер), стрелками прироста за сутки и протоколом родов.',
          'Подключила работу без аккаунта и без сети, push-напоминания (FCM) и добровольную синхронизацию карточек с платформой BreedWorld.',
        ],
        en: [
          'Designed an approachable "Today" home feed with one-tap quick logging for weights, vaccines, matings, and lab results.',
          'Built dog profiles, progesterone charts highlighting the ovulation window, and automatic whelping date forecasts.',
          'Added litter tracking with morning/noon/evening puppy weight tables, 24h delta indicators, and delivery logs.',
          'Implemented offline-first local storage, FCM push reminders, and optional sync with the BreedWorld pedigree platform.',
        ],
      },
      media: [
        {
          type: 'image',
          src: 'assets/cases/kennelbook/hero.jpg',
          caption: {
            ru: 'KennelBook на смартфоне: экран «Сегодня» со сводкой по питомнику, активными помётами и быстрым внесением веса или прививки.',
            en: 'KennelBook mobile showcase: the Today screen with kennel summary, active litters, and quick actions.',
          },
        },
        {
          type: 'image',
          src: 'assets/cases/kennelbook/screens-main.png',
          caption: {
            ru: 'Ключевые экраны: живая лента дня, карточка собаки с родословной/микрочипом и график прогестерона с окном овуляции.',
            en: 'Core screens: daily timeline, dog profile with pedigree/microchip, and progesterone chart with ovulation window.',
          },
        },
        {
          type: 'image',
          src: 'assets/cases/kennelbook/screens-tabs.png',
          caption: {
            ru: 'Остальные разделы приложения: список собак со связью BreedWorld, разведение, таблица весов щенков и календарь с коридором родов.',
            en: 'Additional tabs: dogs directory with BreedWorld sync, breeding forecast, puppy weight tracker, and whelping calendar.',
          },
        },
      ],
      stack: ['React Native / Expo', 'TypeScript', 'SQLite (Offline)', 'Firebase Push (FCM)', 'iOS & Android'],
      links: {
        demo: 'https://breedworld.ru',
      },
    },

    {
      id: 'breedworld',
      category: 'sites',
      year: '2026',
      status: 'live',
      title: {
        ru: 'BreedWorld — племенная база родословных и портал заводчиков',
        en: 'BreedWorld — Pedigree Database & Breeder Portal',
      },
      subtitle: {
        ru: 'Международный онлайн-портал: база из 15 900+ собак с родословными, 210+ питомников, подбор пар, каталог щенков и личные кабинеты.',
        en: 'International breeder portal featuring 15,900+ dogs with pedigrees, 210+ verified kennels, mating planner, and puppy listings.',
      },
      forWhom: {
        ru: 'Заводчики, питомники и покупатели щенков · breedworld.ru',
        en: 'Breeders, kennels & puppy buyers · breedworld.ru',
      },
      outcome: {
        ru: 'Работающий продукт в продакшене: 15 955 карточек собак, 211 питомников и мультиязычный интерфейс',
        en: 'Live in production with 15,955 dog records, 211 kennels & multi-language UI',
      },
      challenge: {
        ru: 'Информация о родословных, питомниках и щенках была разбросана по соцсетям и устаревшим таблицам — заводчикам не хватало современной единой базы с удобным поиском и подбором пар.',
        en: 'Pedigree records, kennel profiles, and available puppies were scattered across social media and outdated spreadsheets with no modern search or pairing tools.',
      },
      solution: {
        ru: [
          'Создала полнофункциональный веб-портал с быстрым поиском по кличке, породе, питомнику и дереву родословной.',
          'Сделала витрину продажи щенков с фильтрами по породе, полу, возрасту, проверенными питомниками и защищёнными фото.',
          'Реализовала личные кабинеты заводчиков, постмодерацию, подбор пар и связку с мобильным приложением KennelBook.',
          'Настроила регулярные зашифрованные резервные копии и удобную выкладку обновлений без простоя.',
        ],
        en: [
          'Built a full-featured web portal with fast search across dog names, breeds, kennels, and pedigree trees.',
          'Created a puppy marketplace with breed/gender/age filters, verified kennel profiles, and watermarked photography.',
          'Added breeder dashboards, post-moderation workflows, mating selection tools, and sync with the KennelBook mobile app.',
          'Set up automated encrypted backups and repeatable zero-downtime deployment scripts.',
        ],
      },
      media: [
        {
          type: 'image',
          src: 'assets/cases/breedworld/home.png',
          caption: {
            ru: 'Главная страница breedworld.ru: мгновенный поиск по базе 15 955 собак, разделы портала и анонс приложения KennelBook.',
            en: 'BreedWorld homepage: instant search across 15,955 dogs, key directory sections, and KennelBook app integration.',
          },
        },
        {
          type: 'image',
          src: 'assets/cases/breedworld/catalog.png',
          caption: {
            ru: 'Каталог продажи щенков: удобные фильтры по породе и полу, карточки от проверенных заводчиков с датой рождения и окрасом.',
            en: 'Puppy sales catalog: breed and gender filters with verified breeder listing cards.',
          },
        },
      ],
      stack: ['Next.js', 'React', 'TypeScript', 'Prisma', 'PostgreSQL', 'Docker'],
      links: {
        demo: 'https://breedworld.ru',
      },
    },

    {
      id: 'spares-sklad',
      category: 'integrations',
      year: '2026',
      status: 'live',
      title: {
        ru: 'Учёт товаров и единый склад для Wildberries, Ozon и Яндекс Маркета',
        en: 'Unified Warehouse & Inventory Sync for WB, Ozon & Yandex Market',
      },
      subtitle: {
        ru: 'Рабочее пространство склада: реальные остатки, резервы, приходы/списания, сверка с маркетплейсами и безопасная отправка остатков одной кнопкой.',
        en: 'Warehouse workspace unifying real on-hand stock, reserves, movement logs, and one-click inventory sync across marketplaces.',
      },
      forWhom: {
        ru: 'Селлер на нескольких маркетплейсах · склад и операционный менеджер',
        en: 'Multi-marketplace seller · warehouse & operations manager',
      },
      outcome: {
        ru: 'Единая точка правды по остаткам на WB, Ozon и Яндекс Маркете с защитой от продаж «в минус»',
        en: 'Single source of truth for WB, Ozon & Yandex Market stock preventing overselling',
      },
      challenge: {
        ru: 'Один и тот же товар продавался сразу на нескольких площадках, остатки приходилось править вручную в каждом кабинете, из-за чего случались расхождения, отмены и штрафы.',
        en: 'Selling the same physical inventory across multiple marketplaces required manual updates in each portal, causing discrepancies and cancellation penalties.',
      },
      solution: {
        ru: [
          'Собрала чистый и быстрый кабинет склада: сразу видны позиции, наличие, резерв, доступный остаток и расхождения с WB и Ozon.',
          'Сделала безопасный режим «Наблюдение» и отправку остатков на выбранные площадки с умным правилом защиты последнего экземпляра.',
          'Реализовала журнал всех движений товара (приход, списание, резерв, сборка, возврат), импорт каталога и выгрузку в Excel.',
          'Настроила разграничение прав по ролям и магазинам, защиту сессий и регулярные резервные копии базы.',
        ],
        en: [
          'Built a fast, clean warehouse interface showing total stock, reserves, available units, and live discrepancies against WB & Ozon.',
          'Added a safe "Observation" mode and controlled one-click stock push with last-unit oversell protection.',
          'Implemented a complete stock movement ledger (receipts, write-offs, orders, returns), bulk import, and Excel export.',
          'Configured role- and store-based permissions, secure session handling, and automated database backups.',
        ],
      },
      media: [
        {
          type: 'image',
          src: 'assets/cases/spares-sklad/inventory.png',
          caption: {
            ru: 'Главный экран «Остатки» (демо-данные): сводка по складу, панель отправки на WB/Ozon и подсветка расхождений по каждому товару.',
            en: 'Main Inventory screen (demo data): warehouse KPIs, WB/Ozon sync controls, and per-SKU mismatch highlights.',
          },
        },
        {
          type: 'image',
          src: 'assets/cases/spares-sklad/movements.png',
          caption: {
            ru: 'Журнал движений склада: прозрачная история каждого прихода, списания и резерва с указанием даты, сотрудника и комментария.',
            en: 'Stock movements ledger: full audit trail of every receipt, adjustment, and reserve with timestamp and operator.',
          },
        },
      ],
      stack: ['Python', 'SQLite', 'WB / Ozon / YM API', 'Vanilla JS', 'Excel Export'],
      links: {},
    },

    {
      id: 'wb-analytics',
      category: 'integrations',
      year: '2026',
      status: 'live',
      title: {
        ru: 'Веб-аналитика, юнит-экономика и AI-советник для Wildberries',
        en: 'Wildberries Sales Analytics, Unit Economics & AI Advisor',
      },
      subtitle: {
        ru: 'Дашборд собственника: выручка, реальная чистая прибыль после логистики и комиссий, проблемные товары в убыток и рекомендации ИИ-агентов.',
        en: 'Executive e-commerce dashboard showing revenue, real net profit after logistics, loss-making SKU alerts, and AI advisor actions.',
      },
      forWhom: {
        ru: 'Селлер на Wildberries · собственник и менеджер маркетплейса',
        en: 'Wildberries seller · business owner & marketplace manager',
      },
      outcome: {
        ru: 'Вместо часов в отчётах WB — мгновенный список убыточных SKU, хитов продаж и реальная маржа за неделю',
        en: 'Instant visibility into real weekly margin, loss-making SKUs, and top-performing products',
      },
      challenge: {
        ru: 'В стандартном кабинете маркетплейса сложно быстро понять, какие товары реально приносят чистую прибыль после логистики, выкупа и рекламы, а какие тихо продаются в минус.',
        en: 'Standard marketplace reports hide true profitability after logistics, return rates, and ads, letting loss-making SKUs drain margin unnoticed.',
      },
      solution: {
        ru: [
          'Собрала дашборд с ключевыми цифрами недели: выручка, чистая прибыль, процент выкупа, расходы на логистику и динамика по неделям.',
          'Вынесла блок «Срочные задачи»: система сама подсвечивает товары в убыток, позиции без себестоимости, хиты и неотвеченные негативные отзывы.',
          'Сделала таблицу ТОП товаров с чистой прибылью по каждому артикулу, юнит-экономикой, ABC-анализом и мониторингом цен конкурентов.',
          'Подключила AI-советника, автоматизацию ответов на отзывы и ленту последних действий по магазину.',
        ],
        en: [
          'Built an executive dashboard tracking weekly revenue, net profit, buyout rate, logistics share, and week-over-week trends.',
          'Added an "Urgent Tasks" queue surfacing loss-making items, missing cost records, top sellers, and unanswered negative reviews.',
          'Implemented per-SKU net profit rankings, unit economics, ABC analysis, and competitor price tracking.',
          'Integrated an AI advisor, automated review response workflows, and a store activity feed.',
        ],
      },
      media: [
        {
          type: 'image',
          src: 'assets/cases/wb-analytics/dashboard.png',
          caption: {
            ru: 'Главный экран аналитики: выручка, чистая прибыль, доля логистики, график по неделям и блок «Срочные задачи» для собственника.',
            en: 'Analytics overview: revenue, net profit, logistics share, weekly chart, and urgent owner action alerts.',
          },
        },
        {
          type: 'image',
          src: 'assets/cases/wb-analytics/table.png',
          caption: {
            ru: 'ТОП товаров недели с расчётом чистой прибыли по каждому артикулу (подсветка убыточных позиций красным) и лента действий ИИ-агентов.',
            en: 'Weekly top SKUs with per-item net profit highlighting loss-makers in red, alongside the AI agent activity feed.',
          },
        },
      ],
      stack: ['Node.js', 'Wildberries API', 'Unit Economics', 'Competitor Parser', 'AI Agents'],
      links: {},
    },

    {
      id: 'engineering-archive-spds',
      category: 'desktop',
      year: '2026',
      status: 'nda',
      title: {
        ru: 'Инженерный портал: Архив КД / СПДС и журналы ЕСКД',
        en: 'Engineering Portal: CAD / SPDS Document Archive & Approvals',
      },
      subtitle: {
        ru: 'Корпоративная система хранения чертежей, согласования комплектов с замечаниями, извещений об изменениях и интеграции с КОМПАС-3D.',
        en: 'Enterprise engineering portal for CAD drawings, multi-stage approval routes, change notices, and desktop CAD integration.',
      },
      forWhom: {
        ru: 'Проектно-конструкторский отдел промышленного предприятия',
        en: 'Industrial engineering & CAD design department',
      },
      outcome: {
        ru: 'Ускорила построение дерева проектов в 15 раз (26 с → 1,7 с) и покрыла систему 4 400+ автотестами',
        en: '15× faster project tree loading (26s → 1.7s) backed by 4,400+ automated tests',
      },
      challenge: {
        ru: 'Тысячи чертежей и спецификаций требовали строгого учёта версий, подписей, извещений и согласований между отделами, а дерево крупных проектов загружалось до 26 секунд.',
        en: 'Thousands of engineering drawings required strict version control, formal change notices, and multi-department sign-off, while large project trees took 26 seconds to load.',
      },
      solution: {
        ru: [
          'Сделала единый архив с деревом проектов, стадий и комплектов, поиском, ролями доступа и полной историей каждого документа.',
          'Реализовала маршруты согласования комплектов: замечания с прикреплёнными картинками, уведомления, повторная отправка и автозапись подписей в основную надпись.',
          'Добавила журнал извещений об изменениях, интеграцию со службой КОМПАС-3D и пакетную выгрузку комплектов в ZIP прямо в браузере.',
          'Оптимизировала загрузку дерева ЕСКД с 41 021 до 933 SQL-запросов (ускорение в 15 раз с побайтным совпадением результата).',
        ],
        en: [
          'Delivered a structured document archive with project/stage trees, role permissions, and immutable audit trails.',
          'Built multi-stage approval routes with image-annotated review remarks, notifications, and automated title-block stamping.',
          'Added formal change notice registers, local CAD service integration, and client-side UTF-8 ZIP bundle export.',
          'Cut project tree SQL queries from 41,021 down to 933 (15× faster) with byte-identical verified output.',
        ],
      },
      media: [
        {
          type: 'image',
          src: 'assets/cases/engineering-archive-spds/documents.png',
          caption: {
            ru: 'Реестр документов архива: понятная таблица со статусами, быстрыми фильтрами, закладками проектов и панелью операций в один клик.',
            en: 'Document register: scannable status table, instant filters, project bookmarks, and one-click action toolbar.',
          },
        },
        {
          type: 'image',
          src: 'assets/cases/engineering-archive-spds/approval.png',
          caption: {
            ru: 'Журнал согласования комплекта: пошаговый маршрут, замечания с вложенными изображениями, ответы разработчика и кнопки принятия решения.',
            en: 'Approval workflow journal: sequential route stages, image-annotated review remarks, replies, and sign-off controls.',
          },
        },
      ],
      stack: ['PHP 8.4', 'MySQL 8.0', 'Native ES Modules', 'PHPUnit', 'Node Test', 'КОМПАС-3D API'],
      links: {
        caseDoc: 'cases/engineering-archive-spds/README.md',
      },
      codeSnippets: [
        {
          filename: 'JournalBranchRemoval.php',
          language: 'PHP 8.4 · Safe Multi-Step Removal',
          summary: {
            ru: 'Предпроверка блокеров и безопасное поэтапное удаление ветви/проекта с блокировками, защитой от гонок и записью аудита.',
            en: 'Pre-flight blocker checks and safe multi-step branch/project removal with race-condition guards and audit trail.',
          },
          repoPath: 'cases/engineering-archive-spds/snippets/JournalBranchRemoval.php',
          code: `<?php
declare(strict_types=1);

namespace App\\Spds\\Journal;

final class JournalBranchRemoval
{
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

    public function remove(int $project, ?int $node, int $user): array
    {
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

        foreach ([...$plan['sheets'], ...$plan['main']] as $id) {
            $revision = $this->documents()->card($id)['file']->Revision;
            $this->documents()->remove($id, $user, $revision);
        }

        return $this->atomic($project, function () use ($project, $node, $plan, $user): array {
            $check = $this->plan($project, $node);
            if ($check['main'] !== [] || $check['sheets'] !== []) {
                throw new JournalError('Пока шло удаление, в ветвь добавлены документы; повторите операцию.', 409);
            }
            $this->deleteNodesBottomUp($project, $check['nodes']);
            $this->writeRemovalAudit($project, $node, $plan, $user);
            return ['deleted' => true, 'nodes' => count($plan['nodes'])];
        });
    }
}`,
        },
        {
          filename: 'approvalRouteEditor.js',
          language: 'JavaScript · Native ES Module',
          summary: {
            ru: 'Чистая иммутабельная логика конструктора маршрутов согласования: подстановка прошлого маршрута и проверка актуальности прав подписантов.',
            en: 'Pure immutable approval route builder restoring previous user routes while validating current signer permissions.',
          },
          repoPath: 'cases/engineering-archive-spds/snippets/approvalRouteEditor.js',
          code: `export const APPROVER = 'approved';

export const DEFAULT_TYPES = [
  'checked',
  'tech_control',
  'head_kb',
  'standard_control',
  APPROVER,
];

export function routeFromLast(lastStages, types, participants) {
  const known = new Set(types.map((type) => type.code));
  return routeOf(
    lastStages.map((stage) => {
      const participant = participants.find((item) => item.id === stage.userId);
      const usable = participant !== undefined && participant.available;
      return {
        type: known.has(stage.type) ? stage.type : null,
        userId: usable ? participant.id : null,
        staleName: usable
          ? null
          : stage.name || (participant ? participant.name : null) || 'участник прошлого маршрута',
      };
    }),
  );
}`,
        },
        {
          filename: 'zipStore.js',
          language: 'JavaScript · Zero-Dependency UTF-8 ZIP',
          summary: {
            ru: 'Клиентский генератор ZIP-архивов (CRC-32 + UTF-8 заголовки) для пакетной выгрузки комплектов чертежей и PDF по папкам без нагрузки на сервер.',
            en: 'Zero-dependency browser ZIP builder (CRC-32 + UTF-8 headers) for exporting structured drawing bundles directly on the client.',
          },
          repoPath: 'cases/engineering-archive-spds/snippets/zipStore.js',
          code: `export function crc32(bytes) {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

export function uniqueName(path, used) {
  let candidate = path;
  let n = 1;
  const dot = path.lastIndexOf('.');
  const slash = path.lastIndexOf('/');
  const [base, ext] = dot > slash + 1 ? [path.slice(0, dot), path.slice(dot)] : [path, ''];

  while (used.has(candidate.toLowerCase())) {
    candidate = \`\${base} (\${++n})\${ext}\`;
  }
  used.add(candidate.toLowerCase());
  return candidate;
}`,
        },
      ],
    },

    {
      id: 'tytok-realty',
      category: 'sites',
      year: '2026',
      status: 'live',
      title: {
        ru: 'Платформа продажи и аукционов недвижимости («Жили-Были» / ТутОк)',
        en: 'Real Estate Sales & Online Auctions Platform',
      },
      subtitle: {
        ru: 'Современный маркетплейс квартир с прозрачными онлайн-торгами, фильтрами поиска, живыми таймерами ставок и 3 дизайн-концепциями.',
        en: 'Modern property marketplace featuring transparent online auctions, instant search filters, live countdown timers, and 3 design directions.',
      },
      forWhom: {
        ru: 'Платформа недвижимости · покупатели, продавцы и риелторы',
        en: 'PropTech marketplace · buyers, sellers & real estate agents',
      },
      outcome: {
        ru: 'Собрала 3 интерактивные концепции на единых данных — заказчик смог протестировать UX вживую до старта разработки',
        en: 'Delivered 3 interactive design concepts on shared data so stakeholders could test UX live before full build',
      },
      challenge: {
        ru: 'Нужно было простым и внушающим доверие языком показать необычный формат продажи квартир через онлайн-аукционы и дать покупателю удобный поиск с первого экрана.',
        en: 'The product needed to explain online real-estate auctions clearly to everyday buyers while offering immediate property search above the fold.',
      },
      solution: {
        ru: [
          'Спроектировала первый экран с быстрым поиском по городу, типу сделки, числу комнат и бюджету.',
          'Реализовала блок онлайн-аукционов с наглядными карточками объектов, текущей ставкой и живыми таймерами обратного отсчёта.',
          'Подготовила 3 самостоятельные визуальные концепции (светлая редакционная, тёмный аукционный интерфейс и фирменный стиль) с переключением в один клик.',
          'Сделала адаптивную вёрстку под ноутбуки и смартфоны, настроила проверку типами и E2E-сценарии.',
        ],
        en: [
          'Designed an above-the-fold property search bar filtering by city, listing type, room count, and budget.',
          'Built live auction cards displaying starting price, current bid, and real-time countdown timers.',
          'Created 3 distinct interactive design directions sharing one data model for side-by-side stakeholder comparison.',
          'Delivered responsive layouts across desktop and mobile backed by TypeScript checks and Playwright tests.',
        ],
      },
      media: [
        {
          type: 'image',
          src: 'assets/cases/tytok-realty/home.png',
          caption: {
            ru: 'Главный экран платформы: понятное предложение, доверительные акценты и быстрый фильтр поиска квартир прямо на первом экране.',
            en: 'Platform homepage: clear value proposition, trust signals, and instant apartment search right above the fold.',
          },
        },
        {
          type: 'image',
          src: 'assets/cases/tytok-realty/auctions.png',
          caption: {
            ru: 'Раздел онлайн-аукционов: стартовая и текущая ставка, статус торгов и живой таймер до окончания приёма ставок.',
            en: 'Online auctions section: starting and current bids, auction status badges, and live countdown timers.',
          },
        },
      ],
      stack: ['React', 'TypeScript', 'Vite', 'Playwright E2E', 'Cloudflare Pages'],
      links: {
        caseDoc: 'cases/tytok-realty/README.md',
      },
    },

    {
      id: 'telegram-bot-ai-reports',
      category: 'bots-ai',
      year: '2026',
      status: 'live',
      title: {
        ru: 'Telegram-боты, парсеры конкурентов и AI-уведомления для бизнеса',
        en: 'Telegram Bots, Competitor Scrapers & AI Alerts',
      },
      subtitle: {
        ru: 'Автоматический мониторинг цен конкурентов, контроль рекламы, обработка заявок и ежедневные сводки в Telegram без ручного сбора.',
        en: 'Automated competitor price monitoring, ad alerts, lead intake, and daily Telegram briefings without manual reporting.',
      },
      forWhom: {
        ru: 'Отдел продаж, e-commerce команды и руководители',
        en: 'Sales teams, e-commerce sellers & founders',
      },
      outcome: {
        ru: 'Мгновенные алерты об изменениях цен и ставок 24/7 и экономия 2+ часов ежедневной рутины',
        en: '24/7 instant price & campaign alerts saving 2+ hours of daily manual monitoring',
      },
      challenge: {
        ru: 'Мониторинг цен конкурентов, контроль рекламных кампаний и сбор ежедневных сводок отнимали у команды часы, а важные изменения замечали слишком поздно.',
        en: 'Manual competitor price checks, ad campaign monitoring, and morning summaries consumed hours while critical shifts were caught too late.',
      },
      solution: {
        ru: [
          'Настроила регулярный парсинг цен, остатков и позиций конкурентов с защитой от блокировок и выгрузкой в базу и таблицы.',
          'Сделала Telegram-ботов для мгновенных уведомлений об аномалиях, падении маржи, новых заказах и сбоях синхронизации.',
          'Подключила AI-обработку отзывов и краткие утренние выжимки для руководителя.',
          'Обеспечила стабильную фоновую работу на сервере с автоперезапуском и логированием.',
        ],
        en: [
          'Built scheduled scrapers tracking competitor prices, stock, and rankings with export to databases and spreadsheets.',
          'Created Telegram bots sending instant alerts for margin drops, ad anomalies, new leads, and sync failures.',
          'Added AI-assisted review triage and concise morning executive digests.',
          'Deployed resilient background workers with automated restarts and error monitoring.',
        ],
      },
      media: [
        {
          type: 'image',
          src: 'assets/samples/bots-ai.jpg',
          caption: {
            ru: 'Сценарий работы бота и автоматических сводок на смартфоне и планшете.',
            en: 'Bot workflow and automated summary cards across mobile and tablet.',
          },
        },
      ],
      stack: ['Python', 'Node.js', 'Telegram Bot API', 'Playwright', 'AI / LLM'],
      links: {},
    },
  ],
};
