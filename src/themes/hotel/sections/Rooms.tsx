"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Wifi, Tv, Coffee, Wind, Users, BedDouble, Maximize2, Check } from 'lucide-react';

const rooms = [
  {
    title: "Standart Konfor Oda",
    tag: "En Çok Tercih Edilen",
    description: "Günün yorgunluğunu unutturacak ortopedik çift kişilik yatak, sessiz klima, hızlı Wi-Fi ve modern duşlu banyosu ile ekonomik ve konforlu bir seçenek.",
    size: "28 m²",
    bed: "1 Çift Kişilik Ortopedik",
    guests: "2 Yetişkin",
    price: "1.650 ₺",
    period: "/ gecelik başlayan",
    features: ["Ücretsiz Hızlı Wi-Fi", "HD Smart TV", "Çay & Kahve İkramı", "Sessiz Klima"],
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1000&auto=format&fit=crop"
  },
  {
    title: "Deluxe Aile Süiti (Balkonlu)",
    tag: "Aileler İçin İdeal",
    description: "Geniş oturma alanı, ferah balkonu ve çocuklu aileler için tasarlanmış ekstra yatak düzeniyle evinizdeki rahatlığı sunan süitimiz.",
    size: "48 m²",
    bed: "1 Çift + 2 Tek Kişilik",
    guests: "4 Kişilik Aile",
    price: "2.450 ₺",
    period: "/ gecelik başlayan",
    features: ["Geniş Şehir Balkonu", "Oturma & Dinlenme Grubu", "Mini Buzdolabı", "Geniş Banyo"],
    image: "https://images.unsplash.com/photo-1591088398332-8a7791972843?q=80&w=1000&auto=format&fit=crop"
  },
  {
    title: "Business Corner Süit",
    tag: "İş Seyahati Özel",
    description: "İş seyahatlerinizde verimli çalışabileceğiniz ergonomik çalışma masası, dinlenme koltuğu ve panoramik şehir manzarasıyla donatılmış köşe süit.",
    size: "38 m²",
    bed: "1 King Size Yatak",
    guests: "2 Yetişkin",
    price: "2.100 ₺",
    period: "/ gecelik başlayan",
    features: ["Ergonomik Çalışma Alanı", "Nespresso Kahve Makinesi", "Ütü & Masası", "Erken Giriş Önceliği"],
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1000&auto=format&fit=crop"
  }
];

export default function Rooms({ onOpenReservation }: { onOpenReservation?: (preset?: string) => void }) {
  return (
    <section id="rooms" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-amber-100/80 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
            Konaklama Seçenekleri
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4">
            Ferah, Hijyenik ve Konforlu Odalar
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-light">
            Bütçenize ve ihtiyacınıza uygun oda tipini seçin; tertemiz çarşaflar ve kesintisiz konforun tadını çıkarın.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {rooms.map((room, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 hover:border-amber-400 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Room Image */}
                <div className="relative h-60 w-full overflow-hidden">
                  <img 
                    src={room.image} 
                    alt={room.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md text-amber-400 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-amber-500/30">
                    {room.tag}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-serif font-bold text-slate-900 mb-2">{room.title}</h3>
                  <p className="text-slate-600 text-xs sm:text-sm font-light leading-relaxed mb-6">
                    {room.description}
                  </p>

                  {/* Room Specs */}
                  <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-200 text-center mb-6">
                    <div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase">Genişlik</div>
                      <div className="text-xs font-bold text-slate-800">{room.size}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase">Kapasite</div>
                      <div className="text-xs font-bold text-slate-800">{room.guests}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase">Yatak</div>
                      <div className="text-xs font-bold text-slate-800 truncate">{room.bed}</div>
                    </div>
                  </div>

                  {/* Feature Bullets */}
                  <div className="space-y-2 mb-6">
                    {room.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Price and CTA */}
              <div className="p-6 pt-0">
                <div className="flex items-baseline justify-between mb-4">
                  <div>
                    <span className="text-2xl font-bold font-serif text-amber-700">{room.price}</span>
                    <span className="text-[11px] text-slate-500 ml-1">{room.period}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenReservation?.(room.title)}
                  className="w-full py-3 bg-slate-900 hover:bg-amber-600 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                >
                  Odayı Seç & Rezerve Et
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
