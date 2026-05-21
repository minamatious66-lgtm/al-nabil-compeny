"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Building2 } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const phoneNumber = "201201461809"; 
  const navLinks = [
    { name: "الرئيسية", href: "#" },
    { name: "عن الشركة", href: "#about" },
    { name: "مشاريعنا", href: "#portfolio" }, 
    { name: "خدماتنا", href: "#services" },
    { name: "اتصل بنا", href: "#contact" },    
  ];

  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-brand-dark/95 backdrop-blur-md shadow-2xl border-b border-white/5 py-4" 
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="w-11 h-11 bg-gradient-to-br from-brand-gold to-yellow-600 flex items-center justify-center font-black text-brand-dark text-2xl shadow-lg shadow-brand-gold/20 transform group-hover:rotate-6 transition-transform duration-300">
            ن
          </div>
          <div className="flex flex-col text-right">
            <span className="text-xl font-black text-white tracking-wide group-hover:text-brand-gold transition-colors">
              الـنـبـيـل
            </span>
            <span className="text-[10px] text-gray-400 font-medium tracking-widest -mt-1 block">
              للمقاولات العامة
            </span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 text-white font-semibold text-sm">
          {navLinks.map((item, index) => (
            <a 
              key={index} 
              href={item.href} 
              className="hover:text-brand-gold transition-colors relative group py-2"
            >
              {item.name}
              <span className="absolute bottom-0 right-0 w-0 h-[2px] bg-brand-gold transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <a 
            href={`tel:${phoneNumber}`} 
            className="flex items-center gap-2 bg-brand-gold hover:bg-white text-brand-dark px-5 py-2.5 font-bold transition-all duration-300 transform hover:-translate-y-0.5 shadow-md hover:shadow-brand-gold/20 cursor-pointer"
          >
            <Phone size={16} />
            <span>طلب استشارة</span>
          </a>
        </div>

      
        <button 
          className="md:hidden text-white hover:text-brand-gold transition-colors cursor-pointer" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

     
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 right-0 bg-brand-dark/98 backdrop-blur-lg border-t border-white/5 p-6 flex flex-col gap-4 text-white text-right font-bold md:hidden shadow-2xl overflow-hidden"
          >
            {navLinks.map((item, index) => (
              <a 
                key={index} 
                href={item.href} 
                onClick={() => setIsOpen(false)} 
                className="hover:text-brand-gold py-2 border-b border-white/5 transition-colors block text-base"
              >
                {item.name}
              </a>
            ))}
            <a 
              href={`tel:${phoneNumber}`} 
              className="bg-brand-gold text-brand-dark py-3.5 flex items-center justify-center gap-2 font-black shadow-lg mt-2 transition-all active:scale-95"
            >
              <Phone size={18} /> 
              <span>اتصل بنا الآن</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}