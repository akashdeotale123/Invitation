export interface RsvpResponse {
  name: string;
  attending: boolean;
  guests: number;
}

/** Builds a wa.me link with a pre-filled RSVP message. */
export function buildWhatsAppUrl(phone: string, response: RsvpResponse, eventLabel: string): string {
  const attendance = response.attending ? 'Yes, I will attend' : 'Sorry, I cannot attend';
  const lines = [
    `RSVP for ${eventLabel}`,
    `Name: ${response.name}`,
    `Attendance: ${attendance}`,
    response.attending ? `Number of guests: ${response.guests}` : null,
  ].filter(Boolean);
  return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`;
}

/** Google Maps turn-by-turn navigation link. */
export function buildDirectionsUrl(query: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}
