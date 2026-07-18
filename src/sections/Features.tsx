import { motion, useInView } from 'framer-motion';
import { Coffee, CupSoda, Sandwich, Leaf } from 'lucide-react';
import { useRef } from 'react';
import { WordsPullUpMultiStyle } from '../components/WordsPullUpMultiStyle';

export function Features() {
  const gridRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(gridRef, { once: true, margin: '-100px' });

  const cardVariants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: (i: number) => ({
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.6,
        delay: i * 0.15,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <section id="menu" className="min-h-screen bg-forest relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      {/* Background Noise */}
      <div className="bg-noise absolute inset-0 opacity-[0.15] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 sm:mb-16 md:mb-20">
          <WordsPullUpMultiStyle
            segments={[
              {
                text: 'What&apos;s Brewing.',
                className:
                  'text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal text-primary',
              },
              {
                text: 'Expertly crafted, served with care.',
                className:
                  'text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal text-gray-500',
              },
            ]}
          />
        </div>

        {/* Card Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-2 md:gap-1"
        >
          {/* Card 1 - Hot Drinks */}
          <motion.div
            custom={0}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={cardVariants}
            className="bg-forest-light rounded-xl p-4 sm:p-5 lg:h-[480px] flex flex-col"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-forest-deeper flex items-center justify-center mb-4">
              <Coffee className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
            </div>

            <div className="mb-4">
              <span className="text-gray-500 text-xs">01</span>
              <h3 className="text-primary text-lg sm:text-xl font-medium mt-1">
                Hot Drinks.
              </h3>
            </div>

            <ul className="space-y-2 flex-1">
              <li className="flex justify-between text-sm">
                <span className="text-gray-400">Brewed Coffee</span>
                <span className="text-primary">$3.50</span>
              </li>
              <li className="flex justify-between text-sm">
                <span className="text-gray-400">Espresso</span>
                <span className="text-primary">$4.00</span>
              </li>
              <li className="flex justify-between text-sm">
                <span className="text-gray-400">Americano</span>
                <span className="text-primary">$4.30</span>
              </li>
              <li className="flex justify-between text-sm">
                <span className="text-gray-400">Cortado</span>
                <span className="text-primary">$4.70</span>
              </li>
              <li className="flex justify-between text-sm">
                <span className="text-gray-400">Cappuccino</span>
                <span className="text-primary">$4.95</span>
              </li>
              <li className="flex justify-between text-sm">
                <span className="text-gray-400">Flat White</span>
                <span className="text-primary">$4.95</span>
              </li>
              <li className="flex justify-between text-sm">
                <span className="text-gray-400">Latte</span>
                <span className="text-primary">$5.70</span>
              </li>
              <li className="flex justify-between text-sm">
                <span className="text-gray-400">Mocha</span>
                <span className="text-primary">$6.50</span>
              </li>
            </ul>

            <p className="mt-4 text-gray-500 text-xs">
              + Vanilla Syrup $1.25
            </p>
          </motion.div>

          {/* Card 2 - Cold Drinks */}
          <motion.div
            custom={1}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={cardVariants}
            className="bg-forest-light rounded-xl p-4 sm:p-5 lg:h-[480px] flex flex-col"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-forest-deeper flex items-center justify-center mb-4">
              <CupSoda className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
            </div>

            <div className="mb-4">
              <span className="text-gray-500 text-xs">02</span>
              <h3 className="text-primary text-lg sm:text-xl font-medium mt-1">
                Cold Drinks.
              </h3>
            </div>

            <ul className="space-y-2 flex-1">
              <li className="flex justify-between text-sm">
                <span className="text-gray-400">Iced Americano</span>
                <span className="text-primary">$4.30</span>
              </li>
              <li className="flex justify-between text-sm">
                <span className="text-gray-400">Iced Latte</span>
                <span className="text-primary">$5.70</span>
              </li>
              <li className="flex justify-between text-sm">
                <span className="text-gray-400">Iced Mocha</span>
                <span className="text-primary">$6.50</span>
              </li>
              <li className="flex justify-between text-sm">
                <span className="text-gray-400">Iced Chai</span>
                <span className="text-primary">$6.25</span>
              </li>
            </ul>

            <div className="mt-4 pt-4 border-t border-gray-800">
              <p className="text-gray-400 text-xs mb-2">Milk options:</p>
              <p className="text-gray-500 text-xs">
                Avalon (Whole or 1%), Oat, House-made Almond, Soy
              </p>
            </div>
          </motion.div>

          {/* Card 3 - Sandwiches */}
          <motion.div
            custom={2}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={cardVariants}
            className="bg-forest-light rounded-xl p-4 sm:p-5 lg:h-[480px] flex flex-col"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-forest-deeper flex items-center justify-center mb-4">
              <Sandwich className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
            </div>

            <div className="mb-4">
              <span className="text-gray-500 text-xs">03</span>
              <h3 className="text-primary text-lg sm:text-xl font-medium mt-1">
                Sandwiches.
              </h3>
            </div>

            <ul className="space-y-4 flex-1">
              <li>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-primary font-medium">Breaky Sandwich</span>
                  <span className="text-primary">$9.00</span>
                </div>
                <p className="text-gray-500 text-xs leading-relaxed">
                  Egg, cheddar, ham, greens, and paprika aioli on our house-made brioche bun.
                </p>
              </li>
              <li>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-primary font-medium">Grilled Cheese</span>
                  <span className="text-primary">$8.75</span>
                </div>
                <p className="text-gray-500 text-xs leading-relaxed">
                  Aged cheddar with our homemade ketchup on Fife sourdough.
                </p>
              </li>
              <li>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-primary font-medium">Ham & Cheese</span>
                  <span className="text-primary">$9.00</span>
                </div>
                <p className="text-gray-500 text-xs leading-relaxed">
                  Fraser Valley ham, aged cheddar, greens with our homemade honey mustard on Fife sourdough.
                </p>
              </li>
            </ul>
          </motion.div>

          {/* Card 4 - Tea & Specialty */}
          <motion.div
            custom={3}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={cardVariants}
            className="bg-forest-light rounded-xl p-4 sm:p-5 lg:h-[480px] flex flex-col"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-forest-deeper flex items-center justify-center mb-4">
              <Leaf className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
            </div>

            <div className="mb-4">
              <span className="text-gray-500 text-xs">04</span>
              <h3 className="text-primary text-lg sm:text-xl font-medium mt-1">
                Tea & Specialty.
              </h3>
            </div>

            <div className="flex-1 space-y-4">
              <div>
                <p className="text-gray-400 text-sm mb-2">Tea — $4.00</p>
                <div className="space-y-1">
                  <p className="text-gray-500 text-xs">Black: Assam, Earl Grey</p>
                  <p className="text-gray-500 text-xs">Green: Mao Jian, Jasmine</p>
                  <p className="text-gray-500 text-xs">Herbal: Rooibos, Vanilla Rooibos, Sunset Rooibos</p>
                  <p className="text-gray-500 text-xs">Ginger Fresh, Crimson Berry, Peppermint, Chamomile</p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-800">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-primary font-medium">Rooibos Chai</span>
                  <span className="text-primary">$6.25</span>
                </div>
                <p className="text-gray-500 text-xs">Our signature blend</p>
              </div>

              <div className="pt-2">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-primary font-medium">Matcha Latte</span>
                  <span className="text-primary">$6.25</span>
                </div>
              </div>

              <div className="pt-2">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-primary font-medium">London Fog</span>
                  <span className="text-primary">$6.00</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
