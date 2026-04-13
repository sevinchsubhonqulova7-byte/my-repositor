import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Clock, Wallet, Calendar, X, Send } from 'lucide-react';
import { Course } from '../types';

interface CoursesProps {
  courses: Course[];
  onEnroll: (courseName: string, name: string, phone: string) => void;
}

export default function Courses({ courses, onEnroll }: CoursesProps) {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [formData, setFormData] = useState({ name: '', phone: '' });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCourse) {
      onEnroll(selectedCourse.name, formData.name, formData.phone);
      setIsSent(true);
      setTimeout(() => {
        setIsSent(false);
        setSelectedCourse(null);
        setFormData({ name: '', phone: '' });
      }, 2000);
    }
  };

  return (
    <section id="courses" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            O'quv <span className="text-accent">Kurslari</span>
          </motion.h2>
          <p className="text-text/60 max-w-2xl mx-auto">
            O'zingizga mos bo'lgan o'quv rejasini tanlang va bugunoq darslarni boshlang.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-8 rounded-3xl border transition-all duration-500 hover:-translate-y-2 flex flex-col ${
                index === 2 ? 'bg-accent border-accent shadow-2xl shadow-accent/20' : 'bg-secondary/50 border-white/10 hover:border-accent/50'
              }`}
            >
              {index === 2 && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-accent text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest">
                  Eng ommabop
                </div>
              )}
              
              <h3 className={`text-2xl font-bold mb-6 ${index === 2 ? 'text-white' : 'text-white'}`}>
                {course.name}
              </h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <Clock size={18} className={index === 2 ? 'text-white/70' : 'text-accent'} />
                  <span className={`text-sm ${index === 2 ? 'text-white/80' : 'text-text/70'}`}>{course.duration}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar size={18} className={index === 2 ? 'text-white/70' : 'text-accent'} />
                  <span className={`text-sm ${index === 2 ? 'text-white/80' : 'text-text/70'}`}>{course.lessonsPerWeek}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Wallet size={18} className={index === 2 ? 'text-white/70' : 'text-accent'} />
                  <span className={`text-sm ${index === 2 ? 'text-white/80' : 'text-text/70'}`}>{course.price}</span>
                </div>
              </div>

              <p className={`text-sm mb-8 leading-relaxed flex-1 ${index === 2 ? 'text-white/70' : 'text-text/50'}`}>
                {course.description}
              </p>

              <button 
                onClick={() => setSelectedCourse(course)}
                className={`w-full py-4 rounded-2xl font-bold transition-all ${
                  index === 2 ? 'bg-white text-accent hover:bg-white/90' : 'bg-accent/10 text-accent hover:bg-accent hover:text-white'
                }`}
              >
                Yozilish
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Enrollment Modal */}
      <AnimatePresence>
        {selectedCourse && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCourse(null)}
              className="absolute inset-0 bg-primary/80 backdrop-blur-sm"
            ></motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative glass-card max-w-md w-full p-8"
            >
              <button 
                onClick={() => setSelectedCourse(null)}
                className="absolute top-6 right-6 text-text/40 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>

              <h3 className="text-2xl font-bold mb-2">Kursga yozilish</h3>
              <p className="text-accent font-medium mb-8">{selectedCourse.name}</p>

              {isSent ? (
                <div className="text-center py-10">
                  <div className="bg-green-500/20 text-green-500 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={32} />
                  </div>
                  <h4 className="text-xl font-bold mb-2">Muvaffaqiyatli!</h4>
                  <p className="text-text/60">Sizning so'rovingiz yuborildi. Tez orada bog'lanamiz.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-text/60 mb-2">Ism Familyangiz</label>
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
                  <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                    <Send size={18} /> Yuborish
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
