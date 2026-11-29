import { useState, useEffect } from 'react';

const STORAGE_KEY_RATE = 'buybits_exchange_rate_v2';
const EVENT_RATE_UPDATED = 'buybits-exchange-rate-updated';
const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;

export interface ClientExchangeRateData {
  rate: number;
  lastUpdated: string;
  timestamp: number;
  expiresAt: number;
  source: string;
}

// Emergency baseline rate (used if no cache and no network available)
export const SAFE_DEFAULT_RATE = 16600;
export const SAFE_DEFAULT_CNY_RATE = 7.25; // USD to CNY

function isValidRate(rate: unknown): rate is number {
  return typeof rate === 'number' && !isNaN(rate) && rate >= 10000 && rate <= 35000;
}

// Read from localStorage synchronously on module evaluation
function getInitialRate(): ClientExchangeRateData {
  if (typeof window === 'undefined') {
    return {
      rate: SAFE_DEFAULT_RATE,
      lastUpdated: new Date().toISOString(),
      timestamp: Date.now(),
      expiresAt: Date.now() + TWENTY_FOUR_HOURS_MS,
      source: 'server_env_fallback',
    };
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY_RATE);
    if (raw) {
      const parsed: ClientExchangeRateData = JSON.parse(raw);
      if (isValidRate(parsed.rate)) {
        return parsed;
      }
    }
  } catch {
    // Ignore JSON parse errors
  }

  return {
    rate: SAFE_DEFAULT_RATE,
    lastUpdated: new Date().toISOString(),
    timestamp: Date.now(),
    expiresAt: 0, // Mark expired so it triggers sync on mount
    source: 'initial_fallback',
  };
}

let activeClientRate: ClientExchangeRateData = getInitialRate();

function persistRate(data: ClientExchangeRateData) {
  activeClientRate = data;
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEY_RATE, JSON.stringify(data));
      window.dispatchEvent(new CustomEvent(EVENT_RATE_UPDATED, { detail: data }));
    } catch {
      // Ignore storage errors
    }
  }
}

/**
 * Sync exchange rate from backend or fallback to Open ER API directly
 */
export async function syncExchangeRate(force = false): Promise<ClientExchangeRateData> {
  const now = Date.now();
  // If not forced and existing rate is fresh (< 24 hours), return immediately
  if (!force && activeClientRate.expiresAt > now && isValidRate(activeClientRate.rate)) {
    return activeClientRate;
  }

  // 1. Try internal backend API first
  try {
    const res = await fetch('/api/exchange-rate', { signal: AbortSignal.timeout(4000) });
    if (res.ok) {
      const json = await res.json();
      if (json.success && isValidRate(json.rate)) {
        const newData: ClientExchangeRateData = {
          rate: Number(json.rate),
          lastUpdated: json.lastUpdated || new Date().toISOString(),
          timestamp: now,
          expiresAt: now + TWENTY_FOUR_HOURS_MS,
          source: json.source || 'backend_api',
        };
        persistRate(newData);
        return newData;
      }
    }
  } catch {
    // Backend API unreachable or static hosting
  }

  // 2. Direct Fallback: Open ER API (free, reliable, CORS enabled)
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/USD', {
      signal: AbortSignal.timeout(5000),
    });
    if (res.ok) {
      const json = await res.json();
      const idrRate = Number(json?.rates?.IDR);
      if (isValidRate(idrRate)) {
        const roundedRate = Math.round(idrRate * 100) / 100;
        const newData: ClientExchangeRateData = {
          rate: roundedRate,
          lastUpdated: json.time_last_update_utc || new Date().toISOString(),
          timestamp: now,
          expiresAt: now + TWENTY_FOUR_HOURS_MS,
          source: 'direct_open_er_api',
        };
        persistRate(newData);
        return newData;
      }
    }
  } catch {
    // Direct API failed
  }

  // 3. Fallback to existing valid rate or safe default
  if (!isValidRate(activeClientRate.rate)) {
    activeClientRate.rate = SAFE_DEFAULT_RATE;
  }
  return activeClientRate;
}

// Trigger background sync on client init
if (typeof window !== 'undefined') {
  syncExchangeRate().catch(() => {});
}

