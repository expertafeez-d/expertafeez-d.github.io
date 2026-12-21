import { rateCardAdapters } from "./ratecard";

// Add API couriers here, for example: import { fastCourier } from "./fast-courier";
export const adapters = [...rateCardAdapters /*, fastCourier */];

export const getAdapter = (name) => adapters.find((a) => a.name === name);

const withTimeout = (p, ms) =>
  Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);

// Asks every courier for a price at the same time. A slow or broken courier is skipped.
export async function getAllQuotes(req) {
  const results = await Promise.allSettled(adapters.map((a) => withTimeout(a.quote(req), 8000)));
  const quotes = [], unavailable = [];
  results.forEach((r, i) => {
    const a = adapters[i];
    const price = r.status === "fulfilled" ? Math.round(r.value?.price) : NaN;
    if (Number.isFinite(price) && price > 0) {
      const fee = Math.round(price * a.markup.rate);
      quotes.push({ name: a.name, price, fee, mode: a.markup.mode, total: a.markup.mode === "top" ? price + fee : price });
    } else unavailable.push(a.name);
  });
  quotes.sort((x, y) => x.total - y.total);
  return { quotes, unavailable };
}
