import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { Subject } from '../types';

interface SubjectsProps {
  subjects: Subject[];
}

export default function Subjects({ subjects }: SubjectsProps) {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);

  return (
    <section id="subjects" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Bizning <span className="text-accent">Fanlar</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-text/60 max-w-2xl mx-auto"
          >
            Siz uchun eng kerakli va qiziqarli fanlar to'plami. Har bir fan bo'yicha yuqori malakali mutaxassislar dars beradi.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {subjects.map((subject, index) => {
            const IconComponent = (Icons as any)[subject.icon] || Icons.Book;
            return (
              <motion.div
                key={subject.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card group flex flex-col"
              >
                <div className="bg-accent/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent transition-colors">
                  <IconComponent className="text-accent group-hover:text-white transition-colors" size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3">{subject.name}</h3>
                <p className="text-text/60 text-sm mb-4 line-clamp-2">
                  {subject.description}
                </p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                  <span className="text-xs text-text/40">Tajriba: {subject.teacherExperience}</span>
                  <button 
                    onClick={() => setSelectedSubject(subject)}
                    className="text-accent text-sm font-bold hover:underline"
                  >
                    Batafsil
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Subject Detail Modal */}
      <AnimatePresence>
        {selectedSubject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSubject(null)}
              className="absolute inset-0 bg-primary/80 backdrop-blur-sm"
            ></motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative glass-card max-w-2xl w-full p-8 md:p-12 overflow-y-auto max-h-[90vh]"
            >
              <button 
                onClick={() => setSelectedSubject(null)}
                className="absolute top-6 right-6 text-text/40 hover:text-white transition-colors"
              >
                <Icons.X size={24} />
              </button>
              
              <div className="flex items-center gap-4 mb-8">
                <div className="bg-accent p-4 rounded-2xl">
                  {React.createElement((Icons as any)[selectedSubject.icon] || Icons.Book, { className: "text-white", size: 32 })}
                </div>
                <div>
                  <h3 className="text-3xl font-bold">{selectedSubject.name}</h3>
                  <p className="text-accent font-medium">Tajriba: {selectedSubject.teacherExperience}</p>
                </div>
              </div>

              <div className="prose prose-invert max-w-none">
                <p className="text-lg text-text/80 leading-relaxed whitespace-pre-wrap">
                  {selectedSubject.fullDescription || selectedSubject.description}
                </p>
              </div>

              <div className="mt-10 pt-8 border-t border-white/10 flex justify-end">
                <button 
                  onClick={() => setSelectedSubject(null)}
                  className="btn-primary"
                >
                  Yopish
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
