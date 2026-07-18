import { motion, useInView } from 'framer-motion';
import { ArrowRight, Instagram } from 'lucide-react';
import { useRef } from 'react';
import { WordsPullUpMultiStyle } from '../components/WordsPullUpMultiStyle';

export function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <section id="visit" className="bg-forest py-16 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8">
      <div ref={ref} className="max-w-7xl mx-auto">
        {/* Final CTA */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 sm:mb-24"
        >
          <div className="mb-8 sm:mb-12">
            <WordsPullUpMultiStyle
              segments={[
                {
                  text: 'Come Say Hello.',
                  className:
                    'text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-primary leading-[0.95]',
                },
              ]}
            />
          </div>

          <p className="text-gray-400 text-sm sm:text-base max-w-md mx-auto mb-8">
            Expertly crafted coffee, house-made food, and a warm welcome on West Broadway.
          </p>

          <a
            href="https://maps.app.goo.gl/xDCcspK3X3BKTJBj9"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 bg-primary text-black font-medium text-base rounded-full pl-6 pr-1.5 py-2 w-fit transition-all duration-300 hover:gap-3"
          >
            <span>Visit Us</span>
            <span className="bg-black rounded-full w-10 h-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
              <ArrowRight className="w-4 h-4 text-primary" />
            </span>
          </a>
        </motion.div>

        {/* Divider */}
        <div className="border-t border-forest-light mb-12 sm:mb-16" />

        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
          {/* Brand */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="text-primary text-lg font-medium mb-2">Elysian Coffee</h3>
            <p className="text-gray-500 text-xs sm:text-sm">
              Coffee crafted with care since the early days of Vancouver&apos;s coffee scene.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap md:justify-center gap-x-6 gap-y-2"
          >
            <a href="#menu" className="text-gray-400 text-sm hover:text-primary transition-colors">
              Menu
            </a>
            <a href="#story" className="text-gray-400 text-sm hover:text-primary transition-colors">
              Story
            </a>
            <a href="#location" className="text-gray-400 text-sm hover:text-primary transition-colors">
              Location
            </a>
            <a
              href="http://elysiancoffee.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 text-sm hover:text-primary transition-colors"
            >
              Main Site
            </a>
          </motion.div>

          {/* Social & Contact */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="md:text-right"
          >
            <div className="flex md:justify-end gap-4 mb-4">
              <a
                href="https://www.instagram.com/elysiancoffee/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
            <a
              href="tel:+16048745909"
              className="text-gray-400 text-sm hover:text-primary transition-colors"
            >
              (604) 874-5909
            </a>
          </motion.div>
        </div>

        {/* Legal */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 sm:mt-16 pt-8 border-t border-forest-light text-center"
        >
          <p className="text-gray-600 text-xs">
            © Elysian Coffee Roasters. All rights reserved.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
