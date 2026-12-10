import { motion } from 'framer-motion';
import { CalendarDays, Clock, MapPin } from 'lucide-react';
import { formatEventDate } from '../../lib/format';
import type { EventItem } from '../../types/invitation';

interface EventCardProps {
  event: EventItem;
  index: number;
}

/** Single engagement function card with a gentle entrance and hover lift. */
export function EventCard({ event, index }: EventCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40, rotateX: 8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="paper gold-border flex w-[78vw] max-w-sm shrink-0 snap-center flex-col overflow-hidden rounded-3xl shadow-gold sm:w-auto"
    >
      <div
        className="relative flex h-40 items-center justify-center"
        style={{ background: `linear-gradient(135deg, ${event.accent}, #fbf7f0)` }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 120 120" className="h-24 w-24 opacity-80">
          <g fill="#fff" opacity="0.9">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse key={deg} cx="60" cy="40" rx="10" ry="20" transform={`rotate(${deg} 60 60)`} />
            ))}
          </g>
          <circle cx="60" cy="60" r="10" fill="#c9a862" />
        </svg>
        <span className="absolute left-4 top-4 font-sans text-[10px] uppercase tracking-[0.3em] text-ink/60">
          Event {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6 text-left">
        <h3 className="font-serif text-2xl text-ink">{event.title}</h3>
        <ul className="space-y-2 font-sans text-sm text-ink/75">
          <li className="flex items-center gap-2">
            <CalendarDays size={16} className="text-champagne-600" />
            {formatEventDate(event.startsAt)}
          </li>
          <li className="flex items-center gap-2">
            <Clock size={16} className="text-champagne-600" />
            {event.timeLabel}
          </li>
          <li className="flex items-center gap-2">
            <MapPin size={16} className="text-champagne-600" />
            {event.venue}
          </li>
        </ul>
      </div>
    </motion.article>
  );
}
