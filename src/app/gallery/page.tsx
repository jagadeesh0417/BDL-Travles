'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import PageLayout from '@/components/PageLayout';
import ScrollReveal from '@/components/effects/ScrollReveal';
import { GALLERY_IMAGES } from '@/lib/constants';

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const currentIndex = selectedImage !== null ? GALLERY_IMAGES.findIndex(img => img.id === selectedImage) : -1;

  const navigate = (direction: number) => {
    const newIndex = currentIndex + direction;
    if (newIndex >= 0 && newIndex < GALLERY_IMAGES.length) {
      setSelectedImage(GALLERY_IMAGES[newIndex].id);
    }
  };

  return (
    <PageLayout>
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-amber-50/30 via-white to-orange-50/20 overflow-hidden">
        <div className="floating-shape w-[600px] h-[600px] bg-gradient-to-br from-amber-100/20 to-transparent top-[-20%] right-[-10%]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200/50 px-5 py-2 rounded-full text-sm font-medium text-accent mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Gallery
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-text-primary mb-6 leading-tight">
              Our <span className="gradient-text">Gallery</span>
            </h1>
            <p className="text-lg md:text-xl text-text-secondary max-w-2xl leading-relaxed">
              Visual stories from our travels across India.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {GALLERY_IMAGES.map((image, i) => (
              <ScrollReveal key={image.id} delay={i * 0.08}>
                <motion.div
                  className="break-inside-avoid cursor-pointer group relative rounded-2xl overflow-hidden shadow-luxury"
                  whileHover={{ scale: 1.015 }}
                  onClick={() => setSelectedImage(image.id)}
                >
                  <img src={image.src} alt={image.alt} className="w-full h-auto object-cover rounded-2xl" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white font-medium">View</span>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors z-10" onClick={() => setSelectedImage(null)}>
              <X className="w-6 h-6 text-white" />
            </button>
            {currentIndex > 0 && (
              <button className="absolute left-4 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors z-10" onClick={(e) => { e.stopPropagation(); navigate(-1); }}>
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>
            )}
            {currentIndex < GALLERY_IMAGES.length - 1 && (
              <button className="absolute right-4 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors z-10" onClick={(e) => { e.stopPropagation(); navigate(1); }}>
                <ChevronRight className="w-6 h-6 text-white" />
              </button>
            )}
            <motion.img
              key={selectedImage}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={GALLERY_IMAGES.find(img => img.id === selectedImage)?.src}
              alt=""
              className="max-w-full max-h-[85vh] object-contain rounded-2xl"
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </PageLayout>
  );
}
