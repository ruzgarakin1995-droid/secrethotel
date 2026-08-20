"use client";
import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

function AnimatedCounter({ 
  value, 
  duration = 2000, 
  prefix = "", 
  suffix = "" 
}: { 
  value: number; 
  duration?: number; 
  prefix?: string; 
  suffix?: string; 
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easeProgress * value));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(value);
      }
    };
    window.requestAnimationFrame(step);
  }, [isInView, value, duration]);

  const formattedCount = value >= 1000 ? count.toLocaleString('tr-TR') : count;

  return (
    <span ref={ref}>
      {prefix}{formattedCount}{suffix}
    </span>
  );
}

export default function Story() {
  return (
    <section id="story" className="py-20 md:py-32 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-amber-100/80 text-amber-800 text-xs font-bold uppercase tracking-wider mb-4">
            Bizim Hikayemiz
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-outfit font-extrabold mb-6 text-slate-900 leading-[1.15] tracking-tight">
            Yıllardır Değişmeyen Sıcaklık ve <br />
            <span className="text-amber-700">Ev Konforunda</span> Konaklama
          </h2>

          <div className="space-y-4 text-slate-600 text-base sm:text-lg font-light leading-relaxed">
            <p>
              Kapımızdan girdiğiniz andan itibaren kendinizi bir yabancı gibi değil, ailenizin bir ferdi gibi hissetmeniz için buradayız. Şatafattan ve yapmacık vaatlerden uzak; tertemiz odalar, dürüst fiyatlar ve içten bir güleryüz sunuyoruz.
            </p>
            <p>
              Bizi her yıl tekrar tercih eden sadık iş insanları, aileler ve seyahat severler en büyük gurur kaynağımızdır. İhtiyacınız olan her detayı önceden düşünüyor, konaklamanızı zahmetsiz hale getiriyoruz.
            </p>
          </div>

          {/* Quick Metrics with Live Live Counters */}
          <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-slate-200">
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-amber-700 font-outfit tracking-tight">
                <AnimatedCounter value={99} prefix="%" suffix="" />
              </div>
              <div className="text-xs text-slate-500 font-medium mt-1">Misafir Memnuniyeti</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-outfit tracking-tight">
                <AnimatedCounter value={15} prefix="" suffix="+ Yıl" />
              </div>
              <div className="text-xs text-slate-500 font-medium mt-1">Sektör Tecrübesi</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-outfit tracking-tight">
                <AnimatedCounter value={40000} prefix="" suffix="+" />
              </div>
              <div className="text-xs text-slate-500 font-medium mt-1">Mutlu Konuk</div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between">
            <div>
              <div className="font-outfit text-lg font-bold text-slate-900">Ahmet Yılmaz</div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Otel Müdürü & Misafir İlişkileri</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
              <CheckCircle2 className="w-4 h-4" />
              <span>Güvenli & Hijyenik Tesis</span>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative h-[450px] sm:h-[550px] w-full rounded-2xl overflow-hidden shadow-xl border border-slate-200"
        >
          <img 
            src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1470&auto=format&fit=crop" 
            alt="Otel Lobisi ve Karşılama" 
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-slate-950/80 backdrop-blur-md text-white border border-white/15">
            <div className="text-xs text-amber-400 font-semibold uppercase tracking-wider mb-1">Güleryüzlü Ekip</div>
            <div className="text-sm font-medium">Girişten çıkışa kadar 7/24 kesintisiz destek ve rehberlik.</div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
