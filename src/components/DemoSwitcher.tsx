"use client";

import { useEffect, useState } from "react";
import { DEMO_STATES } from "@/lib/states";
import type { DemoStateKey } from "@/lib/types";
import { IconChevron } from "./Icons";

/**
 * Демо-переключатель состояний: ТЗ требует показать несколько состояний
 * заявки. На десктопе — консоль состояний в подвале экрана (ничего не
 * перекрывает), на телефоне — компактная плавающая пилюля над итоговой
 * панелью. Состояние синхронизируется с ?state= в адресной строке,
 * так что каждую сцену можно открыть прямой ссылкой.
 */

function shortLabel(full: string): string {
  return full.replace(/^\d+ · /, "");
}

export function DemoSwitcher({
  current,
  onSelect,
}: {
  current: DemoStateKey;
  onSelect: (key: DemoStateKey) => void;
}) {
  return (
    <>
      {/* Десктоп: консоль демо-состояний */}
      <div
        className="fixed inset-x-0 bottom-0 z-50 hidden bg-ink text-cream shadow-[0_-14px_40px_-20px_rgba(39,32,26,0.55)] md:block"
        role="group"
        aria-label="Демо-состояния заявки"
      >
        <div className="mx-auto flex h-[3.5rem] max-w-[78rem] items-center justify-center gap-2 px-6 xl:justify-between">
          <p className="hidden items-center gap-2.5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-cream/55 xl:flex">
            <span className="size-1.5 rounded-full bg-accent pulse-dot" aria-hidden="true" />
            Демо · состояние заявки
          </p>
          <div className="flex items-center gap-1">
            {DEMO_STATES.map((s) => {
              const active = s.key === current;
              return (
                <button
                  key={s.key}
                  onClick={() => onSelect(s.key)}
                  aria-pressed={active}
                  className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                    active ? "bg-accent text-cream" : "text-cream/75 hover:bg-white/10 hover:text-cream"
                  }`}
                >
                  {shortLabel(s.switcherLabel)}
                </button>
              );
            })}
          </div>
          <code className="hidden font-mono text-[11px] text-cream/45 xl:block">?state={current}</code>
        </div>
      </div>

      {/* Телефон: плавающая пилюля */}
      <MobilePill current={current} onSelect={onSelect} />
    </>
  );
}

function MobilePill({
  current,
  onSelect,
}: {
  current: DemoStateKey;
  onSelect: (key: DemoStateKey) => void;
}) {
  const [open, setOpen] = useState(false);
  const currentLabel =
    DEMO_STATES.find((s) => s.key === current)?.switcherLabel ?? "";

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="fixed bottom-20 right-3 z-50 flex max-w-[calc(100vw-1.5rem)] flex-col items-end gap-2 md:hidden">
      {open && (
        <>
          <button
            aria-label="Закрыть панель демо-состояний"
            className="fixed inset-0 z-40 cursor-default"
            onClick={() => setOpen(false)}
            tabIndex={-1}
          />
          <div className="anim-rise relative z-50 w-[19rem] max-w-[calc(100vw-1.5rem)] rounded-2xl border border-line bg-paper p-3.5 shadow-[0_24px_60px_-20px_rgba(39,32,26,0.4)]">
            <p className="px-1 pb-2.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
              Демо-состояния — интерфейс меняется целиком
            </p>
            <div className="flex flex-col gap-1">
              {DEMO_STATES.map((s) => {
                const active = s.key === current;
                return (
                  <button
                    key={s.key}
                    onClick={() => {
                      onSelect(s.key);
                      setOpen(false);
                    }}
                    className={`rounded-xl px-3 py-2 text-left text-[13px] font-medium transition-colors ${
                      active ? "bg-ink text-cream" : "text-ink hover:bg-cream-deep"
                    }`}
                    aria-pressed={active}
                  >
                    {s.switcherLabel}
                  </button>
                );
              })}
            </div>
            <p className="mt-2.5 border-t border-dashed border-line px-1 pt-2.5 text-[11px] leading-snug text-ink-faint">
              Состояние пишется в адрес:{" "}
              <code className="font-mono text-[10.5px] text-ink-soft">?state={current}</code> —
              каждую сцену можно открыть прямой ссылкой.
            </p>
          </div>
        </>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="relative z-50 flex items-center gap-2.5 rounded-full bg-ink py-2.5 pl-4 pr-5 text-[12.5px] font-semibold text-cream shadow-[0_14px_36px_-12px_rgba(39,32,26,0.55)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
      >
        <span className="size-1.5 rounded-full bg-accent pulse-dot" aria-hidden="true" />
        <span className="text-cream/60">демо ·</span>
        <span>{currentLabel}</span>
        <IconChevron className={`size-3.5 text-cream/70 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
    </div>
  );
}
