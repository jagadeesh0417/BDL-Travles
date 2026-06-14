'use client';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import PageLayout from '@/components/PageLayout';
import { REVIEWS } from '@/lib/constants';

export default function ReviewsPage() {
  return (
    <PageLayout>
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-amber-50/30 via-white to-orange-50/20 overflow-hidden">
        <div className="floating-shape w-[600px] h-[600px] bg-gradient-to-br from-amber-100/20 to-transparent top-[-20%] right-[-10%]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200/50 px-5 py-2 rounded-full text-sm font-medium text-accent mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Reviews
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-text-primary mb-6 leading-tight">
              What Our <span className="gradient-text">Customers Say</span>
            </h1>
            <p className="text-lg md:text-xl text-text-secondary max-w-2xl leading-relaxed">
              Trusted by thousands of happy travelers across India.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {REVIEWS.map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="card-white p-8 rounded-2xl"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <Quote className="w-8 h-8 text-accent/20 mb-4" />
                <p className="text-text-secondary leading-relaxed mb-6 text-sm">&ldquo;{review.text}&rdquo;</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center font-bold text-sm text-white">
                    {review.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-text-primary">{review.name}</p>
                    <p className="text-sm text-text-secondary">{review.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
