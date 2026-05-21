"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  const features = [
    "التزام صارم بالجداول الزمنية ومواعيد التسليم.",
    "إشراف هندسي دقيق في كافة مراحل التأسيس والخرسانات.",
    "خبرة طويلة بمواد البناء وطبيعة الأرض في الغردقة.",
    "أسعار تنافسية وحلول تمويلية تناسب ميزانية مشروعك."
  ];

  return (
    <section id="about" className="bg-slate-950 py-24 border-t border-white/5 relative font-sans overflow-hidden">
      
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        
        <div className="relative group order-2 lg:order-1">
          <div className="absolute -inset-2 bg-gradient-to-r from-brand-gold to-amber-500 rounded-2xl blur opacity-10 group-hover:opacity-25 transition duration-300"></div>
          <div className="relative rounded-2xl overflow-hidden border border-white/10 aspect-video lg:aspect-square shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80" 
              alt="نبذة عن شركة النبيل" 
              className="w-full h-full object-cover transform group-hover:scale-103 transition-transform duration-500"
            />
          </div>
        </div>

       
        <div className="text-right order-1 lg:order-2">
          <span className="text-brand-gold font-bold text-sm bg-brand-gold/10 px-4 py-1.5 rounded-full inline-block mb-4">من نحن؟</span>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight">
            شركة النبيل للمقاولات.. <br/>
            <span className="text-brand-gold">دقة في التنفيذ، أمان للمستقبل</span>
          </h2>
          <p className="text-gray-400 text-base md:text-lg mb-8 leading-relaxed">
            تأسست شركة النبيل لتكون واجهتك الأولى والأكثر أماناً في قطاع المقاولات العامة والتشطيبات بمحافظة البحر الأحمر. نحن ندمج بين الخبرة الميدانية الطويلة والتخطيط الهندسي الحديث لنقدم صروحاً إنشائية ومعمارية تتسم بالفخامة وتطابق أعلى معايير الجودة والكود المصري للبناء.
          </p>

        
          <div className="space-y-4">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3 justify-end">
                <span className="text-gray-300 font-medium text-sm md:text-base">{feature}</span>
                <CheckCircle2 className="text-brand-gold w-5 h-5 flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}