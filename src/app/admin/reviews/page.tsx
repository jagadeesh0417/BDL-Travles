'use client';
import { useState } from 'react';
import { Star, Check, X } from 'lucide-react';
import { REVIEWS } from '@/lib/constants';

export default function AdminReviews() {
  const [reviews] = useState(REVIEWS);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Review Management</h2>
      </div>

      <div className="space-y-4">
        {reviews.map((review) => (
          <div key={review.id} className="glass p-6 rounded-2xl">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center font-bold">
                  {review.avatar}
                </div>
                <div>
                  <p className="font-semibold">{review.name}</p>
                  <p className="text-sm text-gray-400">{review.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
            </div>
            <p className="text-gray-300 mt-4 text-sm">&ldquo;{review.text}&rdquo;</p>
            <div className="flex items-center gap-3 mt-4 pt-4 border-t border-white/5">
              <button className="text-xs flex items-center gap-1 text-green-400 hover:text-green-300 transition-colors">
                <Check className="w-4 h-4" /> Approve
              </button>
              <button className="text-xs flex items-center gap-1 text-red-400 hover:text-red-300 transition-colors">
                <X className="w-4 h-4" /> Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
