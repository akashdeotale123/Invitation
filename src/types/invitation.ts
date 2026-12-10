export interface Person {
  name: string;
  initial: string;
  family: string;
  photo?: string;
}

export interface EventItem {
  id: string;
  title: string;
  /** ISO date-time, e.g. 2026-02-14T18:30:00+05:30 */
  startsAt: string;
  timeLabel: string;
  venue: string;
  illustration?: string;
  accent: string;
}

export interface StoryMoment {
  id: string;
  title: string;
  date: string;
  text: string;
  photo?: string;
}

export interface VenueInfo {
  name: string;
  address: string;
  mapEmbedUrl: string;
  /** Google Maps search query or place name used for directions */
  directionsQuery: string;
}

export interface InvitationConfig {
  eyebrow: string;
  bride: Person;
  groom: Person;
  /** ISO date of the engagement ceremony (drives countdown and date reveal) */
  ceremonyAt: string;
  ceremonyDateLabel: string;
  invitationText: string;
  coverImage?: string;
  events: EventItem[];
  story: StoryMoment[];
  venue: VenueInfo;
  rsvp: {
    /** WhatsApp number in international format, digits only, e.g. 919999999999 */
    whatsappNumber: string;
    maxGuests: number;
  };
  music: {
    /** Path or URL to an mp3. Leave empty to disable music. */
    src: string;
    volume: number;
  };
}
