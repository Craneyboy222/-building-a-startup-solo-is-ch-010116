import { useState, useEffect } from 'react';

export function useThrottle<T>(value: T, limit: number): T {
  const [throttledValue, setThrottledValue] = useState<T>(value);
  const lastRun = useState<number>(Date.now())[0];

  useEffect(() => {
    const handler = setTimeout(() => {
      if (Date.now() - lastRun >= limit) {
        setThrottledValue(value);
      }
    }, limit - (Date.now() - lastRun));

    return () => {
      clearTimeout(handler);
    };
  }, [value, limit, lastRun]);

  return throttledValue;
}