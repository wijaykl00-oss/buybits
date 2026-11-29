import React, { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown, Check, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../i18n/translations';

interface TopBarProps {
  currencyMode: 'USD' | 'IDR';
  onSetCurrency: (curr: 'USD' | 'IDR') => void;
  onOpenOrderLookup?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  currencyMode,
  onSetCurrency,
  onOpenOrderLookup,
}) => {
  const { language, setLanguage, t } = useLanguage();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectLanguage = (lang: Language) => {
    setLanguage(lang);
    if (lang === 'id' && currencyMode !== 'IDR') {
      onSetCurrency('IDR');
    } else if (lang !== 'id' && currencyMode !== 'USD') {
      onSetCurrency('USD');
    }
    setDropdownOpen(false);
  };

  const languageMeta: Record<Language, { flag: string; short: string; label: string; subKey: string; activeLabel: string }> = {
    id: { flag: '🇮🇩', short: 'ID', label: 'Bahasa Indonesia', subKey: 'topbar.indonesian_sub', activeLabel: 'AKTIF' },
    en: { flag: '🇺🇸', short: 'EN', label: 'English', subKey: 'topbar.english_sub', activeLabel: 'ACTIVE' },
    zh: { flag: '🇨🇳', short: '中文', label: '简体中文', subKey: 'topbar.chinese_sub', activeLabel: '已启用' },
    ms: { flag: '🇲🇾', short: 'MS', label: 'Bahasa Melayu', subKey: 'topbar.malay_sub', activeLabel: 'AKTIF' },
  };
  const currentMeta = languageMeta[language];

  return (
    <div className="w-full bg-[#090D16] text-neutral-200 text-[11px] sm:text-xs border-b-2 border-neutral-900 z-50 select-none">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3">
        {/* Left Side: Guarantees & Notice */}
        <div className="flex items-center gap-2 sm:gap-4 truncate">
          <div className="flex items-center gap-1.5 text-neutral-100 font-bold font-space">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
            <span className="tracking-wide truncate">
              {t('topbar.trust_badge')}
            </span>
          </div>

          <span className="hidden md:inline text-neutral-700 font-black">|</span>

          <a
            href="https://t.me/buybitsofficial"
            target="_blank"
            rel="noreferrer"
            className="hidden lg:flex items-center gap-1.5 text-neutral-300 hover:text-[#2AABEE] font-medium transition-colors"
          >
            <Send className="w-3 h-3 text-[#2AABEE]" />
            <span>{t('topbar.telegram_support')}</span>
          </a>
        </div>

        {/* Right Side: Quick Action & Clickable Language Menu */}
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          {/* Quick Order Lookup shortcut */}
          {onOpenOrderLookup && (
            <button
              onClick={onOpenOrderLookup}
              className="hidden sm:inline-flex text-[11px] text-neutral-300 hover:text-white font-bold transition-colors cursor-pointer mr-1 font-space uppercase"
            >
              {t('topbar.track_order')}
            </button>
          )}

          {/* Quick Pill Toggle for 1-Click Fast Switch */}
          <div className="hidden md:flex items-center bg-black border-2 border-neutral-700 rounded-lg p-0.5 shadow-[2px_2px_0px_#000]">
            {(['id', 'en', 'zh', 'ms'] as Language[]).map((langCode) => (
              <button
                key={langCode}
                onClick={() => handleSelectLanguage(langCode)}
                className={`px-2 py-0.5 rounded-md text-[10px] font-black flex items-center gap-1 transition-all cursor-pointer font-space ${
                  language === langCode
                    ? 'bg-[#DC2626] text-white border border-[#991b1b] shadow-xs'
                    : 'text-neutral-400 hover:text-white'
                }`}
                title={languageMeta[langCode].label}
              >
                <span>{languageMeta[langCode].flag}</span>
                <span>{languageMeta[langCode].short}</span>
              </button>
            ))}
          </div>

          {/* Interactive Click Dropdown Menu at the Very Top */}
          <div className="relative" ref={dropdownRef}>
            <button
              id="top-language-menu-btn"
              onClick={() => setDropdownOpen((prev) => !prev)}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg bg-black hover:bg-neutral-900 border-2 border-neutral-700 text-white text-[11px] sm:text-xs font-black transition-all shadow-[2px_2px_0px_#000] hover:translate-x-px hover:translate-y-px hover:shadow-[1px_1px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none cursor-pointer focus:outline-none font-space"
              aria-label="Pilih Bahasa / Select Language"
              aria-expanded={dropdownOpen}
            >
              <Globe className="w-3.5 h-3.5 text-[#DC2626]" />
              <span className="flex items-center gap-1 font-bold">
                <span>{currentMeta.flag}</span>
                <span className="hidden sm:inline">{currentMeta.label}</span>
                <span className="sm:hidden">{currentMeta.short}</span>
              </span>
              <ChevronDown
                className={`w-3 h-3 text-neutral-400 transition-transform duration-150 ${
                  dropdownOpen ? 'rotate-180 text-[#DC2626]' : ''
                }`}
              />
            </button>

            {/* Dropdown Menu Container */}
            {dropdownOpen && (
              <div
                id="top-language-dropdown"
                className="absolute right-0 mt-2 w-60 sm:w-64 bg-[#090D16] border-2 border-neutral-700 rounded-xl shadow-[4px_4px_0px_#000000] p-1.5 z-50 animate-in fade-in duration-100"
              >
                <div className="px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-neutral-400 border-b-2 border-neutral-800 font-space">
                  {t('topbar.select_language')}
                </div>

                <div className="mt-1 space-y-1">
                  {(['id', 'en', 'zh', 'ms'] as Language[]).map((langCode) => {
                    const meta = languageMeta[langCode];
                    const isActive = language === langCode;
                    return (
                      <button
                        key={langCode}
                        onClick={() => handleSelectLanguage(langCode)}
                        className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between transition-all cursor-pointer font-space border-2 ${
                          isActive
                            ? 'bg-[#DC2626] border-[#DC2626] text-white font-black shadow-[2px_2px_0px_#000]'
                            : 'border-transparent text-neutral-300 hover:bg-neutral-800 hover:border-neutral-600 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="text-base">{meta.flag}</span>
                          <div>
                            <div className="text-xs font-black text-white flex items-center gap-1.5">
                              <span>{meta.label}</span>
                              {isActive && (
                                <span className="bg-white text-[#DC2626] text-[9px] font-black px-1.5 py-0.2 rounded-md">
                                  {meta.activeLabel}
                                </span>
                              )}
                            </div>
                            <div className="text-[10px] text-neutral-300">
                              {t(meta.subKey)}
                            </div>
                          </div>
                        </div>
                        {isActive && <Check className="w-4 h-4 text-white stroke-[3]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
