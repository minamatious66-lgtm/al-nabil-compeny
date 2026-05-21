"use client";
import React from 'react';
import Navbar from "@/components/Navbar";
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Portfolio from "@/components/Portfolio";
import ContactAndFooter from '@/components/ContactAndFooter';

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-dark overflow-x-hidden">
      <Navbar />
      
      <Hero />
      
      <About />
      
      <Services />
      
      <Portfolio />
      
      <ContactAndFooter />
      
    </main>
  );
}