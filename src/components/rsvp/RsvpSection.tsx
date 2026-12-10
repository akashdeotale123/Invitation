import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { Floral } from '../decor/Floral';
import { buildWhatsAppUrl, type RsvpResponse } from '../../lib/whatsapp';

interface RsvpSectionProps {
  whatsappNumber: string;
  maxGuests: number;
  eventLabel: string;
}

/** RSVP form that sends the response to the couple via WhatsApp. */
export function RsvpSection({ whatsappNumber, maxGuests, eventLabel }: RsvpSectionProps) {
  const [name, setName] = useState('');
  const [attending, setAttending] = useState<boolean>(true);
  const [guests, setGuests] = useState(1);
  const [error, setError] = useState<string | null>(null);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    setError(null);
    const response: RsvpResponse = {
      name: name.trim(),
      attending,
      guests: attending ? guests : 0,
    };
    window.open(buildWhatsAppUrl(whatsappNumber, response, eventLabel), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="rsvp" className="section-y relative">
      <div className="mx-auto max-w-xl text-center">
        <p className="font-sans text-[10px] uppercase tracking-[0.4em] text-champagne-600">Kindly respond</p>
        <Floral variant="divider" className="mx-auto mt-6 h-5 w-48" />

        <form onSubmit={submit} className="paper gold-border mt-12 space-y-6 rounded-[28px] p-6 text-left shadow-gold sm:p-10">
          <div>
            <label htmlFor="rsvp-name" className="mb-2 block font-sans text-xs uppercase tracking-[0.2em] text-ink/70">
              Your name
            </label>
            <input
              id="rsvp-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              autoComplete="name"
              className="input-luxe"
            />
          </div>

          <fieldset>
            <legend className="mb-2 font-sans text-xs uppercase tracking-[0.2em] text-ink/70">Will you attend?</legend>
            <div className="grid grid-cols-2 gap-3">
              {[
                { v: true, label: 'Joyfully accept' },
                { v: false, label: 'Regretfully decline' },
              ].map((opt) => (
                <button
                  key={String(opt.v)}
                  type="button"
                  aria-pressed={attending === opt.v}
                  onClick={() => setAttending(opt.v)}
                  className={`rounded-xl border px-3 py-3 font-serif text-base transition ${attending === opt.v
                    ? 'border-champagne-500 bg-champagne-300/30 text-ink shadow-gold'
                    : 'border-champagne-400/40 bg-white/70 text-ink/60'
                    }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </fieldset>

          {attending && (
            <div>
              <label htmlFor="rsvp-guests" className="mb-2 block font-sans text-xs uppercase tracking-[0.2em] text-ink/70">
                Number of guests
              </label>
              <select
                id="rsvp-guests"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="input-luxe"
              >
                {Array.from({ length: maxGuests }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
          )}

          {error && <p role="alert" className="font-sans text-sm text-rose-700">{error}</p>}

          <button type="submit" className="btn-gold w-full">
            <Send size={15} />
            Send via WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}
