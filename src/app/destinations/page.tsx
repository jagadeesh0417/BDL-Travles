'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Star, ArrowRight } from 'lucide-react';
import PageLayout from '@/components/PageLayout';
import ScrollReveal from '@/components/effects/ScrollReveal';
import { DESTINATIONS } from '@/lib/constants';

export default function DestinationsPage() {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  return (
    <PageLayout>
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-amber-50/30 via-white to-orange-50/20 overflow-hidden">
        <div className="floating-shape w-[600px] h-[600px] bg-gradient-to-br from-amber-100/20 to-transparent top-[-20%] right-[-10%]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200/50 px-5 py-2 rounded-full text-sm font-medium text-accent mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Destinations
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-text-primary mb-6 leading-tight">
              Explore <span className="gradient-text">Destinations</span>
            </h1>
            <p className="text-lg md:text-xl text-text-secondary max-w-2xl leading-relaxed">
              Discover amazing places across India with our curated travel packages.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DESTINATIONS.map((dest, i) => (
              <ScrollReveal key={dest.id} delay={i * 0.1}>
                <motion.div
                  className="group relative rounded-3xl overflow-hidden cursor-pointer h-[400px]"
                  onHoverStart={() => setActiveCard(dest.id)}
                  onHoverEnd={() => setActiveCard(null)}
                >
                  <img src={dest.image} alt={dest.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="text-xs font-medium bg-white/90 text-text-primary px-3 py-1.5 rounded-full">{dest.tag}</span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-2xl font-bold text-white mb-2">{dest.name}</h3>
                    <p className="text-white/80 text-sm mb-4">{dest.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-accent">{dest.price}</span>
                      <a href="/booking" className="inline-flex items-center gap-2 text-sm font-medium text-white bg-accent/20 backdrop-blur-sm px-4 py-2 rounded-full hover:bg-accent/40 transition-all">
                        Book Now <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
