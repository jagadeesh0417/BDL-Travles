'use client';
import dynamic from 'next/dynamic';

const VehicleScene = dynamic(() => import('./VehicleScene'), { ssr: false });

interface FloatingEcosystemProps {
  scrollOffset?: number;
  className?: string;
}

export default function FloatingEcosystem({ scrollOffset = 0 }: FloatingEcosystemProps) {
  return (
    <div className="w-full h-full">
      <VehicleScene scrollOffset={scrollOffset} />
    </div>
  );
}
