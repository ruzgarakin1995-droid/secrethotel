"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Wifi, Car, Coffee, Sparkles, Clock, ShieldCheck, Dumbbell, Briefcase } from 'lucide-react';

const amenityItems = [
  { icon: Wifi, title: "Kesintisiz Hızlı Wi-Fi", desc: "Tüm odalarda ve ortak alanlarda ücretsiz fiber internet." },
  { icon: Coffee, title: "Açık Büfe Kahvaltı", desc: "Her sabah taze ve doğal yöresel ürünlerle zengin kahvaltı." },
  { icon: Car, title: "Ücretsiz Otopark & Güvenlik", desc: "Misafirlerimize özel 24 saat kameralı güvenli otopark." },
  { icon: Sparkles, title: "Günlük Hijyenik Temizlik", desc: "Her gün düzenli oda temizliği ve taze havlu değişimi." },
  { icon: Clock, title: "7/24 Sıcak Su & Resepsiyon", desc: "Günün her saati kesintisiz konfor ve güler yüzlü hizmet." },
  { icon: Briefcase, title: "Çalışma & Toplantı Köşesi", desc: "İş görüşmeleriniz ve bilgisayar kullanımınız için sessiz alan." },
];

export default function Amenities() {
  return (
    <section className="py-20 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/3 text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-amber-100/80 text-amber-800 text-xs font-bold uppercase tracking-wider mb-4">
              Konaklama Olanakları
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 mb-4">
              İhtiyacınız Olan Her Şey Elinizin Altında
            </h2>
            <p className="text-slate-600 text-sm sm:text-base font-light leading-relaxed mb-6">
              Konaklamanız süresince ekstra gizli ücretler olmadan hayatınızı kolaylaştıracak tüm temel imkanları standart olarak sunuyoruz.
            </p>
            <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0" />
              <div className="text-xs text-slate-700 font-medium">
                Tüm olanaklarımız konaklama ücretinize dahildir, ekstra sürpriz masraf yoktur.
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {amenityItems.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div key={idx} className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 hover:shadow-md transition-all duration-300">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-3">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 mb-1.5">{item.title}</h4>
                  <p className="text-xs text-slate-500 font-light leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
