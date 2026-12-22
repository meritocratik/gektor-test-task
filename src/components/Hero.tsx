import type { OrderView } from "@/lib/order";
import { PAYMENT_LABELS, PROCESS_STEPS } from "@/lib/states";
import { IconArrowBranch } from "./Icons";

const PAYMENT_STYLES: Record<string, string> = {
  not_issued: "border-line bg-paper text-ink-soft",
  awaiting: "border-accent/30 bg-accent-wash text-accent-deep",
  paid: "border-olive/25 bg-olive-wash text-olive",
};

const PAYMENT_DOTS: Record<string, string> = {
  not_issued: "bg-ink-faint",
  awaiting: "bg-accent",
  paid: "bg-olive",
};

export function Hero({ view }: { view: OrderView }) {
  const step = PROCESS_STEPS[view.state.stepIndex];
  const payment = PAYMENT_LABELS[view.state.payment];
  const banner = view.state.banner;

  return (
    <section className="mx-auto max-w-[78rem] px-4 pt-10 sm:px-6 sm:pt-14">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start">
        {/* Левая колонка: заголовок и статусы */}
        <div className="anim-rise">
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-soft">
            <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
            Заявка на поставку · наружная канализация
          </p>

          <h1 className="mt-4 font-display text-[clamp(2.4rem,6.5vw,4.3rem)] font-semibold leading-[1.04] tracking-tight">
            Заявка{" "}
            <span className="italic text-accent">№</span>{" "}
            <span className="tnum">{view.orderNumber}</span>
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            {/* Статус обработки */}
            <span className="flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 text-[13.5px] font-semibold">
              <span
                className={`size-2 rounded-full ${
                  banner.actionRequired ? "bg-accent pulse-dot" : "bg-accent"
                }`}
                aria-hidden="true"
              />
              {step.label}
              <span className="font-normal text-ink-faint">· шаг {view.state.stepIndex + 1}/5</span>
            </span>
            {/* Статус оплаты — отдельная ось */}
            <span
              className={`flex items-center gap-2 rounded-full border px-4 py-2 text-[13.5px] font-semibold ${PAYMENT_STYLES[view.state.payment]}`}
            >
              <span className={`size-2 rounded-full ${PAYMENT_DOTS[view.state.payment]}`} aria-hidden="true" />
              {payment.short}
            </span>
          </div>

          <p className="mt-5 text-[13px] text-ink-soft">
            создана 18 дек · {view.totals.totalCount} позиций · менеджер Елена П.
            <span className="mx-2 text-line-strong" aria-hidden="true">·</span>
            <span className="tnum">{view.updatedLabel}</span>
          </p>
        </div>

        {/* Правая колонка: что происходит сейчас и что делать */}
        <aside
          className={`anim-rise rounded-2xl border border-line bg-paper p-5 sm:p-6 ${
            banner.actionRequired ? "shadow-[0_14px_40px_-24px_rgba(180,80,42,0.5)]" : ""
          }`}
          style={{ animationDelay: "80ms" }}
          aria-label="Что сейчас происходит с заявкой"
        >
          <p className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-accent">
            {banner.kicker}
          </p>
          <h2 className="mt-2.5 font-display text-[21px] font-semibold leading-snug">
            {banner.title}
          </h2>
          <p className="mt-2.5 text-[14px] leading-relaxed text-ink-soft">{banner.text}</p>

          {banner.actionRequired && (
            <a
              href="#invoice"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-[13.5px] font-semibold text-cream transition-colors hover:bg-accent-deep"
            >
              <IconArrowBranch className="size-4 rotate-90" />
              {view.state.key === "shipped" ? "Подтвердить аналог" : "Перейти к счёту"}
            </a>
          )}
        </aside>
      </div>
    </section>
  );
}
