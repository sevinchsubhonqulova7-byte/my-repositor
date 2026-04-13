import React from 'react';
import { GraduationCap, Instagram, Youtube, Send } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-secondary/50 pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <a href="#home" className="flex items-center gap-2 mb-6">
              <div className="bg-accent p-2 rounded-lg">
                <GraduationCap className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-serif font-bold tracking-tighter text-white">
                ALI <span className="text-accent">ACADEMY</span>
              </span>
            </a>
            <p className="text-text/50 text-sm leading-relaxed mb-8">
              Zamonaviy ta'lim markazi. Biz bilan kelajagingizni bugundan quring. Sifatli ta'lim — muvaffaqiyat garovi.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-accent transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-accent transition-all">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Tezkor havolalar</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-text/50 hover:text-accent transition-colors">Bosh sahifa</a></li>
              <li><a href="#subjects" className="text-text/50 hover:text-accent transition-colors">Fanlar</a></li>
              <li><a href="#courses" className="text-text/50 hover:text-accent transition-colors">Kurslar</a></li>
              <li><a href="#about" className="text-text/50 hover:text-accent transition-colors">Haqimizda</a></li>
              <li><a href="/admin" className="text-text/20 hover:text-accent transition-colors text-[10px] uppercase tracking-widest">Admin Panel</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Yordam</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-text/50 hover:text-accent transition-colors">Tez-tez so'raladigan savollar</a></li>
              <li><a href="#" className="text-text/50 hover:text-accent transition-colors">Maxfiylik siyosati</a></li>
              <li><a href="#" className="text-text/50 hover:text-accent transition-colors">Foydalanish shartlari</a></li>
              <li><a href="#contact" className="text-text/50 hover:text-accent transition-colors">Bog'lanish</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Yangiliklar</h4>
            <p className="text-text/50 text-sm mb-6">Eng so'nggi yangiliklar va chegirmalardan xabardor bo'ling.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Emailingiz"
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:border-accent w-full"
              />
              <button className="bg-accent text-white p-2 rounded-xl hover:bg-accent/80 transition-colors">
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center">
          <p className="text-text/30 text-xs">
            © 2024 ALI ACADEMY. Barcha huquqlar himoyalangan.
          </p>
        </div>
      </div>
    </footer>
  );
}
