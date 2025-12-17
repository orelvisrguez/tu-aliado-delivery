# Technical Design Document - Tu Aliado Delivery

## 1. Architecture
- **Frontend:** React (Vite) + TypeScript.
- **Styling:** Tailwind CSS for rapid, responsive design.
- **State Management:** Zustand (if needed for complex state, though simple landing page might not need much).
- **Routing:** React Router DOM (for potential future pages like Privacy Policy).
- **Backend/Database:** Supabase (Client-side integration for now, keys provided).
- **Icons:** Lucide-react.

## 2. Project Structure
```
src/
├── components/
│   ├── ui/             # Generic UI components (Button, Card, Input)
│   ├── layout/         # Header, Footer
│   ├── sections/       # Hero, Services, Advantages, Coverage, Testimonials
│   └── forms/          # ContactForm
├── pages/
│   └── Home.tsx        # Main Landing Page
├── lib/
│   └── supabase.ts     # Supabase client configuration
├── assets/             # Images and static files
└── App.tsx             # Main entry point
```

## 3. Key Components
- **HeroSection:** Displays main headline and CTA.
- **ServiceCard:** Reusable card for services.
- **FeatureList:** List component for competitive advantages.
- **TestimonialCard:** Displays user feedback.
- **ContactForm:** Form with Zod validation (optional) or simple HTML5 validation.
- **FloatingWhatsApp:** Fixed position button for mobile.

## 4. Data Model (Supabase)
*Although primarily a landing page, we can store contact form submissions.*
- **Table:** `leads`
    - `id`: uuid (primary key)
    - `name`: text
    - `email`: text
    - `phone`: text
    - `message`: text
    - `created_at`: timestamp

## 5. Deployment
- **Platform:** Vercel (recommended for React/Vite).
- **Environment Variables:**
    - `VITE_SUPABASE_URL`
    - `VITE_SUPABASE_KEY`

## 6. Performance & SEO
- **Images:** WebP format, lazy loading.
- **Meta Tags:** React Helmet or direct HTML manipulation.
- **Lighthouse Target:** >90 in all categories.
