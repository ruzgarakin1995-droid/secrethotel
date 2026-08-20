"use client";

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Script from 'next/script';

// Dil listesi ve bayrak kodları (flagcdn.com destekli)
const languages = [
  { code: 'tr', label: 'TR', name: 'Türkçe', flag: 'tr' },
  { code: 'en', label: 'EN', name: 'English', flag: 'gb' },
  { code: 'de', label: 'DE', name: 'Deutsch', flag: 'de' },
  { code: 'ru', label: 'RU', name: 'Русский', flag: 'ru' },
  { code: 'ar', label: 'AR', name: 'العربية', flag: 'sa' },
  { code: 'fr', label: 'FR', name: 'Français', flag: 'fr' },
];

declare global {
  interface Window {
    google?: any;
    googleTranslateElementInit?: () => void;
  }
}

export default function LanguageSwitcher({ scrolled }: { scrolled?: boolean }) {
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [activeLang, setActiveLang] = useState('tr');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Sayfa yüklendiğinde mevcut çeviri çerezini kontrol et
    const match = document.cookie.match(/googtrans=\/tr\/([a-z]{2})/);
    if (match && match[1]) {
      setActiveLang(match[1]);
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setLangDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLanguageChange = (lang: string) => {
    setActiveLang(lang);
    setLangDropdownOpen(false);
    
    // Google Translate dil çerezini ayarla
    document.cookie = `googtrans=/tr/${lang}; path=/; domain=${window.location.hostname}`;
    document.cookie = `googtrans=/tr/${lang}; path=/`; // Localhost desteği
    
    // Çevirinin aktif olması için sayfayı yenile
    window.location.reload();
  };

  const currentLangObj = languages.find(l => l.code === activeLang) || languages[0];

  return (
    <>
      <div className="relative z-50" ref={dropdownRef}>
        {/* Ana Buton */}
        <button 
          onClick={() => setLangDropdownOpen(!langDropdownOpen)}
          type="button"
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer shadow-xs ${
            scrolled 
              ? 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200 hover:border-amber-400' 
              : 'bg-white/10 hover:bg-white/20 text-white border-white/20 hover:border-amber-400'
          }`}
          title="Dil Seçimi / Select Language"
        >
          {/* Yuvarlak Bayrak */}
          <div className="w-4 h-4 rounded-full overflow-hidden border border-white/30 flex-shrink-0 shadow-xs">
            <img 
              src={`https://flagcdn.com/${currentLangObj.flag}.svg`} 
              alt={currentLangObj.label} 
              className="w-full h-full object-cover" 
            />
          </div>
          <span>{currentLangObj.label}</span>
          
          {/* Ok İkonu */}
          <svg className={`w-3 h-3 transition-transform duration-200 ${langDropdownOpen ? 'rotate-180 text-amber-500' : 'text-slate-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* Açılır Menü */}
        <AnimatePresence>
          {langDropdownOpen && (
            <motion.div 
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="absolute top-full right-0 mt-2 bg-slate-900/95 backdrop-blur-md rounded-2xl shadow-2xl border border-slate-700/80 overflow-hidden w-36 flex flex-col p-1.5 z-50 text-white"
            >
              {languages.map(l => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => handleLanguageChange(l.code)}
                  className={`px-3 py-2 text-xs font-semibold tracking-wider uppercase flex items-center gap-2.5 w-full text-left transition-all rounded-xl cursor-pointer ${
                    activeLang === l.code 
                      ? 'bg-amber-600 text-white font-bold shadow-xs' 
                      : 'text-slate-200 hover:bg-slate-800/80 hover:text-amber-400'
                  }`}
                >
                  <div className="w-4 h-4 rounded-full overflow-hidden flex-shrink-0 border border-white/20 shadow-xs">
                    <img src={`https://flagcdn.com/${l.flag}.svg`} alt={l.code} className="w-full h-full object-cover" />
                  </div>
                  <span>{l.name}</span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Google Translate Entegrasyon Kodları (Gizli) */}
      <div id="google_translate_element" style={{ display: 'none' }}></div>
      <style dangerouslySetInnerHTML={{__html: `
        /* Google Translate'in orijinal çirkin barını ve arayüzünü gizleyen CSS */
        body { top: 0 !important; }
        .skiptranslate, .goog-te-banner-frame { display: none !important; }
        .goog-tooltip { display: none !important; }
        .goog-tooltip:hover { display: none !important; }
        .goog-text-highlight { background-color: transparent !important; border: none !important; box-shadow: none !important; }
        #goog-gt-tt { display: none !important; }
        .VIpgJd-ZVi9od-ORHb-OEVmcb { display: none !important; }
      `}} />
      <Script 
        id="google-translate-script" 
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            function googleTranslateElementInit() {
              new window.google.translate.TranslateElement({
                pageLanguage: 'tr',
                includedLanguages: 'tr,en,de,ru,ar,fr',
                autoDisplay: false
              }, 'google_translate_element');
            }
          `
        }}
      />
      <Script 
        src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit" 
        strategy="afterInteractive" 
      />
    </>
  );
}
