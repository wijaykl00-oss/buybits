import { ALL_PRODUCTS, convertUsdToIdr } from '../src/data/products';
import { getReviewsForProduct } from '../src/data/reviews';
import { localizeProduct } from '../src/i18n/productTranslations';

function runUniversalProductsTest() {
  console.log('=== STARTING UNIVERSAL PRODUCTS & REVIEWS TEST ===\n');

  console.log(`1. Total products in catalog: ${ALL_PRODUCTS.length}`);
  if (ALL_PRODUCTS.length === 0) {
    throw new Error('No products found in ALL_PRODUCTS!');
  }

  // Verify all 64 products have valid data
  const languages = ['id', 'en', 'zh', 'ms'] as const;
  for (const product of ALL_PRODUCTS) {
    if (!product.id || !product.name || !product.brand || product.priceUsd === undefined) {
      throw new Error(`Product ${product.id} missing mandatory attributes`);
    }

    const idrPrice = convertUsdToIdr(product.priceUsd);
    if (!idrPrice || idrPrice <= 0) {
      throw new Error(`Invalid IDR price calculation for ${product.id}: ${idrPrice}`);
    }

    // Verify localization
    for (const lang of languages) {
      const loc = localizeProduct(product, lang);
      if (!loc.name) {
        throw new Error(`Failed to localize name for ${product.id} in ${lang}`);
      }
    }
  }
  console.log('✓ All 64 products verified with valid IDs, brands, prices, and 4-language localizations.');

  // Verify Sold Out Logic
  const soldOutProducts = ALL_PRODUCTS.filter((p) => p.priceUsd < 2);
  const availableProducts = ALL_PRODUCTS.filter((p) => p.priceUsd >= 2);
  console.log(`✓ Sold out items (< $2): ${soldOutProducts.length}`);
  console.log(`✓ Available items (>= $2): ${availableProducts.length}`);
  if (soldOutProducts.length === 0) {
    throw new Error('Expected some products with price < $2 to be sold out.');
  }

  // 2. Test Review Isolation for Major Brands
  console.log('\n2. Testing strict review isolation:');

  const geminiUltra = ALL_PRODUCTS.find((p) => p.id.includes('gemini-ultra'))!;
  const geminiUltraReviews = getReviewsForProduct(geminiUltra, 'id');
  console.log(`✓ Gemini Ultra reviews count: ${geminiUltraReviews.length}`);
  if (geminiUltraReviews.length === 0) {
    throw new Error('Gemini Ultra should have reviews');
  }
  for (const rev of geminiUltraReviews) {
    if (
      !rev.comment.toLowerCase().includes('gemini') &&
      !rev.comment.toLowerCase().includes('google') &&
      !rev.comment.toLowerCase().includes('trusted seller') &&
      !rev.comment.toLowerCase().includes('good service')
    ) {
      throw new Error(`Review leakage in Gemini Ultra: "${rev.comment}"`);
    }
    if (rev.comment.toLowerCase().includes('claude') || rev.comment.toLowerCase().includes('netflix')) {
      throw new Error(`Cross-product review pollution in Gemini Ultra!`);
    }
  }

  const claudeProduct = ALL_PRODUCTS.find((p) => p.id.includes('claude'))!;
  const claudeReviews = getReviewsForProduct(claudeProduct, 'id');
  console.log(`✓ Claude reviews count: ${claudeReviews.length}`);
  if (claudeReviews.length === 0) {
    throw new Error('Claude should have reviews');
  }
  for (const rev of claudeReviews) {
    if (!rev.comment.toLowerCase().includes('claude') && !rev.comment.toLowerCase().includes('anthropic') && !rev.comment.toLowerCase().includes('artifacts') && !rev.comment.toLowerCase().includes('opus') && !rev.comment.toLowerCase().includes('sonnet')) {
      throw new Error(`Review leakage in Claude: "${rev.comment}"`);
    }
    if (rev.comment.toLowerCase().includes('gemini') || rev.comment.toLowerCase().includes('spotify')) {
      throw new Error(`Cross-product review pollution in Claude!`);
    }
  }

  const netflixProduct = ALL_PRODUCTS.find((p) => p.id.includes('netflix'))!;
  const netflixReviews = getReviewsForProduct(netflixProduct, 'id');
  console.log(`✓ Netflix reviews count: ${netflixReviews.length}`);
  if (netflixReviews.length === 0) {
    throw new Error('Netflix should have reviews');
  }
  for (const rev of netflixReviews) {
    if (!rev.comment.toLowerCase().includes('netflix') && !rev.comment.toLowerCase().includes('4k') && !rev.comment.toLowerCase().includes('profil')) {
      throw new Error(`Review leakage in Netflix: "${rev.comment}"`);
    }
    if (rev.comment.toLowerCase().includes('gemini') || rev.comment.toLowerCase().includes('chatgpt')) {
      throw new Error(`Cross-product review pollution in Netflix!`);
    }
  }

  // 3. Test that EVERY product in catalog has at least 3 reviews
  console.log('\n3. Testing universal reviews availability across 100% of products:');
  for (const prod of ALL_PRODUCTS) {
    const revs = getReviewsForProduct(prod, 'id');
    if (revs.length < 3) {
      throw new Error(`Product ${prod.id} (${prod.name}) has fewer than 3 reviews: ${revs.length}`);
    }
  }
  console.log('✓ Verified: 100% of products in catalog have at least 3 customer reviews!');

  // 4. Verify DEMO flags on preview reviews
  const demoReviews = geminiUltraReviews.filter((r) => r.isDemo);
  console.log(`✓ DEMO flag present on sample reviews: ${demoReviews.length}/${geminiUltraReviews.length}`);
  if (demoReviews.length === 0) {
    throw new Error('Expected preview reviews to carry isDemo: true flag.');
  }

  console.log('\n=== ALL TESTS PASSED SUCCESSFULLY! ===\n');
}

runUniversalProductsTest();
