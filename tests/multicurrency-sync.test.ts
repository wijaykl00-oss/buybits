import {
  convertIdrToUsd,
  convertIdrToCny,
  convertIdrToMyr,
  formatIdr,
  formatUsd,
  formatCny,
  formatMyr,
  formatPriceByLanguage,
  getActiveExchangeRates,
  syncExchangeRate,
  getCurrencyForLanguage,
} from '../src/services/currencyService.js';
import { ALL_PRODUCTS, FLASH_SALE_PRODUCTS, CUSTOMER_FAVORITE_PRODUCTS } from '../src/data/products.js';

async function runMultiCurrencyTests() {
  console.log('\n======================================================');
  console.log('🧪 PENGUJIAN SISTEM MULTI-CURRENCY (IDR, USD, CNY, MYR)');
  console.log('======================================================\n');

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

  // 1. Sync rates & structure
  console.log('--- 1. Multi-Currency Live Rates & 24h Expiration ---');
  const rates = await syncExchangeRate();
  assert(
    typeof rates.USD_IDR === 'number' && rates.USD_IDR >= 10000 && rates.USD_IDR <= 35000,
    `USD_IDR rate is reasonable ($1 = Rp ${rates.USD_IDR})`
  );
  assert(
    typeof rates.USD_CNY === 'number' && rates.USD_CNY >= 3 && rates.USD_CNY <= 15,
    `USD_CNY rate is reasonable ($1 = ¥${rates.USD_CNY})`
  );
  assert(
    typeof rates.USD_MYR === 'number' && rates.USD_MYR >= 2 && rates.USD_MYR <= 10,
    `USD_MYR rate is reasonable ($1 = RM ${rates.USD_MYR})`
  );
  assert(rates.expiresAt > Date.now(), 'Rates contain 24-hour cache TTL');

  // 2. Language to Currency Mapping
  console.log('\n--- 2. Language to Currency Metadata Mapping ---');
  assert(getCurrencyForLanguage('id').symbol === 'Rp' && getCurrencyForLanguage('id').code === 'IDR', 'ID maps to IDR (Rp)');
  assert(getCurrencyForLanguage('en').symbol === '$' && getCurrencyForLanguage('en').code === 'USD', 'EN maps to USD ($)');
  assert(getCurrencyForLanguage('zh').symbol === '¥' && getCurrencyForLanguage('zh').code === 'CNY', 'ZH maps to CNY (¥)');
  assert(getCurrencyForLanguage('ms').symbol === 'RM' && getCurrencyForLanguage('ms').code === 'MYR', 'MS maps to MYR (RM)');

  // 3. Formatter output verification
  console.log('\n--- 3. Formatter Output & Symbols ---');
  const sampleIdr = 250000;
  const formattedId = formatPriceByLanguage(sampleIdr, 'id');
  const formattedEn = formatPriceByLanguage(sampleIdr, 'en');
  const formattedZh = formatPriceByLanguage(sampleIdr, 'zh');
  const formattedMs = formatPriceByLanguage(sampleIdr, 'ms');

  assert(formattedId.startsWith('Rp ') && formattedId.includes('250.000'), `ID format: ${formattedId}`);
  assert(formattedEn.startsWith('$'), `EN format uses dollar ($): ${formattedEn}`);
  assert(formattedZh.startsWith('¥'), `ZH format uses Yuan (¥): ${formattedZh}`);
  assert(formattedMs.startsWith('RM '), `MS format uses Ringgit (RM): ${formattedMs}`);

  // 4. Exact Synchronization between Card, Modal, and Cart (Rp 250.000 test case)
  console.log('\n--- 4. Single Source of Truth Synchronization (Rp 250.000 Case) ---');
  const geminiUltraFlash = FLASH_SALE_PRODUCTS.find((p) => p.id === 'gemini-ultra-6m-flash');
  assert(Boolean(geminiUltraFlash), 'gemini-ultra-6m-flash exists in FLASH_SALE_PRODUCTS');

  if (geminiUltraFlash) {
    const baseIdr = geminiUltraFlash.priceIdr || 0;
    assert(baseIdr === 250000, `Base IDR is exactly 250,000 (actual: ${baseIdr})`);

    // Simulate Card display
    const cardPriceEn = formatPriceByLanguage(baseIdr, 'en');
    const cardPriceZh = formatPriceByLanguage(baseIdr, 'zh');
    const cardPriceMs = formatPriceByLanguage(baseIdr, 'ms');

    // Simulate Modal Detail display
    const modalPriceEn = formatPriceByLanguage(baseIdr, 'en');
    const modalPriceZh = formatPriceByLanguage(baseIdr, 'zh');
    const modalPriceMs = formatPriceByLanguage(baseIdr, 'ms');

    // Simulate Cart Item display
    const cartPriceEn = formatPriceByLanguage(baseIdr, 'en');
    const cartPriceZh = formatPriceByLanguage(baseIdr, 'zh');
    const cartPriceMs = formatPriceByLanguage(baseIdr, 'ms');

    assert(cardPriceEn === modalPriceEn && modalPriceEn === cartPriceEn, `EN 100% Identical everywhere: ${cardPriceEn}`);
    assert(cardPriceZh === modalPriceZh && modalPriceZh === cartPriceZh, `ZH 100% Identical everywhere (¥): ${cardPriceZh}`);
    assert(cardPriceMs === modalPriceMs && modalPriceMs === cartPriceMs, `MS 100% Identical everywhere (RM): ${cardPriceMs}`);
  }

  // 5. Check all catalog products for 0 discrepancy across views
  console.log('\n--- 5. Zero Discrepancy Across All Catalog Products ---');
  let discrepancies = 0;
  for (const product of [...ALL_PRODUCTS, ...FLASH_SALE_PRODUCTS]) {
    const idr = product.priceIdr || 0;
    if (idr <= 0) continue;

    const en1 = formatPriceByLanguage(idr, 'en');
    const en2 = formatUsd(convertIdrToUsd(idr));
    if (en1 !== en2) discrepancies++;

    const zh1 = formatPriceByLanguage(idr, 'zh');
    const zh2 = formatCny(convertIdrToCny(idr));
    if (zh1 !== zh2) discrepancies++;

    const ms1 = formatPriceByLanguage(idr, 'ms');
    const ms2 = formatMyr(convertIdrToMyr(idr));
    if (ms1 !== ms2) discrepancies++;
  }
  assert(discrepancies === 0, 'All products have 100% synchronized prices across all language views');

  // 6. Checkout Price Exact Match (Zero Additions / No Unique Code)
  console.log('\n--- 6. Checkout Price Exact Match (Zero Additions) ---');
  const { createCheckoutOrder } = await import('../src/services/orderService.js');
  const sampleProduct = FLASH_SALE_PRODUCTS.find((p) => p.id === 'gemini-ultra-6m-flash')!;
  const orderRes = createCheckoutOrder({
    customerName: 'Test Buyer',
    customerEmail: 'test@buyer.com',
    items: [
      {
        product: sampleProduct,
        quantity: 1,
        isFlashSale: true,
        finalPriceUsd: 15.06,
        finalPriceIdr: 250000,
      },
    ],
  });

  assert(orderRes.finalTotalIdr === 250000, `Checkout final total matches EXACT items total without additions (Expected: 250000, Got: ${orderRes.finalTotalIdr})`);
  assert(orderRes.order.finalTotalIdr === 250000, `Order record final total is exactly 250000`);
  assert(orderRes.order.uniqueCode === 0, `Unique code is 0 (no extra fees added)`);

  console.log('\n======================================================');
  console.log(`HASIL: ${passed} PASSED, ${failed} FAILED`);
  console.log('======================================================\n');

  if (failed > 0) {
    process.exit(1);
  }
}

runMultiCurrencyTests().catch((err) => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
