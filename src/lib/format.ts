const rubFormatter = new Intl.NumberFormat("ru-RU", {
  maximumFractionDigits: 0,
});

/** Копейки → «131 786 ₽». */
export function rub(kopecks: number): string {
  return `${rubFormatter.format(Math.round(kopecks / 100))} ₽`;
}

/** Просто число с разделителями: 131 786. */
export function num(value: number): string {
  return rubFormatter.format(value);
}

/** «8 шт.» */
export function qty(quantity: number, unit: string): string {
  return `${num(quantity)} ${unit}`;
}
