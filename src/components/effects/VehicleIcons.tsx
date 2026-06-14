'use client';

export function BusSVG({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="30" width="180" height="75" rx="10" className="fill-current opacity-90" />
      <rect x="20" y="20" width="140" height="20" rx="6" className="fill-current opacity-70" />
      <rect x="30" y="40" width="30" height="30" rx="4" fill="rgba(14,165,233,0.2)" />
      <rect x="65" y="40" width="30" height="30" rx="4" fill="rgba(14,165,233,0.2)" />
      <rect x="100" y="40" width="30" height="30" rx="4" fill="rgba(14,165,233,0.2)" />
      <rect x="135" y="40" width="30" height="30" rx="4" fill="rgba(14,165,233,0.2)" />
      <circle cx="50" cy="100" r="12" fill="#1a1a2e" />
      <circle cx="50" cy="100" r="7" fill="#333" />
      <circle cx="150" cy="100" r="12" fill="#1a1a2e" />
      <circle cx="150" cy="100" r="7" fill="#333" />
      <rect x="160" y="55" width="20" height="15" rx="3" className="fill-current" />
      <line x1="25" y1="55" x2="25" y2="75" stroke="rgba(14,165,233,0.3)" strokeWidth="2" />
      <line x1="90" y1="55" x2="90" y2="75" stroke="rgba(14,165,233,0.3)" strokeWidth="2" />
    </svg>
  );
}

export function CarSVG({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 70 L20 50 Q20 35 35 35 L50 35 L65 15 Q70 5 85 5 L145 5 Q160 5 165 15 L175 35 Q190 35 190 50 L190 70 Q190 75 185 75 L180 75" className="fill-current opacity-90" />
      <rect x="15" y="55" width="170" height="25" rx="5" className="fill-current opacity-80" />
      <rect x="40" y="18" width="45" height="25" rx="5" fill="rgba(14,165,233,0.15)" />
      <rect x="95" y="18" width="45" height="25" rx="5" fill="rgba(14,165,233,0.15)" />
      <circle cx="50" cy="78" r="14" fill="#1a1a2e" />
      <circle cx="50" cy="78" r="8" fill="#333" />
      <circle cx="150" cy="78" r="14" fill="#1a1a2e" />
      <circle cx="150" cy="78" r="8" fill="#333" />
      <rect x="15" y="42" width="12" height="20" rx="3" className="fill-current" />
      <rect x="173" y="42" width="12" height="20" rx="3" className="fill-current" />
      <line x1="70" y1="55" x2="70" y2="70" stroke="rgba(245,158,11,0.2)" strokeWidth="2" />
      <line x1="120" y1="55" x2="120" y2="70" stroke="rgba(245,158,11,0.2)" strokeWidth="2" />
    </svg>
  );
}

export function MovingBus({ direction = 'right' }: { direction?: 'left' | 'right' }) {
  return (
    <div className={`absolute bottom-0 animate-float ${direction === 'right' ? '' : 'scale-x-[-1]'}`}>
      <div className="relative">
        <div className="w-32 md:w-40 text-secondary/20">
          <BusSVG className="w-full h-auto" />
        </div>
        <div className="absolute -bottom-2 left-8 right-8 h-1 bg-gradient-to-r from-transparent via-secondary/10 to-transparent rounded-full blur-sm" />
      </div>
    </div>
  );
}

export function MovingCar({ direction = 'left' }: { direction?: 'left' | 'right' }) {
  return (
    <div className={`absolute bottom-4 animate-float ${direction === 'left' ? '' : 'scale-x-[-1]'}`}>
      <div className="relative">
        <div className="w-24 md:w-32 text-accent/20">
          <CarSVG className="w-full h-auto" />
        </div>
        <div className="absolute -bottom-2 left-6 right-6 h-1 bg-gradient-to-r from-transparent via-accent/10 to-transparent rounded-full blur-sm" />
      </div>
    </div>
  );
}
