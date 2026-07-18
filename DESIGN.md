# Elysian Coffee - Design System

An organic, dark forest green design system for specialty coffee shops. Built with React, Tailwind CSS, and Framer Motion. Evokes coffee plant foliage and natural warmth.

---

## 1. Design Philosophy

**Mood**: Deep forest green, organic warmth, natural with cream accents  
**Visual Language**: Organic, premium, earthy, craft-focused  
**Animation Style**: Smooth, staggered reveals with custom easing curves

---

## 2. Color System

### Primary Colors

| Token | Value | Usage |
|-------|-------|-------|
| `primary` | `#DEDBC8` | Tailwind utility class color (text-primary, bg-primary, borders) |
| `primary-text` | `#E1E0CC` | Inline style for headings and important text (slightly warmer) |
| `background` | `#0f1f16` | Global page background (dark forest green) |
| `card-dark` | `#0a1610` | About section card background (near-black green) |
| `card-gray` | `#152019` | Features cards background (elevated green) |

### Neutral Colors

| Usage | Tailwind Class |
|-------|----------------|
| Muted text | `text-gray-400` |
| Secondary text | `text-gray-500` |
| Black (for buttons/icons) | `bg-black` |
| White text on dark | `text-white` or `text-primary` |

### Gradient Patterns

```css
/* Hero overlay */
bg-gradient-to-b from-black/30 via-transparent to-black/60

/* Card bottom fade */
bg-gradient-to-t from-black/80 via-black/20 to-transparent
```

---

## 3. Typography

### Font Families

| Font | Weights | Usage |
|------|---------|-------|
| **Almarai** | 300, 400, 700, 800 | Global default font (body, headings, UI) |
| **Instrument Serif** | Italic only | Accent text, stylized headings |

### Font Loading

```html
<!-- In index.html <head> -->
<link href="https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;700;800&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet">
```

### Global CSS Reset

```css
* {
  font-family: 'Almarai', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
}
```

### Tailwind Config

```javascript
// tailwind.config.js
fontFamily: {
  serif: ['"Instrument Serif"', 'serif'],
}
```

### Type Scale

| Element | Mobile | sm | md | lg | xl | 2xl | Properties |
|---------|--------|-----|-----|-----|-----|------|------------|
| Hero Heading | `26vw` | `24vw` | `22vw` | `20vw` | `19vw` | `20vw` | `font-medium`, `leading-[0.85]`, `tracking-[-0.07em]` |
| Section Heading | `text-3xl` | `text-4xl` | `text-5xl` | `text-6xl` | `text-7xl` | - | `leading-[0.95]` sm+ `leading-[0.9]` |
| Body Large | `text-xs` | `text-sm` | `text-base` | - | - | - | `leading-[1.2]` |
| Body | `text-xs` | `text-sm` | `text-base` | - | - | - | `leading-relaxed` |
| Label | `text-[10px]` | `text-xs` | - | - | - | - | `uppercase`, `tracking-widest` |
| Nav Links | `text-[10px]` | `text-xs` | `text-sm` | - | - | - | - |
| Card Title | `text-lg` | `text-xl` | - | - | - | - | `font-medium` |
| Button | `text-sm` | `text-base` | - | - | - | - | `font-medium` |

### Italic Accent Pattern (About Section)

Use `font-serif italic` for stylized words within headings:

```jsx
<WordsPullUpMultiStyle
  segments={[
    { text: "Normal text here,", className: "font-normal" },
    { text: "italic accent here.", className: "font-serif italic" },
    { text: "More normal text.", className: "font-normal" },
  ]}
/>
```

---

## 4. Spacing System

### Section Spacing

| Context | Value |
|---------|-------|
| Hero padding (inset effect) | `p-4 md:p-6` |
| Section vertical padding | `py-16 sm:py-24 md:py-32` |
| Section horizontal padding | `px-4 sm:px-6 lg:px-8` |
| Card internal padding | `p-4 sm:p-5` or `p-6 sm:p-10 md:p-16 lg:p-20` |

### Container Widths

| Container | Value |
|-----------|-------|
| Max content width | `max-w-7xl` (Features) |
| Content width | `max-w-6xl` (About outer) |
| Narrow content | `max-w-3xl` (About heading), `max-w-2xl` (About body), `max-w-md` (Hero description) |

### Component Spacing

| Context | Value |
|---------|-------|
| Card grid gap | `gap-3 sm:gap-2 md:gap-1` |
| Navbar link gap | `gap-3 sm:gap-6 md:gap-12 lg:gap-14` |
| Button internal gap | `gap-2` (default), `hover:gap-3` (hover state) |
| List item spacing | `space-y-3` |

---

## 5. Border Radius

