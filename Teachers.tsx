import React from 'react';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { Teacher } from '../types';

interface TeachersProps {
  teachers: Teacher[];
}

export default function Teachers({ teachers }: TeachersProps) {
  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Bizning <span className="text-accent">Ustozlar</span>
          </motion.h2>
          <p className="text-text/60">O'z sohasining mutaxassislari bilan tanishing.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teachers.map((teacher, index) => (
            <motion.div
              key={teacher.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-3xl aspect-[4/5] mb-6">
                <img
                  src={teacher.image}
                  alt={teacher.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-60"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={i < Math.floor(teacher.rating) ? 'fill-accent text-accent' : 'text-white/20'}
                      />
                    ))}
                    <span className="text-xs font-bold ml-1">{teacher.rating}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{teacher.name}</h3>
                  <p className="text-sm text-accent font-medium">{teacher.subject}</p>
                </div>
              </div>
              <div className="flex items-center justify-between px-2">
                <span className="text-sm text-text/50">Tajriba: {teacher.experience}</span>
                <div className="flex gap-2">
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center hover:bg-accent transition-colors cursor-pointer">
                    <span className="text-[10px] font-bold">In</span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center hover:bg-accent transition-colors cursor-pointer">
                    <span className="text-[10px] font-bold">Tg</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