/**
 * Get current active exchange rate number
 */
export function getActiveExchangeRate(): number {
  return activeClientRate.rate;
}

/**
 * Convert USD to IDR with consistent mathematical rounding
 */
export function convertUsdToIdr(amountUsd: number, customRate?: number): number {
  const rate = customRate && isValidRate(customRate) ? customRate : getActiveExchangeRate();
  return Math.round(amountUsd * rate);
}

/**
 * Convert IDR to USD
 */
export function convertIdrToUsd(amountIdr: number, customRate?: number): number {
  const rate = customRate && isValidRate(customRate) ? customRate : getActiveExchangeRate();
  return Math.round((amountIdr / rate) * 100) / 100;
}

/**
 * Convert IDR to CNY
 */
export function convertIdrToCny(amountIdr: number, customUsdRate?: number, customCnyRate = SAFE_DEFAULT_CNY_RATE): number {
  const usd = convertIdrToUsd(amountIdr, customUsdRate);
  return Math.round(usd * customCnyRate * 100) / 100;
}

/**
 * Format an IDR amount with Indonesian thousand separators (.) and no decimals
 * Example: 254644 -> "Rp 254.644"
 */
export function formatIdr(amountIdr: number): string {
  const rounded = Math.round(amountIdr);
  return `Rp ${rounded.toLocaleString('id-ID')}`;
}

/**
 * Format a USD amount as "$15.34"
 */
export function formatUsd(amountUsd: number): string {
  return `$${amountUsd.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Format a CNY amount as "¥145.00"
 */
export function formatCny(amountCny: number): string {
  return `¥${amountCny.toLocaleString('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Format any IDR base amount dynamically based on active language:
 * - 'id' / 'ms' => IDR (e.g. "Rp 326.000")
 * - 'en' => USD (e.g. "$19.64")
 * - 'zh' => CNY (e.g. "¥142.39")
 */
export function formatPriceByLanguage(amountIdr: number, language?: string, customRate?: number): string {
  if (language === 'en') {
    const usd = convertIdrToUsd(amountIdr, customRate);
    return formatUsd(usd);
  }
  if (language === 'zh') {
    const cny = convertIdrToCny(amountIdr, customRate);
    return formatCny(cny);
  }
  return formatIdr(amountIdr);
}

/**
 * Convert USD to IDR and format as Rupiah string
 */
export function formatUsdAsIdr(amountUsd: number, customRate?: number): string {
  return formatIdr(convertUsdToIdr(amountUsd, customRate));
}

/**
 * React hook to subscribe to dynamic exchange rate updates across all components
 */
export function useExchangeRate() {
  const [rateData, setRateData] = useState<ClientExchangeRateData>(activeClientRate);

  useEffect(() => {
    // Handler for updates
    const handleUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<ClientExchangeRateData>;
      if (customEvent.detail) {
        setRateData(customEvent.detail);
      } else {
        setRateData({ ...activeClientRate });
      }
    };

    window.addEventListener(EVENT_RATE_UPDATED, handleUpdate);

    // If rate is currently expired or using fallback, trigger fresh sync
    if (Date.now() > activeClientRate.expiresAt) {
      syncExchangeRate().then((fresh) => setRateData(fresh));
    }

    return () => window.removeEventListener(EVENT_RATE_UPDATED, handleUpdate);
  }, []);

  return {
    rate: rateData.rate,
    formattedRate: formatIdr(rateData.rate),
    lastUpdated: rateData.lastUpdated,
    source: rateData.source,
    convertUsdToIdr: (usd: number) => convertUsdToIdr(usd, rateData.rate),
    convertIdrToUsd: (idr: number) => convertIdrToUsd(idr, rateData.rate),
    convertIdrToCny: (idr: number) => convertIdrToCny(idr, rateData.rate),
    formatIdr,
    formatUsd,
    formatCny,
    formatUsdAsIdr: (usd: number) => formatUsdAsIdr(usd, rateData.rate),
    formatPriceByLanguage: (idr: number, lang?: string) => formatPriceByLanguage(idr, lang, rateData.rate),
  };
}
