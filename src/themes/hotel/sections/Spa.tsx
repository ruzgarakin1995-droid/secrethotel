"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CheckCircle2, Waves, Heart } from 'lucide-react';

export default function Spa({ onOpenReservation }: { onOpenReservation?: (preset?: string) => void }) {
  return (
    <section id="spa" className="py-20 md:py-32 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="order-2 lg:order-1 relative h-[450px] sm:h-[550px] w-full rounded-2xl overflow-hidden shadow-2xl border border-slate-700/80"
        >
          <img 
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1470&auto=format&fit=crop" 
            alt="Hamam ve Spa Alanı" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-6 sm:p-8">
            <div className="p-4 rounded-xl bg-slate-900/90 backdrop-blur-md border border-white/10 w-full">
              <div className="text-amber-400 font-bold text-xs uppercase tracking-wider mb-1">Misafirlere Özel</div>
              <div className="text-sm text-slate-200">Hamam ve sauna kullanımı otel misafirlerimize ücretsizdir.</div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="order-1 lg:order-2"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-amber-500/10 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4 border border-amber-500/20">
            Wellness & Dinlenme
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight text-slate-100">
            Günün Yorgunluğunu <br />
            <span className="text-amber-400">Huzurla</span> Geride Bırakın
          </h2>

          <p className="text-slate-300 text-base sm:text-lg font-light leading-relaxed mb-8">
            İster yoğun bir iş gününün ardından ister keyifli bir gezi sonrası; hijyenik hamamımızda ve ahşap saunamızda ter atabilir, uzman masaj terapistlerimizle bedeninizi ödüllendirebilirsiniz.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/80">
              <div className="font-bold text-sm text-slate-100 mb-1">Geleneksel Türk Hamamı</div>
              <div className="text-xs text-slate-400 font-light">Mermer göbek taşı & kese köpük</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/80">
              <div className="font-bold text-sm text-slate-100 mb-1">Doğal Ahşap Fin Saunası</div>
              <div className="text-xs text-slate-400 font-light">Toksin atımı ve kas gevşetme</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/80">
              <div className="font-bold text-sm text-slate-100 mb-1">Rahatlatıcı Masajlar</div>
              <div className="text-xs text-slate-400 font-light">Medikal & aromaterapi seansları</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/80">
              <div className="font-bold text-sm text-slate-100 mb-1">Hijyenik Dinlenme Odası</div>
              <div className="text-xs text-slate-400 font-light">Sıcak bitki çayı ikramı</div>
            </div>
          </div>

          <button 
            type="button"
            onClick={() => onOpenReservation?.("Spa & Hamam Rezervasyonu")}
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md cursor-pointer"
          >
            Detaylı Bilgi & Randevu
          </button>
        </motion.div>

      </div>
    </section>
  );
}
