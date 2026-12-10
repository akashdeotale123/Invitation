import { Floral } from '../decor/Floral';
import { EventCard } from './EventCard';
import type { EventItem } from '../../types/invitation';

/** Horizontally swipeable on mobile (scroll-snap), grid on larger screens. */
export function EventsSection({ events }: { events: EventItem[] }) {
  return (
    <section id="celebrations" className="section-y relative">
      <div className="mx-auto max-w-6xl text-center">
        <p className="font-sans text-[10px] uppercase tracking-[0.4em] text-champagne-600">The celebrations</p>
        <Floral variant="divider" className="mx-auto mt-6 h-5 w-48" />
      </div>

      <div className="no-scrollbar mx-auto mt-14 flex max-w-6xl snap-x snap-mandatory gap-5 overflow-x-auto px-1 pb-6 sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-3">
        {events.map((event, i) => (
          <EventCard key={event.id} event={event} index={i} />
        ))}
      </div>
      <p className="mt-2 text-center font-sans text-[10px] uppercase tracking-[0.3em] text-ink/40 sm:hidden">
        Swipe to explore
      </p>
    </section>
  );
}
