import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useState } from 'react';
import { formatDayMonthYear } from '../../lib/format';

interface PullTassel {
  onPull: () => void;
  iso: string;
}

const MAX_PULL = 130;
const TRIGGER = 90;

/**
 * Draggable golden tassel. Drag it down past the trigger distance to reveal the
 * engagement date; otherwise it springs back.
 */
export function PullTassel({ onPull, iso }: PullTassel) {
  const y = useMotionValue(0);
  const cordHeight = useTransform(y, (v) => 60 + v);
  const [revealed, setRevealed] = useState(false);
  const [sparkle, setSparkle] = useState(0);

  const handleEnd = (_: unknown, info: { offset: { y: number } }) => {
    if (info.offset.y >= TRIGGER && !revealed) {
      setRevealed(true);
      setSparkle((s) => s + 1);
      animate(y, MAX_PULL, { duration: 0.35, ease: 'easeOut' });
      onPull();
    } else if (!revealed) {
      animate(y, 0, { type: 'spring', stiffness: 260, damping: 16 });
    }
  };

  const { day, month, year } = formatDayMonthYear(iso);

  return (
    <div className="relative flex flex-col items-center">
      <p className="mb-4 font-sans text-[11px] uppercase tracking-[0.35em] text-champagne-600">
        {revealed ? 'Save the date' : 'Pull to Reveal'}
      </p>

      <div className="relative h-[260px] w-40">
        {/* Date reveal sits behind the tassel */}
        <motion.div
          className="absolute inset-x-0 top-14 flex flex-col items-center text-center"
          initial={false}
          animate={{ opacity: revealed ? 1 : 0, scale: revealed ? 1 : 0.9, y: revealed ? 0 : 10 }}
          transition={{ duration: 0.8, delay: revealed ? 0.35 : 0, ease: 'easeOut' }}
        >
          <span className="font-serif text-6xl font-light text-ink">{day}</span>
          <span className="gold-text font-serif text-2xl uppercase tracking-[0.3em]">{month}</span>
          <span className="font-serif text-xl italic text-ink/70">{year}</span>
        </motion.div>

        {/* Cord + tassel */}
        <motion.div
          className="absolute left-1/2 top-0 flex -translate-x-1/2 cursor-grab flex-col items-center active:cursor-grabbing"
          style={{ y }}
          initial={false}
          animate={{ opacity: revealed ? 0 : 1, scale: revealed ? 0.85 : 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          drag={revealed ? false : 'y'}
          dragConstraints={{ top: 0, bottom: MAX_PULL }}
          dragElastic={0.15}
          onDragEnd={handleEnd}
          role="slider"
          aria-label="Pull the tassel to reveal the engagement date"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={revealed ? 100 : 0}
          tabIndex={0}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ' ') && !revealed) {
              e.preventDefault();
              setRevealed(true);
              setSparkle((s) => s + 1);
              animate(y, MAX_PULL, { duration: 0.35, ease: 'easeOut' });
              onPull();
            }
          }}
        >
          <motion.div
            className="w-[2px] bg-gradient-to-b from-champagne-300 to-champagne-600"
            style={{ height: cordHeight }}
          />
          <div className="h-5 w-5 rounded-full bg-gradient-to-br from-champagne-300 via-champagne-500 to-champagne-600 shadow-gold" />
          <div className="h-16 w-7 rounded-b-full bg-gradient-to-b from-champagne-400 via-champagne-500 to-champagne-600 shadow-gold" />
          <div className="-mt-1 flex gap-[3px]">
            {Array.from({ length: 9 }).map((_, i) => (
              <span
                key={i}
                className="h-7 w-[2px] rounded-full bg-gradient-to-b from-champagne-400 to-champagne-600"
              />
            ))}
          </div>
        </motion.div>

        {/* Golden particle burst on reveal */}
        {sparkle > 0 && (
          <div key={sparkle} className="pointer-events-none absolute left-1/2 top-[150px] -translate-x-1/2">
            {Array.from({ length: 14 }).map((_, i) => {
              const angle = (i / 14) * Math.PI * 2;
              return (
                <motion.span
                  key={i}
                  className="absolute block h-1.5 w-1.5 rounded-full bg-champagne-300 shadow-gold"
                  initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                  animate={{
                    x: Math.cos(angle) * 70,
                    y: Math.sin(angle) * 55 - 10,
                    opacity: 0,
                    scale: 0.2,
                  }}
                  transition={{ duration: 1.1, ease: 'easeOut' }}
                />
              );
            })}
          </div>
        )}
      </div>

      {!revealed && (
        <motion.p
          className="mt-2 font-sans text-[10px] uppercase tracking-[0.3em] text-ink/50"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          ↓ drag down
        </motion.p>
      )}
    </div>
  );
}
