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

  const headerLangMeta: Record<Language, { flag: string; short: string; label: string; sub: string; symbol: string }> = {
    id: { flag: '🇮🇩', short: 'ID', label: 'Bahasa Indonesia', sub: 'IDR (Rp)', symbol: 'Rp' },
    en: { flag: '🇬🇧', short: 'EN', label: 'English', sub: 'USD ($)', symbol: '$' },
    zh: { flag: '🇨🇳', short: '中文', label: '简体中文', sub: 'CNY (¥)', symbol: '¥' },
    ms: { flag: '🇲🇾', short: 'MS', label: 'Bahasa Melayu', sub: 'MYR (RM)', symbol: 'RM' },
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F5F2EA] border-b-2 border-[#090D16] transition-all">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-18 gap-2 sm:gap-4">
          {/* Logo & Brand: buybitsofficial with Neobrutalist Red Badge */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <button
              onClick={() => onSelectTab('HOME')}
              className="flex items-center gap-2 sm:gap-2.5 text-left group cursor-pointer"
            >
              {/* Red Star Logo Box */}
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#DC2626] border-2 border-[#090D16] shadow-[2px_2px_0px_#090D16] flex items-center justify-center text-white transition-all duration-150 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:shadow-[3px_3px_0px_#090D16] p-1.5 sm:p-2">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-full h-full text-white"
                >
                  <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-sm sm:text-lg font-black tracking-tight text-[#090D16] leading-none font-display">
                  buybits<span className="text-[#DC2626] font-black">official</span>
                </span>
                <span className="text-[8px] sm:text-[9px] font-black text-neutral-600 tracking-wider uppercase mt-0.5 font-space hidden xs:block">
                  AI & Software Market
                </span>
              </div>
            </button>
          </div>

          {/* Center Navigation Tabs: Home, Produk Akun, Store, Flash Sale, About */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-7 text-xs sm:text-sm font-black text-[#090D16] font-space uppercase">
            <button
              onClick={() => onSelectTab('HOME')}
              className={`relative py-1.5 transition-all cursor-pointer ${
                activeTab === 'HOME'
                  ? 'text-[#DC2626] border-b-2 border-[#DC2626]'
                  : 'text-[#090D16] hover:text-[#DC2626]'
              }`}
            >
              <span>{t('nav.home')}</span>
            </button>

            <button
              onClick={() => onSelectTab('PRODUK AKUN')}
              className={`relative py-1.5 transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'PRODUK AKUN'
                  ? 'text-[#DC2626] border-b-2 border-[#DC2626]'
                  : 'text-[#090D16] hover:text-[#DC2626]'
              }`}
            >
              <span>{t('nav.account_products')}</span>
              <span className="bg-[#090D16] text-white border border-[#090D16] text-[9px] font-black px-1.5 py-0.5 rounded shadow-[1px_1px_0px_#090D16] leading-none">
                NEW
              </span>
            </button>

            <button
              onClick={() => onSelectTab('MENU')}
              className={`relative py-1.5 transition-all cursor-pointer ${
                activeTab === 'MENU'
                  ? 'text-[#DC2626] border-b-2 border-[#DC2626]'
                  : 'text-[#090D16] hover:text-[#DC2626]'
              }`}
            >
              <span>{t('nav.store')}</span>
            </button>

            <button
              onClick={() => onSelectTab('FLASH SALE')}
              className={`relative py-1.5 transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'FLASH SALE'
                  ? 'text-[#DC2626] border-b-2 border-[#DC2626]'
                  : 'text-[#090D16] hover:text-[#DC2626]'
              }`}
            >
              <span>{t('nav.flash_sale')}</span>
              <span className="bg-[#DC2626] text-white border border-[#090D16] text-[9px] font-black px-1.5 py-0.5 rounded shadow-[1px_1px_0px_#090D16] leading-none">
                HOT
              </span>
            </button>

            <button
              onClick={() => onSelectTab('ABOUT')}
              className={`relative py-1.5 transition-all cursor-pointer ${
                activeTab === 'ABOUT'
                  ? 'text-[#DC2626] border-b-2 border-[#DC2626]'
                  : 'text-[#090D16] hover:text-[#DC2626]'
              }`}
            >
              <span>{t('nav.about')}</span>
            </button>
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 flex-shrink-0">
            {/* Header Language / Currency Dropdown Menu */}
            <div className="relative hidden sm:block" ref={langDropdownRef}>
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                id="header-currency-btn"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-2 border-[#090D16] bg-white hover:bg-neutral-50 text-xs font-black text-[#090D16] transition-all duration-150 shadow-[2px_2px_0px_#090D16] hover:-translate-x-px hover:-translate-y-px hover:shadow-[3px_3px_0px_#090D16] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none cursor-pointer font-space"
                title={t('topbar.select_language')}
              >
                <Globe className="w-3.5 h-3.5 text-[#DC2626]" />
                <span className="flex items-center gap-1">
                  <span>{headerLangMeta[language].flag} {headerLangMeta[language].short}</span>
                  <span className="text-neutral-500">({headerLangMeta[language].symbol})</span>
                </span>
                <ChevronDown className="w-3 h-3 text-neutral-600" />
              </button>

              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-[4px_4px_0px_#090D16] border-2 border-[#090D16] p-1.5 z-50 animate-in fade-in duration-100">
                  <div className="px-3 py-1.5 text-[10px] font-black uppercase text-neutral-500 border-b-2 border-neutral-200 font-space">
                    {t('topbar.select_language')}
                  </div>
                  {(['id', 'en', 'zh', 'ms'] as Language[]).map((langCode) => {
                    const meta = headerLangMeta[langCode];
                    return (
                      <button
                        key={langCode}
                        onClick={() => handleSelectLang(langCode)}
                        className={`w-full text-left px-3 py-2 text-xs rounded-lg flex items-center justify-between transition-all mt-1 cursor-pointer font-space border-2 ${
                          language === langCode
                            ? 'bg-[#DC2626] text-white border-[#DC2626] font-black shadow-[2px_2px_0px_#090D16]'
                            : 'border-transparent text-neutral-800 hover:bg-neutral-100 hover:border-neutral-300'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span>{meta.flag}</span>
                          <div>
                            <div className="font-bold">{meta.label}</div>
                            <div className={`text-[10px] ${language === langCode ? 'text-white/80' : 'text-neutral-500'}`}>{meta.sub}</div>
                          </div>
                        </div>
                        {language === langCode && <Check className="w-4 h-4 text-white stroke-[3]" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Cart Button with Count Badge */}
            <button
              onClick={onOpenCart}
              id="header-cart-btn"
              className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 rounded-lg border-2 border-[#090D16] text-xs font-black transition-all duration-150 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none shadow-[2px_2px_0px_#090D16] hover:-translate-x-px hover:-translate-y-px hover:shadow-[3px_3px_0px_#090D16] cursor-pointer font-space uppercase ${
                cartCount > 0
                  ? 'bg-red-100 text-[#DC2626]'
                  : 'bg-white text-[#090D16] hover:bg-neutral-50'
              }`}
              title="Buka Keranjang"
            >
              <ShoppingCart className={`w-3.5 h-3.5 ${cartCount > 0 ? 'text-[#DC2626]' : 'text-[#090D16]'}`} />
              <span className="hidden xs:inline">{t('nav.cart')}</span>
              <span
                className={`text-white text-[10px] font-black px-1.5 py-0.5 rounded min-w-[18px] sm:min-w-[20px] text-center leading-none border border-[#090D16] ${
                  cartCount > 0 ? 'bg-[#DC2626]' : 'bg-[#090D16]'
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
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#2AABEE] text-white flex items-center justify-center border-2 border-[#090D16] shadow-[2px_2px_0px_#090D16] hover:-translate-x-px hover:-translate-y-px hover:shadow-[3px_3px_0px_#090D16] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all duration-150 cursor-pointer flex-shrink-0"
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
                  className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-white border-2 border-[#090D16] text-[#090D16] text-xs font-black shadow-[2px_2px_0px_#090D16] hover:-translate-x-px hover:-translate-y-px hover:shadow-[3px_3px_0px_#090D16] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all duration-150 cursor-pointer font-space"
                >
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-5 h-5 rounded-md object-cover border border-[#090D16]"
                  />
                  <span className="hidden sm:inline max-w-[80px] truncate">
                    {currentUser.name}
                  </span>
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-[4px_4px_0px_#090D16] border-2 border-[#090D16] p-2 z-50 animate-in fade-in duration-100 font-space">
                    <div className="p-3 border-b-2 border-neutral-200">
                      <p className="text-xs font-black text-[#090D16]">{currentUser.name}</p>
                      <p className="text-[11px] text-neutral-500 truncate">{currentUser.email}</p>
                    </div>
                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        onOpenOrderLookup();
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-black text-[#DC2626] hover:bg-red-50 rounded-lg transition-colors mt-1 cursor-pointer"
                    >
                      {t('nav.my_orders')}
                    </button>
                    <a
                      href="https://t.me/buybitsofficial"
                      target="_blank"
                      rel="noreferrer"
                      className="w-full text-left px-3 py-2 text-xs font-black text-[#2AABEE] hover:bg-sky-50 rounded-lg transition-colors flex items-center gap-1.5"
                    >
                      <span>Support @buybitsofficial</span>
                    </a>
                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        onLogout();
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-black text-neutral-600 hover:bg-neutral-100 rounded-lg transition-colors cursor-pointer"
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
                className="flex items-center gap-1 px-2.5 xs:px-4 py-1.5 xs:py-2 rounded-lg bg-[#090D16] hover:bg-[#DC2626] text-white text-[11px] xs:text-xs font-black uppercase tracking-wider transition-all duration-150 border-2 border-[#090D16] shadow-[2px_2px_0px_#090D16] hover:border-[#090D16] hover:shadow-[3px_3px_0px_#090D16] hover:-translate-x-px hover:-translate-y-px active:translate-x-0.5 active:translate-y-0.5 active:shadow-none cursor-pointer font-space"
              >
                <LogIn className="w-3.5 h-3.5 text-yellow-300" />
                <span className="hidden xs:inline">{t('nav.sign_in')}</span>
              </button>
            )}

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 sm:p-2 rounded-lg border-2 border-[#090D16] text-[#090D16] bg-white hover:bg-neutral-100 shadow-[2px_2px_0px_#090D16] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all cursor-pointer flex-shrink-0"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t-2 border-[#090D16] space-y-3 font-space">
            {/* Mobile Language Switcher Card */}
            <div className="bg-white p-3 rounded-xl flex items-center justify-between border-2 border-[#090D16] shadow-[3px_3px_0px_#090D16]">
              <div className="flex items-center gap-1.5 text-xs font-black text-[#090D16]">
                <Globe className="w-3.5 h-3.5 text-[#DC2626]" />
                <span>Bahasa / Language:</span>
              </div>
              <div className="flex items-center gap-1 flex-wrap justify-end">
                {(['id', 'en', 'zh', 'ms'] as Language[]).map((langCode) => (
                  <button
                    key={langCode}
                    onClick={() => handleSelectLang(langCode)}
                    className={`px-2 py-1 rounded-md text-xs font-black transition-all cursor-pointer border-2 ${
                      language === langCode
                        ? 'bg-[#DC2626] text-white border-[#DC2626] shadow-[2px_2px_0px_#090D16]'
                        : 'bg-white text-neutral-800 border-neutral-300 hover:border-[#090D16]'
                    }`}
                  >
                    {headerLangMeta[langCode].flag} {headerLangMeta[langCode].short}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  onSelectTab('HOME');
                  setMobileMenuOpen(false);
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-black text-left border-2 border-[#090D16] shadow-[2px_2px_0px_#090D16] ${
                  activeTab === 'HOME' ? 'bg-[#DC2626] text-white' : 'bg-white text-[#090D16]'
                }`}
              >
                {t('nav.home')}
              </button>
              <button
                onClick={() => {
                  onSelectTab('PRODUK AKUN');
                  setMobileMenuOpen(false);
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-black text-left border-2 border-[#090D16] shadow-[2px_2px_0px_#090D16] flex items-center justify-between ${
                  activeTab === 'PRODUK AKUN' ? 'bg-[#DC2626] text-white' : 'bg-white text-[#090D16]'
                }`}
              >
                <span>{t('nav.account_products')}</span>
                <span className="bg-[#090D16] text-white text-[9px] font-black px-1.5 py-0.5 rounded border border-[#090D16]">
                  NEW
                </span>
              </button>
              <button
                onClick={() => {
                  onSelectTab('MENU');
                  setMobileMenuOpen(false);
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-black text-left border-2 border-[#090D16] shadow-[2px_2px_0px_#090D16] ${
                  activeTab === 'MENU' ? 'bg-[#DC2626] text-white' : 'bg-white text-[#090D16]'
                }`}
              >
                {t('nav.store')}
              </button>
              <button
                onClick={() => {
                  onSelectTab('FLASH SALE');
                  setMobileMenuOpen(false);
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-black text-left border-2 border-[#090D16] shadow-[2px_2px_0px_#090D16] flex items-center justify-between ${
                  activeTab === 'FLASH SALE' ? 'bg-[#DC2626] text-white' : 'bg-white text-[#090D16]'
                }`}
              >
                <span>{t('nav.flash_sale')}</span>
                <span className="bg-[#DC2626] text-white text-[9px] font-black px-1.5 py-0.5 rounded border border-[#090D16]">
                  HOT
                </span>
              </button>
              <button
                onClick={() => {
                  onSelectTab('ABOUT');
                  setMobileMenuOpen(false);
                }}
                className={`col-span-2 px-4 py-2.5 rounded-xl text-xs font-black text-left border-2 border-[#090D16] shadow-[2px_2px_0px_#090D16] ${
                  activeTab === 'ABOUT' ? 'bg-[#DC2626] text-white' : 'bg-white text-[#090D16]'
                }`}
              >
                {t('nav.about')}
              </button>
            </div>

            <div className="flex flex-col gap-2 pt-2 border-t-2 border-[#090D16]">
              <a
                href="https://t.me/buybitsofficial"
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 bg-[#2AABEE] text-white border-2 border-[#090D16] rounded-xl text-xs font-black shadow-[3px_3px_0px_#090D16] flex items-center justify-center gap-2"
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
