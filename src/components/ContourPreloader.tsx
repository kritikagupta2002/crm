import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ContourPreloaderProps {
  onComplete?: () => void;
}

export const ContourPreloader: React.FC<ContourPreloaderProps> = ({ onComplete }) => {
  const [elevation, setElevation] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 1100;

    let rafId: number;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setElevation(Math.round(eased * 431));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 250);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.75, ease: [0.77, 0, 0.175, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#E7EAEE] text-[#181B20]"
        >
          {/* Animated Topographic Concentric Contours */}
          <div className="relative flex h-44 w-44 items-center justify-center">
            <svg viewBox="0 0 200 200" className="h-full w-full">
              <motion.path
                d="M100 18 C145 18 182 55 182 100 C182 145 145 182 100 182 C55 182 18 145 18 100 C18 55 55 18 100 18 Z"
                fill="none"
                stroke="#C5CBD3"
                strokeWidth="1"
                strokeDasharray="4 4"
                initial={{ pathLength: 0, rotate: -20 }}
                animate={{ pathLength: 1, rotate: 0 }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
              <motion.path
                d="M100 38 C134 38 162 66 162 100 C162 134 134 162 100 162 C66 162 38 134 38 100 C38 66 66 38 100 38 Z"
                fill="none"
                stroke="#94A3B8"
                strokeWidth="1.2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, delay: 0.1, ease: 'easeOut' }}
              />
              <motion.path
                d="M100 58 C123 58 142 77 142 100 C142 123 123 142 100 142 C77 142 58 123 58 100 C58 77 77 58 100 58 Z"
                fill="none"
                stroke="#64748B"
                strokeWidth="1.6"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.85, delay: 0.2, ease: 'easeOut' }}
              />
              <circle cx="100" cy="100" r="3.5" fill="#64748B" />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center pt-28">
              <span className="font-mono text-xs font-semibold tracking-[0.22em] text-[#4B5563]">
                ELEV +{elevation}M ASL
              </span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] text-[#4B5563] uppercase"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#64748B]" />
            BGSPL • GEOLOGICAL SURVEY INITIALIZING
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
