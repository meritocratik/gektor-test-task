import type { OrderView } from "@/lib/order";
import { PAYMENT_LABELS } from "@/lib/states";
import { PROCESS_STEPS } from "@/lib/states";

export function Header({ view }: { view: OrderView }) {
  const payment = PAYMENT_LABELS[view.state.payment];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[78rem] items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#" className="flex items-center gap-3" aria-label="Гектор, кабинет покупателя">
          <span className="flex size-9 items-center justify-center rounded-lg bg-accent font-display text-[22px] font-semibold text-cream">
            Г
          </span>
          <span className="leading-tight">
            <span className="block font-display text-[19px] font-semibold tracking-tight">
              Гектор
            </span>
            <span className="block text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink-soft">
              кабинет покупателя
            </span>
          </span>
        </a>

        <div className="flex items-center gap-3">
          <nav className="hidden items-center gap-1 text-[13px] font-medium text-ink-soft lg:flex">
            <a
              href="#positions"
              className="rounded-lg px-3 py-1.5 transition-colors hover:bg-cream-deep hover:text-ink"
            >
              Позиции · {view.totals.totalCount}
            </a>
            <a
              href="#invoice"
              className="rounded-lg px-3 py-1.5 transition-colors hover:bg-cream-deep hover:text-ink"
            >
              Счёт
            </a>
            <span className="mx-1 hidden xl:inline" aria-hidden="true">
              ·
            </span>
          </nav>
          <span className="hidden items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-1.5 text-[12.5px] font-medium text-ink-soft md:flex">
            <span className="size-1.5 rounded-full bg-olive" aria-hidden="true" />
            {view.payer.name}
          </span>
          <span className="hidden items-center gap-1.5 rounded-full bg-accent-wash px-3 py-1.5 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-accent-deep sm:flex">
            учебный прототип
          </span>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        Статус обработки: {PROCESS_STEPS[view.state.stepIndex].label}. Статус оплаты:{" "}
        {payment.short}.
      </p>
    </header>
  );
}
