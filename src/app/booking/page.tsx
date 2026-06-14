'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Calendar, Users, MapPin, Phone, User } from 'lucide-react';
import PageLayout from '@/components/PageLayout';
import ScrollReveal from '@/components/effects/ScrollReveal';
import { formatWhatsAppMessage } from '@/lib/utils';
import { fireConfetti } from '@/lib/confetti';

const DESTINATIONS_LIST = [
  'Hyderabad', 'Tirupati', 'Bangalore', 'Goa', 'Ooty', 'Chennai', 'Mumbai', 'Delhi', 'Kolkata', 'Other',
];

export default function BookingPage() {
  const [formData, setFormData] = useState({
    name: '', phone: '', destination: '', passengers: '1', date: '', notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = formatWhatsAppMessage({
      name: formData.name, phone: formData.phone, destination: formData.destination,
      passengers: parseInt(formData.passengers), date: formData.date, notes: formData.notes,
    });
    window.open(`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=${message}`, '_blank');
    fireConfetti();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', phone: '', destination: '', passengers: '1', date: '', notes: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <PageLayout>
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-amber-50/30 via-white to-orange-50/20 overflow-hidden">
        <div className="floating-shape w-[600px] h-[600px] bg-gradient-to-br from-amber-100/20 to-transparent top-[-20%] right-[-10%]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200/50 px-5 py-2 rounded-full text-sm font-medium text-accent mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Book Now
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-text-primary mb-6 leading-tight">
              Book Your <span className="gradient-text">Trip</span>
            </h1>
            <p className="text-lg md:text-xl text-text-secondary max-w-2xl leading-relaxed">
              Fill in your details and we&apos;ll get back to you instantly.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <motion.div className="max-w-3xl mx-auto">
              <form onSubmit={handleSubmit} className="bg-white border border-border-soft rounded-3xl p-8 md:p-12 space-y-6 shadow-luxury-xl">
                {submitted && (
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                    className="bg-green-50 border border-green-200 text-green-700 px-5 py-4 rounded-xl text-center font-medium"
                  >
                    Booking request sent! We&apos;ll contact you shortly.
                  </motion.div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required className="input-luxury pl-12" />
                  </div>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required className="input-luxury pl-12" />
                  </div>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 z-10" />
                    <select name="destination" value={formData.destination} onChange={handleChange} required className="select-luxury pl-12">
                      <option value="">Select Destination</option>
                      {DESTINATIONS_LIST.map((d) => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <select name="passengers" value={formData.passengers} onChange={handleChange} className="select-luxury pl-12">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => <option key={n} value={n}>{n} Passenger{n > 1 ? 's' : ''}</option>)}
                    </select>
                  </div>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input type="date" name="date" value={formData.date} onChange={handleChange} required className="input-luxury pl-12" />
                  </div>
                </div>

                <textarea name="notes" placeholder="Special requirements or notes..." value={formData.notes} onChange={handleChange} rows={3} className="input-luxury resize-none" />

                <motion.button type="submit" className="btn-primary w-full text-lg flex items-center justify-center gap-3 py-4" whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                  <Send className="w-5 h-5" />
                  Send Booking Request
                </motion.button>

                <p className="text-center text-text-secondary text-sm">
                  You&apos;ll be redirected to WhatsApp to confirm your booking
                </p>
              </form>
            </motion.div>
          </ScrollReveal>
        </div>
      </section>
    </PageLayout>
  );
}
