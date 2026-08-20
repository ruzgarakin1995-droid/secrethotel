"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Gift, Heart, Briefcase, Sparkles, ArrowRight, Check } from 'lucide-react';

const offers = [
  { 
    title: "Sadık Misafir Programı", 
    desc: "Otelimizde 2. ve sonraki tüm konaklamalarınızda geçerli doğrudan %15 indirim, ücretsiz geç çıkış ve oda ikramları.", 
    tag: "Sadakat Özel",
    icon: Heart,
    color: "amber",
    perks: ["%15 Anında İndirim", "Saat 15:00'e Kadar Geç Çıkış", "Girişte Meyve & Kahve İkramı"]
  },
  { 
    title: "Hafta Sonu Aile Fırsatı", 
    desc: "Çocuklu aileler için 12 yaş altı 1 çocuk ücretsiz, açık büfe kahvaltı dahil ve aile süitinde avantajlı hafta sonu.", 
    tag: "Aile Paketi",
    icon: Sparkles,
    color: "emerald",
    perks: ["1 Çocuk Ücretsiz Konaklama", "Açık Büfe Kahvaltı Dahil", "Ücretsiz Otopark & Wi-Fi"]
  },
  { 
    title: "Kurumsal İş Seyahati", 
    desc: "Şirket çalışanlarına ve düzenli iş seyahati yapan misafirlerimize özel sabit fiyat garantisi ve toplantı odası önceliği.", 
    tag: "İş Dünyası",
    icon: Briefcase,
    color: "blue",
    perks: ["Sabit Kurumsal Fiyat Anlaşması", "Fatura & Hızlı Çıkış Kolaylığı", "Ütü & Çamaşır İndirimi"]
  }
];

export default function Promotions({ onOpenReservation }: { onOpenReservation?: (preset?: string) => void }) {
  return (
    <section id="promotions" className="py-20 md:py-32 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-amber-100/80 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
            Sadakat & Özel Fırsatlar
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4">
            Bizi Tercih Edenlere Özel Avantajlar
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-light">
            Doğrudan web sitemizden veya telefonla rezervasyon yaparak en avantajlı koşullardan yararlanın.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {offers.map((offer, idx) => {
            const IconComp = offer.icon;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.6 }}
                className="bg-white rounded-2xl p-8 border border-slate-200 hover:border-amber-400 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold tracking-wider uppercase text-amber-700 bg-amber-100/80 px-3 py-1 rounded-full border border-amber-200">
                      {offer.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-serif font-bold mb-3 text-slate-900">{offer.title}</h3>
                  <p className="text-slate-600 text-xs sm:text-sm font-light leading-relaxed mb-6">
                    {offer.desc}
                  </p>

                  <div className="space-y-2.5 pt-4 border-t border-slate-100 mb-8">
                    {offer.perks.map((perk, pIdx) => (
                      <div key={pIdx} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{perk}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button 
                  type="button"
                  onClick={() => onOpenReservation?.(offer.title)}
                  className="w-full py-3 bg-slate-900 group-hover:bg-amber-600 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                >
                  <span>Paketten Yararlan</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
