'use client';
import { BusSVG, CarSVG } from './VehicleIcons';

const vehicles = [
  { id: 1, type: 'bus', Component: BusSVG, speed: 20 },
  { id: 2, type: 'car', Component: CarSVG, speed: 25 },
  { id: 3, type: 'bus', Component: BusSVG, speed: 18 },
  { id: 4, type: 'car', Component: CarSVG, speed: 22 },
  { id: 5, type: 'bus', Component: BusSVG, speed: 16 },
  { id: 6, type: 'car', Component: CarSVG, speed: 28 },
];

export default function VehicleStrip() {
  return (
    <div className="relative h-24 overflow-hidden bg-[#050E1A]/80 border-y border-white/5">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-secondary/5 to-transparent" />

      <div className="flex gap-16 md:gap-24 animate-marquee py-4" style={{ animationDuration: '15s' }}>
        {[...vehicles, ...vehicles, ...vehicles].map((v, i) => {
          const Icon = v.Component;
          return (
            <div
              key={`${v.id}-${i}`}
              className="flex-shrink-0 flex items-center gap-3"
            >
              <div className={`w-16 md:w-20 ${v.type === 'bus' ? 'text-secondary/25' : 'text-accent/25'}`}>
                <Icon className="w-full h-auto" />
              </div>
              <div className="w-px h-8 bg-white/5" />
            </div>
          );
        })}
      </div>

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#050E1A] to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#050E1A] to-transparent" />
      </div>
    </div>
  );
}
