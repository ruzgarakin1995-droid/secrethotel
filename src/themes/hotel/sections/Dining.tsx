"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Utensils, Coffee, Clock, Heart } from 'lucide-react';

export default function Dining() {
  return (
    <section id="dining" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-amber-100/80 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
            Restoran & Cafe
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4">
            Taze Malzemeler, Anne Eli Değmiş Lezzetler
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-light">
            Güne zengin bir kahvaltıyla başlayın, akşam ise Türk ve dünya mutfağından seçkin tatları samimi bir atmosferde deneyimleyin.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Card 1: Main Restaurant */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative h-[420px] rounded-2xl overflow-hidden shadow-lg border border-slate-200"
          >
            <img 
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1470&auto=format&fit=crop" 
              alt="Avlu Restoran" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent flex flex-col justify-end p-8 sm:p-10 text-white">
              <div className="inline-flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
                <Utensils className="w-4 h-4" />
                <span>Sabah Kahvaltısı & Akşam Yemeği</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold mb-2">Avlu Restoran</h3>
              <p className="text-slate-300 font-light text-xs sm:text-sm mb-6 leading-relaxed">
                Taze ızgaralar, geleneksel güveç yemekleri ve her sabah sıcak pişiler ile zengin açık büfe kahvaltı servisi.
              </p>
              <div className="flex items-center gap-4 text-xs text-slate-300">
                <span className="flex items-center gap-1">⏰ 07:00 - 22:30</span>
                <span>•</span>
                <span>Oda Servisi Mevcuttur</span>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Lobby Bistro */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="group relative h-[420px] rounded-2xl overflow-hidden shadow-lg border border-slate-200"
          >
            <img 
              src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1470&auto=format&fit=crop" 
              alt="Lobi Cafe & Bistro" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent flex flex-col justify-end p-8 sm:p-10 text-white">
              <div className="inline-flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
                <Coffee className="w-4 h-4" />
                <span>Kahve & Tatlı Molası</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold mb-2">Lobi Cafe & Bistro</h3>
              <p className="text-slate-300 font-light text-xs sm:text-sm mb-6 leading-relaxed">
                Taze çekilmiş kahveler, bitki çayları, günlük taze tatlılar ve iş görüşmeleriniz için huzurlu bir ortam.
              </p>
              <div className="flex items-center gap-4 text-xs text-slate-300">
                <span className="flex items-center gap-1">⏰ 08:00 - 00:00</span>
                <span>•</span>
                <span>Ücretsiz Wi-Fi & Çalışma Alanı</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
