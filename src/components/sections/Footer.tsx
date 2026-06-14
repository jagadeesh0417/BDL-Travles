'use client';
import { Compass, Heart, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative bg-[#F8FAFC] border-t border-border-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <a href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gold-gradient flex items-center justify-center shadow-gold">
                <Compass className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-text-primary">
                BDL<span className="text-accent">.</span>Travels
              </span>
            </a>
            <p className="text-text-secondary text-sm leading-relaxed">
              Premium travel experiences across India. Bus booking, tour packages, cab services, and more. Your journey begins with us.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-text-primary mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['Services', 'Our Fleet', 'Destinations', 'Gallery', 'Reviews', 'Book Now'].map((link) => {
                const slug = link.toLowerCase().replace(' our ', '/').replace(' ', '-');
                const href = link === 'Book Now' ? '/booking' : link === 'Our Fleet' ? '/fleet' : `/${slug}`;
                return (
                  <li key={link}>
                    <a href={href} className="text-text-secondary hover:text-accent transition-colors text-sm">{link}</a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-text-primary mb-6">Services</h4>
            <ul className="space-y-3">
              {['Bus Booking', 'Tour Packages', 'Cab Services', 'Family Trips', 'Group Tours'].map((service) => (
                <li key={service}>
                  <a href="/services" className="text-text-secondary hover:text-accent transition-colors text-sm">{service}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-text-primary mb-6">Contact</h4>
            <ul className="space-y-3 text-sm text-text-secondary">
              <li>Hyderabad, Telangana</li>
              <li><a href="tel:+919876543210" className="hover:text-accent transition-colors">+91 9876543210</a></li>
              <li><a href="mailto:info@bdltravels.com" className="hover:text-accent transition-colors">info@bdltravels.com</a></li>
            </ul>
          </div>
        </div>

        <div className="section-divider my-10" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-secondary text-sm flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> by BDL Travels &copy; {new Date().getFullYear()}
          </p>
          <div className="flex items-center gap-4 text-sm text-text-secondary">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
          </div>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center hover:bg-accent/20 text-accent transition-all duration-300"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
