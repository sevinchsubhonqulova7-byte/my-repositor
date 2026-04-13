import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Send, MapPin, Clock, MessageSquare } from 'lucide-react';
import { AppData } from '../types';

interface ContactProps {
  contactInfo: AppData['contactInfo'];
  onSendMessage: (msg: { name: string; phone: string; message: string }) => void;
}

export default function Contact({ contactInfo, onSendMessage }: ContactProps) {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSendMessage(formData);
    setIsSent(true);
    setFormData({ name: '', phone: '', message: '' });
    setTimeout(() => setIsSent(false), 5000);
  };

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Biz bilan <span className="text-accent">Bog'laning</span>
            </h2>
            <p className="text-text/60 mb-12">
              Savollaringiz bormi? Bizga yozing yoki qo'ng'iroq qiling. Biz sizga yordam berishdan mamnunmiz.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="bg-accent/10 w-14 h-14 rounded-2xl flex items-center justify-center shrink-0">
                  <Phone className="text-accent" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Telefon raqam</h4>
                  <p className="text-text/60">{contactInfo.phone}</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="bg-accent/10 w-14 h-14 rounded-2xl flex items-center justify-center shrink-0">
                  <MapPin className="text-accent" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Manzil</h4>
                  <p className="text-text/60">{contactInfo.address}</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="bg-accent/10 w-14 h-14 rounded-2xl flex items-center justify-center shrink-0">
                  <Clock className="text-accent" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Ish vaqti</h4>
                  <p className="text-text/60">{contactInfo.workingHours}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10"
          >
            <h3 className="text-2xl font-bold mb-8">Xabar qoldiring</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-text/60 mb-2">Ismingiz</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-accent outline-none transition-colors"
                  placeholder="Ismingizni kiriting"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text/60 mb-2">Telefon raqamingiz</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-accent outline-none transition-colors"
                  placeholder="+998 90 123 45 67"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text/60 mb-2">Xabaringiz</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-accent outline-none transition-colors resize-none"
                  placeholder="Xabaringizni yozing..."
                ></textarea>
              </div>
              <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                <Send size={18} /> Yuborish
              </button>
            </form>
            
            {isSent && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 p-4 bg-green-500/20 border border-green-500/50 rounded-xl text-green-400 text-center text-sm"
              >
                Xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog'lanamiz.
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
