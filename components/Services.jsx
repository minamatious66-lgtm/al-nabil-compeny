"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { HardHat, Paintbrush, Ruler, ShieldCheck } from 'lucide-react';

export default function Services() {
  const servicesData = [
    { icon: <HardHat className="w-8 h-8 text-brand-gold" />, title: "مقاولات عامة وبناء", desc: "تنفيذ كافة أعمال الإنشاءات والمباني من التأسيس وحتى الخرسانات." },
    { icon: <Paintbrush className="w-8 h-8 text-brand-gold" />, title: "تشطيبات وديكور", desc: "نحول الجدران الصامتة إلى لوحات فنية. تشطيبات لوكس وسوبر لوكس." },
    { icon: <Ruler className="w-8 h-8 text-brand-gold" />, title: "تصميم هندسي ومعماري", desc: "تخطيط ذكي واستغلال مثالي للمساحات من خلال رسومات هندسية 3D." },
    { icon: <ShieldCheck className="w-8 h-8 text-brand-gold" />, title: "إشراف هندسي وتأمين جودة", desc: "متابعة دورية وصارمة لكل خطوة في موقع التنفيذ بالغردقة." }
  ];

  return (
    <section id="services" className="bg-brand-dark py-24 border-t border-white/5 relative font-sans">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <span className="text-brand-gold font-bold text-sm bg-brand-gold/10 px-4 py-1.5 rounded-full inline-block mb-4">ماذا نقدم؟</span>
          <h2 className="text-3xl md:text-5xl font-black text-white">خدمات هندسية متكاملة</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesData.map((service, index) => (
            <a
              key={index}
              href="#contact" // 👈 ده اللي بيخليه ينزل للفورم تحت لما تضغط عليه
              className="bg-white/[0.02] border border-white/5 p-8 rounded-2xl transition-all duration-300 block hover:-translate-y-2 hover:border-brand-gold/40 text-right"
            >
              <div className="w-14 h-14 bg-white/[0.03] border border-white/10 rounded-xl flex items-center justify-center mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
              <div className="mt-6 text-xs font-bold text-brand-gold">طلب الخدمة ←</div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}