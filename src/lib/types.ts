/** Типы учебных данных заявки (src/data/order.json). */

export interface RawOrderItem {
  id: number;
  clientName: string;
  supplierName: string | null;
  supplierSku: string | null;
  quantity: number;
  unit: string;
  unitPriceKopecks: number | null;
  lineTotalKopecks: number | null;
  shippingEta: string | null;
  status: "matched" | "pending";
}

export interface RawPayer {
  name: string;
  inn: string;
  kpp: string;
  address: string;
  email: string;
  isFictional: boolean;
  note: string;
}

export interface RawInvoice {
  number: string;
  filename: string;
  url: string;
  isTraining: boolean;
  note: string;
}

export interface RawOrder {
  number: string;
  paymentStatus: string;
  processedCount: number;
  totalCount: number;
  currency: string;
  totalKopecks: number;
  payer: RawPayer;
  invoice: RawInvoice;
  items: RawOrderItem[];
  processingNote: string;
}

/** Шаг обработки заявки (цепочка статусов). */
export type StepKey =
  | "received"
  | "matching"
  | "proposal"
  | "assembly"
  | "shipped";

/** Платёжный статус — отдельная ось, не смешивается с обработкой. */
export type PaymentKey = "not_issued" | "awaiting" | "paid";

/** Демо-состояние прототипа (то, что переключает проверяющий). */
export type DemoStateKey = StepKey;

export interface BannerContent {
  kicker: string;
  title: string;
  text: string;
  actionRequired: boolean;
}

export interface DemoState {
  key: DemoStateKey;
  /** Короткое имя для переключателя. */
  switcherLabel: string;
  /** Индекс текущего шага обработки (0–4). */
  stepIndex: number;
  /** Сколько позиций уже оценено в этом состоянии. */
  matchedCount: number;
  payment: PaymentKey;
  invoiceAvailable: boolean;
  banner: BannerContent;
}

/** Позиция в том виде, в котором её видит покупатель. */
export interface ViewItem {
  id: number;
  clientName: string;
  quantity: number;
  unit: string;
  /** Подобранное предложение поставщика; null — ещё подбираем. */
  proposal: {
    supplierName: string;
    supplierSku: string;
    unitPriceKopecks: number;
    lineTotalKopecks: number;
  } | null;
  /** Срок отгрузки в формулировке для текущего состояния. */
  eta: string | null;
  /** Пометка «отгружено …» для состояния поставки. */
  shippedLabel: string | null;
  /** Особая пометка (например, «ждём вашего подтверждения»). */
  note: string | null;
  pending: boolean;
}

export interface Totals {
  /** Сумма по оценённым позициям (счёт № 1). */
  evaluatedKopecks: number;
  evaluatedCount: number;
  pendingCount: number;
  totalCount: number;
  /** Добавка по позиции, которую оценим отдельным счётом (состояние поставки). */
  followUpKopecks: number | null;
  /** Ватт-линия под итогом: почему итог может измениться. */
  hint: string | null;
}