| Element | Value |
|---------|-------|
| Main containers | `rounded-2xl md:rounded-[2rem]` |
| Navbar pill | `rounded-b-2xl md:rounded-b-3xl` |
| Buttons | `rounded-full` (pills) |
| Cards | `rounded-xl` |
| Icons/images in cards | `rounded-lg` |
| Inner circles (CTA buttons) | `rounded-full` |

---

## 6. Animation System

### Easing Curves

| Name | Value | Usage |
|------|-------|-------|
| `customEase` | `[0.16, 1, 0.3, 1]` | Pull-up text, fade-ins (entrance animations) |
| `cardEase` | `[0.22, 1, 0.36, 1]` | Card entrance, scale animations |

### Standard Durations

| Animation Type | Duration |
|----------------|----------|
| Pull-up word | `0.5s` |
| Fade in | `0.6s` |
| Card entrance | `0.6s` |
| Hover transitions | `0.3s` |

### Stagger Patterns

| Component | Stagger Delay |
|-----------|---------------|
| WordsPullUp | `0.08s` per word |
| Feature cards | `0.15s` per card |

### useInView Configuration

```typescript
// Standard reveal trigger
const ref = useRef(null);
const isInView = useInView(ref, { once: true, margin: '-100px' });

// Earlier trigger for hero content
const isInView = useInView(ref, { once: true, margin: '-50px' });
```

### Scroll-Linked Animation (useScroll)

```typescript
const { scrollYProgress } = useScroll({
  target: containerRef,
  offset: ['start 0.8', 'end 0.2'],
});

// Character opacity mapping
const opacity = useTransform(
  scrollYProgress, 
  [charProgress - 0.1, charProgress + 0.05], 
  [0.2, 1]
);
```

---

## 7. Component Patterns

### WordsPullUp Component

**Purpose**: Animated text reveal where each word slides up from below

```tsx
import { WordsPullUp } from './components/WordsPullUp';

// Basic usage
<WordsPullUp text="Your text here" className="text-primary" />

// With superscript asterisk on last 'a'
<WordsPullUp text="Prisma" showAsterisk className="text-[26vw]" />

// Styling requirements
className="inline-flex flex-wrap font-medium leading-[0.85] tracking-[-0.07em]"
style={{ color: '#E1E0CC', fontSize: 'clamp(3rem, 26vw, 20rem)' }}
```

### WordsPullUpMultiStyle Component

**Purpose**: Mixed typography within a single animated heading

```tsx
import { WordsPullUpMultiStyle } from './components/WordsPullUpMultiStyle';

<WordsPullUpMultiStyle
  segments={[
    {
      text: "First part normal,",
      className: "text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal leading-[0.95]"
    },
    {
      text: "italic part here.",
      className: "text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif italic leading-[0.95]"
    }
  ]}
/>
```

### AnimatedLetter Component

**Purpose**: Scroll-linked character-by-character text reveal

```tsx
import { AnimatedLetter } from './components/AnimatedLetter';

<AnimatedLetter
  text="Your long paragraph text here..."
  className="text-[#DEDBC8] text-xs sm:text-sm md:text-base leading-relaxed"
/>
```

### Button Patterns

#### Primary CTA Button (Pill with Icon)

```tsx
<motion.button
  className="group inline-flex items-center gap-2 bg-primary text-black 
             font-medium text-sm sm:text-base rounded-full pl-5 pr-1.5 py-1.5 
             w-fit transition-all duration-300 hover:gap-3"
>
  <span>Button text</span>
  <span className="bg-black rounded-full w-9 h-9 sm:w-10 sm:h-10 
                   flex items-center justify-center 
                   transition-transform duration-300 group-hover:scale-110">
    <ArrowRight className="w-4 h-4 text-primary" />
  </span>
</motion.button>
```

#### Text Link with Arrow

```tsx
<button className="inline-flex items-center gap-2 text-primary text-sm group">
  <span>Learn more</span>
  <ArrowRight className="w-4 h-4 -rotate-45 transition-transform group-hover:rotate-0" />
</button>
```

### Card Patterns

#### Video Card

```tsx
<div className="relative lg:h-[480px] rounded-xl overflow-hidden group">
  <video
    className="absolute inset-0 w-full h-full object-cover"
    autoPlay loop muted playsInline
    src="video-url.mp4"
  />
  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
  <div className="absolute bottom-4 left-4 right-4">
    <p style={{ color: '#E1E0CC' }} className="text-sm sm:text-base font-medium">
      Card title
    </p>
  </div>
</div>
```

#### Feature Card (Solid Background)

