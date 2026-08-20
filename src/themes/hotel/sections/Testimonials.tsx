"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

const testimonials = [
  { 
    text: "Her ay iş sebebiyle İstanbul'a geliyorum ve 3 yıldır sadece bu otelde kalıyorum. Resepsiyondaki arkadaşların ilgisi, odaların tertemiz olması ve kahvaltısı harika. Kendi evim gibi rahat ediyorum.", 
    author: "Murat S.", 
    type: "Sadık İş Seyahati Misafiri (14. Konaklama)",
    rating: 5
  },
  { 
    text: "Eşim ve iki çocuğumla hafta sonu konakladık. Aile süitinin genişliği, çocuklara gösterilen sıcak yaklaşım ve merkeze yakınlık bizi çok memnun etti. Fiyat/performans olarak kesinlikle tavsiye ederim.", 
    author: "Selin & Emre Demir", 
    type: "Aile Konaklaması",
    rating: 5
  },
  { 
    text: "Girişteki hızlı karşılama, sıcak suyun ve klimanın kusursuz çalışması, sessiz ve huzurlu oda ortamı tam aradığımız şeydi. Hamam ve sauna da günün yorgunluğunu atmak için mükemmeldi.", 
    author: "Av. Burak Kılıç", 
    type: "Hafta Sonu Dinlenme",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-32 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-amber-500/10 text-amber-400 text-xs font-bold uppercase tracking-wider mb-3 border border-amber-500/20">
            Misafir Yorumları
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-100 mb-4">
            Bizi Tekrar Tekrar Tercih Edenler Anlatıyor
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-light">
            Otelimizde konaklayan gerçek misafirlerimizin tarafsız geri bildirimleri.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className="bg-slate-800/80 rounded-2xl p-8 border border-slate-700/80 hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-amber-400 gap-1">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-slate-600" />
                </div>

                <p className="text-sm sm:text-base font-light text-slate-200 leading-relaxed mb-6 italic">
                  "{test.text}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-700">
                <div className="text-sm font-bold text-slate-100 flex items-center gap-1.5">
                  <span>{test.author}</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-xs text-amber-400 font-medium mt-0.5">{test.type}</div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
