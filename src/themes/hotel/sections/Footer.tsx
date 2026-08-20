import React from 'react';
import { Phone, Mail, MapPin, Heart } from 'lucide-react';

export default function Footer({ name = "SECRET HOTEL" }: { name?: string }) {
  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand & Mission */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-white shadow-md border border-amber-500/40 p-0.5 flex items-center justify-center shrink-0">
              <img src="/logo.jpg" alt={name} className="w-full h-full object-contain" />
            </div>
            <div className="text-xl font-serif text-slate-100 font-bold uppercase">{name}</div>
          </div>
          <p className="font-light text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
            Evinizdeki sıcaklığı, merkezi konum avantajı ve bütçe dostu konforla birleştiren güvenilir konaklama adresiniz.
          </p>
          <div className="text-xs text-amber-400 font-semibold flex items-center gap-1.5">
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
            <span>Misafir Sadakat Programı Üyesi</span>
          </div>
        </div>

        {/* Fast Links */}
        <div>
          <h4 className="text-slate-100 text-xs font-bold tracking-widest uppercase mb-4">Hızlı Menü</h4>
          <ul className="space-y-2.5 font-light text-xs sm:text-sm">
            <li><a href="#rooms" className="hover:text-amber-400 transition-colors">Odalar & Fiyatlar</a></li>
            <li><a href="#features" className="hover:text-amber-400 transition-colors">Neden Bizi Seçmelisiniz?</a></li>
            <li><a href="#dining" className="hover:text-amber-400 transition-colors">Restoran & Kahvaltı</a></li>
            <li><a href="#spa" className="hover:text-amber-400 transition-colors">Hamam & Sauna</a></li>
            <li><a href="#promotions" className="hover:text-amber-400 transition-colors">Sadakat Kampanyaları</a></li>
          </ul>
        </div>

        {/* Corporate & Trust */}
        <div>
          <h4 className="text-slate-100 text-xs font-bold tracking-widest uppercase mb-4">Kurumsal & Güven</h4>
          <ul className="space-y-2.5 font-light text-xs sm:text-sm">
            <li><a href="#story" className="hover:text-amber-400 transition-colors">Hakkımızda</a></li>
            <li><a href="#faq" className="hover:text-amber-400 transition-colors">Sıkça Sorulan Sorular</a></li>
            <li><a href="#promotions" className="hover:text-amber-400 transition-colors">Kurumsal Şirket Anlaşması</a></li>
            <li><a href="#contact" className="hover:text-amber-400 transition-colors">Ulaşım & Harita</a></li>
          </ul>
        </div>

        {/* Direct Contact */}
        <div>
          <h4 className="text-slate-100 text-xs font-bold tracking-widest uppercase mb-4">Doğrudan İletişim</h4>
          <div className="space-y-3 text-xs sm:text-sm font-light">
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-amber-500 shrink-0" />
              <a href="tel:+905527361313" className="hover:text-amber-400 transition-colors">+90 (552) 736 13 13</a>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-amber-500 shrink-0" />
              <a href="mailto:secretotelsisli@gmail.com" className="hover:text-amber-400 transition-colors">secretotelsisli@gmail.com</a>
            </p>
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <span>Ergenekon, Dolapdere Cd. No:104, 34375 Şişli / İstanbul</span>
            </p>
          </div>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-14 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
        <p>&copy; {new Date().getFullYear()} {name}. Tüm Hakları Saklıdır.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <span className="text-slate-400">En İyi Fiyat Garantisi • Güvenli Rezervasyon</span>
        </div>
      </div>
    </footer>
  );
}

