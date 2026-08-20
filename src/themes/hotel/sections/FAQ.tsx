"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  { 
    q: "Giriş ve çıkış saatleriniz nedir? Erken giriş yapabilir miyim?", 
    a: "Standart giriş saatimiz 14:00, çıkış saatimiz 12:00'dir. Müsaitlik durumuna göre ve sadık misafir programımız kapsamında ücretsiz erken giriş veya saat 15:00'e kadar geç çıkış imkanı sağlıyoruz." 
  },
  { 
    q: "Açık büfe kahvaltı ücrete dahil mi?", 
    a: "Evet, tüm oda rezervasyonlarımızda taze ve doğal yöresel ürünlerle hazırlanan zengin açık büfe kahvaltımız fiyata dahildir." 
  },
  { 
    q: "Otopark ve internet için ekstra ücret öder miyim?", 
    a: "Hayır, tesisimizde konaklayan tüm misafirlerimiz için 24 saat güvenlikli otopark ve yüksek hızlı sınırsız fiber Wi-Fi tamamen ücretsizdir." 
  },
  { 
    q: "Çocuklu aileler için ek yatak veya beşik imkanı var mı?", 
    a: "Evet, talebiniz doğrultusunda 0-6 yaş bebeklerimiz için ücretsiz bebek beşiği ve çocuklu aileler için uygun ek yatak odanıza ücretsiz olarak temin edilmektedir." 
  },
  { 
    q: "Kurumsal şirket konaklamalarında sabit fiyat ve faturalandırma nasıl yapılıyor?", 
    a: "Düzenli konaklama yapan veya şirket çalışanları için kurumsal cari anlaşma, sabit fiyat garantisi ve kurumsal e-fatura kolaylığı sunmaktayız." 
  }
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-amber-100/80 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
            Merak Edilenler
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4">
            Sıkça Sorulan Sorular
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-light">
            Konaklamanız öncesinde aklınıza takılabilecek soruların yanıtları.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-slate-200 rounded-2xl p-5 hover:border-amber-400 transition-colors">
              <button 
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full flex justify-between items-center text-left cursor-pointer"
              >
                <span className={`text-base sm:text-lg font-bold font-serif transition-colors ${openIdx === idx ? 'text-amber-700' : 'text-slate-900'}`}>
                  {faq.q}
                </span>
                <span className={`w-8 h-8 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center text-lg font-bold shrink-0 ml-4 transition-transform duration-300 ${openIdx === idx ? 'rotate-45 bg-amber-100 text-amber-800' : ''}`}>
                  +
                </span>
              </button>

              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="text-slate-600 text-sm font-light pt-4 leading-relaxed border-t border-slate-100 mt-4">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
