"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpLeft } from "lucide-react";

// 9 مشاريع ضخمة ومتنوعة في أفخم مناطق الغردقة
const projectsData = [
  {
    id: 1,
    title: "منتجع أبراج النبيل ريزورت الفاخر",
    category: "سكني",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=600",
    location: "طريق القرى، الغردقة",
  },
  {
    id: 2,
    title: "الممشى السياحي الجديد - المرحلة الثانية",
    category: "تجاري",
    image: "https://images.unsplash.com/photo-1555636222-cae831e670b3?q=80&w=600",
    location: "الممشى السياحي، الغردقة",
  },
  {
    id: 3,
    title: "مجمع مكاتب الجونة الإداري المطور",
    category: "إداري",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600",
    location: "الجونة، الغردقة",
  },
  {
    id: 4,
    title: "صروح قرية مرسى النبيل السكنية",
    category: "سكني",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=600",
    location: "سهل حشيش، الغردقة",
  },
  {
    id: 5,
    title: "مستشفى الغردقة الدولي التخصصي",
    category: "إداري",
    image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce2?q=80&w=600",
    location: "وسط البلد، الغردقة",
  },
  {
    id: 6,
    title: "مارينا النبيل لليخوت والمحلات العالمية",
    category: "تجاري",
    image: "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?q=80&w=600",
    location: "مارينا الغردقة، شيرتون",
  },
  {
    id: 7,
    title: "مجمع أبراج النبيل سكاي لاين السكني",
    category: "سكني",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=600",
    location: "شمال الأحياء، الغردقة",
  },
  {
    id: 8,
    title: "مول داون تاون التجاري الفاخر",
    category: "تجاري",
    image: "https://images.unsplash.com/photo-1567449303078-57bd1edd5e1a?q=80&w=600",
    location: "الكوثر، الغردقة",
  },
  {
    id: 9,
    title: "المركز الطبي العالمي للأبحاث",
    category: "إداري",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=600",
    location: "طريق المطار، الغردقة",
  },
];

const categories = ["الكل", "سكني", "تجاري", "إداري"];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("الكل");

  const filteredProjects = activeCategory === "الكل"
    ? projectsData
    : projectsData.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 bg-brand-light">
      <div className="max-w-7xl mx-auto px-6">
        
      
        <div className="text-center mb-16">
          <span className="text-brand-gold font-bold text-sm uppercase tracking-wider block mb-3">
            سجل إنجازاتنا في البحر الأحمر
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-brand-dark mb-4">
            مشاريع ومبانٍ شيّدناها بـ <span className="text-brand-gold">فخر</span>
          </h2>
          <div className="w-24 h-1 bg-brand-gold mx-auto rounded-full"></div>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat, index) => (
            <button
              key={index}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 font-bold text-sm transition-all duration-300 cursor-pointer ${
                activeCategory === cat
                  ? "bg-brand-dark text-brand-gold border-b-2 border-brand-gold shadow-lg"
                  : "bg-white text-brand-navy hover:bg-brand-dark hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="group relative bg-brand-dark overflow-hidden shadow-2xl h-[420px] flex items-end cursor-pointer"
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
                  style={{ backgroundImage: `url(${project.image})` }}
                />
                  

                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/30 to-transparent opacity-85 group-hover:opacity-90 transition-opacity duration-300" />

                <div className="relative z-20 p-6 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-brand-gold font-bold text-xs bg-brand-dark/90 px-3 py-1 inline-block mb-2 border border-brand-gold/20">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-black text-white mb-1 group-hover:text-brand-gold transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 text-xs font-light mb-4">
                    {project.location}
                  </p>
                  
                  <div className="flex items-center gap-2 text-brand-gold text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span>عرض تفاصيل الصرح</span>
                    <ArrowUpLeft size={16} />
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 h-[3px] bg-brand-gold w-0 group-hover:w-full transition-all duration-500" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}