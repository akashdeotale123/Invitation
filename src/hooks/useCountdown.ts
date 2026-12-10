import { useEffect, useState } from 'react';
import { getCountdownParts, type CountdownParts } from '../lib/format';

/** Live countdown that ticks once per second and stays in sync with the clock. */
export function useCountdown(targetIso: string): CountdownParts {
  const target = new Date(targetIso);
  const [parts, setParts] = useState<CountdownParts>(() => getCountdownParts(target));

  useEffect(() => {
    const tick = () => setParts(getCountdownParts(target));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetIso]);

  return parts;
}
