"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Eye } from 'lucide-react';

const galleryItems = [
  {
    title: "Deluxe Konaklama Süitleri",
    category: "Odalarımız",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Zengin Açık Büfe & Restoran",
    category: "Gastronomi",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Geleneksel Türk Hamamı & Spa",
    category: "Wellness & Dinlenme",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Şık Karşılama ve Lobi Lounge",
    category: "Lobi & Karşılama",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop"
  }
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 md:py-32 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-amber-100/80 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
              Fotoğraf Galerisi
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900">
              Göz Kamaştıran Anlar
            </h2>
          </div>
          <p className="text-slate-500 text-xs sm:text-sm max-w-md mt-4 md:mt-0 font-light">
            SECRET HOTEL atmosferini, şık detaylarını ve huzurlu ortamını fotoğraflarla keşfedin.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {galleryItems.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className={`group overflow-hidden relative rounded-2xl border border-slate-200 shadow-sm ${
                idx === 0 || idx === 3 ? 'h-[360px]' : 'h-[360px] lg:mt-6'
              }`}
            >
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
                <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400 mb-1">
                  {item.category}
                </span>
                <h4 className="text-sm sm:text-base font-serif font-bold leading-snug">
                  {item.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


