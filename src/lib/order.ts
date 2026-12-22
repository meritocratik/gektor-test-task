import raw from "@/data/order.json";
import type { RawOrder, Totals, ViewItem } from "./types";
import { getDemoState } from "./states";
import type { DemoState } from "./types";

const order = raw as RawOrder;

/**
 * В состоянии «поставка выполнена» десятая позиция (тройник DN160/110)
 * подобрана как аналог поставщика — это показывает покупателю,
 * как итог заявки меняется после отдельного счёта.
 */
const ITEM_10_SHIPPED_OVERRIDE = {
  supplierName: "Тройник ПВХ для наружной канализации DN160/110, 45°",
  supplierSku: "DEMO-010",
  unitPriceKopecks: 145_000,
  lineTotalKopecks: 580_000,
};

/** Сколько позиций оценено в каждом демо-состоянии. */
const MATCHED_BY_STATE: Record<string, number[]> = {
  received: [],
  matching: [1, 2, 3, 4, 5],
  proposal: [1, 2, 3, 4, 5, 6, 7, 8, 9],
  assembly: [1, 2, 3, 4, 5, 6, 7, 8, 9],
  shipped: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
};

function etaForState(eta: string | null, stateKey: string): string | null {
  if (!eta) return null;
  switch (stateKey) {
    // до оплаты формулировка из данных остаётся как есть
    case "received":
    case "matching":
    case "proposal":
      return eta;
    // оплата прошла — говорим про отгрузку
    case "assembly":
      return `отгрузка: ${eta.replace("после оплаты", "").trim()}`;
    default:
      return null;
  }
}

export interface OrderView {
  state: DemoState;
  orderNumber: string;
  payer: RawOrder["payer"];
  invoiceMeta: RawOrder["invoice"];
  items: ViewItem[];
  totals: Totals;
  /** Метка «обновлено …» в шапке. */
  updatedLabel: string;
}

export function buildOrderView(stateKey: string | null): OrderView {
  const state = getDemoState(stateKey);
  const matchedIds = MATCHED_BY_STATE[state.key];

  const items: ViewItem[] = order.items.map((item) => {
    const isMatched = matchedIds.includes(item.id);
    const isShippedOverride =
      state.key === "shipped" && item.id === 10 && isMatched;

    if (!isMatched) {
      return {
        id: item.id,
        clientName: item.clientName,
        quantity: item.quantity,
        unit: item.unit,
        proposal: null,
        eta: null,
        shippedLabel: null,
        note: null,
        pending: true,
      };
    }

    const supplierName = isShippedOverride
      ? ITEM_10_SHIPPED_OVERRIDE.supplierName
      : item.supplierName!;
    const supplierSku = isShippedOverride
      ? ITEM_10_SHIPPED_OVERRIDE.supplierSku
      : item.supplierSku!;
    const unitPriceKopecks = isShippedOverride
      ? ITEM_10_SHIPPED_OVERRIDE.unitPriceKopecks
      : item.unitPriceKopecks!;
    const lineTotalKopecks = isShippedOverride
      ? ITEM_10_SHIPPED_OVERRIDE.lineTotalKopecks
      : item.lineTotalKopecks!;

    const shippedLabel =
      state.key === "shipped"
        ? // группа «2–3 рабочих дня» уехала 24 дек, группа «5–7 дней» — 28 дек
          item.id <= 7
          ? "отгружено 24 дек"
          : "отгружено 28 дек"
        : null;

    const note = isShippedOverride
      ? "ждём вашего подтверждения — счёт № 2"
      : null;

    return {
      id: item.id,
      clientName: item.clientName,
      quantity: item.quantity,
      unit: item.unit,
      proposal: { supplierName, supplierSku, unitPriceKopecks, lineTotalKopecks },
      eta: etaForState(item.shippingEta, state.key),
      shippedLabel,
      note,
      pending: false,
    };
  });

  const evaluated = items.filter((i) => i.proposal);
  const evaluatedKopecks = evaluated.reduce(
    (sum, i) => sum + i.proposal!.lineTotalKopecks,
    0,
  );
  const pendingCount = items.length - evaluated.length;

  const followUpKopecks =
    state.key === "shipped" ? ITEM_10_SHIPPED_OVERRIDE.lineTotalKopecks : null;

  let hint: string | null = null;
  if (state.key === "received") {
    hint = "Подбор ещё не начался — итог появится по мере оценки позиций.";
  } else if (state.key === "matching") {
    hint = "5 позиций без оценки — итог формируется, пока не является финальным.";
  } else if (state.key === "proposal" || state.key === "assembly") {
    hint = "1 позиция без оценки — после подбора итог может измениться.";
  } else if (state.key === "shipped") {
    hint = null;
  }

  const totals: Totals = {
    evaluatedKopecks,
    evaluatedCount: evaluated.length,
    pendingCount,
    totalCount: items.length,
    followUpKopecks,
    hint,
  };

  const updatedLabel =
    state.key === "received"
      ? "обновлено 18 дек, 16:02"
      : state.key === "matching"
        ? "обновлено 19 дек, 11:20"
        : state.key === "proposal"
          ? "обновлено сегодня, 10:40"
          : state.key === "assembly"
            ? "обновлено 22 дек, 09:15"
            : "обновлено 28 дек, 14:00";

  return {
    state,
    orderNumber: order.number,
    payer: order.payer,
    invoiceMeta: order.invoice,
    items,
    totals,
    updatedLabel,
  };
}

/** Данные заявки «как есть» — для страницы-легенды и README. */
export function rawOrder(): RawOrder {
  return order;
}
