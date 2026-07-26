import { AnimatePresence, motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { WordsPullUp } from '../components/WordsPullUp';

const navItems = ['Menu', 'Story', 'Gallery', 'Location', 'Visit'];

interface LocationSlide {
  id: string;
  name: string;
  neighborhood: string;
  description: string;
  image: string;
  mapsUrl: string;
}

const locations: LocationSlide[] = [
  {
    id: 'broadway-ash',
    name: 'Broadway & Ash',
    neighborhood: 'Fairview',
    description:
      'Broadway & Ash in Fairview. When you spot the mountain mural, you know you\'re in the right spot — with a hidden patio to discover. 590 West Broadway. Mon–Fri 7am–5pm, Sat 8am–3pm, Sun 9am–3pm.',
    image: '/images/locations/broadway-ash.png',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=590+West+Broadway+Vancouver+BC',
  },
  {
    id: '5th-burrard',
    name: '5th & Burrard',
    neighborhood: 'Kitsilano',
    description:
      '5th & Burrard in Kitsilano — where it all started. Find us around the corner from the movie theatre. 1778 West 5th Ave. Mon–Fri 7am–6pm, Sat 8am–6pm, Sun 9am–3pm.',
    image: '/images/locations/5th-burrard.png',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=1778+West+5th+Ave+Vancouver+BC',
  },
  {
    id: '7th-ontario',
    name: '7th & Ontario',
    neighborhood: 'Mount Pleasant',
    description:
      '7th & Ontario in Mount Pleasant. There\'s a reason why this neighbourhood is called Mt. Pleasant — home to our roastery and tasting room. 2301 Ontario Street. Mon–Fri 7am–6pm, Sat–Sun 8am–6pm.',
    image: '/images/locations/7th-ontario.png',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=2301+Ontario+Street+Vancouver+BC',
  },
  {
    id: 'burrard-helmcken',
    name: 'Burrard & Helmcken',
    neighborhood: 'Downtown',
    description:
      'Burrard & Helmcken downtown, connected to the Burrard Hotel. Expertly crafted coffee in the heart of the city. 102 – 1100 Burrard Street. Mon–Fri 7am–4pm, Sat–Sun 9am–3pm.',
    image: '/images/locations/burrard-helmcken.png',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=1100+Burrard+Street+Vancouver+BC',
  },
];

const SLIDE_INTERVAL = 5500;
const customEase = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { once: true, margin: '-50px' });

  const goTo = useCallback((index: number) => {
    setActiveIndex((index + locations.length) % locations.length);
  }, []);

  const next = useCallback(() => {
    setActiveIndex((i) => (i + 1) % locations.length);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(next, SLIDE_INTERVAL);
    return () => window.clearInterval(timer);
  }, [next]);

  const location = locations[activeIndex];

  return (
    <section className="h-screen p-4 md:p-6 relative bg-forest">
      <div className="relative w-full h-full rounded-2xl md:rounded-[2rem] overflow-hidden">
        {/* Background Slideshow — stacked for smooth crossfade */}
        <div className="absolute inset-0">
          {locations.map((slide, index) => (
            <motion.img
              key={slide.id}
              src={slide.image}
              alt={`${slide.name} — Elysian Coffee`}
              className="absolute inset-0 w-full h-full object-cover"
              initial={false}
              animate={{
                opacity: index === activeIndex ? 1 : 0,
                scale: index === activeIndex ? 1.06 : 1,
              }}
              transition={{
                opacity: { duration: 1.25, ease: [0.4, 0, 0.2, 1] },
                scale: {
                  duration: index === activeIndex ? SLIDE_INTERVAL / 1000 : 1.25,
                  ease: index === activeIndex ? 'linear' : [0.4, 0, 0.2, 1],
                },
              }}
            />
          ))}
        </div>

        {/* Noise Overlay */}
        <div className="noise-overlay absolute inset-0 opacity-[0.7] mix-blend-overlay pointer-events-none z-[1]" />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 z-[1]" />

        {/* Navbar */}
        <nav className="absolute top-0 left-1/2 -translate-x-1/2 z-20">
          <div className="bg-forest-dark rounded-b-2xl md:rounded-b-3xl px-4 py-2 md:px-8">
            <ul className="flex items-center gap-3 sm:gap-6 md:gap-12 lg:gap-14">
              {navItems.map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(' ', '-')}`}
                    className="text-[10px] sm:text-xs md:text-sm transition-colors duration-300"
                    style={{ color: 'rgba(225, 224, 204, 0.8)' }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#E1E0CC';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'rgba(225, 224, 204, 0.8)';
                    }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Hero Content — original layout */}
        <div
          ref={contentRef}
          className="absolute bottom-0 left-0 right-0 z-10 p-4 sm:p-6 md:p-8 lg:p-12"
        >
          <div className="grid grid-cols-12 gap-4 items-end">
            {/* Left — Giant Brand Heading */}
            <div className="col-span-12 lg:col-span-8">
              <h1
                className="font-medium leading-[0.85] tracking-[-0.07em] relative inline-block"
                style={{
                  fontSize: 'clamp(3rem, 26vw, 20rem)',
                  color: '#E1E0CC',
                }}
              >
                <WordsPullUp text="Elysian" />
              </h1>
            </div>

            {/* Right — Location description + CTAs */}
            <div className="col-span-12 lg:col-span-4 flex flex-col gap-4 md:gap-6">
              <AnimatePresence mode="wait">
                <motion.p
                  key={location.id}
                  initial={{ y: 16, opacity: 0 }}
                  animate={
                    isInView ? { y: 0, opacity: 1 } : { y: 16, opacity: 0 }
                  }
                  exit={{ y: -10, opacity: 0 }}
                  transition={{ duration: 0.6, ease: customEase }}
                  className="text-primary/70 text-xs sm:text-sm md:text-base leading-[1.2] max-w-md"
                >
                  {location.description}
                </motion.p>
              </AnimatePresence>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.7, ease: customEase }}
                className="flex flex-wrap gap-3"
              >
                <a
                  href={location.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 bg-primary text-black font-medium text-sm sm:text-base rounded-full pl-5 pr-1.5 py-1.5 w-fit transition-all duration-300 hover:gap-3"
                >
                  <span>Get Directions</span>
                  <span className="bg-black rounded-full w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                    <ArrowRight className="w-4 h-4 text-primary" />
                  </span>
                </a>

                <a
                  href="#menu"
                  className="group inline-flex items-center gap-2 border border-primary/50 text-primary font-medium text-sm sm:text-base rounded-full px-5 py-1.5 w-fit transition-all duration-300 hover:bg-primary/10"
                >
                  <span>View Menu</span>
                </a>
              </motion.div>

              {/* Location dots with autoplay progress */}
              <div className="flex items-center gap-2 pt-1">
                {locations.map((slide, index) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={`Show ${slide.name}`}
                    aria-current={index === activeIndex ? true : undefined}
                    className="relative h-1 rounded-full overflow-hidden transition-all duration-500"
                    style={{
                      width: index === activeIndex ? '2rem' : '0.5rem',
                      backgroundColor: 'rgba(222, 219, 200, 0.25)',
                    }}
                  >
                    {index === activeIndex && (
                      <motion.span
                        key={`progress-${slide.id}`}
                        className="absolute inset-0 rounded-full"
                        style={{
                          backgroundColor: '#DEDBC8',
                          transformOrigin: 'left center',
                        }}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: SLIDE_INTERVAL / 1000,
                          ease: 'linear',
                        }}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
