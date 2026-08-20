"use client";
import React from 'react';
import { motion } from 'framer-motion';

export default function Experience() {
  return (
    <section className="relative py-28 md:py-36 overflow-hidden flex items-center justify-center bg-slate-950">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1470&auto=format&fit=crop" 
          alt="Hotel Experience" 
          className="w-full h-full object-cover filter brightness-[0.3] contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/40 to-slate-950/80" />
      </div>
      
      <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider mb-6 border border-amber-500/30"
        >
          Konukseverlik Anlayışımız
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl md:text-6xl font-serif mb-6 leading-tight text-slate-100 font-bold"
        >
          "Sadece Bir Oda Değil, <br />
          <span className="text-amber-400">Güven ve Huzur</span> Dolu Bir Konaklama."
        </motion.h2>

        <motion.div 
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="w-20 h-1 bg-amber-500 mx-auto mb-6 rounded-full"
        />

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-base sm:text-lg font-light text-slate-200/90 max-w-2xl mx-auto leading-relaxed"
        >
          Her gelişte aynı samimi gülümsemeyi bulacağınız, bütçenizi yormadan en yüksek konfor standardını yaşayacağınız sıcak bir ortam.
        </motion.p>
      </div>
    </section>
  );
}
