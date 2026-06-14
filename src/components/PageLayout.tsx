'use client';
import Navigation from '@/components/Navigation';
import Footer from '@/components/sections/Footer';

export default function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative min-h-screen bg-white text-text-primary">
      <Navigation />
      {children}
      <Footer />
    </main>
  );
}
