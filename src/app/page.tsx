'use client';
import dynamic from 'next/dynamic';
import { useEffect } from 'react';
import Lenis from 'lenis';

import Navigation from '@/components/Navigation';
import Loader from '@/components/Loader';
import CursorGlow from '@/components/effects/CursorGlow';
import Particles from '@/components/effects/Particles';
import ScrollProgress from '@/components/effects/ScrollProgress';

const Hero = dynamic(() => import('@/components/sections/Hero'), { ssr: false });
const Services = dynamic(() => import('@/components/sections/Services'));
const Fleet = dynamic(() => import('@/components/sections/Fleet'));
const Destinations = dynamic(() => import('@/components/sections/Destinations'));
const Experience = dynamic(() => import('@/components/sections/Experience'));
const Gallery = dynamic(() => import('@/components/sections/Gallery'));
const Reviews = dynamic(() => import('@/components/sections/Reviews'));
const Booking = dynamic(() => import('@/components/sections/Booking'));
const Contact = dynamic(() => import('@/components/sections/Contact'));
const Footer = dynamic(() => import('@/components/sections/Footer'));

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    function raf(time: number) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    return () => { lenis.destroy(); };
  }, []);

  return (
    <main className="relative min-h-screen bg-white text-text-primary">
      <Loader />
      <CursorGlow />
      <Particles />
      <ScrollProgress />
      <Navigation />
      <Hero />
      <Services />
      <Fleet />
      <Destinations />
      <Experience />
      <Gallery />
      <Reviews />
      <Booking />
      <Contact />
      <Footer />
    </main>
  );
}
