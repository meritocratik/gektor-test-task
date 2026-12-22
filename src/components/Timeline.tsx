import { PROCESS_STEPS } from "@/lib/states";
import type { StepKey } from "@/lib/types";
import { IconCheck } from "./Icons";

/**
 * Таймлайн обработки заявки: 5 шагов.
 * Горизонтальный — на десктопе, вертикальный — на телефоне.
 */
export function Timeline({ currentIndex }: { currentIndex: number }) {
  return (
    <section
      aria-label="Этапы обработки заявки"
      className="mt-10 border-y border-line sm:mt-14"
    >
      <div className="mx-auto max-w-[78rem] px-4 py-6 sm:px-6">
        {/* Горизонтальная версия (md+) */}
        <ol className="relative hidden grid-cols-5 md:grid">
          <span
            className="absolute top-[7px] left-2 right-2 h-px bg-line-strong"
            aria-hidden="true"
          />
          {PROCESS_STEPS.map((step, i) => {
            const done = i < currentIndex;
            const current = i === currentIndex;
            return (
              <li key={step.key} className="relative flex flex-col gap-2">
                <span
                  className={`relative z-10 flex size-[15px] items-center justify-center rounded-full ${
                    done
                      ? "bg-olive text-cream"
                      : current
                        ? "bg-accent text-cream pulse-dot"
                        : "border-[1.5px] border-line-strong bg-cream"
                  }`}
                  aria-hidden="true"
                >
                  {done ? <IconCheck className="size-2.5" /> : null}
                </span>
                <div>
                  <p
                    className={`text-[13px] font-semibold leading-tight ${
                      current ? "text-accent" : done ? "text-ink" : "text-ink-faint"
                    }`}
                  >
                    {step.label}
                    {current && (
                      <span className="ml-1.5 rounded-full bg-accent-wash px-1.5 py-px text-[10px] font-bold uppercase tracking-wider text-accent-deep">
                        сейчас
                      </span>
                    )}
                  </p>
                  <p className="mt-1 text-[11.5px] text-ink-faint tnum">{step.date}</p>
                </div>
              </li>
            );
          })}
        </ol>

        {/* Вертикальная версия (мобильные) */}
        <ol className="relative ml-1.5 flex flex-col gap-4 md:hidden">
          <span
            className="absolute top-1 bottom-1 left-[7px] w-px bg-line-strong"
            aria-hidden="true"
          />
          {PROCESS_STEPS.map((step: { key: StepKey; label: string; date: string }, i) => {
            const done = i < currentIndex;
            const current = i === currentIndex;
            return (
              <li key={step.key} className="relative flex items-start gap-3">
                <span
                  className={`relative z-10 mt-[3px] flex size-[15px] shrink-0 items-center justify-center rounded-full ${
                    done
                      ? "bg-olive text-cream"
                      : current
                        ? "bg-accent text-cream pulse-dot"
                        : "border-[1.5px] border-line-strong bg-cream"
                  }`}
                  aria-hidden="true"
                >
                  {done ? <IconCheck className="size-2.5" /> : null}
                </span>
                <div>
                  <p
                    className={`text-[13px] font-semibold leading-tight ${
                      current ? "text-accent" : done ? "text-ink" : "text-ink-faint"
                    }`}
                  >
                    {step.label}
                    {current && (
                      <span className="ml-1.5 rounded-full bg-accent-wash px-1.5 py-px text-[10px] font-bold uppercase tracking-wider text-accent-deep">
                        сейчас
                      </span>
                    )}
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-ink-faint tnum">{step.date}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
