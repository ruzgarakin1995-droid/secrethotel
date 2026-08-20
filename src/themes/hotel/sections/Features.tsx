"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, MapPin, Sparkles, HeartHandshake, Wifi, ShieldCheck } from 'lucide-react';

const features = [
  { 
    icon: Sparkles, 
    title: "Sadakat Programı", 
    desc: "Sık konaklayan misafirlerimize özel ücretsiz oda yükseltme ve indirim puanları." 
  },
  { 
    icon: Coffee, 
    title: "Zengin Açık Büfe Kahvaltı", 
    desc: "Taze ve doğal yöresel ürünlerle hazırlanan zengin sabah kahvaltısı." 
  },
  { 
    icon: MapPin, 
    title: "Merkezi & Ulaşımı Kolay", 
    desc: "Toplu taşıma duraklarına, iş merkezlerine ve popüler noktalara yürüme mesafesinde." 
  },
  { 
    icon: HeartHandshake, 
    title: "7/24 Güler Yüzlü Destek", 
    desc: "Her ihtiyacınızda anında çözüm üreten samimi resepsiyon ve oda servisi." 
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-2">Konfor Standartlarımız</div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-100">Neden Bizi Tercih Ediyorlar?</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="bg-slate-800/60 rounded-2xl p-7 border border-slate-700/80 hover:border-amber-500/50 transition-all duration-300 flex flex-col items-center text-center group"
              >
                <div className="w-14 h-14 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-slate-950 transition-all duration-300">
                  <IconComp className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold font-serif mb-2.5 text-slate-100">{item.title}</h3>
                <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
