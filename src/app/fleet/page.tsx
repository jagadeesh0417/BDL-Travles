'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Wifi, Battery, Tv, Wind, Music, Sun, Cpu, ArrowRight } from 'lucide-react';
import PageLayout from '@/components/PageLayout';
import ScrollReveal from '@/components/effects/ScrollReveal';
import ParallaxTilt from '@/components/effects/ParallaxTilt';
import { FLEET } from '@/lib/constants';

const featureIcons: Record<string, React.ReactNode> = {
  'AC': <Wind className="w-3.5 h-3.5" />,
  'Sleeper': <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15h18M3 10h18M5 6h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z" /></svg>,
  'WiFi': <Wifi className="w-3.5 h-3.5" />,
  'USB Charging': <Battery className="w-3.5 h-3.5" />,
  'GPS Tracking': <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>,
  'Reclining': <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  'Washroom': <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>,
  'Pantry': <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>,
  'Entertainment': <Tv className="w-3.5 h-3.5" />,
  'Music System': <Music className="w-3.5 h-3.5" />,
  'LED TV': <Tv className="w-3.5 h-3.5" />,
  'Cooler': <Wind className="w-3.5 h-3.5" />,
  'Music': <Music className="w-3.5 h-3.5" />,
  'USB': <Battery className="w-3.5 h-3.5" />,
  'Tinted Glass': <Sun className="w-3.5 h-3.5" />,
  'Leather Seats': <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" /></svg>,
  'Sunroof': <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>,
  'Premium': <Cpu className="w-3.5 h-3.5" />,
  'Push-back': <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>,
  'Clean Interior': <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>,
};

export default function FleetPage() {
  const [filter, setFilter] = useState<'all' | 'bus' | 'car'>('all');
  const filtered = filter === 'all' ? FLEET : FLEET.filter((v) => v.type === filter);

  return (
    <PageLayout>
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-amber-50/30 via-white to-orange-50/20 overflow-hidden">
        <div className="floating-shape w-[600px] h-[600px] bg-gradient-to-br from-amber-100/20 to-transparent top-[-20%] right-[-10%]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200/50 px-5 py-2 rounded-full text-sm font-medium text-accent mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Our Fleet
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-text-primary mb-6 leading-tight">
              Premium <span className="gradient-text">Vehicle Fleet</span>
            </h1>
            <p className="text-lg md:text-xl text-text-secondary max-w-2xl leading-relaxed">
              Modern, comfortable, and well-maintained vehicles for every journey.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center gap-3 mb-12">
            {(['all', 'bus', 'car'] as const).map((f) => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-6 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                  filter === f ? 'bg-gold-gradient text-white shadow-gold' : 'bg-white border border-border-soft text-text-secondary hover:border-accent hover:text-accent'
                }`}
              >
                {f === 'all' ? 'All Vehicles' : f === 'bus' ? 'Buses' : 'Cars'}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={filter} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((vehicle, i) => (
                <ScrollReveal key={vehicle.id} delay={i * 0.1}>
                  <ParallaxTilt strength={5}>
                    <div className="group card-white p-6 rounded-2xl h-full cursor-default">
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${vehicle.gradient} flex items-center justify-center p-3 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                          <svg viewBox="0 0 200 120" className="w-full h-full text-white" fill="none">
                            {vehicle.type === 'bus' ? (
                              <><rect x="10" y="25" width="180" height="75" rx="8" fill="currentColor" opacity="0.9"/><rect x="20" y="15" width="140" height="20" rx="5" fill="currentColor" opacity="0.7"/><circle cx="50" cy="95" r="12" fill="#1a1a2e"/><circle cx="150" cy="95" r="12" fill="#1a1a2e"/></>
                            ) : (
                              <><path d="M20 65 L20 45 Q20 32 35 32 L50 32 L65 12 Q70 5 85 5 L145 5 Q160 5 165 12 L175 32 Q190 32 190 45 L190 65 Q190 70 185 70 L180 70" fill="currentColor" opacity="0.9"/><circle cx="50" cy="73" r="14" fill="#1a1a2e"/><circle cx="150" cy="73" r="14" fill="#1a1a2e"/></>
                            )}
                          </svg>
                        </div>
                        <div className="flex items-center gap-1.5 text-text-secondary">
                          <span className="text-xs">{vehicle.capacity}</span>
                          <Users className="w-3.5 h-3.5" />
                        </div>
                      </div>
                      <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-accent transition-colors">{vehicle.name}</h3>
                      <p className="text-text-secondary text-sm leading-relaxed mb-4">{vehicle.description}</p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {vehicle.features.map((feat) => (
                          <span key={feat} className="inline-flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg bg-gray-50 text-text-secondary border border-border-soft">
                            {featureIcons[feat] || null}{feat}
                          </span>
                        ))}
                      </div>
                      <div className="pt-4 border-t border-border-soft flex items-center justify-between">
                        <span className="text-xs text-text-secondary">{vehicle.capacity}</span>
                        <a href="/booking" className="text-xs font-medium text-accent hover:text-amber-700 transition-colors inline-flex items-center gap-1">
                          Book This <ArrowRight className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </ParallaxTilt>
                </ScrollReveal>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </PageLayout>
  );
}
