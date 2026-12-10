import { motion } from 'framer-motion';
import { Floral } from '../decor/Floral';
import { PullTassel } from './PullTassel';
import { Countdown } from './Countdown';
import type { InvitationConfig } from '../../types/invitation';

interface InvitationCardProps {
  config: InvitationConfig;
  onPull: () => void;
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

/** The invitation page revealed after the book opens. */
export function InvitationCard({ config, onPull }: InvitationCardProps) {
  const { bride, groom } = config;
  return (
    <motion.section
      className="relative z-20 flex min-h-[100svh] flex-col items-center justify-center px-5 py-16 text-center sm:px-10"
      initial={{ opacity: 0, rotateY: 25, scale: 0.97 }}
      animate={{ opacity: 1, rotateY: 0, scale: 1 }}
      transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
      style={{ transformPerspective: 1600, transformOrigin: 'left center' }}
    >
      <div className="paper gold-border relative w-full max-w-xl rounded-[28px] px-6 py-12 shadow-book sm:px-12 sm:py-16">
        <Floral className="absolute -left-4 -top-4 h-24 w-24 sm:h-32 sm:w-32" />
        <Floral className="absolute -bottom-4 -right-4 h-24 w-24 rotate-180 sm:h-32 sm:w-32" />

        <motion.p custom={0} variants={fadeUp} initial="hidden" animate="show" className="font-sans text-[10px] uppercase tracking-[0.4em] text-champagne-600">
          {config.eyebrow}
        </motion.p>

        <motion.h1 custom={1} variants={fadeUp} initial="hidden" animate="show" className="mt-6 font-serif text-4xl leading-tight sm:text-6xl">
          <span className="block">{bride.name}</span>
          <span className="my-2 block font-script text-3xl text-champagne-600 sm:text-4xl">and</span>
          <span className="block">{groom.name}</span>
        </motion.h1>

        <motion.p custom={2} variants={fadeUp} initial="hidden" animate="show" className="mx-auto mt-6 max-w-md font-serif text-lg leading-relaxed text-ink/80 sm:text-xl">
          {config.invitationText}
        </motion.p>

        <motion.p custom={3} variants={fadeUp} initial="hidden" animate="show" className="mt-3 font-script text-3xl text-blush-400">
          Engagement Ceremony
        </motion.p>

        <motion.div custom={4} variants={fadeUp} initial="hidden" animate="show" className="mt-10 flex justify-center">
          <PullTassel onPull={onPull} iso={config.ceremonyAt} />
        </motion.div>

        <motion.div custom={5} variants={fadeUp} initial="hidden" animate="show" className="mt-10">
          <p className="mb-5 font-sans text-[10px] uppercase tracking-[0.35em] text-ink/60">Counting down to the day</p>
          <Countdown targetIso={config.ceremonyAt} />
        </motion.div>
      </div>
    </motion.section>
  );
}
