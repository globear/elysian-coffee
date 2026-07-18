import { motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { WordsPullUp } from '../components/WordsPullUp';

const navItems = ['Menu', 'Story', 'Gallery', 'Location', 'Visit'];

export function Hero() {
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { once: true, margin: '-50px' });
  const customEase = [0.16, 1, 0.3, 1];

  return (
    <section className="h-screen p-4 md:p-6 relative bg-forest">
      <div className="relative w-full h-full rounded-2xl md:rounded-[2rem] overflow-hidden">
        {/* Background Video */}
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          src="/hero-background.mp4"
        />

        {/* Noise Overlay */}
        <div className="noise-overlay absolute inset-0 opacity-[0.7] mix-blend-overlay pointer-events-none" />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />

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

        {/* Hero Content */}
        <div
          ref={contentRef}
          className="absolute bottom-0 left-0 right-0 z-10 p-4 sm:p-6 md:p-8 lg:p-12"
        >
          <div className="grid grid-cols-12 gap-4 items-end">
            {/* Left Column - Giant Heading */}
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

            {/* Right Column - Description + CTA */}
            <div className="col-span-12 lg:col-span-4 flex flex-col gap-4 md:gap-6">
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.5,
                  ease: customEase,
                }}
                className="text-primary/70 text-xs sm:text-sm md:text-base leading-[1.2] max-w-md"
              >
                Expertly brewed coffee and house-made sandwiches in a cozy,
                welcoming space on West Broadway. Part of Vancouver&apos;s
                coffee heritage since the early days.
              </motion.p>

              <div className="flex flex-wrap gap-3">
                <motion.a
                  href="https://maps.app.goo.gl/xDCcspK3X3BKTJBj9"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ y: 20, opacity: 0 }}
                  animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.7,
                    ease: customEase,
                  }}
                  className="group inline-flex items-center gap-2 bg-primary text-black font-medium text-sm sm:text-base rounded-full pl-5 pr-1.5 py-1.5 w-fit transition-all duration-300 hover:gap-3"
                >
                  <span>Get Directions</span>
                  <span className="bg-black rounded-full w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                    <ArrowRight className="w-4 h-4 text-primary" />
                  </span>
                </motion.a>

                <motion.a
                  href="#menu"
                  initial={{ y: 20, opacity: 0 }}
                  animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.8,
                    ease: customEase,
                  }}
                  className="group inline-flex items-center gap-2 border border-primary/50 text-primary font-medium text-sm sm:text-base rounded-full px-5 py-1.5 w-fit transition-all duration-300 hover:bg-primary/10"
                >
                  <span>View Menu</span>
                </motion.a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
