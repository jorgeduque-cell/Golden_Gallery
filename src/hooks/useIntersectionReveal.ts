// src/hooks/useIntersectionReveal.ts
// Custom hook to eliminate the repeated IntersectionObserver pattern
// across 6+ section components. Fires only once per element.

import { useEffect, useRef, useState } from 'react';

interface UseIntersectionRevealOptions {
  /** Percentage of element visible before triggering (0-1). Default: 0.1 */
  threshold?: number;
  /** CSS margin around root. Default: undefined */
  rootMargin?: string;
}

/**
 * Custom hook to detect when an element enters the viewport.
 * Used for scroll-triggered reveal animations.
 *
 * @example
 * ```tsx
 * function MySection() {
 *   const { ref, isVisible } = useIntersectionReveal({ threshold: 0.2 });
 *   return (
 *     <section ref={ref}>
 *       <div className={isVisible ? 'opacity-100' : 'opacity-0'}>
 *         Content
 *       </div>
 *     </section>
 *   );
 * }
 * ```
 */
export function useIntersectionReveal<T extends HTMLElement = HTMLDivElement>(
  options: UseIntersectionRevealOptions = {}
) {
  const { threshold = 0.1, rootMargin } = options;
  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return { ref, isVisible } as const;
}
