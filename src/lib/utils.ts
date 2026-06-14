import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function formatWhatsAppMessage(data: {
  name: string;
  phone: string;
  destination: string;
  passengers: number;
  date: string;
  notes?: string;
}): string {
  const message = `*New Booking Request - BDL Travels*%0A%0A*Name:* ${data.name}%0A*Phone:* ${data.phone}%0A*Destination:* ${data.destination}%0A*Passengers:* ${data.passengers}%0A*Travel Date:* ${data.date}%0A*Notes:* ${data.notes || 'N/A'}`;
  return message;
}
