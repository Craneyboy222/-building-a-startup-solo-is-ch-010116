import { useState, useEffect, useRef } from 'react';

interface IntersectionObserverArgs {
  root?: Element | null;
  rootMargin?: string;
  threshold?: number | number[];
}

export function useIntersectionObserver({ root = null, rootMargin = '0px', threshold = 0 }: IntersectionObserverArgs) {
  const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);
  const [node, setNode] = useState<Element | null>(null);

  useEffect(() => {
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setEntry(entry), { root, rootMargin, threshold });
    observer.observe(node);

    return () => {
      if (node) observer.unobserve(node);
    };
  }, [node, root, rootMargin, threshold]);

  return { setNode, entry };
}