```tsx
<div className="bg-[#212121] rounded-xl p-4 sm:p-5 lg:h-[480px] flex flex-col">
  {/* Icon thumbnail */}
  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg overflow-hidden mb-4">
    <img src="icon-url.png" alt="" className="w-full h-full object-cover" />
  </div>
  
  {/* Header */}
  <div className="mb-4">
    <span className="text-gray-500 text-xs">01</span>
    <h3 className="text-primary text-lg sm:text-xl font-medium mt-1">
      Card Title.
    </h3>
  </div>
  
  {/* Checklist */}
  <ul className="space-y-3 flex-1">
    <li className="flex items-start gap-2">
      <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
      <span className="text-gray-400 text-xs sm:text-sm">Feature description</span>
    </li>
  </ul>
  
  {/* CTA */}
  <button className="mt-4 inline-flex items-center gap-2 text-primary text-sm group">
    <span>Learn more</span>
    <ArrowRight className="w-4 h-4 -rotate-45 transition-transform group-hover:rotate-0" />
  </button>
</div>
```

### Navbar Pattern

```tsx
<nav className="absolute top-0 left-1/2 -translate-x-1/2 z-20">
  <div className="bg-black rounded-b-2xl md:rounded-b-3xl px-4 py-2 md:px-8">
    <ul className="flex items-center gap-3 sm:gap-6 md:gap-12 lg:gap-14">
      {navItems.map((item) => (
        <li key={item}>
          <a
            href={`#${item.toLowerCase().replace(' ', '-')}`}
            className="text-[10px] sm:text-xs md:text-sm transition-colors duration-300"
            style={{ color: 'rgba(225, 224, 204, 0.8)' }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#E1E0CC'; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(225, 224, 204, 0.8)'; }}
          >
            {item}
          </a>
        </li>
      ))}
    </ul>
  </div>
</nav>
```

---

## 8. Layout Patterns

### Hero Section Structure

```tsx
<section className="h-screen p-4 md:p-6 relative">
  <div className="relative w-full h-full rounded-2xl md:rounded-[2rem] overflow-hidden">
    {/* Background layers (bottom to top): */}
    {/* 1. Video/image */}
    {/* 2. Noise overlay (.noise-overlay) */}
    {/* 3. Gradient overlay */}
    {/* 4. Content layer */}
    
    {/* Content at bottom */}
    <div className="absolute bottom-0 left-0 right-0 z-10 p-4 sm:p-6 md:p-8 lg:p-12">
      <div className="grid grid-cols-12 gap-4 items-end">
        {/* Left: Giant heading (col-span-12 lg:col-span-8) */}
        {/* Right: Description + CTA (col-span-12 lg:col-span-4) */}
      </div>
    </div>
  </div>
</section>
```

### About Section Structure

```tsx
<section className="bg-black py-16 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8">
  <div className="max-w-6xl mx-auto">
    <div className="bg-[#101010] rounded-2xl md:rounded-[2rem] 
                    p-6 sm:p-10 md:p-16 lg:p-20 text-center">
      {/* Label */}
      {/* Multi-style heading with WordsPullUpMultiStyle */}
      {/* Animated body text with AnimatedLetter */}
    </div>
  </div>
</section>
```

### Features Grid

```tsx
<section className="min-h-screen bg-black relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
  {/* Background noise */}
  <div className="bg-noise absolute inset-0 opacity-[0.15] pointer-events-none" />
  
  <div className="relative z-10 max-w-7xl mx-auto">
    {/* Header with WordsPullUpMultiStyle */}
    
    {/* Card grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-2 md:gap-1">
      {/* Cards with staggered motion.div wrappers */}
    </div>
  </div>
</section>
```

---

## 9. Custom CSS Utilities

### Noise Overlays (SVG Data URIs)

```css
/* Hero noise overlay - high frequency, moderate octaves */
.noise-overlay {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
}

/* Background noise - higher frequency, more octaves for subtle texture */
.bg-noise {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
}
```

### Usage

```tsx
{/* Hero video noise */}
<div className="noise-overlay absolute inset-0 opacity-[0.7] mix-blend-overlay pointer-events-none" />

{/* Section background noise */}
<div className="bg-noise absolute inset-0 opacity-[0.15] pointer-events-none" />
```

---

## 10. Icons

**Library**: `lucide-react`

| Icon | Usage | Size |
|------|-------|------|
| `ArrowRight` | CTA buttons, links | `w-4 h-4` |
| `Check` | Feature lists | `w-4 h-4` |

### Icon Styling

```tsx
// Feature check icons
<Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />

// Arrow in CTA (inside black circle)
<ArrowRight className="w-4 h-4 text-primary" />

