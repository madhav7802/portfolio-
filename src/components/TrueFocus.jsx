import { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'motion/react';
import './TrueFocus.css';

const TrueFocus = ({
  sentence = 'True Focus',
  separator = ' ',
  manualMode = false,
  blurAmount = 5,
  borderColor = 'green',
  glowColor = 'rgba(0, 255, 0, 0.6)',
  animationDuration = 0.5,
  pauseBetweenAnimations = 1
}) => {
  const words = sentence.split(separator);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lastActiveIndex, setLastActiveIndex] = useState(null);
  const containerRef = useRef(null);
  const wordRefs = useRef([]);
  const wordRectsRef = useRef([]);
  const currentIndexRef = useRef(currentIndex);
  const [focusRect, setFocusRect] = useState({ x: 0, y: 0, width: 0, height: 0 });

  useEffect(() => {
    currentIndexRef.current = currentIndex;
    if (currentIndex === null || currentIndex === -1) return;
    const cached = wordRectsRef.current[currentIndex];
    if (cached) {
      setFocusRect(cached);
    }
  }, [currentIndex]);

  const measureRects = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    wordRectsRef.current = wordRefs.current.slice(0, words.length).map((el) => {
      if (!el) return { x: 0, y: 0, width: 0, height: 0 };
      // Use offset* metrics so CSS transforms (e.g. scale()) on ancestors never skew coordinates
      return {
        x: el.offsetLeft,
        y: el.offsetTop,
        width: el.offsetWidth,
        height: el.offsetHeight,
      };
    });

    const idx = currentIndexRef.current;
    if (idx !== null && idx >= 0 && wordRectsRef.current[idx]) {
      setFocusRect(wordRectsRef.current[idx]);
    }
  }, [words.length]);

  useEffect(() => {
    measureRects();
    let cancelled = false;

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) measureRects();
      });
    }

    const container = containerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') {
      return () => {
        cancelled = true;
      };
    }

    const observer = new ResizeObserver(measureRects);
    observer.observe(container);
    wordRefs.current.slice(0, words.length).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [measureRects, words.length]);

  useEffect(() => {
    if (!manualMode) {
      const interval = setInterval(
        () => {
          setCurrentIndex(prev => (prev + 1) % words.length);
        },
        (animationDuration + pauseBetweenAnimations) * 1000
      );

      return () => clearInterval(interval);
    }
  }, [manualMode, animationDuration, pauseBetweenAnimations, words.length]);

  const handleMouseEnter = index => {
    if (manualMode) {
      setLastActiveIndex(index);
      setCurrentIndex(index);
    }
  };

  const handleMouseLeave = () => {
    if (manualMode) {
      setCurrentIndex(lastActiveIndex);
    }
  };

  return (
    <div className="focus-container" ref={containerRef}>
      {words.map((word, index) => {
        const isActive = index === currentIndex;
        return (
          <span
            key={index}
            ref={el => {
              wordRefs.current[index] = el;
            }}
            className={`focus-word ${manualMode ? 'manual' : ''} ${isActive && !manualMode ? 'active' : ''}`}
            style={{
              filter: isActive ? 'blur(0px)' : `blur(${blurAmount}px)`,
              willChange: 'filter',
              '--border-color': borderColor,
              '--glow-color': glowColor,
              transition: `filter ${animationDuration}s ease`
            }}
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={handleMouseLeave}
          >
            {word}
          </span>
        );
      })}

      <motion.div
        className="focus-frame"
        initial={false}
        animate={{
          x: focusRect.x,
          y: focusRect.y,
          width: focusRect.width,
          height: focusRect.height,
          opacity: currentIndex >= 0 && focusRect.width > 0 ? 1 : 0
        }}
        transition={{
          duration: animationDuration,
          ease: [0.22, 1, 0.36, 1]
        }}
        style={{
          '--border-color': borderColor,
          '--glow-color': glowColor
        }}
      >
        <span className="corner top-left"></span>
        <span className="corner top-right"></span>
        <span className="corner bottom-left"></span>
        <span className="corner bottom-right"></span>
      </motion.div>
    </div>
  );
};

export default TrueFocus;
