import type { OrderView } from "@/lib/order";
import type { ViewItem } from "@/lib/types";
import { num, qty as fmtQty, rub } from "@/lib/format";
import { IconArrowBranch, IconClock } from "./Icons";

function Chip({ children, tone }: { children: React.ReactNode; tone: "olive" | "amber" | "neutral" }) {
  const tones = {
    olive: "bg-olive-wash text-olive",
    amber: "bg-amber-wash text-amber",
    neutral: "bg-cream-deep text-ink-soft",
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
}

function AlertIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={`size-3.5 shrink-0 ${className ?? ""}`} aria-hidden="true">
      <circle cx="8" cy="8" r="6.2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 4.8v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="8" cy="11.4" r="0.9" fill="currentColor" />
    </svg>
  );
}

/** Кол-во / цена / сумма: на телефоне — строка с подписями, на десктопе — колонки таблицы. */
function ItemMetrics({
  quantity,
  unit,
  price,
  total,
  pending,
}: {
  quantity: number;
  unit: string;
  price: string;
  total: string;
  pending: boolean;
}) {
  const Cell = ({
    label,
    value,
    strong,
    muted,
    italic,
  }: {
    label: string;
    value: string;
    strong?: boolean;
    muted?: boolean;
    italic?: boolean;
  }) => (
    <div className="lg:text-right">
      <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-ink-faint lg:hidden">
        {label}
      </p>
      <p
        className={`tnum ${
          strong
            ? "text-[15.5px] font-semibold"
            : muted
              ? "text-[13px] italic text-ink-faint"
              : "text-[13px] text-ink-soft"
        }`}
      >
        {value}
      </p>
    </div>
  );

  return (
    <div className="mt-3.5 flex items-start justify-between gap-x-5 border-t border-dashed border-line pt-3 lg:mt-0 lg:border-0 lg:pt-0 lg:contents">
      <Cell label="кол-во" value={fmtQty(quantity, unit)} />
      <Cell label="цена" value={price} italic={pending} muted={pending} />
      <Cell label="сумма" value={total} strong={!pending} muted={pending} />
    </div>
  );
}

function PositionRow({ item }: { item: ViewItem }) {
  const pad = (item.id < 10 ? "0" : "") + item.id;

  if (item.pending) {
    return (
      <li className="rounded-2xl border border-dashed border-amber/45 bg-amber-wash/45 px-4 py-5 sm:px-5 lg:grid lg:grid-cols-[3rem_minmax(0,1fr)_4.5rem_4.5rem_5rem] lg:gap-x-6 lg:items-start">
        <span className="hidden font-display text-[15px] italic text-amber lg:block tnum">{pad}</span>
        <div>
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-faint">
            вы просили
          </p>
          <p className="mt-1 text-[15px] font-medium leading-snug break-words">{item.clientName}</p>
          <p className="mt-2.5 flex items-start gap-2 text-[13.5px] leading-snug text-ink-soft">
            <IconArrowBranch className="mt-[3px] size-4 shrink-0 text-amber" />
            <span className="min-w-0">
              подбираем замену у поставщиков — цену и счёт по этой позиции направим отдельно
              <span className="mt-1.5 block">
                <Chip tone="amber">подбираем</Chip>
              </span>
            </span>
          </p>
        </div>
        <ItemMetrics
          quantity={item.quantity}
          unit={item.unit}
          price="уточняем"
          total="—"
          pending
        />
      </li>
    );
  }

  const p = item.proposal!;
  return (
    <li className="border-b border-line py-5 transition-colors hover:bg-paper/70 lg:grid lg:grid-cols-[3rem_minmax(0,1fr)_4.5rem_4.5rem_5rem] lg:gap-x-6 lg:items-start">
      <span className="hidden font-display text-[15px] italic text-accent lg:block tnum">{pad}</span>
      <div className="min-w-0">
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-faint">
          вы просили
        </p>
        <p className="mt-1 text-[15px] font-medium leading-snug break-words hyphens-auto">
          {item.clientName}
        </p>
        <p className="mt-2.5 flex items-start gap-2 text-[13.5px] leading-snug">
          <IconArrowBranch className="mt-[3px] size-4 shrink-0 text-accent" />
          <span className="min-w-0 break-words">
            <span className="text-ink-soft">предлагаем: </span>
            <span className="font-medium text-ink">{p.supplierName}</span>
            <span className="ml-2 inline-flex items-center rounded-md border border-line bg-paper px-1.5 py-px font-mono text-[10.5px] text-ink-soft tnum">
              {p.supplierSku}
            </span>
          </span>
        </p>
        {/* Срок отгрузки и особые пометки — всегда отдельной строкой */}
        {(item.eta || item.shippedLabel || item.note) && (
          <p className="mt-2 flex flex-wrap items-center gap-1.5 pl-6">
            {item.eta && (
              <span className="inline-flex items-center gap-1 rounded-full bg-cream-deep px-2.5 py-0.5 text-[11px] font-medium text-ink-soft">
                <IconClock className="size-3" />
                {item.eta}
              </span>
            )}
            {item.shippedLabel && (
              <Chip tone="olive">{item.shippedLabel}</Chip>
            )}
            {item.note && (
              <Chip tone="neutral">{item.note}</Chip>
            )}
          </p>
        )}
      </div>
      <ItemMetrics
        quantity={item.quantity}
        unit={item.unit}
        price={rub(p.unitPriceKopecks)}
        total={rub(p.lineTotalKopecks)}
        pending={false}
      />
    </li>
  );
}

