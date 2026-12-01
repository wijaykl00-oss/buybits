import { useState, useEffect } from 'react';

const STORAGE_KEY_RATES = 'buybits_multi_currency_rates_v1';
const EVENT_RATES_UPDATED = 'buybits-exchange-rate-updated';
const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;

export interface MultiCurrencyRates {
  USD_IDR: number; // e.g. 18323 (1 USD = X IDR)
  USD_CNY: number; // e.g. 6.67 (1 USD = X CNY)
  USD_MYR: number; // e.g. 4.12 (1 USD = X MYR)
  lastUpdated: string;
  timestamp: number;
  expiresAt: number;
  source: string;
}

// Emergency baseline rates (used if no cache and no network available)
export const SAFE_DEFAULT_RATE = 16600; // 1 USD = 16,600 IDR
export const SAFE_DEFAULT_CNY_RATE = 7.25; // 1 USD = 7.25 CNY
export const SAFE_DEFAULT_MYR_RATE = 4.45; // 1 USD = 4.45 MYR

export interface ClientExchangeRateData {
  rate: number;
  lastUpdated: string;
  timestamp: number;
  expiresAt: number;
  source: string;
}

function isValidRate(rate: unknown, min = 1, max = 50000): rate is number {
  return typeof rate === 'number' && !isNaN(rate) && rate >= min && rate <= max;
}

function isValidRatesObject(rates: unknown): rates is MultiCurrencyRates {
  if (!rates || typeof rates !== 'object') return false;
  const r = rates as MultiCurrencyRates;
  return (
    isValidRate(r.USD_IDR, 10000, 35000) &&
    isValidRate(r.USD_CNY, 3, 15) &&
    isValidRate(r.USD_MYR, 2, 10)
  );
}

// Read from localStorage synchronously on module evaluation
function getInitialRates(): MultiCurrencyRates {
  if (typeof window === 'undefined') {
    return {
      USD_IDR: SAFE_DEFAULT_RATE,
      USD_CNY: SAFE_DEFAULT_CNY_RATE,
      USD_MYR: SAFE_DEFAULT_MYR_RATE,
      lastUpdated: new Date().toISOString(),
      timestamp: Date.now(),
      expiresAt: Date.now() + TWENTY_FOUR_HOURS_MS,
      source: 'server_env_fallback',
    };
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY_RATES);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (isValidRatesObject(parsed)) {
        return parsed;
      }
    }
  } catch {
    // Ignore JSON parse errors
  }

  return {
    USD_IDR: SAFE_DEFAULT_RATE,
    USD_CNY: SAFE_DEFAULT_CNY_RATE,
    USD_MYR: SAFE_DEFAULT_MYR_RATE,
    lastUpdated: new Date().toISOString(),
    timestamp: Date.now(),
    expiresAt: 0, // Mark expired so it triggers sync on mount
    source: 'initial_fallback',
  };
}

let activeRates: MultiCurrencyRates = getInitialRates();

function persistRates(data: MultiCurrencyRates) {
  activeRates = data;
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEY_RATES, JSON.stringify(data));
      window.dispatchEvent(new CustomEvent(EVENT_RATES_UPDATED, { detail: data }));
    } catch {
      // Ignore storage errors
    }
  }
}

/**
 * Sync exchange rates from free open API with 24-hour cache
 */