// Arrow in text links (rotated)
<ArrowRight className="w-4 h-4 -rotate-45 transition-transform group-hover:rotate-0" />
```

---

## 11. Responsive Breakpoints

| Breakpoint | Value | Usage |
|------------|-------|-------|
| `sm` | 640px | Minor adjustments |
| `md` | 768px | Tablet layout shifts |
| `lg` | 1024px | Desktop layout (4-col grid) |
| `xl` | 1280px | Large desktop |
| `2xl` | 1536px | Extra large |

### Common Responsive Patterns

```tsx
// Padding
className="p-4 sm:p-6 md:p-8 lg:p-12"

// Text size scaling
className="text-xs sm:text-sm md:text-base lg:text-lg"

// Grid columns
className="grid-cols-1 md:grid-cols-2 lg:grid-cols-4"

// Gap adjustments
className="gap-3 sm:gap-2 md:gap-1"
```

---

## 12. Video Guidelines

### Hero Video

- **Purpose**: Full-bleed background
- **Attributes**: `autoPlay`, `loop`, `muted`, `playsInline`
- **Styling**: `object-cover`, fills container
- **Overlay**: Noise + gradient for text legibility

### Card Videos

- **Purpose**: Feature demonstration or atmosphere
- **Attributes**: Same as hero
- **Styling**: Absolute positioned with text overlay at bottom

---

## 13. Creating New Components

### Checklist for New Components

- [ ] Uses Almarai font family (automatic via global CSS)
- [ ] Uses Instrument Serif only for italic accents
- [ ] Primary text uses `#E1E0CC` or `text-primary`
- [ ] Secondary/muted text uses `text-gray-400` or `text-gray-500`
- [ ] Backgrounds: black `#000`, card-dark `#101010`, or card-gray `#212121`
- [ ] Border radius follows scale: `rounded-xl` for cards, `rounded-full` for pills
- [ ] Spacing uses 4px base (Tailwind default)
- [ ] Animations use custom easing `[0.16, 1, 0.3, 1]` or `[0.22, 1, 0.36, 1]`
- [ ] Entrance animations use `useInView` with `{ once: true, margin: '-100px' }`
- [ ] Responsive design uses sm/md/lg prefixes
- [ ] Icons from lucide-react

### Example: New Photo Gallery Component

```tsx
// sections/PhotoGallery.tsx
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { WordsPullUp } from '../components/WordsPullUp';

interface Photo {
  src: string;
  title: string;
  category: string;
}

interface PhotoGalleryProps {
  photos: Photo[];
}

export function PhotoGallery({ photos }: PhotoGalleryProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="bg-black py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <WordsPullUp 
            text="Visual Archive" 
            className="text-4xl sm:text-5xl md:text-6xl font-medium text-primary" 
          />
        </div>

        {/* Photo Grid */}
        <div ref={ref} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-2 md:gap-1">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.title}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.95, opacity: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative aspect-[4/5] rounded-xl overflow-hidden bg-[#212121]"
            >
              <img
                src={photo.src}
                alt={photo.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-gray-500 text-xs">{photo.category}</span>
                <h3 className="text-primary text-base font-medium mt-1">{photo.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 text-center"
        >
          <button className="group inline-flex items-center gap-2 text-primary text-sm">
            <span>View all photos</span>
            <ArrowRight className="w-4 h-4 -rotate-45 transition-transform group-hover:rotate-0" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
```

---

## 14. File Organization

```
src/
├── components/          # Reusable animation components
│   ├── WordsPullUp.tsx
│   ├── WordsPullUpMultiStyle.tsx
│   └── AnimatedLetter.tsx
├── sections/            # Page sections
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Features.tsx
│   └── [NewSection].tsx
├── hooks/               # Custom hooks (if needed)
├── utils/               # Utility functions
├── types/               # TypeScript types
├── index.css            # Global styles + noise utilities
└── App.tsx              # Main app composition
```

---

## 15. Quick Reference

### Import Pattern

```tsx
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Check } from 'lucide-react';
```

### Standard Animation Wrapper

```tsx
const ref = useRef(null);
const isInView = useInView(ref, { once: true, margin: '-100px' });
const customEase = [0.16, 1, 0.3, 1];

<motion.div
  ref={ref}
  initial={{ y: 20, opacity: 0 }}
  animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
  transition={{ duration: 0.6, delay: 0.2, ease: customEase }}
>
  {/* Content */}
</motion.div>
```

### Standard Card Animation (Staggered)

```tsx
const ref = useRef(null);
const isInView = useInView(ref, { once: true, margin: '-100px' });

// Inside map:
<motion.div
  initial={{ scale: 0.95, opacity: 0 }}
  animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.95, opacity: 0 }}
  transition={{
    duration: 0.6,
    delay: index * 0.15,
    ease: [0.22, 1, 0.36, 1],
  }}
>
```

---

*Last updated: June 2026*
*Version: 1.0*
*Project: Prisma Studio*
