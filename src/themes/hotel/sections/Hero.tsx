"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Heart, Star, Calendar, Users, ArrowRight } from 'lucide-react';

export default function Hero({ onOpenReservation }: { onOpenReservation?: () => void }) {
  return (
    <section className="relative min-h-[92vh] w-full flex items-center justify-center overflow-hidden bg-slate-950">
      {/* Background Image with Warm Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-45 scale-105 filter contrast-105"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1800&auto=format&fit=crop')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-slate-950/80" />
      
      <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto flex flex-col items-center pt-28 pb-16">
        
        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-medium mb-6 text-amber-300"
        >
          <div className="flex items-center text-amber-400 gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
            ))}
          </div>
          <span className="text-slate-200">|</span>
          <span>Evinizdeki Konfor & Güvenilir Hizmet</span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold leading-tight mb-6 text-slate-100"
        >
          Her Ziyaretinizde <br />
          <span className="text-amber-400 italic">Aynı Sıcaklık</span> ve Huzur
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl font-light text-slate-200/90 max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Merkezi konum, tertemiz ferah odalar, zengin açık büfe kahvaltı ve güler yüzlü personelimizle hem iş seyahatlerinizde hem ailenizle tatillerinizde ilk tercihiniz.
        </motion.p>
        
        {/* Quick Booking Action Bar */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full max-w-3xl bg-white/95 text-slate-900 rounded-2xl p-4 sm:p-5 shadow-2xl backdrop-blur-md border border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3 text-left w-full sm:w-auto px-2">
            <Calendar className="w-5 h-5 text-amber-600 shrink-0" />
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Tarih Aralığı</div>
              <div className="text-xs font-bold text-slate-800">Giriş - Çıkış Seçin</div>
            </div>
          </div>

          <div className="hidden sm:block h-8 w-px bg-slate-200" />

          <div className="flex items-center gap-3 text-left w-full sm:w-auto px-2">
            <Users className="w-5 h-5 text-amber-600 shrink-0" />
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Kişi Sayısı</div>
              <div className="text-xs font-bold text-slate-800">2 Yetişkin, Standart</div>
            </div>
          </div>

          <button 
            onClick={onOpenReservation}
            className="w-full sm:w-auto px-8 py-3.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold tracking-wider uppercase rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer shrink-0"
          >
            <span>Fiyatları Gör & Rezervasyon Yap</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Loyalty reassurance */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-6 mt-8 text-xs text-slate-300 font-medium"
        >
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>En İyi Fiyat Garantisi</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Heart className="w-4 h-4 text-rose-400" />
            <span>Sadık Misafirlere %15 İndirim</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-amber-400 font-bold">✓</span>
            <span>Ücretsiz İptal / Değişiklik</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
