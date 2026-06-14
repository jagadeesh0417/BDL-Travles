'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Star, ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import ScrollReveal from '@/components/effects/ScrollReveal';
import { DESTINATIONS } from '@/lib/constants';

export default function Destinations() {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  return (
    <section id="destinations" className="section-soft relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Popular Destinations"
          subtitle="Handpicked destinations for your next adventure"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DESTINATIONS.map((dest, i) => (
            <ScrollReveal key={dest.id} delay={i * 0.15}>
              <motion.div
                className="group relative h-[400px] rounded-2xl overflow-hidden cursor-pointer shadow-luxury-lg"
                onHoverStart={() => setActiveCard(dest.id)}
                onHoverEnd={() => setActiveCard(null)}
                whileHover={{ scale: 1.015 }}
                transition={{ duration: 0.4 }}
              >
                <motion.div
                  className="absolute inset-0"
                  animate={{ scale: activeCard === dest.id ? 1.08 : 1 }}
                  transition={{ duration: 0.6 }}
                >
                  <img src={dest.image} alt={dest.name} className="w-full h-full object-cover" />
                </motion.div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                <div className="absolute top-4 left-4">
                  <span className="bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-medium text-white border border-white/20">
                    {dest.tag}
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <motion.div
                    animate={{ y: activeCard === dest.id ? -6 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-4 h-4 text-amber-400" />
                      <h3 className="text-2xl font-bold text-white">{dest.name}</h3>
                    </div>
                    <p className="text-gray-200 text-sm mb-3">{dest.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-amber-400">{dest.price}</span>
                      <a
                        href="/booking"
                        className="bg-white/20 backdrop-blur-md text-white text-sm px-5 py-2 rounded-lg flex items-center gap-2 hover:bg-white/30 transition-all opacity-0 group-hover:opacity-100"
                      >
                        Book Now <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
