import { motion, useInView } from 'framer-motion';
import { MapPin, Clock, Phone, ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { WordsPullUpMultiStyle } from '../components/WordsPullUpMultiStyle';

export function Locations() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const cardVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        delay: i * 0.15,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <section id="location" className="bg-forest py-16 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 sm:mb-16 md:mb-20">
          <WordsPullUpMultiStyle
            segments={[
              {
                text: 'Find Us on Broadway.',
                className:
                  'text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal text-primary',
              },
              {
                text: 'Just a block from the SkyTrain.',
                className:
                  'text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal text-gray-500',
              },
            ]}
          />
        </div>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
          {/* Location Card */}
          <motion.div
            custom={0}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={cardVariants}
            className="bg-forest-light rounded-xl p-6 sm:p-8 lg:p-10"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-forest-deeper flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-primary text-lg sm:text-xl font-medium">
                Elysian Coffee Broadway
              </h3>
            </div>

            <div className="space-y-6">
              <div>
                <p className="text-gray-400 text-sm mb-1">Address</p>
                <p className="text-primary text-base">
                  590 West Broadway<br />
                  Vancouver, BC V5Z 1E9
                </p>
                <p className="text-gray-500 text-xs mt-2">
                  Look for our subtle signage — we&apos;re easy to miss from the street, but worth finding.
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <p className="text-gray-400 text-sm">Hours</p>
                </div>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Monday–Friday</span>
                    <span className="text-primary">7:00 AM – 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Saturday</span>
                    <span className="text-primary">8:00 AM – 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Sunday</span>
                    <span className="text-primary">9:00 AM – 4:00 PM</span>
                  </div>
                </div>
                <p className="text-gray-500 text-xs mt-3">
                  Hours subject to change. Call to confirm.
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <p className="text-gray-400 text-sm">Phone</p>
                </div>
                <a
                  href="tel:+16048745909"
                  className="text-primary text-base hover:text-primary/80 transition-colors"
                >
                  (604) 874-5909
                </a>
              </div>

              <a
                href="https://maps.app.goo.gl/xDCcspK3X3BKTJBj9"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 bg-primary text-black font-medium text-sm rounded-full pl-5 pr-1.5 py-1.5 w-fit transition-all duration-300 hover:gap-3 mt-4"
              >
                <span>Get Directions</span>
                <span className="bg-black rounded-full w-8 h-8 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  <ArrowRight className="w-4 h-4 text-primary" />
                </span>
              </a>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            custom={1}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={cardVariants}
            className="rounded-xl overflow-hidden h-[400px] lg:h-auto bg-forest-deeper"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2603.698629107587!2d-123.11725704489986!3d49.263157853356724!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x548673dd3e2b0ab9%3A0x13a8a41314eaad52!2sElysian%20Coffee%20Broadway!5e0!3m2!1sen!2sth!4v1782547972784!5m2!1sen!2sth"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Elysian Coffee Broadway Location"
            />
          </motion.div>
        </div>

        {/* Other Locations */}
        <motion.div
          custom={2}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={cardVariants}
          className="mt-8 sm:mt-12 text-center"
        >
          <p className="text-gray-500 text-xs uppercase tracking-widest mb-4">
            Other Elysian Locations
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-6">
            <a
              href="http://elysiancoffee.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary text-sm hover:text-primary/80 transition-colors"
            >
              5th & Burrard (Kitsilano)
            </a>
            <span className="text-gray-600 hidden sm:inline">·</span>
            <a
              href="http://elysiancoffee.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary text-sm hover:text-primary/80 transition-colors"
            >
              7th & Ontario (Mount Pleasant)
            </a>
            <span className="text-gray-600 hidden sm:inline">·</span>
            <a
              href="http://elysiancoffee.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary text-sm hover:text-primary/80 transition-colors"
            >
              Burrard & Helmcken (Downtown)
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
