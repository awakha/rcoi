type PluralForms = readonly [one: string, few: string, many: string];

/** 1 школа, 2 школы, 5 школ */
export function plural(count: number, [one, few, many]: PluralForms): string {
  const tens = Math.abs(count) % 100;
  const units = tens % 10;

  if (tens > 10 && tens < 20) return many;
  if (units === 1) return one;
  if (units > 1 && units < 5) return few;
  return many;
}

/** 2 480 участников: число с пробелами между разрядами и слово в нужной форме */
export function countOf(count: number, forms: PluralForms): string {
  return `${formatNumber(count)} ${plural(count, forms)}`;
}

export function formatNumber(value: number): string {
  return value.toLocaleString('ru-RU');
}
