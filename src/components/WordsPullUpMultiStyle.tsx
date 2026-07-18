import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface TextSegment {
  text: string;
  className?: string;
}

interface WordsPullUpMultiStyleProps {
  segments: TextSegment[];
  className?: string;
}

export function WordsPullUpMultiStyle({ segments, className = '' }: WordsPullUpMultiStyleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  // Flatten all words with their className
  const allWords: { word: string; className: string; isNewSegment: boolean }[] = [];
  let wordCounter = 0;

  segments.forEach((segment, segmentIndex) => {
    const words = segment.text.split(' ');
    words.forEach((word, wordIndex) => {
      allWords.push({
        word,
        className: segment.className || '',
        isNewSegment: segmentIndex > 0 && wordIndex === 0,
      });
      wordCounter++;
    });
  });

  const customEase = [0.16, 1, 0.3, 1];

  return (
    <div ref={ref} className={`inline-flex flex-wrap justify-center ${className}`}>
      {allWords.map((item, index) => (
        <span key={index} className="relative inline-flex">
          {item.isNewSegment && index > 0 && <span>&nbsp;</span>}
          <motion.span
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{
              duration: 0.5,
              delay: index * 0.08,
              ease: customEase,
            }}
            className={`inline-block ${item.className}`}
          >
            {item.word}
            {index < allWords.length - 1 && <span>&nbsp;</span>}
          </motion.span>
        </span>
      ))}
    </div>
  );
}
