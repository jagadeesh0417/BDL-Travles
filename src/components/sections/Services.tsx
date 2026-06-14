'use client';
import { Bus, Package, Car, Heart, Briefcase, Users, LucideIcon } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import ScrollReveal from '@/components/effects/ScrollReveal';
import ParallaxTilt from '@/components/effects/ParallaxTilt';
import { SERVICES } from '@/lib/constants';

const iconMap: Record<string, LucideIcon> = {
  Bus, Package, Car, Heart, Briefcase, Users,
};

export default function Services() {
  return (
    <section id="services" className="section-soft relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Services"
          subtitle="Premium travel services tailored for your perfect journey"
        />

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
                    <h3 className="text-xl font-semibold text-text-primary mb-3 group-hover:text-accent transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-text-secondary leading-relaxed text-sm">
                      {service.description}
                    </p>
                  </div>
                </ParallaxTilt>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
