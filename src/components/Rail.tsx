import type { OrderView } from "@/lib/order";
import { rub } from "@/lib/format";
import { PAYMENT_LABELS, PROCESS_STEPS } from "@/lib/states";
import { IconCheck, IconDoc, IconDownload } from "./Icons";

function CardShell({
  kicker,
  children,
  id,
}: {
  kicker: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="scroll-mt-24 rounded-2xl border border-line bg-paper p-5 sm:p-6">
      <p className="flex items-center gap-3 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
        {kicker}
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
      </p>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function InvoiceCard({ view }: { view: OrderView }) {
  const meta = view.invoiceMeta;
  const payment = PAYMENT_LABELS[view.state.payment];
  const available = view.state.invoiceAvailable;
  const t = view.totals;
  const invoice1Kopecks = t.evaluatedKopecks - (t.followUpKopecks ?? 0);

  const paymentBadge = (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-semibold ${
        view.state.payment === "paid"
          ? "bg-olive-wash text-olive"
          : view.state.payment === "awaiting"
            ? "bg-accent-wash text-accent-deep"
            : "bg-cream-deep text-ink-soft"
      }`}
    >
      {view.state.payment === "paid" && <IconCheck className="size-3" />}
      {payment.short}
    </span>
  );

  if (!available) {
    return (
      <CardShell kicker="Счёт" id="invoice">
        <div className="flex items-start gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-dashed border-line-strong text-ink-faint">
            <IconDoc className="size-5" />
          </span>
          <div>
            <p className="font-display text-[17px] font-semibold">Счёт формируется</p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft">
              Направим его после подбора всех позиций — письмо придёт на{" "}
              {view.payer.email}.
            </p>
          </div>
        </div>
      </CardShell>
    );
  }

  return (
    <CardShell kicker="Счёт" id="invoice">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-display text-[20px] font-semibold leading-tight">
            № {meta.number}
          </p>
          <p className="mt-1 text-[12px] text-ink-faint tnum">от 21 дек 2026</p>
        </div>
        {paymentBadge}
      </div>

      <p className="mt-4 tnum font-display text-[30px] font-semibold leading-none">
        {rub(invoice1Kopecks)}
      </p>
      <p className="mt-1.5 text-[12.5px] text-ink-soft">
        за {t.evaluatedCount} из {t.totalCount} позиций — НДС включён в цену
      </p>

      <a
        href="materials/invoice-demo.pdf"
        download="Счёт-DEMO-853933.pdf"
        className="mt-5 flex items-center justify-center gap-2.5 rounded-xl bg-accent px-4 py-3.5 text-[14px] font-semibold text-cream shadow-[0_10px_24px_-12px_rgba(180,80,42,0.65)] transition-all hover:bg-accent-deep active:translate-y-px"
      >
        <IconDownload className="size-4.5" />
        Скачать счёт · PDF
      </a>

      <p className="mt-3 text-center text-[11.5px] leading-snug text-ink-faint">
        Учебный счёт — не предназначен для реальной оплаты
      </p>

      {t.followUpKopecks !== null && (
        <div className="mt-4 rounded-xl bg-cream-deep/70 px-3.5 py-3 text-[12.5px] leading-relaxed text-ink-soft">
          По позиции 10 «Тройник DN160/110 45°» подобрали аналог —{" "}
          <span className="font-semibold text-ink">{rub(t.followUpKopecks)}</span> отдельным
          счётом № 2 после вашего подтверждения.
        </div>
      )}
    </CardShell>
  );
}

function PayerCard({ view }: { view: OrderView }) {
  const p = view.payer;
  const rows: [string, string][] = [
    ["Наименование", p.name],
    ["ИНН", p.inn],
    ["КПП", p.kpp],
    ["Адрес", p.address],
    ["Email", p.email],
  ];
  return (
    <CardShell kicker="Плательщик">
      <dl className="flex flex-col gap-2.5">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-baseline justify-between gap-4 text-[13px]">
            <dt className="shrink-0 text-ink-soft">{label}</dt>
            <dd className="text-right font-medium break-words">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 inline-flex rounded-full bg-cream-deep px-2.5 py-1 text-[11px] font-semibold text-ink-soft">
        вымышленные учебные реквизиты
      </p>
    </CardShell>
  );
}

function GuideCard({ currentIndex }: { currentIndex: number }) {
  return (
    <CardShell kicker="Как мы ведём заявку">
      <ol className="flex flex-col gap-3.5">
        {PROCESS_STEPS.map((step, i) => {
          const current = i === currentIndex;
          return (
            <li key={step.key} className="flex items-start gap-3">
              <span
                className={`mt-[2px] flex size-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                  i < currentIndex
                    ? "bg-olive text-cream"
                    : current
                      ? "bg-accent text-cream"
                      : "border border-line-strong bg-paper text-ink-faint"
                }`}
                aria-hidden="true"
              >
                {i < currentIndex ? <IconCheck className="size-2.5" /> : i + 1}
              </span>
              <div>
                <p
                  className={`text-[13.5px] font-semibold leading-tight ${
                    current ? "text-accent" : "text-ink"
                  }`}
                >
                  {step.label}
                  {current && (
                    <span className="ml-2 text-[10px] font-bold uppercase tracking-wider text-accent">
                      сейчас
                    </span>
                  )}
                </p>
                <p className="mt-1 text-[12px] leading-relaxed text-ink-soft">
                  {step.description}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="mt-4 border-t border-dashed border-line pt-3.5 text-[11.5px] leading-relaxed text-ink-faint">
        Оплата — отдельная ось: счёт, бейдж оплаты и тайм обработки не смешиваются, поэтому
        «предложение готово» никогда не выглядит как «оплачено».
      </p>
    </CardShell>
  );
}

function ManagerCard() {
  return (
    <CardShell kicker="Ваш менеджер">
      <div className="flex items-center gap-4">
        <span className="flex size-12 items-center justify-center rounded-full bg-accent-wash font-display text-[20px] font-semibold text-accent-deep">
          ЕП
        </span>
        <div>
          <p className="text-[15px] font-semibold">Елена П.</p>
          <p className="mt-0.5 text-[12.5px] text-ink-soft">ведёт заявку от подбора до отгрузки</p>
        </div>
      </div>
      <p className="mt-4 text-[12.5px] leading-relaxed text-ink-soft">
        Вопросы по позициям и ценам —{" "}
        <span className="font-medium text-ink">zakaz@gektor.example</span>
        <br />
        Отвечаем в течение 2 часов (пн–пт, 9:00–18:00 МСК).
      </p>
    </CardShell>
  );
}

export function Rail({ view }: { view: OrderView }) {
  return (
    <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start" aria-label="Счёт и реквизиты">
      <div className="anim-rise flex flex-col gap-5" style={{ animationDelay: "120ms" }}>
        <InvoiceCard view={view} />
        <PayerCard view={view} />
        <GuideCard currentIndex={view.state.stepIndex} />
        <ManagerCard />
      </div>
    </aside>
  );
}
