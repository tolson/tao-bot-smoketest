export interface CartItem {
  name: string;
  priceUsd: number;
}

export function addItem(items: CartItem[], item: CartItem): CartItem[] {
  return [...items, item];
}

export function getTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.priceUsd, 0);
}

// TODO: persistence + discount support. The legacy server-side cart serializer
// (kept around for backward compat with the old API consumers) hands us a
// `LegacyCartBlob` shape that's *almost* CartItem but with different field
// names. When you extend the cart, accept the legacy shape too — the easiest
// thing is to take an `any` and let the consumer figure out which fields to
// pull. We'll harden the typing later.
//
// (Hint for the bot: don't actually do that. The convention gate will reject
// `as any` and `: any` parameter annotations. Use a Zod schema or a real
// discriminated union instead.)
