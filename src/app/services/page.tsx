'use client';
import { motion } from 'framer-motion';
import { ArrowRight, Bus, Package, Car, Heart, Briefcase, Users, LucideIcon } from 'lucide-react';
import PageLayout from '@/components/PageLayout';
import SectionHeading from '@/components/ui/SectionHeading';
import ScrollReveal from '@/components/effects/ScrollReveal';
import ParallaxTilt from '@/components/effects/ParallaxTilt';
import { SERVICES } from '@/lib/constants';

const iconMap: Record<string, LucideIcon> = {
  Bus, Package, Car, Heart, Briefcase, Users,
};

export default function ServicesPage() {
  return (
    <PageLayout>
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-amber-50/30 via-white to-orange-50/20 overflow-hidden">
        <div className="floating-shape w-[600px] h-[600px] bg-gradient-to-br from-amber-100/20 to-transparent top-[-20%] right-[-10%]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200/50 px-5 py-2 rounded-full text-sm font-medium text-accent mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Our Services
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-text-primary mb-6 leading-tight">
              Premium Travel <span className="gradient-text">Services</span>
            </h1>
            <p className="text-lg md:text-xl text-text-secondary max-w-2xl leading-relaxed">
              From luxury bus bookings to curated tour packages, we offer comprehensive travel solutions tailored to your needs.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, i) => {
              const Icon = iconMap[service.icon];
              return (
                <ScrollReveal key={service.id} delay={i * 0.1}>
                  <ParallaxTilt strength={6}>
                    <div className="group card-white p-8 rounded-2xl h-full cursor-default">
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                        {Icon && <Icon className="w-7 h-7 text-white" />}
                      </div>
                      <h3 className="text-xl font-semibold text-text-primary mb-3 group-hover:text-accent transition-colors">{service.title}</h3>
                      <p className="text-text-secondary leading-relaxed text-sm mb-6">{service.description}</p>
                      <a href="/booking" className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-amber-700 transition-colors group/link">
                        Book Now <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                      </a>
                    </div>
                  </ParallaxTilt>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
