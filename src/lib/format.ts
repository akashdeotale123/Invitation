export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  finished: boolean;
}

/** Breaks the remaining time until `target` into days/hours/minutes/seconds. */
export function getCountdownParts(target: Date, now: Date = new Date()): CountdownParts {
  const diff = target.getTime() - now.getTime();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, finished: true };
  }
  const total = Math.floor(diff / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    finished: false,
  };
}

export function pad(n: number): string {
  return n.toString().padStart(2, '0');
}

export function formatEventDate(iso: string): string {
  return new Intl.DateTimeFormat('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(iso));
}

export function formatDayMonthYear(iso: string): { day: string; month: string; year: string } {
  const d = new Date(iso);
  return {
    day: new Intl.DateTimeFormat('en-IN', { day: '2-digit' }).format(d),
    month: new Intl.DateTimeFormat('en-IN', { month: 'long' }).format(d),
    year: new Intl.DateTimeFormat('en-IN', { year: 'numeric' }).format(d),
  };
}
