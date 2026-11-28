import React, { useState, useRef, useEffect } from 'react';
import {
  ShoppingCart,
  Zap,
  Search,
  User as UserIcon,
  Menu as MenuIcon,
  X,
  DollarSign,
  Globe,
  LogIn,
  Send,
  Check,
  ChevronDown,
} from 'lucide-react';
import { User } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../i18n/translations';

interface HeaderProps {
  activeTab: 'HOME' | 'PRODUK AKUN' | 'MENU' | 'FLASH SALE' | 'ABOUT';
  onSelectTab: (tab: 'HOME' | 'PRODUK AKUN' | 'MENU' | 'FLASH SALE' | 'ABOUT') => void;
  cartCount: number;
  onOpenCart: () => void;
  currentUser: User | null;
  onOpenAuthModal: () => void;
  onLogout: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  currencyMode: 'USD' | 'IDR';
  onToggleCurrency: () => void;
  onOpenOrderLookup: () => void;
  onOpenUploadProof: () => void;
  onOpenAdminDashboard: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  cartCount,
  onOpenCart,
  currentUser,
  onOpenAuthModal,
  onLogout,
  searchQuery,
  onSearchChange,
  currencyMode,
  onToggleCurrency,
  onOpenOrderLookup,
  onOpenUploadProof,
  onOpenAdminDashboard,
}) => {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(event.target as Node)) {
        setLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectLang = (lang: Language) => {
    setLanguage(lang);
    if (lang === 'id' && currencyMode !== 'IDR') {
      onToggleCurrency();
    } else if (lang !== 'id' && currencyMode !== 'USD') {
      onToggleCurrency();
    }
    setLangDropdownOpen(false);
  };

  const headerLangMeta: Record<Language, { flag: string; short: string; label: string; sub: string }> = {
    id: { flag: '🇮🇩', short: 'ID', label: 'Bahasa Indonesia', sub: 'IDR (Rp)' },
    en: { flag: '🇺🇸', short: 'EN', label: 'English', sub: 'USD ($)' },
    zh: { flag: '🇨🇳', short: '中文', label: '简体中文', sub: 'USD ($)' },
    ms: { flag: '🇲🇾', short: 'MS', label: 'Bahasa Melayu', sub: 'USD ($)' },
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F6F3EC]/95 backdrop-blur-md border-b border-[#E2DDD2] shadow-2xs transition-all">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-18 gap-2 sm:gap-4">
          {/* Logo & Brand: buybitsofficial with Red Star Icon */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <button
              onClick={() => onSelectTab('HOME')}
              className="flex items-center gap-2 sm:gap-2.5 text-left group cursor-pointer"
            >
              {/* Red Star Logo */}
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-gradient-to-br from-red-600 via-rose-600 to-red-700 flex items-center justify-center text-white shadow-md shadow-red-600/30 group-hover:scale-105 transition-transform p-1.5 sm:p-2">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-full h-full text-white"
                >
                  <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-sm sm:text-lg font-black tracking-tight text-neutral-900 leading-none font-display">
                  buybits<span className="text-red-600 font-black">official</span>
                </span>
                <span className="text-[8px] sm:text-[9px] font-bold text-neutral-500 tracking-wider uppercase mt-0.5 font-space hidden xs:block">
                  AI & Software Market
                </span>
              </div>
            </button>
          </div>

          {/* Center Navigation Tabs: Home, Produk Akun, Store, Flash Sale (HOT), About */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-8 text-xs sm:text-sm font-bold text-neutral-800 font-space">
            <button
              onClick={() => onSelectTab('HOME')}
              className={`relative py-1.5 transition-colors cursor-pointer ${
                activeTab === 'HOME'
                  ? 'text-red-600 font-black'
                  : 'text-neutral-700 hover:text-neutral-950'
              }`}
            >
              <span>{t('nav.home')}</span>
              {activeTab === 'HOME' && (
                <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-red-600 rounded-full" />
              )}
            </button>

            <button
              onClick={() => onSelectTab('PRODUK AKUN')}
              className={`relative py-1.5 transition-colors flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'PRODUK AKUN'
                  ? 'text-red-600 font-black'
                  : 'text-neutral-700 hover:text-neutral-950'
              }`}
            >
              <span>{t('nav.account_products')}</span>
              <span className="bg-cyan-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full shadow-xs leading-none">
                NEW
              </span>
              {activeTab === 'PRODUK AKUN' && (
                <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-red-600 rounded-full" />
              )}
            </button>

            <button
              onClick={() => onSelectTab('MENU')}
              className={`relative py-1.5 transition-colors cursor-pointer ${
                activeTab === 'MENU'
                  ? 'text-red-600 font-black'
                  : 'text-neutral-700 hover:text-neutral-950'
              }`}
            >
              <span>{t('nav.store')}</span>
              {activeTab === 'MENU' && (
                <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-red-600 rounded-full" />
              )}
            </button>

            <button
              onClick={() => onSelectTab('FLASH SALE')}
              className={`relative py-1.5 transition-colors flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'FLASH SALE'
                  ? 'text-red-600 font-black'
                  : 'text-neutral-700 hover:text-neutral-950'
              }`}
            >
              <span>{t('nav.flash_sale')}</span>
              <span className="bg-red-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full shadow-xs leading-none">
                HOT
              </span>
              {activeTab === 'FLASH SALE' && (
                <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-red-600 rounded-full" />
              )}
            </button>

            <button
              onClick={() => onSelectTab('ABOUT')}
              className={`relative py-1.5 transition-colors cursor-pointer ${
                activeTab === 'ABOUT'
                  ? 'text-red-600 font-black'
                  : 'text-neutral-700 hover:text-neutral-950'
              }`}
            >
              <span>{t('nav.about')}</span>
              {activeTab === 'ABOUT' && (
                <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-red-600 rounded-full" />
              )}
            </button>
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-3 flex-shrink-0">
            {/* Header Language / Currency Dropdown Menu */}
            <div className="relative hidden sm:block" ref={langDropdownRef}>
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                id="header-currency-btn"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-neutral-300 bg-white hover:bg-neutral-50 text-xs font-bold text-neutral-800 transition-colors shadow-2xs cursor-pointer"
                title={t('topbar.select_language')}
              >
                <Globe className="w-3.5 h-3.5 text-neutral-600" />
                <span className="flex items-center gap-1">
                  <span>{headerLangMeta[language].flag} {headerLangMeta[language].short}</span>
                  <span className="text-neutral-400">({currencyMode === 'USD' ? '$' : 'Rp'})</span>
                </span>
                <ChevronDown className="w-3 h-3 text-neutral-400" />
              </button>

              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-neutral-200 p-1.5 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="px-3 py-1.5 text-[10px] font-black uppercase text-neutral-400 border-b border-neutral-100 font-space">
                    {t('topbar.select_language')}
                  </div>
                  {(['id', 'en', 'zh', 'ms'] as Language[]).map((langCode) => {
                    const meta = headerLangMeta[langCode];
                    return (
                      <button
                        key={langCode}
                        onClick={() => handleSelectLang(langCode)}
                        className={`w-full text-left px-3 py-2 text-xs rounded-xl flex items-center justify-between transition-colors mt-1 cursor-pointer ${
                          language === langCode ? 'bg-red-50 text-red-600 font-bold' : 'text-neutral-700 hover:bg-neutral-50'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span>{meta.flag}</span>
                          <div>
                            <div>{meta.label}</div>
                            <div className="text-[10px] text-neutral-400">{meta.sub}</div>
                          </div>
                        </div>
                        {language === langCode && <Check className="w-4 h-4 text-red-600" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Cart Pill with Count Badge */}
            <button
              onClick={onOpenCart}
              id="header-cart-btn"
              className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 rounded-full border text-xs font-bold transition-all active:scale-95 shadow-2xs cursor-pointer ${
                cartCount > 0
                  ? 'border-red-400 bg-red-50/80 text-red-700 shadow-xs hover:bg-red-100/80'
                  : 'border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-900'
              }`}
              title="Buka Keranjang"
            >
              <ShoppingCart className={`w-3.5 h-3.5 ${cartCount > 0 ? 'text-red-600' : 'text-neutral-700'}`} />
              <span className="hidden xs:inline">{t('nav.cart')}</span>
              <span
                className={`text-white text-[10px] font-black px-1.5 py-0.5 rounded-full min-w-[18px] sm:min-w-[20px] text-center leading-none transition-transform ${
                  cartCount > 0 ? 'bg-red-600 shadow-xs scale-105' : 'bg-neutral-500'
                }`}
              >
                {cartCount}
              </span>
            </button>

            {/* Telegram Button linking to @buybitsofficial */}
            <a
              href="https://t.me/buybitsofficial"
              target="_blank"
              rel="noreferrer"
              id="header-telegram-btn"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#2AABEE] hover:bg-[#229ED9] text-white flex items-center justify-center shadow-sm hover:scale-105 transition-all cursor-pointer flex-shrink-0"
              title="Hubungi Admin Telegram @buybitsofficial"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 translate-x-[-1px] translate-y-[1px]"
              >
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
              </svg>
            </a>

            {/* User Login / Profile Button */}
            {currentUser ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-white border border-neutral-300 text-neutral-900 text-xs font-bold hover:bg-neutral-50 transition-colors cursor-pointer shadow-2xs"
                >
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-5 h-5 rounded-full object-cover border border-red-500"
                  />
                  <span className="hidden sm:inline max-w-[80px] truncate">
                    {currentUser.name}
                  </span>
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-neutral-200 p-2 z-50 animate-in fade-in slide-in-from-top-2">
                    <div className="p-3 border-b border-neutral-100">
                      <p className="text-xs font-bold text-neutral-900">{currentUser.name}</p>
                      <p className="text-[11px] text-neutral-500 truncate">{currentUser.email}</p>
                    </div>
                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        onOpenOrderLookup();
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50 rounded-xl transition-colors mt-1"
                    >
                      {t('nav.my_orders')}
                    </button>
                    <a
                      href="https://t.me/buybitsofficial"
                      target="_blank"
                      rel="noreferrer"
                      className="w-full text-left px-3 py-2 text-xs font-bold text-[#2AABEE] hover:bg-sky-50 rounded-xl transition-colors flex items-center gap-1.5"
                    >
                      <span>Support @buybitsofficial</span>
                    </a>
                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        onLogout();
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-semibold text-neutral-600 hover:bg-neutral-100 rounded-xl transition-colors"
                    >
                      {t('nav.logout')}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                id="btn-open-login"
                onClick={onOpenAuthModal}
                className="flex items-center gap-1 px-2.5 xs:px-4 py-1.5 xs:py-2 rounded-full bg-[#141414] hover:bg-black text-white text-[11px] xs:text-xs font-black uppercase tracking-wider transition-all shadow-sm cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5 text-red-400" />
                <span className="hidden xs:inline">{t('nav.sign_in')}</span>
              </button>
            )}

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 sm:p-2 rounded-xl text-neutral-700 hover:bg-neutral-200/60 cursor-pointer flex-shrink-0"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-neutral-300 space-y-3">
            {/* Mobile Language Switcher Card */}
            <div className="bg-neutral-200/70 p-2.5 rounded-2xl flex items-center justify-between border border-neutral-300">
              <div className="flex items-center gap-1.5 text-xs font-bold text-neutral-800">
                <Globe className="w-3.5 h-3.5 text-red-600" />
                <span>Bahasa / Language:</span>
              </div>
              <div className="flex items-center gap-1 flex-wrap justify-end">
                {(['id', 'en', 'zh', 'ms'] as Language[]).map((langCode) => (
                  <button
                    key={langCode}
                    onClick={() => handleSelectLang(langCode)}
                    className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      language === langCode ? 'bg-red-600 text-white shadow-xs' : 'bg-white text-neutral-700'
                    }`}
                  >
                    {headerLangMeta[langCode].flag} {headerLangMeta[langCode].short}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 font-space">
              <button
                onClick={() => {
                  onSelectTab('HOME');
                  setMobileMenuOpen(false);
                }}
                className="px-4 py-2.5 rounded-xl bg-white text-xs font-bold text-left border border-neutral-300"
              >
                {t('nav.home')}
              </button>
              <button
                onClick={() => {
                  onSelectTab('PRODUK AKUN');
                  setMobileMenuOpen(false);
                }}
                className="px-4 py-2.5 rounded-xl bg-white text-xs font-bold text-left border border-cyan-400 text-cyan-900 flex items-center justify-between"
              >
                <span>{t('nav.account_products')}</span>
                <span className="bg-cyan-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full">
                  NEW
                </span>
              </button>
              <button
                onClick={() => {
                  onSelectTab('MENU');
                  setMobileMenuOpen(false);
                }}
                className="px-4 py-2.5 rounded-xl bg-white text-xs font-bold text-left border border-neutral-300"
              >
                {t('nav.store')}
              </button>
              <button
                onClick={() => {
                  onSelectTab('FLASH SALE');
                  setMobileMenuOpen(false);
                }}
                className="px-4 py-2.5 rounded-xl bg-white text-xs font-bold text-left border border-neutral-300 flex items-center justify-between"
              >
                <span>{t('nav.flash_sale')}</span>
                <span className="bg-red-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full">
                  HOT
                </span>
              </button>
              <button
                onClick={() => {
                  onSelectTab('ABOUT');
                  setMobileMenuOpen(false);
                }}
                className="col-span-2 px-4 py-2.5 rounded-xl bg-white text-xs font-bold text-left border border-neutral-300"
              >
                {t('nav.about')}
              </button>
            </div>

            <div className="flex flex-col gap-2 pt-2 border-t border-neutral-300">
              <a
                href="https://t.me/buybitsofficial"
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 bg-[#2AABEE] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2"
              >
                <span>Chat Telegram @buybitsofficial</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
