'use client';
import { useEffect, useRef, DependencyList } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useGSAPAnimation(
  callback: () => gsap.core.Timeline | gsap.core.Tween | void,
  deps: DependencyList = []
) {
  const scope = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      callback();
    }, scope);

    return () => ctx.revert();
  }, deps);

  return scope;
}

export { gsap, ScrollTrigger };
