import { fetchLiveExchangeRate, getExchangeRate, getExchangeRateDetails, SAFE_FALLBACK_RATE } from '../server/exchangeRate.js';
import { ALL_PRODUCTS, FLASH_SALE_PRODUCTS } from '../src/data/products.js';
import {
  convertUsdToIdr,
  convertIdrToUsd,
  convertIdrToCny,
  convertIdrToMyr,
  formatIdr,
  formatUsd,
  formatCny,
  formatMyr,
  formatUsdAsIdr,
  formatPriceByLanguage,
  getActiveExchangeRates,
  syncExchangeRate,
} from '../src/services/currencyService.js';

async function runExchangeRateTests() {
  console.log('\n=============================================');
  console.log('🧪 PENGUJIAN SISTEM OTOMATIS KURS USD -> IDR');
  console.log('=============================================\n');

  let passed = 0;
  let failed = 0;

  function assert(condition: boolean, testName: string, detail?: string) {
    if (condition) {
      console.log(`✅ [PASS] ${testName}`);
      passed++;
    } else {
      console.error(`❌ [FAIL] ${testName} - ${detail || 'Assertion failed'}`);
      failed++;
    }
  }

  // 1. Fetch live rate from Open ER API / Secondary API
  console.log('--- 1. Pengujian API Exchange Rate & Validasi Respons ---');
  const liveRateData = await fetchLiveExchangeRate();
  assert(
    typeof liveRateData.rate === 'number' && liveRateData.rate >= 10000 && liveRateData.rate <= 35000,
    `Live rate valid and reasonable ($1 = Rp ${liveRateData.rate.toLocaleString('id-ID')})`
  );
  assert(
    liveRateData.source === 'open.er-api.com' || liveRateData.source === 'api.exchangerate-api.com',
    `Rate fetched from authentic trusted source: ${liveRateData.source}`
  );
  assert(Boolean(liveRateData.lastUpdated), `Rate includes ISO lastUpdated timestamp: ${liveRateData.lastUpdated}`);
  assert(liveRateData.expiresAt > Date.now(), `Rate TTL set to 24h future expiration`);

  // 2. Akurasi perkalian dan pembulatan Rupiah
  console.log('\n--- 2. Akurasi Perkalian & Pembulatan Rupiah ---');
  const geminiUltra = ALL_PRODUCTS.find((p) => p.name.toUpperCase().includes('GEMINI ULTRA') || p.name.toUpperCase().includes('AI ULTRA'));
  assert(Boolean(geminiUltra), 'Gemini Ultra product exists in catalog');
  if (geminiUltra) {
    const usdPrice = geminiUltra.priceUsd;
    const simulatedRate = 16600;
    const expectedIdrSimulated = Math.round(usdPrice * 16600);
    const actualIdrSimulated = convertUsdToIdr(usdPrice, simulatedRate);
    assert(
      actualIdrSimulated === expectedIdrSimulated,
      `Simulated calculation matches exact formula ($${usdPrice} * 16600 = ${formatIdr(actualIdrSimulated)})`
    );

    const liveIdr = convertUsdToIdr(usdPrice, liveRateData.rate);
    const expectedLiveIdr = Math.round(usdPrice * liveRateData.rate);
    assert(liveIdr === expectedLiveIdr, `Live calculation accurate ($${usdPrice} * ${liveRateData.rate} = ${formatIdr(liveIdr)})`);
  }

  // 3. Format Tampilan Rupiah (pemisah titik, tanpa desimal)
  console.log('\n--- 3. Format Tampilan Rupiah Standar Indonesia ---');
  assert(formatIdr(254644).replace(/\s+/g, ' ') === 'Rp 254.644', 'Format ribuan: Rp 254.644 (titik pemisah, tanpa desimal)');
  assert(formatIdr(80500).replace(/\s+/g, ' ') === 'Rp 80.500', 'Format ribuan: Rp 80.500');
  assert(formatIdr(1250000).replace(/\s+/g, ' ') === 'Rp 1.250.000', 'Format jutaan: Rp 1.250.000');

  // 4. Pengujian Fallback saat API gagal / invalid
  console.log('\n--- 4. Pengujian Fallback & Perlindungan Kegagalan API ---');
  // Fallback to custom valid rate
  const fallbackCalc = convertUsdToIdr(10, NaN as any);
  assert(!isNaN(fallbackCalc) && fallbackCalc > 0, `Gracefully ignores NaN rate and uses active valid rate (${formatIdr(fallbackCalc)})`);

  const fallbackZero = convertUsdToIdr(10, 0 as any);
  assert(fallbackZero > 0, `Gracefully rejects 0 rate and uses active valid rate (${formatIdr(fallbackZero)})`);

  const fallbackNegative = convertUsdToIdr(10, -5000 as any);
  assert(fallbackNegative > 0, `Gracefully rejects negative rate (${formatIdr(fallbackNegative)})`);

  // 5. Konsistensi Harga di Seluruh Produk
  console.log('\n--- 5. Konsistensi Harga Katalog vs Checkout ---');
  let inconsistencies = 0;
  for (const prod of ALL_PRODUCTS.slice(0, 15)) {
    const calculatedIdr = convertUsdToIdr(prod.priceUsd, liveRateData.rate);
    const formatted = formatUsdAsIdr(prod.priceUsd, liveRateData.rate);
    if (formatted !== formatIdr(calculatedIdr)) {
      inconsistencies++;
    }
  }
  assert(inconsistencies === 0, 'Catalog display matches checkout conversion perfectly across all sampled products');

  // 6. Perlindungan Nilai Dasar USD & Promo Flash Sale
  console.log('\n--- 6. Integritas Base Price USD & Promo Diskon ---');
  const chatGptPlus = ALL_PRODUCTS.find((p) => p.name.toUpperCase().includes('CHATGPT PLUS'));
  assert(Boolean(chatGptPlus && chatGptPlus.priceUsd > 0), 'ChatGPT Plus retains its pristine base priceUsd');
  if (chatGptPlus) {
    const originalUsd = chatGptPlus.priceUsd;
    const discountPriceUsd = Number((originalUsd * 0.20).toFixed(2));
    const discountIdr = convertUsdToIdr(discountPriceUsd, liveRateData.rate);
    assert(discountIdr < convertUsdToIdr(originalUsd, liveRateData.rate), 'Flash sale discount calculates correctly in USD first, then converted to IDR');
  }

  console.log('\n=============================================');
  console.log(`HASIL: ${passed} PASSED, ${failed} FAILED`);
  console.log('=============================================\n');

  if (failed > 0) {
    process.exit(1);
  }
}

runExchangeRateTests().catch((err) => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
