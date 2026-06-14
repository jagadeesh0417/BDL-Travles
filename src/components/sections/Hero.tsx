'use client';
import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import dynamic from 'next/dynamic';

const FloatingEcosystem = dynamic(() => import('@/components/3d/FloatingEcosystem'), { ssr: false });

export default function Hero() {
  const [scrollOffset, setScrollOffset] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollOffset(Math.min(window.scrollY / 600, 1));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-white"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50/30 via-white to-orange-50/20" />
      <div className="floating-shape w-[800px] h-[800px] bg-gradient-to-br from-amber-100/20 to-transparent top-[-20%] right-[-20%]" />
      <div className="floating-shape w-[500px] h-[500px] bg-gradient-to-br from-orange-100/20 to-transparent bottom-[-20%] left-[-10%]" />

      <div className="absolute inset-0 z-0 opacity-40">
        <FloatingEcosystem scrollOffset={scrollOffset} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-6"
          >
            <span className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200/50 px-5 py-2 rounded-full text-sm font-medium text-accent">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Premium Travel Experiences
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-text-primary mb-6 leading-[1.05] tracking-tight"
          >
            Experience Travel
            <br />
            <span className="gradient-text">Beyond Boundaries</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="text-lg md:text-xl text-text-secondary max-w-xl mb-10 leading-relaxed"
          >
            Premium journeys crafted for every destination. Luxury buses, executive cars, 
            and curated travel experiences across India.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a href="/booking" className="btn-primary text-lg px-8 py-4 flex items-center justify-center gap-2 group">
              Book Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="/fleet" className="btn-secondary text-lg px-8 py-4">
              View Our Fleet
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <ChevronDown className="w-5 h-5 text-text-secondary" />
        </motion.div>
      </motion.div>
    </section>
  );
}
