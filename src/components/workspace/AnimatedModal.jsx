import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * Reusable modal shell with crisp GSAP enter and exit transitions
 * on both the blurred backdrop and card panel.
 */
export default function AnimatedModal({
  open,
  onClose,
  labelledBy,
  maxWidthClass = 'max-w-[460px]',
  children,
}) {
  const [rendered, setRendered] = useState(open);
  const backdropRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (open) {
      setRendered(true);
    }
  }, [open]);

  useEffect(() => {
    if (!rendered) return;
    const backdrop = backdropRef.current;
    const panel = panelRef.current;
    if (!backdrop || !panel) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    gsap.killTweensOf([backdrop, panel]);

    if (open) {
      if (prefersReducedMotion) {
        gsap.set(backdrop, { opacity: 1 });
        gsap.set(panel, { opacity: 1, y: 0, scale: 1 });
        return;
      }

      gsap.fromTo(
        backdrop,
        { opacity: 0 },
        { opacity: 1, duration: 0.22, ease: 'power2.out' }
      );
      gsap.fromTo(
        panel,
        { opacity: 0, y: 16, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: 'back.out(1.25)' }
      );
      return;
    }

    if (prefersReducedMotion) {
      setRendered(false);
      return;
    }

    gsap.to(backdrop, {
      opacity: 0,
      duration: 0.18,
      ease: 'power2.in',
    });
    gsap.to(panel, {
      opacity: 0,
      y: 10,
      scale: 0.96,
      duration: 0.18,
      ease: 'power2.in',
      onComplete: () => setRendered(false),
    });
  }, [open, rendered]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!rendered) return null;

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-primary/40 p-4 backdrop-blur-[4px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
    >
      <div
        ref={panelRef}
        className={`w-full ${maxWidthClass} rounded-[24px] border border-ink-primary/8 bg-white p-6 shadow-poster will-change-transform sm:p-7`}
      >
        {children}
      </div>
    </div>
  );
}
