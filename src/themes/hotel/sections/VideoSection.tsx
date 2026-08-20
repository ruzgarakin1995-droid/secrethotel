"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, X } from 'lucide-react';

export default function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="relative h-[60vh] sm:h-[70vh] bg-slate-950 overflow-hidden flex items-center justify-center border-b border-slate-800">
      {/* Background Cover Image */}
      <img 
        src="https://images.unsplash.com/photo-1542314831-c6a4d14d8373?q=80&w=1600&auto=format&fit=crop" 
        alt="SECRET HOTEL Video Turu"
        className="absolute inset-0 w-full h-full object-cover opacity-40 filter contrast-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950/80" />
      
      {!isPlaying ? (
        <div className="relative z-10 text-center text-white px-4 max-w-2xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4 border border-amber-500/30"
          >
            Sinematik Tur
          </motion.div>

          <motion.h3 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-2xl sm:text-4xl font-serif font-bold text-slate-100 mb-6"
          >
            SECRET HOTEL Deneyimini İzleyin
          </motion.h3>

          <motion.button 
            initial={{ scale: 0.85, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsPlaying(true)}
            className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-amber-600 hover:bg-amber-500 text-white flex items-center justify-center shadow-2xl transition-all group cursor-pointer border-4 border-white/20"
            title="Videoyu Oynat"
          >
            <div className="absolute -inset-2 rounded-full bg-amber-500/30 animate-ping opacity-50" />
            <Play className="w-8 h-8 sm:w-10 sm:h-10 fill-white translate-x-0.5" />
          </motion.button>

          <p className="text-xs text-slate-300 mt-4 tracking-wider uppercase font-semibold">
            Videoyu Başlatmak İçin Tıklayın
          </p>
        </div>
      ) : (
        <div className="absolute inset-0 z-30 bg-black flex flex-col">
          <button 
            onClick={() => setIsPlaying(false)}
            className="absolute top-4 right-4 z-40 bg-slate-900/80 hover:bg-amber-600 text-white px-4 py-2 rounded-xl text-xs font-bold tracking-widest uppercase transition-colors flex items-center gap-1.5 border border-white/20 backdrop-blur-md cursor-pointer"
          >
            <X className="w-4 h-4" />
            <span>Kapat</span>
          </button>
          <iframe 
            className="w-full h-full border-0"
            src="https://www.youtube.com/embed/aMwITXK4yyY?autoplay=1&rel=0&modestbranding=1" 
            title="SECRET HOTEL Video" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
          />
        </div>
      )}
    </section>
  );
}



