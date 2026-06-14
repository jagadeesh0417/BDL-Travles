'use client';
import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, Award, Users, Star } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import ScrollReveal from '@/components/effects/ScrollReveal';
import { EXPERIENCES } from '@/lib/constants';

function Counter({ target, suffix = '', duration = 2000 }: { target: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return <div ref={ref}><span className="text-4xl md:text-5xl font-bold gradient-text">{count}{suffix}</span></div>;
}

const stats = [
  { icon: TrendingUp, value: 100, suffix: 'K+', label: 'Happy Travelers' },
  { icon: Award, value: 50, suffix: '+', label: 'Destinations' },
  { icon: Users, value: 12, suffix: '+', label: 'Years Experience' },
  { icon: Star, value: 4.9, suffix: '', label: 'Rating' },
];

export default function Experience() {
  return (
    <section id="experience" className="section-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Journey"
          subtitle="A decade of creating memorable travel experiences"
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <ScrollReveal key={stat.label} delay={i * 0.15}>
                <div className="card-white p-8 rounded-2xl text-center hover:border-accent/30 transition-all duration-500">
                  <div className="w-14 h-14 rounded-xl bg-gold-gradient flex items-center justify-center mx-auto mb-4 shadow-gold">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <Counter target={stat.value} suffix={stat.suffix} />
                  <p className="text-text-secondary mt-2 font-medium">{stat.label}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <div className="relative">
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-[2px] bg-gradient-to-b from-accent via-amber-400 to-transparent hidden md:block" />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, i) => (
              <ScrollReveal key={exp.year} delay={i * 0.12} direction={i % 2 === 0 ? 'left' : 'right'}>
                <div className="relative md:pl-20">
                  <div className="absolute left-1 md:left-6 top-2 w-3 h-3 rounded-full bg-accent ring-4 ring-white hidden md:block" />
                  <div className="card-white p-8 rounded-2xl hover:border-accent/20 transition-all duration-500">
                    <span className="text-accent font-bold text-lg">{exp.year}</span>
                    <h3 className="text-2xl font-bold text-text-primary mt-2 mb-3">{exp.title}</h3>
                    <p className="text-text-secondary leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
