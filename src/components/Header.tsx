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
    <header className="sticky top-0 z-40 bg-[#09090D]/90 backdrop-blur-md border-b border-[rgba(255,122,0,0.20)] transition-colors">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-2 sm:gap-4">
          {/* Logo & Brand: buybitsofficial */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <button
              onClick={() => onSelectTab('HOME')}
              className="flex items-center gap-2 sm:gap-2.5 text-left group cursor-pointer"
            >
              {/* Emblem Box */}
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-[#FF7A00] to-[#A51D24] border border-[#FF9D24]/45 shadow-[0_0_14px_rgba(255,122,0,0.3)] flex items-center justify-center text-white transition-transform duration-150 group-hover:scale-105 p-1.5">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-full h-full text-white"
                >
                  <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-sm sm:text-lg font-black tracking-tight text-[#FFFFFF] leading-none font-display">
                  buybits<span className="text-[#FF7A00] font-black">official</span>
                </span>
                <span className="text-[8px] sm:text-[9px] font-bold text-[#A1A1AA] tracking-wider uppercase mt-0.5 font-space hidden xs:flex items-center gap-1">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#FF7A00]" />
                  <span>Dark Chakra Market</span>
                </span>
              </div>
            </button>
          </div>

          {/* Center Navigation Tabs: Home, Produk Akun, Store, Flash Sale, About */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-7 text-xs sm:text-[13px] font-bold text-[#A1A1AA] font-space">
            <button
              onClick={() => onSelectTab('HOME')}
              className={`relative py-2 transition-colors cursor-pointer ${
                activeTab === 'HOME'
                  ? 'text-[#FF7A00] font-black'
                  : 'text-[#A1A1AA] hover:text-[#FFFFFF]'
              }`}
            >
              <span>{t('nav.home')}</span>
              {activeTab === 'HOME' && (
                <span className="absolute bottom-0 inset-x-0 h-[2px] rounded-full bg-gradient-to-r from-[#FF7A00] to-[#FF9D24] shadow-[0_0_8px_#FF7A00]" />
              )}
            </button>

            <button
              onClick={() => onSelectTab('PRODUK AKUN')}
              className={`relative py-2 transition-colors cursor-pointer ${
                activeTab === 'PRODUK AKUN'
                  ? 'text-[#FF7A00] font-black'
                  : 'text-[#A1A1AA] hover:text-[#FFFFFF]'
              }`}
            >
              <span>{t('nav.account_products')}</span>
              {activeTab === 'PRODUK AKUN' && (
                <span className="absolute bottom-0 inset-x-0 h-[2px] rounded-full bg-gradient-to-r from-[#FF7A00] to-[#FF9D24] shadow-[0_0_8px_#FF7A00]" />
              )}
            </button>

            <button
              onClick={() => onSelectTab('MENU')}
              className={`relative py-2 transition-colors cursor-pointer ${
                activeTab === 'MENU'
                  ? 'text-[#FF7A00] font-black'
                  : 'text-[#A1A1AA] hover:text-[#FFFFFF]'
              }`}
            >
              <span>{t('nav.store')}</span>
              {activeTab === 'MENU' && (
                <span className="absolute bottom-0 inset-x-0 h-[2px] rounded-full bg-gradient-to-r from-[#FF7A00] to-[#FF9D24] shadow-[0_0_8px_#FF7A00]" />
              )}
            </button>

            <button
              onClick={() => onSelectTab('FLASH SALE')}
              className={`relative py-2 transition-colors flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'FLASH SALE'
                  ? 'text-[#FF7A00] font-black'
                  : 'text-[#A1A1AA] hover:text-[#FFFFFF]'
              }`}
            >
              <span>{t('nav.flash_sale')}</span>
              <span className="bg-[#A51D24] text-[#FFFFFF] border border-[#FF7A00]/40 text-[9px] font-black px-1.5 py-0.5 rounded leading-none">
                HOT
              </span>
              {activeTab === 'FLASH SALE' && (
                <span className="absolute bottom-0 inset-x-0 h-[2px] rounded-full bg-gradient-to-r from-[#FF7A00] to-[#FF9D24] shadow-[0_0_8px_#FF7A00]" />
              )}
            </button>

            <button
              onClick={() => onSelectTab('ABOUT')}
              className={`relative py-2 transition-colors cursor-pointer ${
                activeTab === 'ABOUT'
                  ? 'text-[#FF7A00] font-black'
                  : 'text-[#A1A1AA] hover:text-[#FFFFFF]'
              }`}
            >
              <span>{t('nav.about')}</span>
              {activeTab === 'ABOUT' && (
                <span className="absolute bottom-0 inset-x-0 h-[2px] rounded-full bg-gradient-to-r from-[#FF7A00] to-[#FF9D24] shadow-[0_0_8px_#FF7A00]" />
              )}
            </button>
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            {/* Header Language / Currency Dropdown Menu */}
            <div className="relative hidden sm:block" ref={langDropdownRef}>
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                id="header-currency-btn"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-white/15 hover:border-[#FF7A00] bg-[#17171D] text-xs font-black text-[#FFFFFF] transition-colors duration-150 cursor-pointer font-space"
                title={t('topbar.select_language')}
              >
                <Globe className="w-3.5 h-3.5 text-[#FF7A00]" />
                <span className="flex items-center gap-1">
                  <span>{headerLangMeta[language].flag} {headerLangMeta[language].short}</span>
                  <span className="text-[#A1A1AA]">({headerLangMeta[language].symbol})</span>
                </span>
                <ChevronDown className="w-3 h-3 text-[#A1A1AA]" />
              </button>

              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-[#17171D] rounded-xl shadow-[0_12px_32px_rgba(0,0,0,0.7)] border border-[rgba(255,122,0,0.30)] p-1.5 z-50 animate-in fade-in duration-100">
                  <div className="px-3 py-1.5 text-[10px] font-black uppercase text-[#A1A1AA] border-b border-white/10 font-space">
                    {t('topbar.select_language')}
                  </div>
                  {(['id', 'en', 'zh', 'ms'] as Language[]).map((langCode) => {
                    const meta = headerLangMeta[langCode];
                    return (
                      <button
                        key={langCode}
                        onClick={() => handleSelectLang(langCode)}
                        className={`w-full text-left px-3 py-2 text-xs rounded-lg flex items-center justify-between transition-colors mt-1 cursor-pointer font-space border ${
                          language === langCode
                            ? 'bg-gradient-to-r from-[#FF7A00] to-[#FF9D24] text-[#09090D] border-[#FF9D24] font-black'
                            : 'border-transparent text-[#A1A1AA] hover:bg-[#111116] hover:text-white'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span>{meta.flag}</span>
                          <div>
                            <div className="font-bold">{meta.label}</div>
                            <div className={`text-[10px] ${language === langCode ? 'text-[#09090D]/80' : 'text-[#A1A1AA]'}`}>{meta.sub}</div>
                          </div>
                        </div>
                        {language === langCode && <Check className="w-4 h-4 text-[#09090D] stroke-[3]" />}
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
              className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 rounded-xl border text-xs font-black transition-all duration-150 cursor-pointer font-space uppercase ${
                cartCount > 0
                  ? 'bg-[#17171D] border-[#FF7A00]/60 text-[#FF9D24] shadow-[0_0_12px_rgba(255,122,0,0.22)]'
                  : 'bg-[#17171D] border-white/15 hover:border-[#FF7A00] text-[#FFFFFF]'
              }`}
              title="Buka Keranjang"
            >
              <ShoppingCart className={`w-3.5 h-3.5 ${cartCount > 0 ? 'text-[#FF9D24]' : 'text-[#A1A1AA]'}`} />
              <span className="hidden xs:inline">{t('nav.cart')}</span>
              <span
                className={`text-[10px] font-black px-1.5 py-0.5 rounded min-w-[18px] sm:min-w-[20px] text-center leading-none ${
                  cartCount > 0
                    ? 'bg-gradient-to-r from-[#FF7A00] to-[#FF9D24] text-[#09090D]'
                    : 'bg-[#111116] text-[#A1A1AA] border border-white/10'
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
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#17171D] border border-white/15 hover:border-[#2AABEE] text-[#2AABEE] flex items-center justify-center transition-colors duration-150 cursor-pointer flex-shrink-0"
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
                  className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-[#17171D] border border-[rgba(255,122,0,0.3)] hover:border-[#FF7A00] text-[#FFFFFF] text-xs font-black transition-colors duration-150 cursor-pointer font-space"
                >
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-5 h-5 rounded-md object-cover border border-[#FF7A00]/40"
                  />
                  <span className="hidden sm:inline max-w-[80px] truncate">
                    {currentUser.name}
                  </span>
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-[#17171D] rounded-xl shadow-[0_12px_32px_rgba(0,0,0,0.75)] border border-[rgba(255,122,0,0.30)] p-2 z-50 animate-in fade-in duration-100 font-space">
                    <div className="p-3 border-b border-white/10">
                      <p className="text-xs font-black text-[#FFFFFF]">{currentUser.name}</p>
                      <p className="text-[11px] text-[#A1A1AA] truncate">{currentUser.email}</p>
                    </div>
                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        onOpenOrderLookup();
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-black text-[#FF9D24] hover:bg-[#111116] rounded-lg transition-colors mt-1 cursor-pointer"
                    >
                      {t('nav.my_orders')}
                    </button>
                    <a
                      href="https://t.me/buybitsofficial"
                      target="_blank"
                      rel="noreferrer"
                      className="w-full text-left px-3 py-2 text-xs font-black text-[#2AABEE] hover:bg-[#111116] rounded-lg transition-colors flex items-center gap-1.5"
                    >
                      <span>Support @buybitsofficial</span>
                    </a>
                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        onLogout();
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-black text-[#A1A1AA] hover:text-white hover:bg-[#111116] rounded-lg transition-colors cursor-pointer"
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
                className="chakra-btn-primary flex items-center gap-1 px-3 xs:px-4 py-1.5 xs:py-2 rounded-xl text-[11px] xs:text-xs font-black uppercase tracking-wider border border-[#FF9D24]/50 cursor-pointer font-space"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span className="hidden xs:inline">{t('nav.sign_in')}</span>
              </button>
            )}

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 sm:p-2 rounded-xl border border-white/15 hover:border-[#FF7A00] text-[#FFFFFF] bg-[#17171D] transition-colors cursor-pointer flex-shrink-0"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[rgba(255,122,0,0.20)] space-y-3 font-space bg-[#111116] -mx-3 px-3">
            {/* Mobile Language Switcher Card */}
            <div className="bg-[#17171D] p-3 rounded-xl flex items-center justify-between border border-white/10">
              <div className="flex items-center gap-1.5 text-xs font-black text-[#FFFFFF]">
                <Globe className="w-3.5 h-3.5 text-[#FF7A00]" />
                <span>Bahasa / Language:</span>
              </div>
              <div className="flex items-center gap-1 flex-wrap justify-end">
                {(['id', 'en', 'zh', 'ms'] as Language[]).map((langCode) => (
                  <button
                    key={langCode}
                    onClick={() => handleSelectLang(langCode)}
                    className={`px-2 py-1 rounded-md text-xs font-black transition-colors cursor-pointer border ${
                      language === langCode
                        ? 'bg-gradient-to-r from-[#FF7A00] to-[#FF9D24] text-[#09090D] border-[#FF9D24]'
                        : 'bg-[#111116] text-[#A1A1AA] border-white/10 hover:text-white'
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
                className={`px-4 py-2.5 rounded-xl text-xs font-black text-left border ${
                  activeTab === 'HOME'
                    ? 'bg-gradient-to-r from-[#FF7A00] to-[#FF9D24] text-[#09090D] border-[#FF9D24]'
                    : 'bg-[#17171D] text-[#FFFFFF] border-white/10'
                }`}
              >
                {t('nav.home')}
              </button>
              <button
                onClick={() => {
                  onSelectTab('PRODUK AKUN');
                  setMobileMenuOpen(false);
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-black text-left border ${
                  activeTab === 'PRODUK AKUN'
                    ? 'bg-gradient-to-r from-[#FF7A00] to-[#FF9D24] text-[#09090D] border-[#FF9D24]'
                    : 'bg-[#17171D] text-[#FFFFFF] border-white/10'
                }`}
              >
                <span>{t('nav.account_products')}</span>
              </button>
              <button
                onClick={() => {
                  onSelectTab('MENU');
                  setMobileMenuOpen(false);
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-black text-left border ${
                  activeTab === 'MENU'
                    ? 'bg-gradient-to-r from-[#FF7A00] to-[#FF9D24] text-[#09090D] border-[#FF9D24]'
                    : 'bg-[#17171D] text-[#FFFFFF] border-white/10'
                }`}
              >
                {t('nav.store')}
              </button>
              <button
                onClick={() => {
                  onSelectTab('FLASH SALE');
                  setMobileMenuOpen(false);
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-black text-left border flex items-center justify-between ${
                  activeTab === 'FLASH SALE'
                    ? 'bg-gradient-to-r from-[#FF7A00] to-[#FF9D24] text-[#09090D] border-[#FF9D24]'
                    : 'bg-[#17171D] text-[#FFFFFF] border-white/10'
                }`}
              >
                <span>{t('nav.flash_sale')}</span>
                <span className="bg-[#A51D24] text-white text-[9px] font-black px-1.5 py-0.5 rounded">
                  HOT
                </span>
              </button>
              <button
                onClick={() => {
                  onSelectTab('ABOUT');
                  setMobileMenuOpen(false);
                }}
                className={`col-span-2 px-4 py-2.5 rounded-xl text-xs font-black text-left border ${
                  activeTab === 'ABOUT'
                    ? 'bg-gradient-to-r from-[#FF7A00] to-[#FF9D24] text-[#09090D] border-[#FF9D24]'
                    : 'bg-[#17171D] text-[#FFFFFF] border-white/10'
                }`}
              >
                {t('nav.about')}
              </button>
            </div>

            <div className="flex flex-col gap-2 pt-2 border-t border-white/10">
              <a
                href="https://t.me/buybitsofficial"
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 bg-[#17171D] text-[#2AABEE] border border-[#2AABEE]/40 rounded-xl text-xs font-black flex items-center justify-center gap-2"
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
