import fs from 'fs';
import path from 'path';
import { getWritableDataDir, resolveReadableDataFile } from './dataDir.js';

const DATA_DIR = getWritableDataDir();
const CACHE_FILE = path.join(DATA_DIR, 'exchange_rate.json');

// Safe fallback exchange rate (used only if all APIs fail and no cache exists)
export const SAFE_FALLBACK_RATE = 16600;
export const SAFE_FALLBACK_CNY_RATE = 7.25;
export const SAFE_FALLBACK_MYR_RATE = 4.45;

export interface StoredExchangeRate {
  rate: number;
  cnyRate?: number;
  myrRate?: number;
  lastUpdated: string;
  timestamp: number;
  expiresAt: number;
  source: string;
}

// In-memory active rate cache
let activeRateData: StoredExchangeRate = {
  rate: SAFE_FALLBACK_RATE,
  cnyRate: SAFE_FALLBACK_CNY_RATE,
  myrRate: SAFE_FALLBACK_MYR_RATE,
  lastUpdated: new Date().toISOString(),
  timestamp: Date.now(),
  expiresAt: Date.now() + 24 * 60 * 60 * 1000,
  source: 'initial_fallback',
};

// Rate sanity check (USD to IDR must be within realistic bounds: 10,000 - 35,000)
function isValidRate(rate: unknown): rate is number {
  return typeof rate === 'number' && !isNaN(rate) && rate >= 10000 && rate <= 35000;
}

function loadCachedRate(): StoredExchangeRate | null {
  try {
    const readableCache = resolveReadableDataFile('exchange_rate.json');
    if (fs.existsSync(readableCache)) {
      const raw = fs.readFileSync(readableCache, 'utf-8');
      const parsed: StoredExchangeRate = JSON.parse(raw);
      if (isValidRate(parsed?.rate) && typeof parsed.timestamp === 'number') {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('[ExchangeRate] Failed to read cached rate file:', err);
  }
  return null;
}

function saveCachedRate(data: StoredExchangeRate): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(CACHE_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('[ExchangeRate] Failed to write cache file:', err);
  }
}

/**
 * Fetch live USD to IDR rate from Open ER API with fallback to secondary provider
 */
export async function fetchLiveExchangeRate(): Promise<StoredExchangeRate> {
  const now = Date.now();
  const ttlMs = 24 * 60 * 60 * 1000; // 24 hours TTL

  // 1. Try Primary API: Open ER API (Free, reliable, daily updates, no API key required)
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/USD', {
      headers: { 'User-Agent': 'BuyBits-Rate-Sync/1.0' },
      signal: AbortSignal.timeout(6000),
    });

    if (res.ok) {
      const data = await res.json();
      const idrRate = Number(data?.rates?.IDR);
      const cnyRate = Number(data?.rates?.CNY) || SAFE_FALLBACK_CNY_RATE;
      const myrRate = Number(data?.rates?.MYR) || SAFE_FALLBACK_MYR_RATE;

      if (isValidRate(idrRate)) {
        const result: StoredExchangeRate = {
          rate: Math.round(idrRate * 100) / 100, // Round to 2 decimals for precision
          cnyRate: Math.round(cnyRate * 10000) / 10000,
          myrRate: Math.round(myrRate * 10000) / 10000,
          lastUpdated: data.time_last_update_utc || new Date().toISOString(),
          timestamp: now,
          expiresAt: now + ttlMs,
          source: 'open.er-api.com',
        };
        activeRateData = result;
        saveCachedRate(result);
        console.log(`[ExchangeRate] Live rate updated from Open ER API: $1 = Rp ${result.rate.toLocaleString('id-ID')}`);
        return result;
      }
    }
  } catch (err: any) {
    console.warn('[ExchangeRate] Primary API failed:', err.message || err);
  }

  // 2. Try Secondary Fallback API: ExchangeRate-API v4
  try {
    const res = await fetch('https://api.exchangerate-api.com/v4/latest/USD', {
      headers: { 'User-Agent': 'BuyBits-Rate-Sync/1.0' },
      signal: AbortSignal.timeout(6000),
    });

    if (res.ok) {
      const data = await res.json();
      const idrRate = Number(data?.rates?.IDR);
      if (isValidRate(idrRate)) {
        const result: StoredExchangeRate = {
          rate: Math.round(idrRate * 100) / 100,
          lastUpdated: data.date ? new Date(data.date).toISOString() : new Date().toISOString(),
          timestamp: now,
          expiresAt: now + ttlMs,
          source: 'api.exchangerate-api.com',
        };
        activeRateData = result;
        saveCachedRate(result);
        console.log(`[ExchangeRate] Live rate updated from Secondary API: $1 = Rp ${result.rate.toLocaleString('id-ID')}`);
        return result;
      }
    }
  } catch (err: any) {
    console.warn('[ExchangeRate] Secondary API failed:', err.message || err);
  }

  // 3. Fallback to cached rate if valid
  const cached = loadCachedRate();
  if (cached && isValidRate(cached.rate)) {
    activeRateData = cached;
    console.warn(`[ExchangeRate] Using existing cached rate: $1 = Rp ${cached.rate.toLocaleString('id-ID')} (${cached.source})`);
    return cached;
  }

  // 4. Emergency safe fallback
  console.warn(`[ExchangeRate] All rate sources failed. Using safe fallback: $1 = Rp ${SAFE_FALLBACK_RATE}`);
  return activeRateData;
}

/**
 * Initialize exchange rate on server startup and schedule updates every 12 hours
 */
export function initExchangeRateSystem(): void {
  // Load cache on startup
  const cached = loadCachedRate();
  if (cached && isValidRate(cached.rate)) {
    activeRateData = cached;
    const isExpired = Date.now() > cached.expiresAt;
    console.log(`[ExchangeRate] Loaded cache: $1 = Rp ${cached.rate.toLocaleString('id-ID')} (expired: ${isExpired})`);
    if (isExpired) {
      // Refresh in background if expired
      fetchLiveExchangeRate().catch(() => {});
    }
  } else {
    // No cache: fetch immediately
    fetchLiveExchangeRate().catch(() => {});
  }

  // Automatic background refresh every 12 hours (only on long-running servers)
  if (!process.env.VERCEL && process.env.NODE_ENV !== 'test') {
    const TWELVE_HOURS_MS = 12 * 60 * 60 * 1000;
    setInterval(() => {
      fetchLiveExchangeRate().catch((err) => {
        console.error('[ExchangeRate] Scheduled update error:', err);
      });
    }, TWELVE_HOURS_MS).unref();
  }
}

/**
 * Get current active exchange rate number (USD -> IDR)
 */
export function getExchangeRate(): number {
  return activeRateData.rate;
}

/**
 * Get full exchange rate metadata
 */
export function getExchangeRateDetails(): StoredExchangeRate {
  return activeRateData;
}
