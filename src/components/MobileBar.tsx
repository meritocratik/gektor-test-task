import type { OrderView } from "@/lib/order";
import { rub } from "@/lib/format";
import { IconDownload } from "./Icons";

/** Мобильная нижняя панель: итог и быстрое скачивание счёта. */
export function MobileBar({ view }: { view: OrderView }) {
  const t = view.totals;
  const available = view.state.invoiceAvailable;
  const invoice1Kopecks = t.evaluatedKopecks - (t.followUpKopecks ?? 0);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 backdrop-blur md:hidden">
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <div className="min-w-0">
          <p className="truncate text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
            {t.evaluatedCount === 0
              ? "итог формируется"
              : t.followUpKopecks !== null
                ? "итого по заявке"
                : "итого по оценённым"}
          </p>
          <p className="tnum font-display text-[19px] font-semibold leading-tight">
            {t.evaluatedCount === 0 ? "—" : rub(t.evaluatedKopecks)}
          </p>
        </div>
        {available ? (
          <a
            href="materials/invoice-demo.pdf"
            download="Счёт-DEMO-853933.pdf"
            className="flex shrink-0 items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-[13px] font-semibold text-cream active:translate-y-px"
          >
            <IconDownload className="size-4" />
            Счёт · PDF
          </a>
        ) : (
          <span className="shrink-0 rounded-xl border border-dashed border-line-strong px-4 py-2.5 text-[12.5px] font-medium text-ink-faint">
            счёт формируется
          </span>
        )}
      </div>
      {/* для позиционирования счётчика «сумма счёта №1» в состоянии поставки */}
      <span className="sr-only">{rub(invoice1Kopecks)}</span>
    </div>
  );
}
