import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'BDL Travels - Premium Travel Experiences',
  description: 'Discover premium travel experiences with BDL Travels. Luxury bus booking, tour packages, cab services, and curated travel experiences across India.',
  keywords: 'travel, bus booking, tour packages, cab services, India travel, BDL Travels',
  openGraph: {
    title: 'BDL Travels - Premium Travel Experiences',
    description: 'Discover premium travel experiences with BDL Travels.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
