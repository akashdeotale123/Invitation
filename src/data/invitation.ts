import type { InvitationConfig } from '../types/invitation';

/**
 * ALL engagement details live here. Edit this file to personalise the invitation.
 * Image fields are optional; when empty, elegant placeholder artwork is shown.
 */
export const invitation: InvitationConfig = {
  eyebrow: 'Together with our families',
  bride: {
    name: 'Akash Deotale',
    initial: 'A',
    family: 'Son of Mr. & Mrs. Deotale',
  },
  groom: {
    name: 'Pragati Shende',
    initial: 'P',
    family: 'Daughter of Mr. & Mrs. Shende',
  },
  ceremonyAt: '2027-01-06T18:30:00+05:30',
  ceremonyDateLabel: 'Wednesday, 6 January 2027',
  invitationText:
    'Together with our families, we request the pleasure of your presence as we celebrate the beginning of our forever at our Engagement Ceremony.',
  events: [
    {
      id: 'haldi',
      title: 'Roka & Blessings',
      startsAt: '2027-01-05T11:00:00+05:30',
      timeLabel: '11:00 AM onwards',
      venue: 'Sharma Residence, Garden Lawn',
      accent: '#eeb4c0',
    },
    {
      id: 'sangeet',
      title: 'Evening Soirée',
      startsAt: '2027-01-05T19:30:00+05:30',
      timeLabel: '7:30 PM onwards',
      venue: 'The Rose Terrace, Downtown',
      accent: '#dcc08a',
    },
    {
      id: 'ceremony',
      title: 'Engagement Ceremony',
      startsAt: '2027-01-06T18:30:00+05:30',
      timeLabel: '6:30 PM onwards',
      venue: 'Ivory Grand Ballroom',
      accent: '#f6d3da',
    },
  ],
  story: [
    {
      id: 'meet',
      title: 'How We Met',
      date: 'Spring 2019',
      text: 'A chance encounter at a rainy book fair, one borrowed umbrella, and a conversation that lasted until the lights went out.',
    },
    {
      id: 'memories',
      title: 'Our Favourite Memories',
      date: '2020 — 2024',
      text: 'Sunset drives, late-night chai, a trip to the hills that we still talk about, and a thousand small moments that felt like home.',
    },
    {
      id: 'proposal',
      title: 'The Question',
      date: 'December 2025',
      text: 'Under a sky full of stars, Rohan asked, and Ananya said yes before he could finish the sentence.',
    },
  ],
  venue: {
    name: 'Vithu Mauli Mangal Karyalay',
    address: '12 Lakeview Road, Near Central Park, Bengaluru, Karnataka 560001',
    mapEmbedUrl:
      'https://www.google.com/maps?q=Bengaluru%20Central%20Park&output=embed',
    directionsQuery: 'Ivory Grand Ballroom, 12 Lakeview Road, Bengaluru, Karnataka 560001',
  },
  rsvp: {
    whatsappNumber: '919999999999',
    maxGuests: 6,
  },
  music: {
    src: '',
    volume: 0.35,
  },
};
