import { useCallback, useEffect, useMemo, useState } from 'react';

interface Countdown {
  /** Seconds left. */
  remaining: number;
  /** `mm:ss` formatted string. */
  formatted: string;
  /** True while the countdown is still running. */
  isActive: boolean;
  /** Restart the countdown from `initialSeconds`. */
  reset: () => void;
}

/** Counts down once from `initialSeconds` to 0. Call `reset()` to restart. */
export function useCountdown(initialSeconds: number): Countdown {
  const [remaining, setRemaining] = useState(initialSeconds);

  useEffect(() => {
    if (remaining <= 0) return;
    const id = window.setInterval(() => {
      setRemaining((r) => Math.max(0, r - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [remaining]);

  const reset = useCallback(() => setRemaining(initialSeconds), [initialSeconds]);

  const formatted = useMemo(() => {
    const minutes = Math.floor(remaining / 60)
      .toString()
      .padStart(2, '0');
    const seconds = (remaining % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  }, [remaining]);

  return { remaining, formatted, isActive: remaining > 0, reset };
}
