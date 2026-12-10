import { motion, AnimatePresence } from 'framer-motion';
import { Music, VolumeX } from 'lucide-react';

interface MusicToggleProps {
  playing: boolean;
  onToggle: () => void;
  available: boolean;
}

/** Mute / unmute control. Hidden when no music source is configured. */
export function MusicToggle({ playing, onToggle, available }: MusicToggleProps) {
  if (!available) return null;
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={playing ? 'Mute background music' : 'Play background music'}
      aria-pressed={playing}
      className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-champagne-400/60 bg-white/80 text-champagne-600 shadow-gold backdrop-blur transition hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-400"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={playing ? 'on' : 'off'}
          initial={{ opacity: 0, rotate: -40, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 40, scale: 0.6 }}
          transition={{ duration: 0.25 }}
          className="flex"
        >
          {playing ? <Music size={18} /> : <VolumeX size={18} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