function TotalsCard({ view }: { view: OrderView }) {
  const t = view.totals;
  const invoice1Kopecks = t.evaluatedKopecks - (t.followUpKopecks ?? 0);
  const nothingEvaluated = t.evaluatedCount === 0;
  const fullTotal = t.followUpKopecks !== null;

  return (
    <div className="mt-8 rounded-2xl border border-line bg-paper p-5 sm:p-6">
      {nothingEvaluated ? (
        <>
          <p className="text-[13px] font-medium text-ink-soft">Итог появится по мере подбора позиций</p>
          <p className="mt-2 font-display text-[26px] font-semibold text-ink-faint">—</p>
        </>
      ) : (
        <>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <p className="text-[13px] font-medium text-ink-soft">
              {fullTotal ? "Итого по заявке" : "Итого по оценённым позициям"}
              <span className="mt-0.5 ml-2 inline-flex rounded-full bg-cream-deep px-2.5 py-0.5 text-[11px] font-semibold text-ink-soft tnum">
                {t.evaluatedCount} из {t.totalCount}
              </span>
            </p>
            <p className="tnum font-display text-[clamp(1.6rem,4vw,1.75rem)] font-semibold">
              {rub(t.evaluatedKopecks)}
            </p>
          </div>

          {fullTotal && (
            <div className="mt-3 flex flex-col gap-1.5 border-t border-dashed border-line pt-3 text-[13px] text-ink-soft">
              <span className="flex items-center justify-between gap-4">
                <span>счёт № 1 · DEMO-853933 — оплачен</span>
                <span className="tnum font-medium">{rub(invoice1Kopecks)}</span>
              </span>
              <span className="flex items-center justify-between gap-4">
                <span>счёт № 2 · после подтверждения аналога</span>
                <span className="tnum font-medium">{rub(t.followUpKopecks!)}</span>
              </span>
            </div>
          )}

          {t.hint && (
            <p className="mt-4 flex items-start gap-2.5 rounded-xl bg-amber-wash/70 px-3.5 py-2.5 text-[12.5px] leading-snug text-amber">
              <AlertIcon className="mt-[1px]" />
              <span>{t.hint}</span>
            </p>
          )}
        </>
      )}
    </div>
  );
}

export function Positions({ view }: { view: OrderView }) {
  const t = view.totals;

  return (
    <section id="positions" aria-label="Товарные позиции заявки" className="min-w-0 scroll-mt-24">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-[clamp(1.5rem,3.5vw,1.8rem)] font-semibold tracking-tight">
          Позиции заявки
        </h2>
        <div className="flex flex-wrap items-center gap-2 text-[12px]">
          {t.evaluatedCount > 0 && <Chip tone="olive">{num(t.evaluatedCount)} подобрано</Chip>}
          {t.pendingCount > 0 && <Chip tone="amber">{num(t.pendingCount)} подбираем</Chip>}
        </div>
      </div>

      <p className="mt-3 max-w-[52ch] text-[13px] leading-relaxed text-ink-soft">
        Как читать строку: сверху — позиция из вашей заявки, под стрелкой — подобранный товар
        поставщика с артикулом, ценой и сроком отгрузки.
      </p>

      {/* Заголовок таблицы (только lg) */}
      <div className="mt-6 hidden border-b border-line-strong pb-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-faint lg:grid lg:grid-cols-[3rem_minmax(0,1fr)_4.5rem_4.5rem_5rem] lg:gap-x-6">
        <span>№</span>
        <span>позиция вашей заявки · предложение поставщика</span>
        <span className="text-right">кол-во</span>
        <span className="text-right">цена</span>
        <span className="text-right">сумма</span>
      </div>

      <ul className="mt-2 flex flex-col gap-3 lg:mt-0 lg:gap-0">
        {view.items.map((item) => (
          <PositionRow key={item.id} item={item} />
        ))}
      </ul>

      <TotalsCard view={view} />
    </section>
  );
}
