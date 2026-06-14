import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FFFFFF',
        secondary: '#F8FAFC',
        accent: '#D97706',
        'text-primary': '#111827',
        'text-secondary': '#6B7280',
        'border-soft': '#E5E7EB',
      },
      backgroundImage: {
        'luxury-gradient': 'linear-gradient(135deg, #FFFFFF 0%, #F8FAFC 50%, #FFFFFF 100%)',
        'gold-gradient': 'linear-gradient(135deg, #D97706 0%, #F59E0B 50%, #B45309 100%)',
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 4px 30px rgba(0, 0, 0, 0.04)',
        'luxury-lg': '0 10px 60px rgba(0, 0, 0, 0.06)',
        'luxury-xl': '0 20px 80px rgba(0, 0, 0, 0.08)',
        'gold': '0 4px 24px rgba(217, 119, 6, 0.2)',
      },
      animation: {
        'float-3d': 'float3d 6s ease-in-out infinite',
        'float-delayed': 'float3d 8s ease-in-out infinite 2s',
        'glow-white': 'glowWhite 2s ease-in-out infinite alternate',
        'slide-up': 'slideUp 0.6s ease-out',
        'fade-in': 'fadeIn 0.6s ease-out',
      },
      keyframes: {
        float3d: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '25%': { transform: 'translateY(-8px) translateX(3px)' },
          '50%': { transform: 'translateY(-4px) translateX(-2px)' },
          '75%': { transform: 'translateY(-12px) translateX(1px)' },
        },
        glowWhite: {
          '0%': { boxShadow: '0 0 20px rgba(217, 119, 6, 0.1)' },
          '100%': { boxShadow: '0 0 40px rgba(217, 119, 6, 0.2)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
