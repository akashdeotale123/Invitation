import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useMediaQuery } from '../../hooks/useMediaQuery';

interface Petal {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  spin: number;
  hue: string;
}

const HUES = ['#f6d3da', '#eeb4c0', '#fbeaee', '#e391a3'];

/**
 * Falling rose petals. Pure CSS-transformed motion divs, few in number,
 * and pointer-events disabled so they never block interaction.
 */
export function FallingPetals({ count = 14 }: { count?: number }) {
  const isSmall = useMediaQuery('(max-width: 640px)');
  const total = isSmall ? Math.ceil(count / 2) : count;

  const petals = useMemo<Petal[]>(() => {
    let seed = 7;
    const rand = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    return Array.from({ length: total }, (_, i) => ({
      id: i,
      left: rand() * 100,
      size: 10 + rand() * 12,
      duration: 12 + rand() * 10,
      delay: rand() * 12,
      drift: (rand() - 0.5) * 120,
      spin: 180 + rand() * 360,
      hue: HUES[i % HUES.length],
    }));
  }, [total]);

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden="true">
      {petals.map((p) => (
        <motion.span
          key={p.id}
          className="absolute -top-10 block rounded-[50%_0_50%_0] opacity-80 will-change-transform"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.7,
            background: `radial-gradient(circle at 30% 30%, #fff, ${p.hue})`,
          }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, p.drift],
            rotate: [0, p.spin],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}
