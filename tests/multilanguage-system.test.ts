import { ALL_PRODUCTS, FLASH_SALE_PRODUCTS } from '../src/data/products';
import { localizeProduct, translateCategoryLabel } from '../src/i18n/productTranslations';
import { translations, Language } from '../src/i18n/translations';

function runMultiLanguageSystemTest() {
  console.log('=== STARTING MULTI-LANGUAGE SYSTEM (i18n) TEST ===\n');

  const languages: Language[] = ['id', 'en', 'zh', 'ms'];
  const allProducts = [...ALL_PRODUCTS, ...FLASH_SALE_PRODUCTS];

  // 1. Check all supported languages in translations dictionary
  console.log('1. Verifying Core Translations Dictionary across 4 languages:');
  const requiredKeys = [
    'nav.home',
    'nav.account_products',
    'nav.store',
    'nav.flash_sale',
    'nav.about',
    'hero.shop_now',
    'hero.how_to_order',
    'flash.badge',
    'flash.title',
    'flash.batch1',
    'flash.batch2',
    'flash.next',
    'flash.live',
    'flash.time_remaining',
    'flash.hours',
    'flash.minutes',
    'flash.seconds',
    'product.best_seller',
    'product.flash_sale',
    'product.private_no_sharing',
    'product.sold_out',
    'product.ready_stock',
    'product.remaining',
    'product.buy_discount',
    'product.buy',
    'product.add_cart',
    'product.view_details',
    'home.customer_favorites_badge',
    'home.customer_favorites_title',
    'home.customer_favorites_subtitle',
    'home.view_all_products',
  ];

  requiredKeys.forEach((key) => {
    const entry = translations[key];
    if (!entry) {
      throw new Error(`Missing translation entry for key: ${key}`);
    }
    languages.forEach((lang) => {
      if (!entry[lang] || typeof entry[lang] !== 'string') {
        throw new Error(`Missing ${lang} translation for key: ${key}`);
      }
    });
  });
  console.log(`✓ All ${requiredKeys.length} core translation keys verified with valid entries across all 4 languages (id, en, zh, ms).\n`);

  // 2. Check Product Catalog Translations for 100% of products
  console.log('2. Verifying 100% Product Catalog Localization (39 products):');
  languages.forEach((lang) => {
    let count = 0;
    allProducts.forEach((p) => {
      const loc = localizeProduct(p, lang);
      if (!loc.name || !loc.description) {
        throw new Error(`Product ${p.id} has empty name or description in ${lang}`);
      }
      count++;
    });
    console.log(`✓ Language "${lang}": ${count}/${allProducts.length} products localized with complete names and descriptions.`);
  });
  console.log('');

  // 3. Check Category Labels across all 4 languages
  console.log('3. Verifying Category Translations:');
  const testCategories = ['ALL', 'AI ASSISTANT', 'DEVELOPER', 'AI IMAGE', 'HIBURAN', 'CLOUD STORAGE', 'KREATIF', 'ChatGPT', 'Claude', 'Gemini'];
  testCategories.forEach((cat) => {
    languages.forEach((lang) => {
      const translated = translateCategoryLabel(cat, lang);
      if (!translated) {
        throw new Error(`Category ${cat} translated to empty string in ${lang}`);
      }
    });
  });
  console.log(`✓ All categories properly translated across all 4 languages.\n`);

  console.log('=== MULTI-LANGUAGE SYSTEM TEST PASSED SUCCESSFULLY (100%) ===\n');
}

runMultiLanguageSystemTest();
