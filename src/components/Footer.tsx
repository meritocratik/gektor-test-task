import type { OrderView } from "@/lib/order";

export function Footer({ view }: { view: OrderView }) {
  return (
    <footer className="mt-14 border-t border-line bg-cream">
      <div className="mx-auto flex max-w-[78rem] flex-col gap-3 px-4 py-8 text-[12px] leading-relaxed text-ink-soft sm:px-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-[14px] font-semibold text-ink">
            Учебный прототип кабинета покупателя · Гектор
          </p>
          <p className="mt-1.5 max-w-[64ch]">
            Все реквизиты, товары, цены и счёт — вымышленные данные для демонстрации. Счёт{" "}
            {view.invoiceMeta.number} не предназначен для оплаты.
          </p>
        </div>
        <p className="shrink-0 text-ink-faint">
          Демо-состояния:{" "}
          <code className="font-mono text-[11px] text-ink-soft">
            ?state=received · matching · proposal · assembly · shipped
          </code>
        </p>
      </div>
    </footer>
  );
}
