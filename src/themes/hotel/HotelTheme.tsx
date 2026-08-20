"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, BedDouble, Sparkles, UtensilsCrossed, Waves, Gift, Camera, MapPin, Phone, Calendar, MessageCircle, ChevronRight } from 'lucide-react';

import Hero from './sections/Hero';
import Story from './sections/Story';
import Features from './sections/Features';
import Rooms from './sections/Rooms';
import Amenities from './sections/Amenities';
import Dining from './sections/Dining';
import Spa from './sections/Spa';
import Experience from './sections/Experience';
import VideoSection from './sections/VideoSection';
import Gallery from './sections/Gallery';
import Promotions from './sections/Promotions';
import Testimonials from './sections/Testimonials';
import FAQ from './sections/FAQ';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import ReservationModal from './sections/ReservationModal';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import SplitEntrance from '@/components/SplitEntrance';

export default function HotelTheme({ clientData }: { clientData?: any }) {
  const { name = "SECRET HOTEL", themeConfig, features } = clientData || {};
  const { primaryColor = '#1E293B', accentColor = '#D97706' } = themeConfig || {};

  const [scrolled, setScrolled] = useState(false);
  const [showEntrance, setShowEntrance] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState<string>("Standart Konfor Oda");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenReservation = (preset?: string) => {
    if (preset) {
      setSelectedPreset(preset);
    }
    setIsReservationOpen(true);
  };

  const tokens = {
    '--primary': primaryColor,
    '--accent': accentColor,
    '--surface': '#F8FAFC',
    '--muted': '#64748B',
    '--border': 'rgba(30, 41, 59, 0.1)',
  } as React.CSSProperties;

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    
    setTimeout(() => {
      const element = document.getElementById(targetId);
      if (element) {
        const headerOffset = 75;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 150);
  };

  const navMenuItems = [
    { id: "rooms", label: "Odalarımız", tag: "Konfor", icon: BedDouble },
    { id: "features", label: "Ayrıcalıklar", tag: "Hizmetler", icon: Sparkles },
    { id: "dining", label: "Restoran & Kahvaltı", tag: "Gastronomi", icon: UtensilsCrossed },
    { id: "spa", label: "Spa & Hamam", tag: "Wellness", icon: Waves },
    { id: "promotions", label: "Sadakat Fırsatları", tag: "Avantajlar", icon: Gift },
    { id: "gallery", label: "Fotoğraf Galerisi", tag: "Görseller", icon: Camera },
    { id: "contact", label: "İletişim & Konum", tag: "Şişli", icon: MapPin },
  ];

  return (
    <div className="bg-[var(--surface)] text-[var(--primary)] font-sans antialiased overflow-x-hidden selection:bg-amber-600 selection:text-white relative" style={tokens}>
      
      {/* Split Screen Entrance Reveal Animation */}
      {showEntrance && (
        <SplitEntrance onComplete={() => setShowEntrance(false)} />
      )}

      {/* Navbar Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-4 sm:px-8 md:px-14 py-3 sm:py-4 transition-all duration-300 ${
          scrolled 
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 text-slate-900 shadow-sm' 
            : 'bg-slate-950/85 backdrop-blur-sm text-white border-b border-white/10'
        }`}
      >
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl overflow-hidden bg-white shadow-md border border-amber-500/40 p-0.5 flex items-center justify-center shrink-0">
            <img src="/logo.jpg" alt={name} className="w-full h-full object-contain" />
          </div>
          <div className="min-w-0">
            <div className="text-base sm:text-lg md:text-xl font-bold tracking-wider uppercase font-serif truncate">{name}</div>
            <div className="text-[8.5px] sm:text-[9px] text-amber-500 font-semibold tracking-widest uppercase truncate">Şişli, İstanbul • Konfor & Huzur</div>
          </div>
        </div>
        
        <nav className="hidden lg:flex space-x-8 text-xs font-semibold tracking-widest uppercase">
          {navMenuItems.map((item) => (
            <a 
              key={item.id}
              href={`#${item.id}`} 
              onClick={(e) => handleNavClick(e, item.id)}
              className="hover:text-amber-500 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Language Switcher */}
          <LanguageSwitcher scrolled={scrolled} />

          {/* Desktop Phone */}
          <a 
            href="tel:+905527361313" 
            className="hidden lg:inline-flex text-xs font-bold text-amber-500 hover:underline tracking-wider"
          >
            📞 0 552 736 13 13
          </a>

          {/* Desktop Fast Booking */}
          {(features?.hasBooking ?? true) && (
            <button 
              onClick={() => handleOpenReservation()}
              className="hidden lg:inline-flex px-5 py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase transition-all duration-300 bg-amber-600 hover:bg-amber-700 text-white shadow-md cursor-pointer shrink-0"
            >
              Hızlı Rezervasyon
            </button>
          )}

          {/* Mobile Hamburger Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center ${
              scrolled 
                ? 'bg-slate-100 text-slate-900 border-slate-200 hover:bg-slate-200' 
                : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
            }`}
            aria-label="Menüyü Aç/Kapat"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-amber-400" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </motion.header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed top-[57px] sm:top-[65px] left-0 right-0 z-40 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-b border-slate-800 text-white lg:hidden overflow-hidden shadow-2xl backdrop-blur-2xl"
          >
            <div className="px-5 py-5 space-y-3.5 max-h-[82vh] overflow-y-auto">
              
              {/* Menu Links */}
              <nav className="flex flex-col space-y-1.5 font-medium">
                {navMenuItems.map((item, idx) => {
                  const IconComp = item.icon;
                  return (
                    <a 
                      key={item.id}
                      href={`#${item.id}`} 
                      onClick={(e) => handleNavClick(e, item.id)}
                      className="group flex items-center justify-between p-3 rounded-xl bg-slate-900/60 hover:bg-slate-800/90 border border-slate-800 hover:border-amber-500/40 transition-all duration-200 cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-800 group-hover:bg-amber-500/20 text-slate-400 group-hover:text-amber-400 flex items-center justify-center transition-colors border border-slate-700/60 group-hover:border-amber-500/30">
                          <IconComp className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs sm:text-sm font-semibold tracking-wide text-slate-200 group-hover:text-white">
                            {item.label}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 group-hover:text-amber-400 transition-colors">
                          {item.tag}
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </a>
                  );
                })}
              </nav>

              {/* Action Buttons Section */}
              <div className="pt-3 border-t border-slate-800/80 space-y-2.5">
                {(features?.hasBooking ?? true) && (
                  <button 
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleOpenReservation();
                    }}
                    className="w-full py-3.5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-bold rounded-xl text-xs uppercase tracking-widest transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Hızlı Rezervasyon Yap</span>
                  </button>
                )}

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href="tel:+905527361313"
                    className="py-3 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-amber-400 text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-xs"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">0552 736 13 13</span>
                  </a>
                  <a
                    href="https://wa.me/905527361313?text=Merhaba,%20SECRET%20HOTEL%20hakkında%20bilgi%20ve%20rezervasyon%20almak%20istiyorum."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-3 rounded-xl bg-emerald-950/70 hover:bg-emerald-900/80 border border-emerald-500/40 text-emerald-400 text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-xs"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                <div className="flex items-center justify-center gap-1 text-[10.5px] text-slate-400 text-center pt-1 font-light">
                  <MapPin className="w-3 h-3 text-amber-500 shrink-0" />
                  <span>Ergenekon, Dolapdere Cd. No:104, Şişli/İstanbul</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <Hero onOpenReservation={() => handleOpenReservation()} />
        <Story />
        <Features />
        <Rooms onOpenReservation={handleOpenReservation} />
        <Amenities />
        <Dining />
        <Spa onOpenReservation={handleOpenReservation} />
        <Experience />
        <Promotions onOpenReservation={handleOpenReservation} />
        <VideoSection />
        <Gallery />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>

      <Footer name={name} />

      <ReservationModal 
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
        initialRoomType={selectedPreset}
        clientId={clientData?.id}
        primaryColor={(tokens as any)['--primary']}
        accentColor={(tokens as any)['--accent']}
      />

      {/* Floating WhatsApp Quick Action Button */}
      <motion.a
        href="https://wa.me/905527361313?text=Merhaba,%20SECRET%20HOTEL%20hakkında%20bilgi%20ve%20rezervasyon%20almak%20istiyorum."
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, duration: 0.4 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-40 bg-emerald-600 hover:bg-emerald-700 text-white p-3.5 rounded-full shadow-2xl flex items-center gap-2.5 group border-2 border-white/80 cursor-pointer"
        title="WhatsApp Destek & Rezervasyon"
      >
        <div className="w-6 h-6 flex items-center justify-center">
          <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.275.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.043.072.043.419-.101.824z" />
          </svg>
        </div>
        <span className="hidden sm:inline-block text-xs font-bold tracking-wider pr-1">
          WhatsApp Hattı
        </span>
      </motion.a>
    </div>
  );
}
