# BDL Travels - Premium Travel Website

A premium, modern 3D travel website built with Next.js 15, React, Three.js, and Framer Motion.

## 🚀 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion, GSAP
- **3D Graphics:** Three.js, React Three Fiber, React Three Drei
- **Smooth Scroll:** Lenis
- **Backend:** Supabase (Admin Panel)
- **Deployment:** Vercel

## ✨ Features

- 3D Interactive Globe with flight paths
- Smooth scroll with Lenis
- Particle effects & cursor glow
- Parallax tilt cards
- Infinite review carousel
- Masonry gallery with lightbox
- WhatsApp booking integration
- Confetti animations
- Animated wave footer
- Full admin panel with dashboard
- Mobile optimized
- 120 FPS animations

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   └── admin/
│       ├── page.tsx          # Admin Login
│       ├── layout.tsx
│       ├── dashboard/
│       ├── destinations/
│       ├── gallery/
│       ├── reviews/
│       └── users/
├── components/
│   ├── 3d/
│   │   └── Globe.tsx
│   ├── effects/
│   │   ├── CursorGlow.tsx
│   │   ├── ScrollProgress.tsx
│   │   ├── Particles.tsx
│   │   ├── ParallaxTilt.tsx
│   │   └── ScrollReveal.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   ├── Destinations.tsx
│   │   ├── Experience.tsx
│   │   ├── Gallery.tsx
│   │   ├── Reviews.tsx
│   │   ├── Booking.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── ui/
│   │   └── SectionHeading.tsx
│   ├── Navigation.tsx
│   └── Loader.tsx
├── hooks/
│   ├── useGSAP.ts
│   ├── useMousePosition.ts
│   └── useScrollProgress.ts
└── lib/
    ├── constants.ts
    ├── supabase.ts
    └── utils.ts
```

## 🛠️ Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/bdl-travels.git
cd bdl-travels

# Install dependencies
npm install

# Run development server
npm run dev
```

## 🔧 Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_SITE_NAME=BDL Travels
NEXT_PUBLIC_SITE_URL=https://bdl-travels.vercel.app
NEXT_PUBLIC_WHATSAPP_NUMBER=+919876543210
NEXT_PUBLIC_PHONE_NUMBER=+919876543210
NEXT_PUBLIC_INSTAGRAM_URL=https://instagram.com/bdltravels
NEXT_PUBLIC_EMAIL=info@bdltravels.com
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 🚀 Deployment

### Deploy to Vercel

1. Push to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/bdl-travels.git
git push -u origin main
```

2. Import to Vercel:
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables
   - Deploy

### Deploy to Netlify

1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `.next`
4. Add environment variables
5. Deploy

## 🎨 Customization

### Colors
Edit colors in `tailwind.config.ts`:
- Primary: `#071426`
- Secondary: `#0EA5E9`
- Accent: `#F59E0B`

### Content
Edit `src/lib/constants.ts` to update:
- Services, destinations, reviews
- Gallery images
- Experience timeline

### WhatsApp Number
Update `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local`

## 📝 License

MIT License - feel free to use this project for your own travel business.

## 🙏 Credits

- Icons: Lucide React
- Images: Unsplash
- Fonts: Google Fonts (Inter, Playfair Display)
