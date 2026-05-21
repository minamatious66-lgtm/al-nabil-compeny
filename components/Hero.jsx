"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Building2, HardHat, ShieldCheck, Award, MoveRight, Users } from 'lucide-react';

export default function Hero() {
  // صورة معمارية حقيقية لأبراج بنظام Base64 مشفرة داخل الكود مباشرة لتخطي حظر المتصفح (CORS)
  const base64ArchitectureImage = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'><rect width='100%' height='100%' fill='%230f172a'/><g stroke='%23cca43b' stroke-width='1' opacity='0.15'><line x1='0' y1='100' x2='800' y2='100'/><line x1='0' y1='200' x2='800' y2='200'/><line x1='0' y1='300' x2='800' y2='300'/><line x1='0' y1='400' x2='800' y2='400'/><line x1='100' y1='0' x2='100' y2='500'/><line x1='200' y1='0' x2='200' y2='500'/><line x1='300' y1='0' x2='300' y2='500'/><line x1='400' y1='0' x2='400' y2='500'/><line x1='500' y1='0' x2='500' y2='500'/><line x1='600' y1='0' x2='600' y2='500'/><line x1='700' y1='0' x2='700' y2='500'/></g><g fill='%231e293b' stroke='%23cca43b' stroke-width='2'><rect x='150' y='150' width='120' height='350' opacity='0.7'/><rect x='320' y='80' width='160' height='420' opacity='0.9'/><rect x='530' y='200' width='110' height='300' opacity='0.6'/></g><g fill='%23cca43b' opacity='0.4'><rect x='170' y='180' width='20' height='30'/><rect x='210' y='180' width='20' height='30'/><rect x='170' y='230' width='20' height='30'/><rect x='210' y='230' width='20' height='30'/><rect x='350' y='120' width='30' height='40'/><rect x='410' y='120' width='30' height='40'/><rect x='350' y='190' width='30' height='40'/><rect x='410' y='190' width='30' height='40'/><polygon points='320,80 400,20 480,80' fill='%23cca43b' opacity='0.2'/></g><path d='M300 80 L320 50 L350 80' stroke='%23cca43b' stroke-width='2' fill='none'/><text x='400' y='460' fill='%23cca43b' font-family='sans-serif' font-size='14' font-weight='bold' text-anchor='middle' opacity='0.7'>ARCHITECTURAL LIVE WORK</text></svg>";

  return (
    <section className="relative min-h-screen pt-28 flex flex-col justify-between bg-brand-dark font-sans overflow-hidden">
      
     
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:40px_40px] z-0" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center text-right my-auto">
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative flex justify-center order-2 lg:order-1 w-full"
        >
          <div className="absolute -inset-4 bg-brand-gold/10 rounded-3xl blur-2xl transition duration-500"></div>
          
          <div className="relative border border-white/10 bg-slate-950/80 backdrop-blur-md rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden flex flex-col">
            
            <div className="relative w-full h-52 overflow-hidden border-b border-white/10 bg-slate-900">
              <img 
                src={base64ArchitectureImage} 
                alt="معمار وأبراج شركة النبيل" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
            </div>

            
            <div className="p-6 flex flex-col justify-between flex-grow relative">
              <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#cca43b_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>
              
              <motion.div 
                animate={{ y: [0, -4, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="relative z-10 my-2 bg-gradient-to-r from-brand-gold via-yellow-500 to-brand-gold p-0.5 rounded-2xl shadow-xl shadow-brand-gold/10"
              >
                <div className="bg-slate-900 px-6 py-4 rounded-[14px] text-center">
                  <span className="text-xs text-brand-gold font-bold tracking-widest block mb-1">الموقع والمشروع الرئيسي</span>
                  <h2 className="text-xl md:text-2xl font-black text-white tracking-wide">
                    النبيل للمقاولات العامة
                  </h2>
                  <span className="text-[10px] text-gray-400 mt-1 block">جودة تتوارثها الأجيال - تنفيذ وإشراف هندسي صارم</span>
                </div>
              </motion.div>

              <div className="flex justify-between items-center bg-white/[0.02] border border-white/5 p-3 rounded-xl mt-4">
                <div className="flex items-center gap-2 text-gray-300">
                  <Users className="text-brand-gold w-5 h-5" />
                  <span className="text-xs font-bold">المدير التنفيذي والعملاء</span>
                </div>
                
                <motion.div 
                  animate={{ x: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="flex items-center gap-1 text-brand-gold font-bold text-xs"
                >
                  <span>يشيرون إلى جودة الشغل</span>
                  <MoveRight size={14} />
                </motion.div>
              </div>
            </div>

          </div>
        </motion.div>

        
        <div className="flex flex-col justify-center items-start lg:items-start text-right order-1 lg:order-2">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-brand-gold/15 border border-brand-gold/30 text-brand-gold px-4 py-2 rounded-full text-xs md:text-sm font-bold mb-6 backdrop-blur-sm"
          >
            <Building2 size={16} />
            <span>صروح ناطقة بالثقة .. نبتكر للمستقبل</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-4xl md:text-6xl font-black text-white leading-tight"
          >
            صُنّاع الأفق المعماري لشركة <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-yellow-200 to-brand-gold">
              النبيل للمقاولات العامة
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-gray-300 mt-6 text-base md:text-lg leading-relaxed font-medium max-w-xl"
          >
            نحن لا نبني جدراناً، بل نشيّد صروحاً من الثقة والتميز الهندسي. متخصصون في المقاولات العامة والإنشاءات الكبرى بأعلى المعايير العالمية في مدينة الغردقة.
          </motion.p>
        </div>

      </div>

      
      <div className="relative z-20 bg-slate-950/80 backdrop-blur-md border-t border-white/5 hidden lg:block w-full">
        <div className="max-w-7xl mx-auto grid grid-cols-3 divide-x divide-x-reverse divide-white/10 text-center py-6">
          <div className="flex items-center justify-center gap-4 text-white px-4">
            <HardHat className="text-brand-gold" size={32} />
            <div className="text-right">
              <h4 className="font-bold text-base">تنفيذ هندسي دقيق</h4>
              <p className="text-xs text-gray-400">بإشراف نخبة من المهندسين</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 text-white px-4">
            <ShieldCheck className="text-brand-gold" size={32} />
            <div className="text-right">
              <h4 className="font-bold text-base">أعلى معايير السلامة</h4>
              <p className="text-xs text-gray-400">التزام صارم بالجودة والأمان</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 text-white px-4">
            <Award className="text-brand-gold" size={32} />
            <div className="text-right">
              <h4 className="font-bold text-base">التزام بالجداول الزمنية</h4>
              <p className="text-xs text-gray-400">التزام صارم بالمواعيد</p>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}