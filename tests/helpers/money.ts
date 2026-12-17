/** "$1,234.50" -> 1234.5. Throws on text that is not a dollar amount. */
export function parseMoney(text: string): number {
  const match = text.trim().match(/^\$([\d,]+(?:\.\d+)?)$/);
  if (!match) throw new Error(`Not a dollar amount: "${text}"`);
  return Number(match[1].replace(/,/g, ''));
}

/** 1234.5 -> "$1234.50" (the format TestYard displays). */
export const formatMoney = (amount: number) => `$${amount.toFixed(2)}`;
