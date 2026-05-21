"use client";

import React, { useState } from 'react';

export default function ContactAndFooter() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'general',
    message: ''
  });

  const phoneNumber = "201201461809"; 
  const handleSubmit = (e) => {
    e.preventDefault();
    
    
    const serviceNames = {
      general: "مقاولات عامة وبناء",
      finishing: "تشطيبات وديكور",
      design: "تصميم هندسي ومعماري",
      infrastructure: "أعمال البنية التحتية"
    };

    const whatsappMessage = `السلام عليكم شركة النبيل،%0A` +
      `لدى طلب استشارة جديد من الموقع:%0A%0A` +
      `👤 *الاسم:* ${encodeURIComponent(formData.name)}%0A` +
      `📞 *رقم الهاتف:* ${encodeURIComponent(formData.phone)}%0A` +
      `🛠️ *نوع الخدمة:* ${encodeURIComponent(serviceNames[formData.service])}%0A` +
      `📝 *تفاصيل المشروع:* ${encodeURIComponent(formData.message || "لم يتم تحديد تفاصيل إضافية")}`;

      
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${whatsappMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="bg-slate-50 text-slate-900 border-t border-slate-200 font-sans">
      

      <section id="contact" className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        

        <div className="space-y-6">
          <span className="text-amber-600 font-bold text-sm tracking-wider uppercase block">تواصل معنا</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-950">هل أنت جاهز لبدء مشروعك القادم؟</h2>
          <p className="text-slate-600 leading-relaxed">
            شركة النبيل للمقاولات العامة تضع خبرتها بين يديك. تواصل معنا اليوم لمناقشة تفاصيل مشروعك والحصول على استشارة فنية مجانية من مهندسينا.
          </p>
          
          <div className="space-y-4 pt-4">
           
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-slate-900 text-amber-500 flex items-center justify-center text-xl shrink-0">
                📞
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-500">اتصل بنا مباشرة</h4>
                <a href={`tel:${phoneNumber}`} className="text-lg font-bold hover:text-amber-600 inline-block" style={{ direction: 'ltr' }}>
                  +20 120 146 1809
                </a>
              </div>
            </div>

           
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center text-xl shrink-0">
                💬
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-500">مراسلة فورية عبر الواتساب</h4>
                <a 
                  href={`https://wa.me/${phoneNumber}?text=أود%20الاستفسار%20عن%20خدمات%20المقاولات`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-lg font-bold text-emerald-600 hover:underline"
                >
                  ارسل رسالة واتساب مباشرة
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-slate-900 text-amber-500 flex items-center justify-center text-xl shrink-0">
                📍
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-500">مقر الشركة الرئيسي</h4>
                <p className="text-base font-semibold text-slate-800">
                  مصر :الغردقة، الكوثر
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-100 border border-slate-100">
          <h3 className="text-xl font-bold text-slate-950 mb-6 text-center">أرسل لنا طلب استشارة</h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">الاسم الكريم</label>
              <input 
                type="text" 
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="أدخل اسمك بالكامل" 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">رقم الهاتف للتواصل</label>
              <input 
                type="tel" 
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="01xxxxxxxxx" 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">نوع الخدمة المطلوبة</label>
              <select 
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900 bg-white"
              >
                <option value="general">مقاولات عامة وبناء</option>
                <option value="finishing">تشطيبات وديكور</option>
                <option value="design">تصميم هندسي ومعماري</option>
                <option value="infrastructure">أعمال البنية التحتية</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">تفاصيل المشروع (اختياري)</label>
              <textarea 
                rows="4" 
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="نحن نبني المستقبل في روح الطبيعه" 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900"
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="w-full py-4 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-colors cursor-pointer text-center flex items-center justify-center gap-2"
            >
              <span>إرسال الطلب عبر الواتساب</span>
              <span>💬</span>
            </button>
          </form>
        </div>

      </section>

      <footer className="bg-slate-950 text-slate-400 pt-12 pb-6 border-t border-slate-900">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-slate-900">
          
          
          <div className="space-y-4">
            {/* اللوجو ـ  */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-tr from-amber-600 to-amber-400 rounded-lg flex items-center justify-center font-black text-slate-950 text-xl shadow-lg shadow-amber-500/20">
                N
              </div>
              <div>
                <span className="text-xl font-black text-white tracking-wide block leading-none">الـنـبـيـل</span>
                <span className="text-[10px] text-amber-500 font-bold uppercase tracking-widest">للمقاولات العامة</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed pt-2">
              شركة رائدة في مجال المقاولات العامة والإنشاءات والتشطيبات في الغردقة ومحافظة البحر الأحمر. نلتزم بأعلى معايير الجودة والإتقان الفني.
            </p>
          </div>

          
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base">روابط سريعة</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-amber-500 transition-colors">الرئيسية</a></li>
              <li><a href="#portfolio" className="hover:text-amber-500 transition-colors">معرض الأعمال (البورتفوليو)</a></li>
              <li><a href="#contact" className="hover:text-amber-500 transition-colors">اتصل بنا</a></li>
            </ul>
          </div>

          
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base">مناطق الخدمة وساعات العمل</h4>
            <p className="text-sm">
              📍 المقر الرئيسي: الغردقة - منطقة الكوثر.
            </p>
            <p className="text-sm">
              ⏰ أيام العمل: من السبت إلى الخميس (من 9 صباحاً حتى 6 مساءً).
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 pt-6 flex flex-col md:flex-row justify-between items-center text-xs gap-4">
          <p>© {new Date().getFullYear()} شركة النبيل للمقاولات العامة. جميع الحقوق محفوظة.</p>
          <p className="text-slate-600">تم التطوير بكل إتقان</p>
        </div>
      </footer>

    </div>
  );
}