export async function syncExchangeRate(force = false): Promise<MultiCurrencyRates> {
  const now = Date.now();
  // If not forced and existing rate is fresh (< 24 hours), return immediately
  if (!force && activeRates.expiresAt > now && isValidRatesObject(activeRates)) {
    return activeRates;
  }

  // 1. Primary: Open ER API (free, reliable, CORS enabled, no API key needed)
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/USD', {
      signal: AbortSignal.timeout(5000),
    });
    if (res.ok) {
      const json = await res.json();
      const idrRate = Number(json?.rates?.IDR);
      const cnyRate = Number(json?.rates?.CNY);
      const myrRate = Number(json?.rates?.MYR);

      if (
        isValidRate(idrRate, 10000, 35000) &&
        isValidRate(cnyRate, 3, 15) &&
        isValidRate(myrRate, 2, 10)
      ) {
        const newData: MultiCurrencyRates = {
          USD_IDR: Math.round(idrRate * 100) / 100,
          USD_CNY: Math.round(cnyRate * 10000) / 10000,
          USD_MYR: Math.round(myrRate * 10000) / 10000,
          lastUpdated: json.time_last_update_utc || new Date().toISOString(),
          timestamp: now,
          expiresAt: now + TWENTY_FOUR_HOURS_MS,
          source: 'open_er_api',
        };
        persistRates(newData);
        return newData;
      }
    }
  } catch {
    // Fallback to secondary API
  }

  // 2. Secondary Fallback: Frankfurter API (ECB rates, free, CORS enabled)
  try {
    const res = await fetch('https://api.frankfurter.app/latest?from=USD&to=IDR,CNY,MYR', {
      signal: AbortSignal.timeout(5000),
    });
    if (res.ok) {
      const json = await res.json();
      const idrRate = Number(json?.rates?.IDR);
      const cnyRate = Number(json?.rates?.CNY);
      const myrRate = Number(json?.rates?.MYR);

      if (
        isValidRate(idrRate, 10000, 35000) &&
        isValidRate(cnyRate, 3, 15) &&
        isValidRate(myrRate, 2, 10)
      ) {
        const newData: MultiCurrencyRates = {
          USD_IDR: Math.round(idrRate * 100) / 100,
          USD_CNY: Math.round(cnyRate * 10000) / 10000,
          USD_MYR: Math.round(myrRate * 10000) / 10000,
          lastUpdated: json.date || new Date().toISOString(),
          timestamp: now,
          expiresAt: now + TWENTY_FOUR_HOURS_MS,
          source: 'frankfurter_api',
        };
        persistRates(newData);
        return newData;
      }
    }
  } catch {
    // Secondary API failed
  }

  // 3. Fallback to existing valid rates or safe defaults
  if (!isValidRatesObject(activeRates)) {
    activeRates = {
      USD_IDR: SAFE_DEFAULT_RATE,
      USD_CNY: SAFE_DEFAULT_CNY_RATE,
      USD_MYR: SAFE_DEFAULT_MYR_RATE,
      lastUpdated: new Date().toISOString(),
      timestamp: now,
      expiresAt: now + TWENTY_FOUR_HOURS_MS,
      source: 'safe_default_fallback',
    };
  }
  return activeRates;
}

// Trigger background sync on client init
if (typeof window !== 'undefined') {
  syncExchangeRate().catch(() => {});
}

/**
 * Get current active exchange rates
 */
export function getActiveExchangeRates(): MultiCurrencyRates {
  return activeRates;
}

/**
 * Backward compatibility: get active USD to IDR rate
 */
export function getActiveExchangeRate(): number {
  return activeRates.USD_IDR;
}

/* ========================================================
   SINGLE SOURCE OF TRUTH CONVERSIONS (FROM IDR)
   ======================================================== */

/**
 * Convert IDR to USD/USDT (1 USDT = 1 USD) with consistent mathematical rounding
 */
export function convertIdrToUsd(amountIdr: number, customRates?: MultiCurrencyRates): number {
  if (!amountIdr || isNaN(amountIdr)) return 0;
  const rates = customRates || activeRates;
  return Math.round((amountIdr / rates.USD_IDR) * 100) / 100;
}

export function convertIdrToUsdt(amountIdr: number, customRates?: MultiCurrencyRates): number {
  const usdt = convertIdrToUsd(amountIdr, customRates);
  return usdt > 0 ? Math.max(0.01, usdt) : 0;
}

export function formatUsdt(amountUsdt: number): string {
  return `${Number(amountUsdt || 0).toFixed(2)} USDT`;
}

/**
 * Convert IDR to CNY (Chinese Yuan)
 */
export function convertIdrToCny(amountIdr: number, customRates?: MultiCurrencyRates): number {
  if (!amountIdr || isNaN(amountIdr)) return 0;
  const rates = customRates || activeRates;
  return Math.round(((amountIdr / rates.USD_IDR) * rates.USD_CNY) * 100) / 100;
}

/**
 * Convert IDR to MYR (Malaysian Ringgit)
 */
export function convertIdrToMyr(amountIdr: number, customRates?: MultiCurrencyRates): number {
  if (!amountIdr || isNaN(amountIdr)) return 0;
  const rates = customRates || activeRates;
  return Math.round(((amountIdr / rates.USD_IDR) * rates.USD_MYR) * 100) / 100;
}

/**
 * Convert USD to IDR (backward compatibility)
 */
export function convertUsdToIdr(amountUsd: number, customRate?: number): number {
  if (!amountUsd || isNaN(amountUsd)) return 0;
  const rate = customRate && isValidRate(customRate, 10000, 35000) ? customRate : activeRates.USD_IDR;
  return Math.round(amountUsd * rate);
}

/* ========================================================
   CURRENCY FORMATTERS
   ======================================================== */

/**
 * Format an IDR amount with Indonesian thousand separators (.) and no decimals
 * Example: 250000 -> "Rp 250.000"
 */
