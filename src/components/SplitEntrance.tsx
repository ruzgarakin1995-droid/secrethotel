"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SplitEntrance({ onComplete }: { onComplete?: () => void }) {
  const [stage, setStage] = useState<'intro' | 'split' | 'done'>('intro');

  useEffect(() => {
    // 1. Aşama: 800ms logo/isim gösterimi, ardından split açılma
    const splitTimer = setTimeout(() => {
      setStage('split');
    }, 900);

    // 2. Aşama: 1800ms'de animasyon tamamen biter ve unmount olur
    const doneTimer = setTimeout(() => {
      setStage('done');
      onComplete?.();
    }, 1800);

    return () => {
      clearTimeout(splitTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  if (stage === 'done') return null;

  const isSplitting = stage === 'split';

  return (
    <div 
      onClick={() => {
        setStage('done');
        onComplete?.();
      }}
      className={`fixed inset-0 z-[9999] overflow-hidden ${
        isSplitting ? 'pointer-events-none' : 'pointer-events-auto cursor-pointer'
      }`}
    >
      {/* Üst Perde (Top Half Curtain) */}
      <motion.div
        initial={{ y: "0%" }}
        animate={{ y: isSplitting ? "-100%" : "0%" }}
        transition={{ 
          duration: 0.85, 
          ease: [0.76, 0, 0.24, 1] 
        }}
        className="absolute top-0 left-0 right-0 h-[50vh] bg-slate-950 border-b border-amber-500/20 shadow-2xl flex flex-col justify-end items-center pb-8 select-none"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900/50 via-slate-950 to-slate-950" />
      </motion.div>

      {/* Alt Perde (Bottom Half Curtain) */}
      <motion.div
        initial={{ y: "0%" }}
        animate={{ y: isSplitting ? "100%" : "0%" }}
        transition={{ 
          duration: 0.85, 
          ease: [0.76, 0, 0.24, 1] 
        }}
        className="absolute bottom-0 left-0 right-0 h-[50vh] bg-slate-950 border-t border-amber-500/20 shadow-2xl flex flex-col justify-start items-center pt-8 select-none"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900/50 via-slate-950 to-slate-950" />
      </motion.div>

      {/* Merkez Logo & Başlık (Center Reveal Content) */}
      <AnimatePresence>
        {!isSplitting && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: "blur(4px)" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="absolute inset-0 z-30 flex flex-col items-center justify-center pointer-events-none text-white px-4"
          >
            {/* Logo Badge */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-white shadow-2xl border-2 border-amber-500/40 p-1 mb-4 flex items-center justify-center"
            >
              <img src="/logo.jpg" alt="SECRET HOTEL" className="w-full h-full object-contain" />
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold tracking-widest text-slate-100 uppercase"
            >
              SECRET HOTEL
            </motion.h1>

            {/* Subtitle */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-[10px] sm:text-xs text-amber-400 font-semibold tracking-[0.3em] uppercase mt-1.5"
            >
              Şişli • İstanbul
            </motion.div>

            {/* Golden Hairline Loader */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.2, ease: "easeInOut" }}
              className="w-24 h-[1.5px] bg-gradient-to-r from-transparent via-amber-500 to-transparent mt-5 rounded-full"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
