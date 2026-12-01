import React, { useState, useEffect, useCallback, useMemo, useRef, Suspense, lazy } from 'react';
import {
  Sparkles,
  Zap,
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowRight,
  ArrowUpRight,
  TrendingUp,
  MessageSquare,
  Star,
  Users,
  Send,
} from 'lucide-react';
import { Product, CartItem, User, Order, Review } from './types';
import { ALL_PRODUCTS, FLASH_SALE_PRODUCTS, CUSTOMER_FAVORITE_PRODUCTS, getFlashSaleCycleInfo } from './data/products';
import { convertUsdToIdr, convertIdrToUsd } from './services/currencyService';
import {
  clearPendingCheckoutDraft,
  getCheckoutModalOpenFlag,
  setCheckoutModalOpenFlag,
} from './services/orderService';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AnnouncementBar } from './components/AnnouncementBar';
import { FlashSaleSection } from './components/FlashSaleSection';
import { FlashSaleProductCard } from './components/FlashSaleProductCard';
import { ProductCard } from './components/ProductCard';
import { TopBar } from './components/TopBar';
import { TrustSection } from './components/TrustSection';
import { useLanguage } from './context/LanguageContext';
import { BlackoutDefense } from './security/BlackoutDefense';
import { AntiAiWatermark } from './security/AntiAiWatermark';
import { ImageShield } from './components/ImageShield';