export function formatIdr(amountIdr: number): string {
  const rounded = Math.round(amountIdr || 0);
  return `Rp ${rounded.toLocaleString('id-ID')}`;
}

/**
 * Format a USD amount as "$15.34"
 */
export function formatUsd(amountUsd: number): string {
  const val = Number(amountUsd || 0);
  return `$${val.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Format a CNY amount as "¥110.25"
 */
export function formatCny(amountCny: number): string {
  const val = Number(amountCny || 0);
  return `¥${val.toLocaleString('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Format a MYR amount as "RM 68.50"
 */
export function formatMyr(amountMyr: number): string {
  const val = Number(amountMyr || 0);
  return `RM ${val.toLocaleString('en-MY', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Universal Single Source of Truth Price Formatter:
 * Takes amountIdr and language code (or currency code) and returns identical formatted string!
 * - 'id' / 'idr' => "Rp 250.000"
 * - 'en' / 'usd' => "$13.64"
 * - 'zh' / 'cny' => "¥91.07"
 * - 'ms' / 'myr' => "RM 56.22"
 */
export function formatPriceByLanguage(
  amountIdr: number,
  languageOrCurrency?: string,
  customRates?: MultiCurrencyRates
): string {
  if (!amountIdr || isNaN(amountIdr)) return formatIdr(0);
  const target = (languageOrCurrency || 'id').toLowerCase();

  if (target === 'en' || target === 'usd') {
    const usd = convertIdrToUsd(amountIdr, customRates);
    return formatUsd(usd);
  }
  if (target === 'zh' || target === 'cny') {
    const cny = convertIdrToCny(amountIdr, customRates);
    return formatCny(cny);
  }
  if (target === 'ms' || target === 'myr') {
    const myr = convertIdrToMyr(amountIdr, customRates);
    return formatMyr(myr);
  }

  // Default to IDR
  return formatIdr(amountIdr);
}

/**
 * Convert USD to IDR and format as Rupiah string (backward compatibility)
 */
export function formatUsdAsIdr(amountUsd: number, customRate?: number): string {
  return formatIdr(convertUsdToIdr(amountUsd, customRate));
}

/**
 * Helper to get Currency Code, Symbol, and Label for any Language
 */
export function getCurrencyForLanguage(lang: string): {
  code: 'IDR' | 'USD' | 'CNY' | 'MYR';
  symbol: string;
  label: string;
} {
  switch (lang) {
    case 'en':
      return { code: 'USD', symbol: '$', label: 'USD ($)' };
    case 'zh':
      return { code: 'CNY', symbol: '¥', label: 'CNY (¥)' };
    case 'ms':
      return { code: 'MYR', symbol: 'RM', label: 'MYR (RM)' };
    case 'id':
    default:
      return { code: 'IDR', symbol: 'Rp', label: 'IDR (Rp)' };
  }
}

/**
 * React hook to subscribe to dynamic exchange rate updates across all components
 */
export function useExchangeRate() {
  const [ratesData, setRatesData] = useState<MultiCurrencyRates>(activeRates);

  useEffect(() => {
    const handleUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<MultiCurrencyRates>;
      if (customEvent.detail) {
        setRatesData(customEvent.detail);
      } else {
        setRatesData({ ...activeRates });
      }
    };

    window.addEventListener(EVENT_RATES_UPDATED, handleUpdate);

    // If rate is currently expired or using fallback, trigger fresh sync
    if (Date.now() > activeRates.expiresAt) {
      syncExchangeRate().then((fresh) => setRatesData(fresh));
    }

    return () => window.removeEventListener(EVENT_RATES_UPDATED, handleUpdate);
  }, []);

  return {
    rate: ratesData.USD_IDR,
    rates: ratesData,
    formattedRate: formatIdr(ratesData.USD_IDR),
    lastUpdated: ratesData.lastUpdated,
    source: ratesData.source,
    convertUsdToIdr: (usd: number) => convertUsdToIdr(usd, ratesData.USD_IDR),
    convertIdrToUsd: (idr: number) => convertIdrToUsd(idr, ratesData),
    convertIdrToCny: (idr: number) => convertIdrToCny(idr, ratesData),
    convertIdrToMyr: (idr: number) => convertIdrToMyr(idr, ratesData),
    formatIdr,
    formatUsd,
    formatCny,
    formatMyr,
    formatUsdAsIdr: (usd: number) => formatUsdAsIdr(usd, ratesData.USD_IDR),
    formatPriceByLanguage: (idr: number, lang?: string) =>
      formatPriceByLanguage(idr, lang, ratesData),
    getCurrencyForLanguage,
  };
}
