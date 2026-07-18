import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface WordsPullUpProps {
  text: string;
  className?: string;
  showAsterisk?: boolean;
}

export function WordsPullUp({ text, className = '', showAsterisk = false }: WordsPullUpProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const words = text.split(' ');
  const customEase = [0.16, 1, 0.3, 1];

  return (
    <div ref={ref} className={`inline-flex flex-wrap ${className}`}>
      {words.map((word, index) => {
        const isLastWord = index === words.length - 1;
        const isLastLetterA = isLastWord && word.toLowerCase().endsWith('a');
        const displayWord = isLastLetterA && showAsterisk ? word.slice(0, -1) : word;

        return (
          <span key={index} className="relative inline-flex items-start">
            <motion.span
              initial={{ y: 20, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: customEase,
              }}
              className="inline-block"
            >
              {displayWord}
              {index < words.length - 1 && <span>&nbsp;</span>}
            </motion.span>
            {isLastLetterA && showAsterisk && (
              <motion.span
                initial={{ y: 20, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                transition={{
                  duration: 0.5,
                  delay: (words.length - 1) * 0.08 + 0.1,
                  ease: customEase,
                }}
                className="absolute top-[0.65em] -right-[0.3em] text-[0.31em]"
              >
                a
              </motion.span>
            )}
            {!isLastLetterA && showAsterisk && isLastWord && (
              <motion.span
                initial={{ y: 20, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08 + 0.1,
                  ease: customEase,
                }}
                className="absolute top-[0.65em] -right-[0.3em] text-[0.31em]"
              >
                *
              </motion.span>
            )}
          </span>
        );
      })}
    </div>
  );
}
