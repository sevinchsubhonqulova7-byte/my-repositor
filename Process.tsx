import React from 'react';
import { motion } from 'motion/react';
import { Search, Users, BookOpen, FileCheck, BarChart3, Award } from 'lucide-react';

export default function Process() {
  const steps = [
    { title: 'Sinov darsi', desc: 'Birinchi dars mutlaqo bepul va tanishuv uchun.', icon: Search },
    { title: 'Guruhga joylash', desc: 'Bilim darajangizga mos guruhni tanlaymiz.', icon: Users },
    { title: 'Dars jarayoni', desc: 'Zamonaviy metodika asosida qiziqarli darslar.', icon: BookOpen },
    { title: 'Oraliq testlar', desc: 'Har oyda bilimingizni tekshirib boramiz.', icon: FileCheck },
    { title: 'Natijalar tahlili', desc: 'Xatolar ustida ishlab, natijani yaxshilaymiz.', icon: BarChart3 },
    { title: 'Sertifikat', desc: 'Kursni muvaffaqiyatli tugatib, sertifikat oling.', icon: Award },
  ];

  return (
    <section id="process" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            O'quv <span className="text-accent">Jarayoni</span>
          </motion.h2>
          <p className="text-text/60">Bizda ta'lim qanday tashkil etilgan?</p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-accent/10 -translate-y-1/2 hidden lg:block"></div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 rounded-full bg-primary border-4 border-secondary flex items-center justify-center mb-6 group hover:border-accent transition-colors">
                  <step.icon className="text-accent" size={24} />
                </div>
                <div className="absolute top-8 -right-4 text-accent/20 text-4xl font-black hidden lg:block">
                  0{index + 1}
                </div>
                <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-sm text-text/50">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
