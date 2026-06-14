'use client';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { REVIEWS } from '@/lib/constants';

export default function Reviews() {
  const doubled = [...REVIEWS, ...REVIEWS];

  return (
    <section id="reviews" className="section-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14">
        <SectionHeading
          title="What Our Customers Say"
          subtitle="Trusted by thousands of happy travelers"
        />
      </div>

      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />

        <motion.div
          className="flex gap-6 px-4 marquee-track"
          style={{ animationDuration: '45s' }}
        >
          {doubled.map((review, i) => (
            <div
              key={`${review.id}-${i}`}
              className="card-white p-8 rounded-2xl min-w-[380px] md:min-w-[420px] flex-shrink-0"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>

              <Quote className="w-8 h-8 text-accent/20 mb-4" />

              <p className="text-text-secondary leading-relaxed mb-6 text-sm">
                &ldquo;{review.text}&rdquo;
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center font-bold text-sm text-white">
                  {review.avatar}
                </div>
                <div>
                  <p className="font-semibold text-text-primary">{review.name}</p>
                  <p className="text-sm text-text-secondary">{review.location}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
