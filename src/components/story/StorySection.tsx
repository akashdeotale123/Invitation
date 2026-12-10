import { motion } from 'framer-motion';
import { Floral } from '../decor/Floral';
import type { StoryMoment } from '../../types/invitation';

/**
 * Editorial story layout. Images are lazy-loaded; when no photo is configured
 * a soft gradient placeholder is shown instead.
 */
export function StorySection({ moments }: { moments: StoryMoment[] }) {
  return (
    <section id="story" className="section-y relative overflow-hidden">
      <div className="mx-auto max-w-5xl text-center">
        <p className="font-sans text-[10px] uppercase tracking-[0.4em] text-champagne-600">Our story</p>
        <Floral variant="divider" className="mx-auto mt-6 h-5 w-48" />
      </div>

      <div className="mx-auto mt-16 flex max-w-5xl flex-col gap-16 sm:gap-24">
        {moments.map((m, i) => (
          <motion.article
            key={m.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className={`flex flex-col items-center gap-8 md:flex-row md:gap-14 ${i % 2 ? 'md:flex-row-reverse' : ''}`}
          >
            <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[28px] shadow-book md:w-1/2">
              {m.photo ? (
                <img
                  src={m.photo}
                  alt={m.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-[1500ms] hover:scale-105"
                />
              ) : (
                <div
                  className="flex h-full w-full items-center justify-center"
                  style={{
                    background: `radial-gradient(circle at 30% 25%, #fff, ${i % 2 ? '#dcc08a' : '#f6d3da'} 70%)`,
                  }}
                >
                  <span className="font-script text-5xl text-white drop-shadow">{m.date.split(' ').slice(-1)[0]}</span>
                </div>
              )}
            </div>
            <div className="text-center md:w-1/2 md:text-left">
              <p className="font-sans text-[10px] uppercase tracking-[0.35em] text-champagne-600">{m.date}</p>
              <h3 className="mt-3 font-serif text-3xl sm:text-4xl">{m.title}</h3>
              <p className="mt-4 font-serif text-lg leading-relaxed text-ink/75">{m.text}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