const MenuView = lazy(() => import('./components/MenuView').then((m) => ({ default: m.MenuView })));
const ProdukAkunView = lazy(() =>
  import('./components/ProdukAkunView').then((m) => ({ default: m.ProdukAkunView }))
);
const AboutView = lazy(() => import('./components/AboutView').then((m) => ({ default: m.AboutView })));
const ProductDetailModal = lazy(() =>
  import('./components/ProductDetailModal').then((m) => ({ default: m.ProductDetailModal }))
);
const CartDrawer = lazy(() =>
  import('./components/CartDrawer').then((m) => ({ default: m.CartDrawer }))
);
const CheckoutModal = lazy(() =>
  import('./components/CheckoutModal').then((m) => ({ default: m.CheckoutModal }))
);
const OrderSuccessModal = lazy(() =>
  import('./components/OrderSuccessModal').then((m) => ({ default: m.OrderSuccessModal }))
);
const OrderLookupModal = lazy(() =>
  import('./components/OrderLookupModal').then((m) => ({ default: m.OrderLookupModal }))
);
const UploadProofModal = lazy(() =>
  import('./components/UploadProofModal').then((m) => ({ default: m.UploadProofModal }))
);
const AdminDashboardModal = lazy(() =>
  import('./components/AdminDashboardModal').then((m) => ({ default: m.AdminDashboardModal }))
);
const AdminDashboardPage = lazy(() =>
  import('./components/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage }))
);
const AuthModal = lazy(() =>
  import('./components/AuthModal').then((m) => ({ default: m.AuthModal }))
);

function StorefrontApp() {
  const { language, t } = useLanguage();
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('aistore_products_v10');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === ALL_PRODUCTS.length) {
          return parsed;
        }
      } catch {
        return ALL_PRODUCTS;
      }
    }
    return ALL_PRODUCTS;
  });

  const [activeTab, setActiveTab] = useState<'HOME' | 'PRODUK AKUN' | 'MENU' | 'FLASH SALE' | 'ABOUT'>('HOME');
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('aistore_cart');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return [];
      }
    }
    return [];
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('aistore_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return null;
      }
    }
    return null;
  });

  const [selectedQuickViewProduct, setSelectedQuickViewProduct] = useState<Product | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const saved = localStorage.getItem('aistore_cart');
      const parsed = saved ? JSON.parse(saved) : [];
      return getCheckoutModalOpenFlag() && Array.isArray(parsed) && parsed.length > 0;
    } catch {
      return false;
    }
  });
  const [isOrderLookupOpen, setIsOrderLookupOpen] = useState(false);
  const [isUploadProofOpen, setIsUploadProofOpen] = useState(false);
  const [proofTargetOrder, setProofTargetOrder] = useState<Order | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currencyMode, setCurrencyMode] = useState<'USD' | 'IDR'>('USD');
  const [cycleInfo] = useState(getFlashSaleCycleInfo());
  const hasMountedProductsRef = useRef(false);

  // Fetch live product catalog & stock from server
  const fetchLiveProducts = useCallback(async (signal?: AbortSignal) => {
    try {
      const res = await fetch('/api/products', signal ? { signal } : undefined);
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.products)) {
          setProducts(data.products);
        }
      }
    } catch (err: any) {
      if (err?.name === 'AbortError') return;
      // Fallback silently to client state
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchLiveProducts(controller.signal);
    return () => controller.abort();
  }, [fetchLiveProducts]);

  // Save cart to local storage & clear draft if cart becomes empty
  useEffect(() => {
    localStorage.setItem('aistore_cart', JSON.stringify(cartItems));
    if (cartItems.length === 0) {
      clearPendingCheckoutDraft();
    }
  }, [cartItems]);

  // Track open checkout state so mobile browser tab reloads return straight to payment screen
  useEffect(() => {
    setCheckoutModalOpenFlag(isCheckoutOpen);
  }, [isCheckoutOpen]);

  // Save user to local storage
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('aistore_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('aistore_user');
    }
  }, [currentUser]);

  // Save products when updated (skip redundant initial mount write)
  useEffect(() => {
    if (!hasMountedProductsRef.current) {
      hasMountedProductsRef.current = true;
      return;
    }
    localStorage.setItem('aistore_products_v10', JSON.stringify(products));
  }, [products]);

  // Flash sale rotation is now handled inside FlashSaleSection directly

  const getItemKey = useCallback(
    (p: Product) => (p.selectedTier ? `${p.id}-${p.selectedTier.label}` : p.id),
    []
  );

  const handleAddToCart = useCallback(
    (product: Product) => {
      if (product.availableStock === 0 || product.priceUsd < 0.1) return; // Prevent adding sold out products

      const catalogProduct =
        FLASH_SALE_PRODUCTS.find((p) => p.id === product.id) ||
        ALL_PRODUCTS.find((p) => p.id === product.id) ||
        product;

      const isFlashSale = !!catalogProduct.inFlashSaleBatch;
      const finalPriceIdr =
        product.selectedTier?.price ??
        (product.priceIdr ?? catalogProduct.priceIdr ?? convertUsdToIdr(product.priceUsd));
      const finalPriceUsd = convertIdrToUsd(finalPriceIdr);

      const productKey = getItemKey(product);

      setCartItems((prev) => {
        const existing = prev.find((item) => getItemKey(item.product) === productKey);
        if (existing) {
          return prev.map((item) =>
            getItemKey(item.product) === productKey
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
        return [
          ...prev,
          {
            product: { ...catalogProduct, ...product, priceIdr: finalPriceIdr },
            quantity: 1,
            isFlashSale,
            finalPriceUsd,
            finalPriceIdr,
            selectedTier: product.selectedTier,
          },
        ];
      });

      setIsCartOpen(true);
    },
    [getItemKey]
  );

  // Dedicated Product Detail Modal Handler
  const openProductDetail = useCallback((product: Product) => {
    setIsCheckoutOpen(false); // Strict separation: close checkout if open
    setSelectedQuickViewProduct(product);
  }, []);

  const closeProductDetail = useCallback(() => {
    setSelectedQuickViewProduct(null);
  }, []);

  // Dedicated Checkout Modal (Order & Delivery Information) Handler
  const handleBuyNow = useCallback(
    (product: Product) => {
      if (product.availableStock === 0 || product.priceUsd < 0.1) return; // SOLD OUT products cannot checkout!
      closeProductDetail(); // Ensure detail modal is closed before checkout opens

      const catalogProduct =
        FLASH_SALE_PRODUCTS.find((p) => p.id === product.id) ||
        ALL_PRODUCTS.find((p) => p.id === product.id) ||
        product;

      const isFlashSale = !!catalogProduct.inFlashSaleBatch;
      const finalPriceIdr =
        product.selectedTier?.price ??
        (product.priceIdr ?? catalogProduct.priceIdr ?? convertUsdToIdr(product.priceUsd));
      const finalPriceUsd = convertIdrToUsd(finalPriceIdr);

      setCartItems([
        {
          product: { ...catalogProduct, ...product, priceIdr: finalPriceIdr },
          quantity: 1,
          isFlashSale,
          finalPriceUsd,
          finalPriceIdr,
          selectedTier: product.selectedTier,
        },
      ]);

      setIsCheckoutOpen(true);
    },
    [closeProductDetail]
  );

  const closeCheckout = useCallback(() => {
    setIsCheckoutOpen(false);
  }, []);

  const handleRemoveFromCart = useCallback(
    (productId: string) => {
      setCartItems((prev) =>
        prev.filter((item) => getItemKey(item.product) !== productId && item.product.id !== productId)
      );
    },
    [getItemKey]
  );

  const handleUpdateQuantity = useCallback(
    (productId: string, quantity: number) => {
      if (quantity <= 0) {
        handleRemoveFromCart(productId);
        return;
      }
      setCartItems((prev) =>
        prev.map((item) =>
          getItemKey(item.product) === productId || item.product.id === productId
            ? { ...item, quantity }
            : item
        )
      );
    },
    [getItemKey, handleRemoveFromCart]
  );

  const handleAddReview = useCallback((productId: string, newReview: Review) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const updatedReviews = [newReview, ...p.reviews];
          const newAvgRating = Number(
            (
              updatedReviews.reduce((sum, r) => sum + r.rating, 0) /
              updatedReviews.length
            ).toFixed(1)
          );
          return {
            ...p,
            reviews: updatedReviews,
            rating: newAvgRating,
            soldCount: p.soldCount + 1,
          };
        }
        return p;
      })
    );

    setSelectedQuickViewProduct((prev) =>
      prev && prev.id === productId
        ? {
            ...prev,
            reviews: [newReview, ...prev.reviews],
            soldCount: prev.soldCount + 1,
          }
        : prev
    );
  }, []);

  const handleOrderSuccess = useCallback(
    (order: Order) => {
      setActiveOrder(order);
      setCartItems([]);
      clearPendingCheckoutDraft();
      setIsCheckoutOpen(false);
      fetchLiveProducts();
    },
    [fetchLiveProducts]
  );

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  // Top trending products for home showcase (Exactly 6 products matching user photo)
  const topTrendingProducts = CUSTOMER_FAVORITE_PRODUCTS;

  return (
    <>
      {/* 1. Blackout Total & Focus Loss Shield Overlay */}
      <BlackoutDefense securedContentSelector="#secured-content" />

      {/* 4. Dynamic Watermark Anti-AI & Anti-OCR (Diagonal Pattern) */}
      <AntiAiWatermark />

      {/* Primary Secured Container (Blackout Target) */}
      <div
        id="secured-content"
        className="min-h-screen flex flex-col bg-[#F5F0E6] paper-bg text-[#171717] selection:bg-[#F28C28] selection:text-white relative"
      >
        {/* Realistic Tactile Paper Fiber & Grain Overlay (GPU isolated to avoid scroll repaint) */}
        <div
          className="fixed inset-0 pointer-events-none z-30 opacity-[0.035] mix-blend-multiply"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paperNoise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23paperNoise)'/%3E%3C/svg%3E")`,
            willChange: 'transform',
            transform: 'translateZ(0)',
            contain: 'strict',
          }}
          aria-hidden="true"
        />
        {/* Top Bar with Clickable Language Menu at the Very Top */}
        <TopBar
          currencyMode={currencyMode}
          onSetCurrency={(curr) => setCurrencyMode(curr)}
          onOpenOrderLookup={() => setIsOrderLookupOpen(true)}
        />

      {/* Header with buybitsofficial branding, red star icon & Telegram button */}
      <Header
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        currentUser={currentUser}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onLogout={() => setCurrentUser(null)}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (q && activeTab !== 'MENU') {
            setActiveTab('MENU');
          }
        }}
        currencyMode={currencyMode}
        onToggleCurrency={() =>
          setCurrencyMode((prev) => (prev === 'USD' ? 'IDR' : 'USD'))
        }
        onOpenUploadProof={() => {
          setProofTargetOrder(null);
          setIsUploadProofOpen(true);
        }}
        onOpenOrderLookup={() => setIsOrderLookupOpen(true)}
        onOpenAdminDashboard={() => setIsAdminOpen(true)}
      />

      {/* MAIN VIEW CONTENT ACCORDING TO ACTIVE TAB */}
      <main className="flex-1">
        {/* 1. HOME VIEW */}
        {activeTab === 'HOME' && (
          <div>
            {/* HERO SECTION MATCHING REFERENCE DESIGN */}
            <HeroSection
              onShopNow={() => {
                setActiveTab('MENU');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onHowToOrder={() => {
                setActiveTab('ABOUT');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onSelectProduct={openProductDetail}
              products={products}
            />

            {/* MARQUEE TICKER BAR WITH RED ASTERISKS */}
            <AnnouncementBar />

            {/* FLASH SALE ROTATING SECTION */}
            <FlashSaleSection
              products={FLASH_SALE_PRODUCTS}
              onQuickView={openProductDetail}
              onBuyNow={handleBuyNow}
              onAddToCart={handleAddToCart}
              onViewAllFlashSale={() => {
                setActiveTab('FLASH SALE');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              currencyMode={currencyMode}
              compactMode={true}
            />

            {/* PILIHAN FAVORIT PELANGGAN KAMI */}
            <section className="py-10 sm:py-16 bg-[#F5F0E6] paper-bg text-[#171717] border-t-2 border-[#171717]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                  <div>
                    <div className="flex items-center gap-2 text-[#D9252A] text-xs font-black uppercase tracking-wider mb-1 font-space">
                      <Sparkles className="w-4 h-4 text-[#F28C28]" />
                      <span>{t('home.customer_favorites_badge')}</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-4xl font-black text-[#101321] uppercase tracking-tight">
                      {t('home.customer_favorites_title')}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#171717]/75 mt-1 font-medium">
                      {t('home.customer_favorites_subtitle')}
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setActiveTab('FLASH SALE');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#101321] hover:text-[#F28C28] transition-colors cursor-pointer font-space group"
                  >
                    <span className="underline underline-offset-4">{t('home.view_all_products')}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>

                {/* Customer Favorite Product Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {topTrendingProducts.map((product) => (
                    <FlashSaleProductCard
                      key={`favorite-${product.id}`}
                      product={product}
                      onQuickView={openProductDetail}
                      onBuyNow={handleBuyNow}
                      onAddToCart={handleAddToCart}
                      currencyMode={currencyMode}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* Comprehensive Trust & Service Quality Section */}
            <TrustSection />

            {/* Customer Testimonials Bar */}
            <section className="py-12 bg-[#F5F0E6] border-t-2 border-[#171717]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-xl mx-auto mb-8">
                  <span className="text-[10px] font-black text-[#171717] bg-[#83B88A]/35 px-3 py-1 rounded-full uppercase tracking-wider border-2 border-[#171717] font-space shadow-[2px_2px_0px_#171717]">
                    {t('home.reviews_badge')}
                  </span>
                  <h3 className="font-display text-xl sm:text-3xl font-black text-[#101321] uppercase tracking-tight mt-3">
                    {t('home.reviews_title')}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="bg-[#FFFDF8] rounded-2xl p-5 border-2 border-[#171717] shadow-[4px_4px_0px_#171717] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#F28C28] transition-all space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <ImageShield
                          src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80"
                          alt="Rian Pratama"
                          className="w-9 h-9 rounded-full border-2 border-[#171717]"
                          imgClassName="w-full h-full object-cover rounded-full"
                        />
                        <div>
                          <h4 className="text-xs font-black text-[#101321] font-display">
                            Rian Pratama
                          </h4>
                          <p className="text-[10px] text-[#171717]/65 font-space">
                            Jakarta • Verified Buyer
                          </p>
                        </div>
                      </div>
                      <div className="flex text-[#F28C28]">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-[#171717]/80 leading-relaxed font-medium">
                      {{
                        id: '"Claude Pro nya beneran private legal, batas prompt luas banget buat bantu skripsi coding machine learning saya. Hubungi Telegram @buybitsofficial juga langsung dibalas cepat!"',
                        en: '"Claude Pro is completely legal and private, the generous prompt limit helps immensely with my ML coding thesis. Telegram support @buybitsofficial replied immediately!"',
                        zh: '“Claude Pro 确实是正版独享，额度非常充足，对我做机器学习代码毕设帮助巨大。联系 Telegram @buybitsofficial 客服回复也非常快！”',
                        ms: '"Claude Pro memang peribadi & sah, had prompt sangat luas untuk bantu projek pengekodan ML saya. Sokongan Telegram @buybitsofficial pun terus balas pantas!"',
                      }[language]}
                    </p>
                  </div>

                  <div className="bg-[#FFFDF8] rounded-2xl p-5 border-2 border-[#171717] shadow-[4px_4px_0px_#171717] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#F28C28] transition-all space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <ImageShield
                          src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80"
                          alt="Fajar Nugroho"
                          className="w-9 h-9 rounded-full border-2 border-[#171717]"
                          imgClassName="w-full h-full object-cover rounded-full"
                        />
                        <div>
                          <h4 className="text-xs font-black text-[#101321] font-display">
                            Fajar Nugroho
                          </h4>
                          <p className="text-[10px] text-[#171717]/65 font-space">
                            Bandung • Verified Buyer
                          </p>
                        </div>
                      </div>
                      <div className="flex text-[#F28C28]">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-[#171717]/80 leading-relaxed font-medium">
                      {{
                        id: '"Cursor Pro & Claude Max nya mantul abis. Fitur tab completion jalan mulus, response time kencang dan gak pernah kena limit token. Hemat jutaan rupiah!"',
                        en: '"Cursor Pro & Claude Max are outstanding. Tab completion runs silky smooth, response times are blazing fast with no token limits. Saved thousands!"',
                        zh: '“Cursor Pro 和 Claude Max 太好用了！Tab 自动补全丝滑流畅，响应速度极快，几乎不触发限流，帮我省下了大笔订阅费！”',
                        ms: '"Cursor Pro & Claude Max sangat mantap! Tab completion berjalan lancar, masa tindak balas pantas dan tidak pernah terkena had token. Sangat jimat!"',
                      }[language]}
                    </p>
                  </div>

                  <div className="bg-[#FFFDF8] rounded-2xl p-5 border-2 border-[#171717] shadow-[4px_4px_0px_#171717] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#F28C28] transition-all space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <ImageShield
                          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80"
                          alt="Dewi Anggraini"
                          className="w-9 h-9 rounded-full border-2 border-[#171717]"
                          imgClassName="w-full h-full object-cover rounded-full"
                        />
                        <div>
                          <h4 className="text-xs font-black text-[#101321] font-display">
                            Dewi Anggraini
                          </h4>
                          <p className="text-[10px] text-[#171717]/65 font-space">
                            Surabaya • Verified Buyer
                          </p>
                        </div>
                      </div>
                      <div className="flex text-[#F28C28]">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-[#171717]/80 leading-relaxed font-medium">
                      {{
                        id: '"Sudah langganan ke-3 kali disini. Bayar QRIS langsung otomatis terverifikasi detik itu juga tanpa perlu konfirmasi manual ribet. Recommended seller!"',
                        en: '"My 3rd order here. Instant QRIS payment verification within seconds with zero manual hassle. Highly recommended seller!"',
                        zh: '“已经在这里回购第三次了。付款几秒内自动核验成功，完全不用手动联系确认。非常推荐的靠谱卖家！”',
                        ms: '"Sudah kali ke-3 melanggan di sini. Bayar QRIS terus disahkan automatik dalam beberapa saat tanpa perlu pengesahan manual. Penjual sangat disyorkan!"',
                      }[language]}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* 2. PRODUK AKUN VIEW */}
        {activeTab === 'PRODUK AKUN' && (
          <Suspense
            fallback={
              <div className="min-h-[60vh] flex items-center justify-center font-space text-xs font-black uppercase text-neutral-500">
                Memuat halaman...
              </div>
            }
          >
            <ProdukAkunView
              products={products}
              onQuickView={openProductDetail}
              onBuyNow={handleBuyNow}
              onAddToCart={handleAddToCart}
              currencyMode={currencyMode}
            />
          </Suspense>
        )}

        {/* 3. MENU CATALOG VIEW */}
        {activeTab === 'MENU' && (
          <Suspense
            fallback={
              <div className="min-h-[60vh] flex items-center justify-center font-space text-xs font-black uppercase text-neutral-500">
                Memuat katalog...
              </div>
            }
          >
            <MenuView
              products={products}
              onQuickView={openProductDetail}
              onBuyNow={handleBuyNow}
              onAddToCart={handleAddToCart}
              currencyMode={currencyMode}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
          </Suspense>
        )}

        {/* 4. FLASH SALE FULL VIEW */}
        {activeTab === 'FLASH SALE' && (
          <FlashSaleSection
            products={FLASH_SALE_PRODUCTS}
            onQuickView={openProductDetail}
            onBuyNow={handleBuyNow}
            onAddToCart={handleAddToCart}
            currencyMode={currencyMode}
            compactMode={false}
          />
        )}

        {/* 5. ABOUT VIEW */}
        {activeTab === 'ABOUT' && (
          <Suspense
            fallback={
              <div className="min-h-[60vh] flex items-center justify-center font-space text-xs font-black uppercase text-neutral-500">
                Memuat informasi...
              </div>
            }
          >
            <AboutView />
          </Suspense>
        )}
      </main>

      {/* FOOTER */}
      <footer className="bg-[#101321] text-[#FFFDF8] border-t-2 border-[#171717] pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-white/15">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#D9252A] border-2 border-[#171717] flex items-center justify-center text-white p-1.5 shadow-[2px_2px_0px_#F28C28]">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full text-white">
                    <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
                  </svg>
                </div>
                <span className="text-lg font-black tracking-tight font-display uppercase">
                  buybits<span className="text-[#F28C28]">official</span>
                </span>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed font-medium">
                {t('footer.description')}
              </p>
              <div className="pt-1">
                <a
                  href="https://t.me/buybitsofficial"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#2AABEE] text-white text-xs font-black uppercase tracking-wider border-2 border-[#171717] shadow-[3px_3px_0px_#171717] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all font-space"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Telegram: @buybitsofficial</span>
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-[#F28C28] mb-3 font-space">
                {t('footer.quick_menu')}
              </h4>
              <ul className="space-y-2 text-xs text-neutral-300 font-medium">
                <li>
                  <button
                    onClick={() => setActiveTab('HOME')}
                    className="hover:text-[#F28C28] transition-colors cursor-pointer"
                  >
                    {t('nav.home')}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActiveTab('PRODUK AKUN')}
                    className="hover:text-[#F28C28] transition-colors cursor-pointer text-[#F28C28] font-bold"
                  >
                    {t('nav.account_products')} (New)
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActiveTab('MENU')}
                    className="hover:text-[#F28C28] transition-colors cursor-pointer"
                  >
                    {t('nav.store')}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActiveTab('FLASH SALE')}
                    className="hover:text-[#F28C28] transition-colors cursor-pointer"
                  >
                    {t('nav.flash_sale')}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActiveTab('ABOUT')}
                    className="hover:text-[#F28C28] transition-colors cursor-pointer"
                  >
                    {t('nav.about')}
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-[#F28C28] mb-3 font-space">
                {t('footer.security_guarantee')}
              </h4>
              <ul className="space-y-2 text-xs text-neutral-300 font-medium">
                <li className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#83B88A]" />
                  <span>{t('footer.warranty_badge')}</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#F28C28]" />
                  <span>{t('footer.delivery_badge')}</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#83B88A]" />
                  <span>{t('footer.legal_badge')}</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#D9252A]" />
                  <span>Dynamic QRIS Standar Bank Indonesia</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-[#F28C28] mb-3 font-space">
                {{ id: 'Layanan Pelanggan & Support', en: 'Customer Care & Support', zh: '客户服务与支持', ms: 'Khidmat Pelanggan & Sokongan' }[language]}
              </h4>
              <p className="text-xs text-neutral-300 mb-3 font-medium">
                {{
                  id: 'Hubungi kami kapan saja untuk konsultasi atau klaim garansi.',
                  en: 'Contact us anytime for assistance or warranty replacement.',
                  zh: '如需咨询或申请质保换新，欢迎随时联系我们。',
                  ms: 'Hubungi kami bila-bila masa untuk bantuan atau tuntutan jaminan.',
                }[language]}
              </p>
              <div className="flex flex-col gap-2.5">
                <a
                  href="https://t.me/buybitsofficial"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F28C28] hover:bg-[#DF7918] text-white text-xs font-black uppercase tracking-wider border-2 border-[#171717] shadow-[3px_3px_0px_#171717] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all cursor-pointer font-space"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Telegram @buybitsofficial</span>
                </a>
                <button
                  onClick={() => setIsOrderLookupOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-[#FFFDF8] text-xs font-black uppercase tracking-wider border-2 border-white/25 hover:border-[#F28C28] transition-colors cursor-pointer font-space"
                >
                  <span>{{ id: 'Cek Status Pesanan', en: 'Check Order Status', zh: '查询订单状态', ms: 'Semak Status Pesanan' }[language]}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-400 gap-3 font-space">
            <p>© {new Date().getFullYear()} buybitsofficial. {t('footer.copyright')}</p>
            <p>
              Telegram: @buybitsofficial • Dynamic QRIS Bank Indonesia
            </p>
          </div>
        </div>
      </footer>
      </div>

      {/* POPUP MODALS (LAZY-LOADED & VIEWPORT FIXED CENTERING VIA PORTAL) */}
      {/* 1. Product Detail Modal */}
      {selectedQuickViewProduct && (
        <Suspense fallback={null}>
          <ProductDetailModal
            product={selectedQuickViewProduct}
            isOpen={!!selectedQuickViewProduct}
            onClose={closeProductDetail}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            currentUser={currentUser}
            onOpenAuthModal={() => setIsAuthModalOpen(true)}
            onAddReview={handleAddReview}
            currencyMode={currencyMode}
            isFlashSaleActive={
              selectedQuickViewProduct?.inFlashSaleBatch === cycleInfo.currentBatch
            }
          />
        </Suspense>
      )}

      {/* 2. Cart Drawer */}
      {isCartOpen && (
        <Suspense fallback={null}>
          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            items={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveFromCart}
            onProceedToCheckout={() => {
              setIsCartOpen(false);
              setIsCheckoutOpen(true);
            }}
            currencyMode={currencyMode}
          />
        </Suspense>
      )}

      {/* 3. Checkout Modal with Dynamic QRIS Real-time IDR Conversion */}
      {isCheckoutOpen && (
        <Suspense fallback={null}>
          <CheckoutModal
            isOpen={isCheckoutOpen}
            onClose={closeCheckout}
            items={cartItems}
            currentUser={currentUser}
            onOrderSuccess={handleOrderSuccess}
          />
        </Suspense>
      )}

      {/* 4. Order Success & Credentials Delivery Modal with Telegram Redirection */}
      {activeOrder && (
        <Suspense fallback={null}>
          <OrderSuccessModal
            order={activeOrder}
            isOpen={!!activeOrder}
            onClose={() => setActiveOrder(null)}
          />
        </Suspense>
      )}

      {/* 5. Customer Self-Service Order Lookup Modal */}
      {isOrderLookupOpen && (
        <Suspense fallback={null}>
          <OrderLookupModal
            isOpen={isOrderLookupOpen}
            onClose={() => setIsOrderLookupOpen(false)}
            onOpenUploadProof={(order) => {
              setIsOrderLookupOpen(false);
              setProofTargetOrder(order);
              setIsUploadProofOpen(true);
            }}
          />
        </Suspense>
      )}

      {/* 5b. Dedicated Payment Proof Upload Modal */}
      {isUploadProofOpen && (
        <Suspense fallback={null}>
          <UploadProofModal
            isOpen={isUploadProofOpen}
            initialOrder={proofTargetOrder}
            onClose={() => {
              setIsUploadProofOpen(false);
              setProofTargetOrder(null);
            }}
            onProofSubmitted={(fulfilledOrder) => {
              setIsUploadProofOpen(false);
              setProofTargetOrder(null);
              handleOrderSuccess(fulfilledOrder);
            }}
          />
        </Suspense>
      )}

      {/* 6. Admin Control Panel & Inventory Modal */}
      {isAdminOpen && (
        <Suspense fallback={null}>
          <AdminDashboardModal
            isOpen={isAdminOpen}
            onClose={() => setIsAdminOpen(false)}
          />
        </Suspense>
      )}

      {/* 7. User Auth (Login/Register) Modal */}
      {isAuthModalOpen && (
        <Suspense fallback={null}>
          <AuthModal
            isOpen={isAuthModalOpen}
            onClose={() => setIsAuthModalOpen(false)}
            onLoginSuccess={(user) => setCurrentUser(user)}
          />
        </Suspense>
      )}
    </>
  );
}

export default function App() {
  const isAdminRoute =
    typeof window !== 'undefined' &&
    window.location.pathname.replace(/\/+$/, '') === '/admin';

  if (isAdminRoute) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center p-6 font-space">
            <p className="text-sm font-black uppercase text-[#090D16]">
              Memuat Buybits Admin...
            </p>
          </div>
        }
      >
        <AdminDashboardPage />
      </Suspense>
    );
  }

  return <StorefrontApp />;
}
