import { motion } from 'framer-motion';
import { useCountdown } from '../../hooks/useCountdown';
import { pad } from '../../lib/format';

interface CountdownProps {
  targetIso: string;
}

const UNITS = ['days', 'hours', 'minutes', 'seconds'] as const;

/** Live countdown to the ceremony, updated every second. */
export function Countdown({ targetIso }: CountdownProps) {
  const parts = useCountdown(targetIso);

  if (parts.finished) {
    return <p className="font-serif text-2xl italic text-ink/80">The celebration has begun</p>;
  }

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-5" role="timer" aria-live="off">
      {UNITS.map((unit) => (
        <div
          key={unit}
          className="gold-border flex flex-col items-center rounded-2xl bg-white/70 px-2 py-4 shadow-gold backdrop-blur sm:px-6 sm:py-6"
        >
          <motion.span
            key={parts[unit]}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="font-serif text-3xl font-light tabular-nums text-ink sm:text-5xl"
          >
            {pad(parts[unit])}
          </motion.span>
          <span className="mt-1 font-sans text-[9px] uppercase tracking-[0.25em] text-champagne-600 sm:text-[11px]">
            {unit}
          </span>
        </div>
      ))}
    </div>
  );
}
