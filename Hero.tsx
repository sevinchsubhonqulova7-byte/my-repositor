import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Users, BookOpen, Award, Clock } from 'lucide-react';
import { AppData } from '../types';

interface HeroProps {
  stats: AppData['stats'];
  heroImage: string;
}

export default function Hero({ stats, heroImage }: HeroProps) {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-accent/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent-light/20 rounded-full blur-[100px] animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-4 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-bold mb-6">
              PREMIUM TA'LIM MARKAZI
            </span>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Bilim — <br />
              <span className="text-accent">Kelajagingiz</span> Kaliti
            </h1>
            <p className="text-lg text-text/70 mb-8 max-w-lg">
              ALI ACADEMY bilan orzularingizga bir qadam yaqinlashing. Biz sizga eng zamonaviy metodika va tajribali ustozlar yordamida sifatli ta'lim beramiz.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="btn-primary flex items-center gap-2">
                Kursga yozilish <ArrowRight size={18} />
              </a>
              <a href="#about" className="btn-outline">
                Batafsil
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border border-white/10 aspect-[4/3] max-w-2xl mx-auto lg:max-w-none bg-white/5">
              <img
                src={heroImage}
                alt="Academy"
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent pointer-events-none"></div>
            </div>
            
            {/* Floating Stats */}
            <div className="absolute -bottom-10 -left-10 glass p-6 rounded-2xl shadow-xl floating z-20 hidden md:block">
              <div className="flex items-center gap-4">
                <div className="bg-accent p-3 rounded-xl">
                  <Users className="text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{stats.students}</div>
                  <div className="text-xs text-text/60">O'quvchilar</div>
                </div>
              </div>
            </div>

            <div className="absolute -top-10 -right-10 glass p-6 rounded-2xl shadow-xl floating z-20 hidden md:block" style={{ animationDelay: '1.5s' }}>
              <div className="flex items-center gap-4">
                <div className="bg-accent-light p-3 rounded-xl">
                  <Award className="text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{stats.successRate}</div>
                  <div className="text-xs text-text/60">Muvaffaqiyat</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Stats Bar */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'O\'quvchilar', value: stats.students, icon: Users },
            { label: 'Fanlar', value: stats.subjects, icon: BookOpen },
            { label: 'Muvaffaqiyat', value: stats.successRate, icon: Award },
            { label: 'Tajriba', value: stats.experience, icon: Clock },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-text/50 uppercase tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
