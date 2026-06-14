'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, Star } from 'lucide-react';
import { GALLERY_IMAGES } from '@/lib/constants';

export default function AdminGallery() {
  const [images] = useState(GALLERY_IMAGES);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Gallery Management</h2>
        <button className="btn-primary text-sm flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Upload Images
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((img, i) => (
          <motion.div
            key={img.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="group relative rounded-2xl overflow-hidden aspect-square"
          >
            <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-[#071426]/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
              <button className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center hover:bg-red-500/40 transition-colors">
                <Trash2 className="w-5 h-5 text-red-400" />
              </button>
              <button className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center hover:bg-secondary/40 transition-colors">
                <Star className="w-5 h-5 text-secondary" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
