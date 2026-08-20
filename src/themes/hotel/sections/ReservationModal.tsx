"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Users, BedDouble, CheckCircle2, ShieldCheck, Phone, ArrowRight, MessageCircle, Moon } from 'lucide-react';

export default function ReservationModal({ 
  isOpen, 
  onClose,
  initialRoomType,
  clientId,
  primaryColor = '#1E293B',
  accentColor = '#D97706'
}: { 
  isOpen: boolean; 
  onClose: () => void;
  initialRoomType?: string;
  clientId?: string;
  primaryColor?: string;
  accentColor?: string;
}) {
  const getTodayStr = () => new Date().toISOString().split('T')[0];
  const getTomorrowStr = () => {
    const d = new Date();
    d.setDate(d.getDate() + 2); // 2 nights default
    return d.toISOString().split('T')[0];
  };

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    checkIn: getTodayStr(),
    checkOut: getTomorrowStr(),
    adults: "2",
    children: "0",
    roomType: initialRoomType || "Standart Konfor Oda",
    name: "",
    email: "",
    phone: "",
    notes: ""
  });

  useEffect(() => {
    if (initialRoomType) {
      setFormData(prev => ({ ...prev, roomType: initialRoomType }));
    }
  }, [initialRoomType, isOpen]);

  const [bookingCode, setBookingCode] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  // Calculate number of nights
  const calculateNights = () => {
    if (!formData.checkIn || !formData.checkOut) return 1;
    const start = new Date(formData.checkIn);
    const end = new Date(formData.checkOut);
    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  // Base nightly rate for each room / package
  const getNightlyRate = (roomType: string) => {
    switch (roomType) {
      case "Deluxe Aile Süiti (Balkonlu)": return 2450;
      case "Business Corner Süit": return 2100;
      case "Sadık Misafir Programı": 
      case "Sadık Misafir Programı (%15 İndirim)": return 1400;
      case "Hafta Sonu Aile Paketi": return 2200;
      case "Kurumsal İş Seyahati": return 1750;
      case "Spa & Hamam Rezervasyonu": return 950;
      default: return 1650;
    }
  };

  const nights = calculateNights();
  const nightlyRate = getNightlyRate(formData.roomType);
  const isSpa = formData.roomType === "Spa & Hamam Rezervasyonu";
  const totalPrice = isSpa ? nightlyRate : nightlyRate * nights;

  const handleConfirmReservation = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const code = "SH-" + Math.floor(10000 + Math.random() * 90000);
    setBookingCode(code);

    // Format rich WhatsApp message
    const message = `🏨 *SECRET HOTEL - REZERVASYON TALEBİ* 🛎️
-----------------------------------
📋 *Rezervasyon Kodu:* #${code}

👤 *Misafir Bilgileri:*
• *Ad Soyad:* ${formData.name || "Belirtilmedi"}
• *Telefon:* ${formData.phone || "Belirtilmedi"}
• *E-Posta:* ${formData.email || "Belirtilmedi"}

🛏️ *Konaklama Detayları:*
• *Seçilen:* ${formData.roomType}
• *Giriş Tarihi:* 📅 ${formData.checkIn}
• *Çıkış Tarihi:* 📅 ${formData.checkOut}
• *Süre:* 🌙 ${isSpa ? '1 Seans' : `${nights} Gece Konaklama`}
• *Kişi:* 👥 ${formData.adults} Yetişkin, ${formData.children} Çocuk

💰 *Fiyat Özeti:*
• *Gecelik Ücret:* ${nightlyRate.toLocaleString('tr-TR')} ₺
• *TOPLAM TUTAR:* ${totalPrice.toLocaleString('tr-TR')} ₺ ${!isSpa ? `(${nights} Gece × ${nightlyRate.toLocaleString('tr-TR')} ₺)` : ''}

📝 *Özel Not / İstek:*
"${formData.notes || "Açık büfe kahvaltı ve otopark dahil."}"
-----------------------------------
🔒 _En iyi fiyat garantisi ve ücretsiz iptal güvencesiyle iletilmiştir._`;

    const wpPhone = "905527361313";
    const encodedUrl = `https://wa.me/${wpPhone}?text=${encodeURIComponent(message)}`;
    setWhatsappUrl(encodedUrl);

    // Advance to success step
    setStep(3);

    // Open WhatsApp in new tab
    if (typeof window !== "undefined") {
      window.open(encodedUrl, "_blank");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col z-10 my-8 max-h-[90vh]"
          >
            {/* Header */}
            <div className="bg-slate-900 text-white p-6 sm:p-7 flex justify-between items-center border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl overflow-hidden bg-white shadow-md border border-amber-500/40 p-0.5 flex items-center justify-center shrink-0">
                  <img src="/logo.jpg" alt="SECRET HOTEL" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-bold text-slate-100">Hızlı Rezervasyon & Randevu</h3>
                  <p className="text-amber-400 text-xs font-semibold tracking-wider uppercase mt-0.5">En İyi Fiyat & Gece Sayısı Hesaplama</p>
                </div>
              </div>
              <button 
                onClick={onClose} 
                className="w-8 h-8 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center text-xl transition-colors cursor-pointer"
              >
                &times;
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 overflow-y-auto flex-1">
              
              {/* Step 1: Dates & Room */}
              {step === 1 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                  
                  {/* Dates */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Giriş Tarihi</label>
                      <input 
                        type="date" 
                        value={formData.checkIn}
                        onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-amber-600 font-medium" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Çıkış Tarihi</label>
                      <input 
                        type="date" 
                        value={formData.checkOut}
                        onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-amber-600 font-medium" 
                      />
                    </div>
                  </div>

                  {/* Night calculation indicator */}
                  {!isSpa && (
                    <div className="px-3.5 py-2 bg-amber-50/80 border border-amber-200/80 rounded-xl flex items-center justify-between text-xs text-amber-900 font-semibold">
                      <span className="flex items-center gap-1.5">
                        <Moon className="w-4 h-4 text-amber-700" />
                        <span>Hesaplanan Süre:</span>
                      </span>
                      <span className="bg-amber-600 text-white px-2.5 py-0.5 rounded-full text-[11px] font-bold">
                        {nights} Gece Konaklama
                      </span>
                    </div>
                  )}
                  
                  {/* Guests */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Yetişkin</label>
                      <select 
                        value={formData.adults}
                        onChange={(e) => setFormData({ ...formData, adults: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-amber-600 cursor-pointer"
                      >
                        <option value="1">1 Yetişkin</option>
                        <option value="2">2 Yetişkin</option>
                        <option value="3">3 Yetişkin</option>
                        <option value="4">4 Yetişkin</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Çocuk</label>
                      <select 
                        value={formData.children}
                        onChange={(e) => setFormData({ ...formData, children: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-amber-600 cursor-pointer"
                      >
                        <option value="0">Çocuk Yok</option>
                        <option value="1">1 Çocuk (Ücretsiz)</option>
                        <option value="2">2 Çocuk</option>
                      </select>
                    </div>
                  </div>

                  {/* Room Option */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Oda veya Paket Tercihi</label>
                    <select 
                      value={formData.roomType}
                      onChange={(e) => setFormData({ ...formData, roomType: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-amber-600 cursor-pointer font-medium"
                    >
                      <option value="Standart Konfor Oda">Standart Konfor Oda (1.650 ₺ / gece)</option>
                      <option value="Deluxe Aile Süiti (Balkonlu)">Deluxe Aile Süiti (Balkonlu) (2.450 ₺ / gece)</option>
                      <option value="Business Corner Süit">Business Corner Süit (2.100 ₺ / gece)</option>
                      <option value="Sadık Misafir Programı">Sadık Misafir Programı (%15 İndirimli - 1.400 ₺ / gece)</option>
                      <option value="Hafta Sonu Aile Paketi">Hafta Sonu Aile Paketi (2.200 ₺ / gece)</option>
                      <option value="Kurumsal İş Seyahati">Kurumsal İş Seyahati Anlaşması (1.750 ₺ / gece)</option>
                      <option value="Spa & Hamam Rezervasyonu">Geleneksel Türk Hamamı & Spa Seansı (950 ₺)</option>
                    </select>
                  </div>

                  {/* Live Price Estimation Box */}
                  <div className="p-4 rounded-2xl bg-slate-900 text-white flex items-center justify-between border border-slate-800 shadow-md">
                    <div>
                      <div className="text-[11px] text-amber-400 font-bold uppercase tracking-wider">Tahmini Toplam Tutar</div>
                      <div className="text-xs text-slate-300">
                        {!isSpa ? `${nights} Gece × ${nightlyRate.toLocaleString('tr-TR')} ₺` : 'Tek Seans'}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-serif font-bold text-amber-400">
                        {totalPrice.toLocaleString('tr-TR')} ₺
                      </div>
                      <div className="text-[10px] text-slate-400">KDV ve Kahvaltı Dahil</div>
                    </div>
                  </div>

                  <button 
                    type="button"
                    onClick={() => setStep(2)}
                    className="w-full py-3.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors shadow-md mt-2 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>İlerle: İletişim Bilgileri</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}

              {/* Step 2: Client Info & Submit */}
              {step === 2 && (
                <form onSubmit={handleConfirmReservation} className="space-y-4">
                  
                  {/* Detailed Summary Card */}
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="font-bold text-sm text-slate-900">{formData.roomType}</div>
                        <div className="text-xs text-slate-600 flex items-center gap-1.5 mt-0.5">
                          <Moon className="w-3.5 h-3.5 text-amber-600" />
                          <span>{formData.checkIn} ➔ {formData.checkOut} ({nights} Gece)</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold font-serif text-amber-700">
                          {totalPrice.toLocaleString('tr-TR')} ₺
                        </div>
                        <div className="text-[10px] text-slate-500 font-medium">{nights} Gece Toplam</div>
                      </div>
                    </div>

                    <div className="pt-2.5 border-t border-slate-200 flex justify-between text-xs text-slate-600">
                      <span>Kişi: {formData.adults} Yetişkin, {formData.children} Çocuk</span>
                      <span className="text-emerald-700 font-semibold">✓ Açık Büfe Kahvaltı Dahil</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Adınız Soyadınız *</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Adınız Soyadınız" 
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-amber-600" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Telefon Numaranız *</label>
                      <input 
                        type="tel" 
                        required
                        placeholder="+90 (5XX) XXX XX XX" 
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-amber-600" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">E-Posta Adresiniz</label>
                      <input 
                        type="email" 
                        placeholder="eposta@ornek.com" 
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-amber-600" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Özel İstek / Notunuz (Opsiyonel)</label>
                      <textarea 
                        rows={2} 
                        placeholder="Sigara içilmeyen oda, bebek beşiği, sessiz kat vb." 
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-900 focus:outline-none focus:border-amber-600 resize-none" 
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button 
                      type="button"
                      onClick={() => setStep(1)}
                      className="w-1/3 py-3.5 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-slate-200 transition-colors cursor-pointer"
                    >
                      Geri
                    </button>
                    <button 
                      type="submit"
                      className="w-2/3 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Onayla & WhatsApp'a Aktar</span>
                    </button>
                  </div>
                </form>
              )}

              {/* Step 3: Success Screen with WhatsApp Button */}
              {step === 3 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto mb-4 flex items-center justify-center text-3xl font-bold">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold uppercase tracking-wider mb-3">
                    WhatsApp Yönlendirmesi Yapıldı
                  </div>

                  <h3 className="text-2xl font-serif font-bold text-slate-900 mb-2">Rezervasyon Talebiniz Hazırlandı</h3>
                  
                  <div className="inline-block px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold tracking-wider mb-4">
                    Takip Kodu: #{bookingCode}
                  </div>

                  <p className="text-slate-600 text-xs sm:text-sm mb-6 leading-relaxed max-w-md mx-auto">
                    Sayın <strong>{formData.name || "Misafirimiz"}</strong>, rezervasyon detaylarınız otel WhatsApp hattımıza aktarıldı. WhatsApp açılmadıysa aşağıdaki yeşil butona tıklayabilirsiniz.
                  </p>

                  {/* Summary Box */}
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left mb-6 text-xs space-y-2 max-w-md mx-auto">
                    <div className="flex justify-between text-slate-600">
                      <span>Seçilen:</span>
                      <strong className="text-slate-900">{formData.roomType}</strong>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Konaklama:</span>
                      <strong className="text-slate-900">{formData.checkIn} ➔ {formData.checkOut} ({nights} Gece)</strong>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Kişi:</span>
                      <strong className="text-slate-900">{formData.adults} Yetişkin, {formData.children} Çocuk</strong>
                    </div>
                    <div className="flex justify-between text-slate-600 border-t border-slate-200 pt-2 font-bold">
                      <span className="text-slate-900">Toplam Tutar:</span>
                      <strong className="text-amber-700 text-sm">{totalPrice.toLocaleString('tr-TR')} ₺</strong>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-center gap-3">
                    <a 
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp İle Gönder</span>
                    </a>
                    <button 
                      onClick={onClose}
                      className="px-6 py-3.5 bg-slate-900 text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      Pencereyi Kapat
                    </button>
                  </div>
                </motion.div>
              )}

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
