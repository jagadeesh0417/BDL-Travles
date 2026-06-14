'use client';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Instagram, MessageCircle, Clock } from 'lucide-react';
import PageLayout from '@/components/PageLayout';
import ScrollReveal from '@/components/effects/ScrollReveal';

const contactInfo = [
  { icon: Phone, label: 'Phone', value: '+91 9876543210', href: 'tel:+919876543210' },
  { icon: Mail, label: 'Email', value: 'info@bdltravels.com', href: 'mailto:info@bdltravels.com' },
  { icon: MapPin, label: 'Address', value: 'Hyderabad, Telangana, India', href: '#' },
  { icon: Clock, label: 'Working Hours', value: '24/7 Customer Support', href: '#' },
];

const socialLinks = [
  { icon: MessageCircle, label: 'WhatsApp', href: `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`, color: 'hover:bg-green-50 border-border-soft hover:border-green-300' },
  { icon: Instagram, label: 'Instagram', href: process.env.NEXT_PUBLIC_INSTAGRAM_URL, color: 'hover:bg-pink-50 border-border-soft hover:border-pink-300' },
  { icon: Mail, label: 'Email', href: 'mailto:info@bdltravels.com', color: 'hover:bg-blue-50 border-border-soft hover:border-blue-300' },
];

export default function ContactPage() {
  return (
    <PageLayout>
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-amber-50/30 via-white to-orange-50/20 overflow-hidden">
        <div className="floating-shape w-[600px] h-[600px] bg-gradient-to-br from-amber-100/20 to-transparent top-[-20%] right-[-10%]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200/50 px-5 py-2 rounded-full text-sm font-medium text-accent mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Contact
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-text-primary mb-6 leading-tight">
              Get In <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-lg md:text-xl text-text-secondary max-w-2xl leading-relaxed">
              We&apos;d love to hear from you. Reach out anytime.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <ScrollReveal direction="left">
              <div className="space-y-5">
                {contactInfo.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a key={item.label} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined}
                      className="card-white p-6 rounded-2xl flex items-center gap-5 hover:border-accent/30 transition-all duration-300 group">
                      <div className="w-14 h-14 rounded-xl bg-gold-gradient flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-gold">
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-text-secondary">{item.label}</p>
                        <p className="font-semibold text-text-primary">{item.value}</p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="card-white p-8 rounded-3xl">
                <h3 className="text-2xl font-bold text-text-primary mb-6">Connect With Us</h3>
                <p className="text-text-secondary mb-8">Follow us on social media for travel inspiration, exclusive deals, and updates.</p>
                <div className="space-y-4">
                  {socialLinks.map((link) => {
                    const Icon = link.icon;
                    return (
                      <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"
                        className={`flex items-center gap-4 p-5 rounded-xl border transition-all duration-300 ${link.color} group`}>
                        <Icon className="w-6 h-6 text-text-primary group-hover:scale-110 transition-transform" />
                        <span className="font-medium text-text-primary">{link.label}</span>
                      </a>
                    );
                  })}
                </div>
                <div className="mt-8 p-6 rounded-2xl bg-amber-50 border border-amber-100">
                  <p className="text-sm text-text-secondary">
                    <span className="text-accent font-semibold">24/7 Support</span><br />
                    Our team is available round the clock to assist you with bookings, inquiries, and travel planning.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal className="mt-12">
            <div className="w-full h-[300px] rounded-3xl overflow-hidden border border-border-soft shadow-luxury">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243647.25176824837!2d78.26795474999999!3d17.4123487!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaebd2c7%3A0xae93b98992b8f70a!2sHyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                title="BDL Travels Location"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageLayout>
  );
}
