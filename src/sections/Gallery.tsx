import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { WordsPullUpMultiStyle } from '../components/WordsPullUpMultiStyle';

interface GalleryImage {
  src: string;
  title: string;
  category: string;
}

const galleryImages: GalleryImage[] = [
  {
    src: '/images/0001.jpg',
    title: 'Cappuccino',
    category: 'Drinks',
  },
  {
    src: '/images/0004.jpg',
    title: 'Latte Art',
    category: 'Craft',
  },
  {
    src: '/images/0014.jpg',
    title: 'Interior',
    category: 'Space',
  },
  {
    src: '/images/0003.jpg',
    title: 'Almond Raspberry Croissant',
    category: 'Pastries',
  },
  {
    src: '/images/0007.jpg',
    title: 'Rosemary Brown Sugar Latte',
    category: 'Seasonal',
  },
  {
    src: '/images/0015.jpg',
    title: 'Weekend Vibes',
    category: 'Atmosphere',
  },
  {
    src: '/images/0020.jpg',
    title: 'Classic Cappuccino',
    category: 'Drinks',
  },
  {
    src: '/images/0011.jpg',
    title: 'Matcha Latte',
    category: 'Drinks',
  },
  {
    src: '/images/0010.jpg',
    title: 'Chocolate Orange Muffin',
    category: 'Pastries',
  },
  {
    src: '/images/0008.jpg',
    title: 'Community',
    category: 'People',
  },
  {
    src: '/images/0016.jpg',
    title: 'Afterhours Event',
    category: 'Events',
  },
  {
    src: '/images/0009.jpg',
    title: 'Carmona Single Origin',
    category: 'Coffee',
  },
];

export function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="gallery" className="bg-forest py-16 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 sm:mb-16 md:mb-20">
          <WordsPullUpMultiStyle
            segments={[
              {
                text: 'The Gallery.',
                className:
                  'text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal text-primary',
              },
              {
                text: 'Craft, community, and cozy moments.',
                className:
                  'text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal text-gray-500',
              },
            ]}
          />
        </div>

        {/* Photo Grid */}
        <div
          ref={ref}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-2 md:gap-1"
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.src}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={
                isInView
                  ? { scale: 1, opacity: 1 }
                  : { scale: 0.95, opacity: 0 }
              }
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative aspect-[4/5] rounded-xl overflow-hidden bg-forest-light"
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-gray-500 text-xs uppercase tracking-wider">
                  {image.category}
                </span>
                <h3 className="text-primary text-base font-medium mt-1">
                  {image.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
