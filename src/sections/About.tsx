import { WordsPullUpMultiStyle } from '../components/WordsPullUpMultiStyle';
import { AnimatedLetter } from '../components/AnimatedLetter';

export function About() {
  const bodyText =
    "Elysian Coffee started with a simple goal: a reliably good cappuccino. What began as a small cafe on 5th Avenue has grown into a Vancouver coffee institution with four locations across the city. Our Broadway cafe brings the same dedication to craft and quality that started it all — expertly brewed coffee, friendly service, and a space to pause and enjoy.";

  return (
    <section id="story" className="bg-forest py-16 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-forest-dark rounded-2xl md:rounded-[2rem] p-6 sm:p-10 md:p-16 lg:p-20 text-center">
          {/* Label */}
          <p className="text-primary text-[10px] sm:text-xs uppercase tracking-widest mb-6 sm:mb-8">
            Our Story
          </p>

          {/* Main Heading with Multi-Style Words */}
          <div className="max-w-3xl mx-auto mb-8 sm:mb-12">
            <WordsPullUpMultiStyle
              segments={[
                {
                  text: 'Part of Vancouver&apos;s',
                  className:
                    'text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal leading-[0.95] sm:leading-[0.9]',
                },
                {
                  text: 'coffee heritage.',
                  className:
                    'text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif italic leading-[0.95] sm:leading-[0.9]',
                },
              ]}
            />
          </div>

          {/* Body Paragraph with Scroll-Linked Character Animation */}
          <div className="max-w-2xl mx-auto">
            <AnimatedLetter
              text={bodyText}
              className="text-[#DEDBC8] text-xs sm:text-sm md:text-base leading-relaxed"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
