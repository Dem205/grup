import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import CheckCircle from 'reicon-react/icons/CheckCircle';

/**
 * Spring-physics toast notification powered by GSAP elastic overshoot on enter
 * and a crisp downward retract on exit before unmounting.
 */
export default function SpringToast({ toast, onDismiss }) {
  const [rendered, setRendered] = useState(Boolean(toast));
  const cachedRef = useRef(toast);
  const pillRef = useRef(null);

  if (toast) {
    cachedRef.current = toast;
  }

  useEffect(() => {
    if (toast) {
      setRendered(true);
    }
  }, [toast]);

  useEffect(() => {
    if (!rendered) return;
    const pill = pillRef.current;
    if (!pill) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    gsap.killTweensOf(pill);

    if (toast) {
      if (prefersReducedMotion) {
        gsap.set(pill, { y: 0, scale: 1, opacity: 1 });
        return;
      }

      gsap.fromTo(
        pill,
        { y: 42, scale: 0.82, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.68,
          ease: 'elastic.out(1.08, 0.48)',
        }
      );
      return;
    }

    if (prefersReducedMotion) {
      setRendered(false);
      return;
    }

    gsap.to(pill, {
      y: 26,
      scale: 0.9,
      opacity: 0,
      duration: 0.22,
      ease: 'power2.in',
      onComplete: () => setRendered(false),
    });
  }, [toast, rendered]);

  if (!rendered || !cachedRef.current) return null;

  const current = toast || cachedRef.current;

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 left-1/2 z-50 -translate-x-1/2"
    >
      <button
        ref={pillRef}
        type="button"
        onClick={onDismiss}
        title="Dismiss notification"
        className={`pointer-events-auto inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-display text-[0.84rem] font-semibold text-white shadow-[0_12px_28px_-8px_rgba(17,17,22,0.45)] will-change-transform ${
          current.tone === 'error' ? 'bg-accent-rose' : 'bg-ink-primary'
        }`}
      >
        {current.tone !== 'error' && (
          <CheckCircle size={16} weight="Filled" color="#56dfc4" aria-hidden="true" />
        )}
        <span>{current.message}</span>
      </button>
    </div>
  );
}
