'use client';
import ScrollReveal from '@/components/effects/ScrollReveal';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
}

export default function SectionHeading({ title, subtitle, align = 'center' }: SectionHeadingProps) {
  return (
    <ScrollReveal className={`mb-14 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      <span className="inline-block text-sm font-semibold tracking-widest uppercase text-accent mb-4">
        BDL Travels
      </span>
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary mb-5 leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className="w-16 h-1 bg-gold-gradient rounded-full mx-auto mt-6" style={align === 'left' ? { marginLeft: 0 } : {}} />
    </ScrollReveal>
  );
}
