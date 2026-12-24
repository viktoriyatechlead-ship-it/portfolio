import type { OutboxItem } from './db';
import type { Outbox } from './outbox';

/**
 * Результат отправки элемента офлайн-очереди водителя:
 *  - 'done'     — принято сервером, удаляется из outbox;
 *  - 'retry'    — временный сбой сети/сервера (5xx), повтор с экспоненциальной задержкой;
 *  - 'rejected' — сервер отклонил постоянно (4xx), остаётся для разбора логистом.
 */
export type SyncOutcome = 'done' | 'retry' | 'rejected';

export type SyncHandler = (item: OutboxItem, idempotencyKey: string) => Promise<SyncOutcome>;

export interface SyncReport {
  sent: number;
  retried: number;
  rejected: number;
  skipped: number;
}

const BASE_DELAY_MS = 5_000;
const MAX_DELAY_MS = 15 * 60_000;

export function backoffDelay(attempts: number): number {
  return Math.min(MAX_DELAY_MS, BASE_DELAY_MS * 2 ** Math.max(0, attempts - 1));
}

/**
 * Офлайн-движок синхронизации PWA водителя (IndexedDB / Dexie).
 * Отправляет действия строго в порядке создания с ключом идемпотентности
 * и работает даже на iOS Safari (без зависимости от Background Sync API).
 */
export class SyncEngine {
  private readonly handlers = new Map<string, SyncHandler>();
  private running: Promise<SyncReport> | null = null;

  constructor(
    private readonly outbox: Outbox,
    private readonly isOnline: () => boolean = () => navigator.onLine,
  ) {}

  register(type: string, handler: SyncHandler): void {
    if (this.handlers.has(type)) {
      throw new Error(`Sync handler "${type}" is already registered`);
    }
    this.handlers.set(type, handler);
  }

  /** Параллельные вызовы разделяют один активный цикл синхронизации. */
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
      if (!handler) {
        report.skipped++;
        continue;
      }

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
        break; // Сохраняем порядок: следующие действия могут зависеть от этого
      }
    }

    return report;
  }
}
