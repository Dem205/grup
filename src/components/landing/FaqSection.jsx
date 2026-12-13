import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FAQ_ITEMS } from '../../data/landingData';

export default function FaqSection() {
  const listRef = useRef(null);

  // Progressive Web Animations API fallback for browsers without native CSS interpolate-size
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const supportsNative = CSS.supports('interpolate-size', 'allow-keywords');
    if (supportsNative || !listRef.current) return;

    const items = Array.from(listRef.current.querySelectorAll('.faq-item'));
    const cleanups = [];

    items.forEach((details) => {
      const summary = details.querySelector('.faq-summary');
      const answer = details.querySelector('.faq-answer');
      if (!summary || !answer) return;

      let currentAnim = null;
      let isClosing = false;
      let isExpanding = false;

      const onClick = (event) => {
        event.preventDefault();
        details.style.overflow = 'hidden';

        if (isClosing || !details.open) {
          details.style.height = `${details.offsetHeight}px`;
          details.open = true;
          requestAnimationFrame(() => {
            isExpanding = true;
            const startHeight = `${details.offsetHeight}px`;
            const endHeight = `${summary.offsetHeight + answer.offsetHeight}px`;

            if (currentAnim) currentAnim.cancel();
            currentAnim = details.animate(
              { height: [startHeight, endHeight] },
              { duration: 340, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
            );
            currentAnim.onfinish = () => {
              details.style.height = '';
              details.style.overflow = '';
              isExpanding = false;
              currentAnim = null;
            };
          });
        } else if (isExpanding || details.open) {
          isClosing = true;
          const startHeight = `${details.offsetHeight}px`;
          const endHeight = `${summary.offsetHeight}px`;

          if (currentAnim) currentAnim.cancel();
          currentAnim = details.animate(
            { height: [startHeight, endHeight] },
            { duration: 300, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }
          );
          currentAnim.onfinish = () => {
            details.open = false;
            details.style.height = '';
            details.style.overflow = '';
            isClosing = false;
            currentAnim = null;
          };
        }
      };

      summary.addEventListener('click', onClick);
      cleanups.push(() => {
        if (currentAnim) currentAnim.cancel();
        summary.removeEventListener('click', onClick);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-ink-primary/8 bg-page pt-[clamp(4.5rem,8vw,7.5rem)] pb-[clamp(5.5rem,9vw,8.5rem)]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(1.25rem,4vw,3.5rem)]">
        <div className="grid grid-cols-1 items-start gap-9 min-[861px]:grid-cols-[0.82fr_1.18fr] min-[861px]:gap-[clamp(2.5rem,5vw,5rem)]">
          <div className="min-[861px]:sticky min-[861px]:top-[calc(76px+2rem)]">
            <p className="mb-[0.85rem] inline-flex items-center gap-[0.55rem] font-mono text-[0.68rem] font-medium tracking-[0.14em] uppercase text-ink-subtle">
              <span
                className="h-[6px] w-[6px] shrink-0 rounded-full bg-brand-plum"
                aria-hidden="true"
              />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </p>
            <h2
              id="faq-heading"
              className="m-0 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.04em] text-ink-primary"
            >
              Questions, answered.
            </h2>
            <p className="m-0 mt-[0.6rem] max-w-[460px] text-[1rem] text-ink-secondary">
              Everything lecturers and course reps usually ask before running
              their first class split.
            </p>
            <div className="mt-6">
              <Link
                to="/app"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-plum px-5 py-[0.68rem] font-display text-[0.9rem] font-semibold tracking-[-0.015em] text-white border border-transparent transition-all duration-250 hover:-translate-y-px hover:bg-brand-plum-deep hover:shadow-[0_10px_24px_-10px_rgba(53,18,100,0.5)]"
              >
                <span>Try Grüp Now</span>
                <span
                  className="inline-flex transition-transform duration-250 group-hover:translate-x-[3px]"
                  aria-hidden="true"
                >
                  →
                </span>
              </Link>
            </div>
          </div>

          <div
            ref={listRef}
            id="faq-list"
            className="flex flex-col border-t border-ink-primary/8"
          >
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.question}
                className="faq-item border-b border-ink-primary/8"
                open={item.defaultOpen || undefined}
              >
                <summary className="faq-summary flex cursor-pointer list-none items-center justify-between gap-5 px-1 py-[1.45rem] font-display text-[clamp(1rem,1.3vw,1.12rem)] font-semibold tracking-[-0.018em] text-ink-primary transition-colors duration-200 hover:text-brand-plum">
                  <span>{item.question}</span>
                  <span
                    className="faq-icon relative inline-flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full bg-subtle transition-all duration-350"
                    aria-hidden="true"
                  />
                </summary>
                <div className="faq-answer pr-10 pb-6 pl-1 text-[0.96rem] leading-[1.68] text-ink-secondary">
                  <p className="m-0">{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
