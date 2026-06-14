'use client';
import { ReactNode, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  duration?: number;
}

export default function ScrollReveal({
  children, className = '', delay = 0, direction = 'up', duration = 0.7,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const getVariants = () => {
    const d = 40;
    switch (direction) {
      case 'up': return { hidden: { opacity: 0, y: d }, visible: { opacity: 1, y: 0 } };
      case 'down': return { hidden: { opacity: 0, y: -d }, visible: { opacity: 1, y: 0 } };
      case 'left': return { hidden: { opacity: 0, x: d }, visible: { opacity: 1, x: 0 } };
      case 'right': return { hidden: { opacity: 0, x: -d }, visible: { opacity: 1, x: 0 } };
      default: return { hidden: { opacity: 0 }, visible: { opacity: 1 } };
    }
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={getVariants()}
      transition={{ duration, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
}
