const TROY_OUNCE_GRAMS = 31.1034768;
const CACHE_MS = 12 * 60 * 60 * 1000;
let cache;

const fallback = { gold: { price: 74200, change: 0 }, silver: { price: 925, change: 0 } };
const perTenGrams = (pricePerTroyOunce) => Math.round((Number(pricePerTroyOunce) * 10 / TROY_OUNCE_GRAMS) * 100) / 100;

async function fetchMetalsDevRates() {
  if (!process.env.METALS_DEV_API_KEY) return null;
  const url = new URL('https://api.metals.dev/v1/latest');
  url.searchParams.set('api_key', process.env.METALS_DEV_API_KEY);
  url.searchParams.set('currency', 'INR');
  url.searchParams.set('unit', 'toz');
  const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(`Metals.Dev responded with ${response.status}`);
  const payload = await response.json();
  if (!payload?.metals?.gold || !payload?.metals?.silver) throw new Error('Metals.Dev response did not include gold and silver rates');
  const gold = perTenGrams(payload.metals.gold);
  const silver = perTenGrams(payload.metals.silver);
  return {
    gold: { price: gold, change: cache ? Number((((gold - cache.data.gold.price) / cache.data.gold.price) * 100).toFixed(2)) : 0 },
    silver: { price: silver, change: cache ? Number((((silver - cache.data.silver.price) / cache.data.silver.price) * 100).toFixed(2)) : 0 },
    updatedAt: new Date().toISOString(), source: 'metals.dev',
  };
}

export async function rates() {
  if (cache && Date.now() - cache.time < CACHE_MS) return cache.data;
  let data = { ...fallback, updatedAt: new Date().toISOString(), source: 'fallback' };
  try { data = await fetchMetalsDevRates() || data; } catch (error) { console.warn('Metal-rate provider unavailable; serving fallback rate:', error.message); }
  cache = { time: Date.now(), data };
  return data;
}
