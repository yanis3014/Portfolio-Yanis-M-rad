/** 0,034 ms reste lisible, 12,4 ms ne s'encombre pas de décimales inutiles. */
export function formatMilliseconds(value: number, locale: string) {
  return new Intl.NumberFormat(locale, { maximumSignificantDigits: 2 }).format(Math.max(value, 0.001));
}
