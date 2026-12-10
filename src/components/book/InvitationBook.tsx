import { useState } from 'react';
import { motion } from 'framer-motion';
import { Floral } from '../decor/Floral';
import type { InvitationConfig } from '../../types/invitation';

interface InvitationBookProps {
  bride: InvitationConfig['bride'];
  groom: InvitationConfig['groom'];
  onOpen: () => void;
}

/**
 * Closed 3D book cover. Tapping it swings the front cover open on its spine
 * (a realistic page-turn) and then hands over to the invitation content.
 */
export function InvitationBook({ bride, groom, onOpen }: InvitationBookProps) {
  const initials = `${bride.initial}  ·  ${groom.initial}`;
  const [turning, setTurning] = useState(false);

  const handleOpen = () => {
    if (turning) return;
    setTurning(true);
    onOpen();
  };

  return (
    <motion.div
      key="book"
      className="relative z-20 flex min-h-[100svh] w-full items-center justify-center px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5, delay: 1.1 } }}
    >
      <div className="relative" style={{ perspective: '1800px' }}>
        {/* Pages block visible behind the cover */}
        <div className="absolute inset-y-2 right-1 left-2 translate-x-2 translate-y-2 rounded-r-md bg-gradient-to-r from-champagne-400 via-ivory to-champagne-200 shadow-book" />

        <motion.button
          type="button"
          onClick={handleOpen}
          aria-label="Open the invitation"
          className="group relative block h-[min(72vh,540px)] w-[min(78vw,340px)] origin-left cursor-pointer rounded-r-lg rounded-l-sm text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-400"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateY: turning ? -170 : 0 }}
          transition={turning ? { duration: 1.4, ease: [0.65, 0, 0.35, 1] } : { type: 'spring', stiffness: 120, damping: 14 }}
        >
          <div
            className="absolute inset-0 overflow-hidden rounded-r-lg rounded-l-sm shadow-book"
            style={{
              background:
                'radial-gradient(circle at 20% 15%, rgba(255,255,255,0.7), transparent 45%), radial-gradient(circle at 85% 90%, rgba(201,168,98,0.25), transparent 40%), linear-gradient(150deg, #fdf8ee 0%, #f3e6cf 55%, #e9d4ae 100%)',
            }}
          >
            {/* Leather-like texture */}
            <div
              className="absolute inset-0 opacity-25 mix-blend-soft-light"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(45deg, rgba(255,255,255,0.25) 0 1px, transparent 1px 4px)',
              }}
            />
            {/* Gold frame */}
            <div className="absolute inset-4 rounded-md border border-champagne-300/80" />
            <div className="absolute inset-6 rounded-md border border-champagne-500/60" />
            {/* Spine */}
            <div className="absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-champagne-600/50 to-transparent" />

            <Floral className="absolute -left-6 -top-6 h-36 w-36 opacity-70" />
            <Floral className="absolute -bottom-6 -right-6 h-36 w-36 rotate-180 opacity-70" />

            <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.4em] text-emerald-900">
                Together with our families
              </p>
              <div className="mt-6 flex h-28 w-28 items-center justify-center rounded-full border border-champagne-600/80 bg-white/60 backdrop-blur-sm">
                <span className="font-serif text-5xl font-semibold tracking-wider text-emerald-900">
                  {initials}
                </span>
              </div>
              <p className="mt-6 font-script text-4xl text-emerald-950">
                {bride.name.split(' ')[0]} &amp; {groom.name.split(' ')[0]}
              </p>
              <p className="mt-3 font-serif text-sm italic font-medium text-emerald-900">
                Engagement Ceremony
              </p>
            </div>

            {/* Golden tassel hanging from the bottom */}
            <div className="absolute -bottom-2 right-10 flex flex-col items-center">
              <div className="h-10 w-[3px] bg-gradient-to-b from-champagne-500 to-champagne-300" />
              <div className="h-4 w-4 rounded-full bg-gradient-to-br from-champagne-300 to-champagne-600 shadow-gold" />
              <div className="h-12 w-3 rounded-b-full bg-gradient-to-b from-champagne-400 to-champagne-600" />
            </div>
          </div>

          <span className="absolute -bottom-14 left-0 right-0 text-center font-sans text-[11px] uppercase tracking-[0.35em] text-emerald-900 transition group-hover:text-champagne-700">
            Tap to open
          </span>
        </motion.button>
      </div>
    </motion.div>
  );
}
