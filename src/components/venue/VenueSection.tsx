import { Navigation, MapPin } from 'lucide-react';
import { Floral } from '../decor/Floral';
import { buildDirectionsUrl } from '../../lib/whatsapp';
import type { VenueInfo } from '../../types/invitation';

/** Venue details, embedded Google Map and a Get Directions button. */
export function VenueSection({ venue }: { venue: VenueInfo }) {
  return (
    <section id="venue" className="section-y relative">
      <div className="mx-auto max-w-5xl text-center">
        <p className="font-sans text-[10px] uppercase tracking-[0.4em] text-champagne-600">The venue</p>
        <h2 className="mt-4 font-serif text-4xl sm:text-5xl">{venue.name}</h2>
        <p className="mx-auto mt-4 flex max-w-xl items-start justify-center gap-2 font-serif text-lg text-ink/75">
          <MapPin size={18} className="mt-1 shrink-0 text-champagne-600" />
          <span>{venue.address}</span>
        </p>
        <Floral variant="divider" className="mx-auto mt-6 h-5 w-48" />
      </div>

      <div className="paper gold-border mx-auto mt-12 max-w-5xl overflow-hidden rounded-[28px] p-2 shadow-book">
        <iframe
          title={`Map of ${venue.name}`}
          src={venue.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-72 w-full rounded-[22px] border-0 sm:h-96"
          allowFullScreen
        />
      </div>

      <div className="mt-10 flex justify-center">
        <a
          href={buildDirectionsUrl(venue.directionsQuery)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold"
        >
          <Navigation size={16} />
          Get Directions
        </a>
      </div>
    </section>
  );
}
