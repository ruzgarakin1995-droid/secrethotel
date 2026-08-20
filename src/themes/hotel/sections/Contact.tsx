"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageCircle, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Format WhatsApp message
    const msg = `🏨 *SECRET HOTEL - BİLGİ & İLETİŞİM TALEBİ* 💬
-----------------------------------
👤 *İletişim Bilgileri:*
• *Ad Soyad:* ${formData.name || "Belirtilmedi"}
• *Telefon:* ${formData.phone || "Belirtilmedi"}
• *E-Posta:* ${formData.email || "Belirtilmedi"}

📝 *Mesaj / Özel Talep:*
"${formData.message || "Otel olanakları ve rezervasyon hakkında bilgi almak istiyorum."}"
-----------------------------------
🌐 _Bu talep web sitesi hızlı iletişim formundan iletilmiştir._`;

    const wpPhone = "905527361313";
    const encodedUrl = `https://wa.me/${wpPhone}?text=${encodeURIComponent(msg)}`;
    setWhatsappUrl(encodedUrl);
    setSubmitted(true);

    if (typeof window !== "undefined") {
      window.open(encodedUrl, "_blank");
    }
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-amber-100/80 text-amber-800 text-xs font-bold uppercase tracking-wider mb-4">
              İletişim & Konum
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 mb-4">
              Bize Kolayca Ulaşın
            </h2>
            <p className="text-slate-600 text-sm sm:text-base font-light leading-relaxed mb-8">
              Oda rezervasyonu, kurumsal konaklama anlaşmaları veya transfer talepleriniz için 7/24 hizmetinizdeyiz.
            </p>
            
            <div className="space-y-5">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
                <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Adres</div>
                  <div className="text-sm font-bold text-slate-800">Ergenekon, Dolapdere Cd. No:104, 34375 Şişli/İstanbul, Türkiye</div>
                  <div className="text-xs text-slate-500 mt-0.5">Osmanbey ve Taksim'e yakın, merkezi konum</div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
                <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Telefon & Rezervasyon</div>
                  <a href="tel:+905527361313" className="text-sm font-bold text-slate-800 hover:text-amber-700 transition-colors">
                    +90 (552) 736 13 13
                  </a>
                  <div className="text-xs text-emerald-600 font-semibold mt-0.5">7/24 Kesintisiz Hat</div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
                <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">E-Posta</div>
                  <a href="mailto:secretotelsisli@gmail.com" className="text-sm font-bold text-slate-800 hover:text-amber-700 transition-colors">
                    secretotelsisli@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-sm border border-slate-200">
              <h3 className="text-2xl font-serif font-bold text-slate-900 mb-2">Hızlı Mesaj & Bilgi Formu</h3>
              <p className="text-xs sm:text-sm text-slate-500 font-light mb-6">
                Özel isteklerinizi iletin, mesajınız doğrudan yetkili WhatsApp hattımıza aktarılsın.
              </p>

              {submitted ? (
                <div className="p-8 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                  <h4 className="text-lg font-bold text-emerald-900 mb-1">WhatsApp Yönlendirmesi Yapıldı!</h4>
                  <p className="text-xs text-emerald-700 font-medium mb-6">
                    Mesajınız hazırlandı. WhatsApp açılmadıysa aşağıdaki yeşil butona tıklayabilirsiniz.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row justify-center gap-3">
                    <a 
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md inline-flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp İle Mesajı Gönder</span>
                    </a>
                    <button 
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-3 bg-slate-900 text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-slate-800 transition-colors"
                    >
                      Yeni Mesaj Yaz
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">Adınız Soyadınız *</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="Ad Soyad"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:ring-1 focus:ring-amber-500 focus:border-amber-500 outline-none text-slate-900" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">Telefon Numaranız *</label>
                      <input 
                        type="tel" 
                        required 
                        placeholder="+90 (5XX) XXX XX XX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:ring-1 focus:ring-amber-500 focus:border-amber-500 outline-none text-slate-900" 
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">E-Posta Adresiniz (Opsiyonel)</label>
                    <input 
                      type="email" 
                      placeholder="eposta@ornek.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:ring-1 focus:ring-amber-500 focus:border-amber-500 outline-none text-slate-900" 
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Mesajınız / Özel Talebiniz *</label>
                    <textarea 
                      rows={3} 
                      required
                      placeholder="Konaklama tarihleri, kişi sayısı veya sormak istediğiniz detaylar..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:ring-1 focus:ring-amber-500 focus:border-amber-500 outline-none text-slate-900 resize-none" 
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-xl text-xs font-bold tracking-wider uppercase transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Talebi İlet & WhatsApp'a Aktar</span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
