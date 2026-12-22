import type { DemoState, PaymentKey, StepKey } from "./types";

/**
 * Система статусов: две независимые оси.
 *
 * 1. ОБРАБОТКА ЗАЯВКИ (таймлайн 18–28 дек):
 *    получена → подбираем товары → предложение готово → резервируем товар → поставка выполнена.
 *
 * 2. ОПЛАТА (бейдж рядом со счётом):
 *    счёт не выставлен → не оплачен (ждём оплату) → оплачен.
 *
 * Оси сознательно разделены: «предложение готово» ≠ «оплачено» —
 * покупатель всегда понимает, за что отвечает компания, а что ждёт его.
 */

export interface StepDef {
  key: StepKey;
  label: string;
  date: string;
  description: string;
}

export const PROCESS_STEPS: StepDef[] = [
  {
    key: "received",
    label: "Заявка получена",
    date: "18 дек",
    description:
      "Заявка зарегистрирована в учётной системе, менеджер взял её в работу.",
  },
  {
    key: "matching",
    label: "Подбираем товары",
    date: "19 дек",
    description:
      "Ищем товар у поставщиков, сравниваем цены. Что уже подобрано — видно в списке позиций.",
  },
  {
    key: "proposal",
    label: "Предложение готово",
    date: "21 дек",
    description:
      "Позиции оценены, счёт сформирован. Момент, когда нужно действие покупателя: проверить и оплатить.",
  },
  {
    key: "assembly",
    label: "Резервируем товар",
    date: "22 дек",
    description:
      "Оплата получена: фиксируем позиции у поставщиков и готовим отгрузку.",
  },
  {
    key: "shipped",
    label: "Поставка выполнена",
    date: "28 дек",
    description:
      "Товар отгружен. Дозаявки и замены оформляются отдельным счётом.",
  },
];

export const PAYMENT_LABELS: Record<PaymentKey, { label: string; short: string }> = {
  not_issued: { label: "Счёт не выставлен", short: "без счёта" },
  awaiting: { label: "Не оплачен — ждём оплату", short: "не оплачен" },
  paid: { label: "Оплачен 22 дек", short: "оплачен" },
};

/** Пять демо-состояний: так проверяющий видит, как меняется интерфейс. */
export const DEMO_STATES: DemoState[] = [
  {
    key: "received",
    switcherLabel: "1 · Заявка получена",
    stepIndex: 0,
    matchedCount: 0,
    payment: "not_issued",
    invoiceAvailable: false,
    banner: {
      kicker: "Сейчас с заявкой",
      title: "Мы получили заявку и начали обработку",
      text: "Менеджер взял её в работу. Подбор товаров у поставщиков обычно занимает 1–3 дня, счёт сформируем после подбора позиций.",
      actionRequired: false,
    },
  },
  {
    key: "matching",
    switcherLabel: "2 · Подбираем товары",
    stepIndex: 1,
    matchedCount: 5,
    payment: "not_issued",
    invoiceAvailable: false,
    banner: {
      kicker: "Сейчас с заявкой",
      title: "Подбираем товары поставщиков — 5 из 10",
      text: "Половина позиций уже оценена, цены видны в списке. Итог складывается по мере подбора, поэтому не финальный. Счёт направим, когда подберём все позиции.",
      actionRequired: false,
    },
  },
  {
    key: "proposal",
    switcherLabel: "3 · Предложение готово",
    stepIndex: 2,
    matchedCount: 9,
    payment: "awaiting",
    invoiceAvailable: true,
    banner: {
      kicker: "Сейчас с заявкой",
      title: "Предложение готово — проверьте позиции и оплатите счёт",
      text: "9 из 10 позиций подобраны, счёт на 131 786 ₽ готов к скачиванию. Десятую позицию продолжаем подбирать — сообщим отдельно. Цены зафиксированы до 27 дек.",
      actionRequired: true,
    },
  },
  {
    key: "assembly",
    switcherLabel: "4 · Резервируем товар",
    stepIndex: 3,
    matchedCount: 9,
    payment: "paid",
    invoiceAvailable: true,
    banner: {
      kicker: "Сейчас с заявкой",
      title: "Оплата получена — резервируем товар у поставщиков",
      text: "Девять позиций закреплены и готовятся к отгрузке. По десятой позиции продолжаем подбор: как только найдём замену, сообщим и выставим отдельный счёт.",
      actionRequired: false,
    },
  },
  {
    key: "shipped",
    switcherLabel: "5 · Поставка выполнена",
    stepIndex: 4,
    matchedCount: 10,
    payment: "paid",
    invoiceAvailable: true,
    banner: {
      kicker: "Сейчас с заявкой",
      title: "Основная партия отгружена",
      text: "Девять позиций из заявки отгружены. По десятой позиции подобрали аналог — подтвердите его, и мы выставим отдельный счёт на 5 800 ₽ и поставим вместе со следующим заказом.",
      actionRequired: true,
    },
  },
];

export const DEFAULT_STATE_KEY = "proposal";

export function isDemoStateKey(value: string | null): value is DemoState["key"] {
  return DEMO_STATES.some((s) => s.key === value);
}

export function getDemoState(key: string | null): DemoState {
  return (
    DEMO_STATES.find((s) => s.key === key) ??
    DEMO_STATES.find((s) => s.key === DEFAULT_STATE_KEY)!
  );
}
