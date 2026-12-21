import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import Shuffle from 'reicon-react/icons/Shuffle';
import { TESTIMONIALS } from '../../data/landingData';

gsap.registerPlugin(ScrollTrigger, Flip);

const ROTATING_AUDIENCES = [
  { label: 'lecturers.', colorClass: 'text-brand-plum' },
  { label: 'students.', colorClass: 'text-pop-cobalt' },
  { label: 'course reps.', colorClass: 'text-pop-magenta' },
  { label: 'individuals.', colorClass: 'text-[#5b46c8]' },
];

// Clone the first item at the end so the upward conveyor loops seamlessly with zero rewind
const TRACK_ITEMS = [...ROTATING_AUDIENCES, ROTATING_AUDIENCES[0]];

// Fixed 3×3 inspo bento slot geometry — shuffling moves cards between these exact shapes
const SLOT_SPANS = [
  'md:col-span-2 lg:col-span-1 lg:row-span-2', // Slot 0: Tall left
  'md:col-span-1 lg:col-span-2', // Slot 1: Wide top-right
  'md:col-span-1 lg:col-span-1', // Slot 2: Middle center
  'md:col-span-1 lg:col-span-1', // Slot 3: Middle right
  'md:col-span-1 lg:col-span-2', // Slot 4: Wide bottom-left
  'md:col-span-2 lg:col-span-1', // Slot 5: Bottom right
];

// Natural hand-of-cards fan angles & tiny deck stagger for the stacked scroll assembly
const DECK_FAN_ANGLES = [-11, 8, -5, 6, -9, 11];
const DECK_STACK_OFFSETS_Y = [-14, -8, -3, 2, 7, 12];

const VARIANT_STYLES = {
  plum: {
    card: 'bg-brand-plum text-white',
    role: 'text-white/70',
    quote: 'text-white/92',
  },
  lilac: {
    card: 'bg-brand-lilac text-[#240a47]',
    role: 'text-[#240a47]/68',
    quote: 'text-[#240a47]/88',
  },
  gold: {
    card: 'bg-pop-gold text-[#1a1200]',
    role: 'text-[#1a1200]/70',
    quote: 'text-[#1a1200]/88',
  },
  cobalt: {
    card: 'bg-pop-cobalt text-white',
    role: 'text-white/76',
    quote: 'text-white/94',
  },
  mint: {
    card: 'bg-surface-mint text-[#0d2b27]',
    role: 'text-[#0d2b27]/68',
    quote: 'text-[#0d2b27]/88',
  },
  magenta: {
    card: 'bg-pop-magenta text-white',
    role: 'text-white/76',
    quote: 'text-white/94',
  },
};

function shuffleOrder(current) {
  // Always move slot 0 to a fresh card so every Shuffle click feels dramatic & unmistakable
  const next = [...current];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  if (next[0].id === current[0].id && next.length > 1) {
    const swapIdx = 1 + Math.floor(Math.random() * (next.length - 1));
    [next[0], next[swapIdx]] = [next[swapIdx], next[0]];
  }
  return next;
}

export default function TestimonialsSection() {
  const [rotatorIndex, setRotatorIndex] = useState(0);
  const [isResetting, setIsResetting] = useState(false);
  const [cards, setCards] = useState(TESTIMONIALS);
  const [shuffleCount, setShuffleCount] = useState(0);
  const [isShuffling, setIsShuffling] = useState(false);

  const gridRef = useRef(null);
  const flipStateRef = useRef(null);
  const deckTlRef = useRef(null);
  const deckAssembledRef = useRef(false);

  // Seamless infinite vertical text rotator
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) return;

    const intervalId = setInterval(() => {
      setIsResetting(false);
      setRotatorIndex((prev) => prev + 1);
    }, 2400);

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (rotatorIndex !== ROTATING_AUDIENCES.length) return;
    const resetTimer = setTimeout(() => {
      setIsResetting(true);
      setRotatorIndex(0);
    }, 680);
    return () => clearTimeout(resetTimer);
  }, [rotatorIndex]);

  const finishDeckAssembly = () => {
    if (deckAssembledRef.current) return;
    deckAssembledRef.current = true;

    const tl = deckTlRef.current;
    if (tl) {
      if (tl.scrollTrigger) tl.scrollTrigger.kill();
      tl.kill();
      deckTlRef.current = null;
    }

    const grid = gridRef.current;
    if (grid) {
      const cardEls = grid.querySelectorAll('.bento-card');
      gsap.set(cardEls, { clearProps: 'transform,zIndex,boxShadow' });
    }
  };

  // GSAP ScrollTrigger — Stacked Deck → 3×3 Bento Assembly on Desktop Scroll
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || deckAssembledRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const cardEls = Array.from(grid.querySelectorAll('.bento-card'));
      if (cardEls.length === 0) return;

      // Compute exact offset from each card's resting Bento slot to the grid center
      const computeOffset = (el, axis) => {
        const gRect = grid.getBoundingClientRect();
        const cRect = el.getBoundingClientRect();
        // Account for any active transform by temporarily reading untransformed offset via offsetLeft/offsetTop
        const gCenterX = grid.offsetWidth * 0.5;
        const gCenterY = grid.offsetHeight * 0.5;
        const cCenterX = el.offsetLeft + el.offsetWidth * 0.5;
        const cCenterY = el.offsetTop + el.offsetHeight * 0.5;

        if (!Number.isFinite(cCenterX) || !Number.isFinite(cCenterY)) {
          return axis === 'x'
            ? gRect.left + gRect.width * 0.5 - (cRect.left + cRect.width * 0.5)
            : gRect.top + gRect.height * 0.5 - (cRect.top + cRect.height * 0.5);
        }

        return axis === 'x' ? gCenterX - cCenterX : gCenterY - cCenterY;
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: grid,
          start: 'top 95%',
          end: 'top 24%',
          scrub: 0.45,
          invalidateOnRefresh: true,
          onLeave: () => finishDeckAssembly(),
          onUpdate: (self) => {
            if (self.progress >= 0.995) {
              finishDeckAssembly();
            }
          },
        },
      });

      cardEls.forEach((el, i) => {
        gsap.set(el, { zIndex: i + 1 });
        tl.fromTo(
          el,
          {
            x: () => computeOffset(el, 'x'),
            y: () => computeOffset(el, 'y') + DECK_STACK_OFFSETS_Y[i % DECK_STACK_OFFSETS_Y.length],
            rotation: DECK_FAN_ANGLES[i % DECK_FAN_ANGLES.length],
            scale: 0.88,
            boxShadow: '0 24px 48px -20px rgba(17, 17, 22, 0.28)',
          },
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            boxShadow: '0 0px 0px 0px rgba(17, 17, 22, 0)',
            ease: 'power2.out',
            duration: 1,
          },
          i * 0.045
        );
      });

      deckTlRef.current = tl;
      ScrollTrigger.refresh();

      return () => {
        if (deckTlRef.current === tl) {
          deckTlRef.current = null;
        }
        tl.kill();
      };
    });

    return () => mm.revert();
  }, []);

  // GSAP Flip Layout Morph — triggered seamlessly right after React reorders the cards
  useLayoutEffect(() => {
    const state = flipStateRef.current;
    const grid = gridRef.current;
    if (!state || !grid) return;

    flipStateRef.current = null;
    const cardEls = Array.from(grid.querySelectorAll('.bento-card'));

    Flip.from(state, {
      duration: 0.72,
      ease: 'power3.inOut',
      absolute: true,
      nested: true,
      stagger: { amount: 0.12, from: 'start' },
      onEnter: (els) => gsap.fromTo(els, { opacity: 0.85 }, { opacity: 1, duration: 0.3 }),
      onComplete: () => {
        gsap.set(cardEls, {
          clearProps: 'transform,zIndex,position,top,left,width,height',
        });
        setIsShuffling(false);
      },
    });
  }, [cards]);

  const handleShuffle = () => {
    if (isShuffling || !gridRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // Ensure the scroll-assembled deck releases cleanly before Flip snapshots rects
    finishDeckAssembly();

    const cardEls = gridRef.current.querySelectorAll('.bento-card');

    if (prefersReducedMotion) {
      setShuffleCount((c) => c + 1);
      setCards((prev) => shuffleOrder(prev));
      return;
    }

    setIsShuffling(true);
    setShuffleCount((c) => c + 1);
    flipStateRef.current = Flip.getState(cardEls, { props: 'zIndex' });
    setCards((prev) => shuffleOrder(prev));
  };

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-page py-[clamp(3.75rem,6.5vw,5.5rem)]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(1.25rem,4vw,3.5rem)]">
        {/* Compact Section Header with Vertical Rotator + Live Flip Shuffle Button */}
        <div className="mb-8 flex flex-col items-start justify-between gap-4 min-[640px]:flex-row min-[640px]:items-end">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 font-mono text-[0.68rem] font-medium tracking-[0.14em] uppercase text-ink-subtle">
              <span
                className="h-[6px] w-[6px] shrink-0 rounded-full bg-brand-lavender"
                aria-hidden="true"
              />
              <span>CAMPUS VOICES</span>
            </p>
            <h2
              id="reviews-heading"
              aria-label="Loved by lecturers, students, course reps, and individuals."
              className="m-0 flex flex-wrap items-baseline gap-x-[0.26em] font-display text-[clamp(1.85rem,3.2vw,2.65rem)] font-bold leading-[1.14] tracking-[-0.038em] text-ink-primary"
            >
              <span aria-hidden="true">Loved by</span>
              <span
                aria-hidden="true"
                className="relative inline-grid h-[1.18em] overflow-hidden align-bottom"
              >
                <span
                  className={`flex flex-col will-change-transform ${
                    isResetting
                      ? 'transition-none'
                      : 'transition-transform duration-650 ease-[cubic-bezier(0.22,1,0.36,1)]'
                  }`}
                  style={{
                    transform: `translate3d(0, -${rotatorIndex * 20}%, 0)`,
                  }}
                >
                  {TRACK_ITEMS.map((item, i) => (
                    <span
                      key={`${item.label}-${i}`}
                      className={`inline-flex h-[1.18em] items-center whitespace-nowrap ${item.colorClass}`}
                    >
                      {item.label}
                    </span>
                  ))}
                </span>
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={handleShuffle}
            disabled={isShuffling}
            className="group inline-flex items-center gap-2 rounded-full border border-ink-primary/14 bg-white px-4 py-2 font-display text-[0.84rem] font-semibold tracking-[-0.015em] text-ink-primary transition-all duration-250 hover:border-brand-plum hover:bg-brand-plum hover:text-white active:scale-95 disabled:opacity-75"
          >
            <span
              className="inline-flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `rotate(${shuffleCount * 180}deg)` }}
              aria-hidden="true"
            >
              <Shuffle size={15} weight="Outline" />
            </span>
            <span>Shuffle cards</span>
          </button>
        </div>

        {/* Solid Borderless 6-Card 3×3 Bento Grid (Scroll Deck Assembly + GSAP Flip Morph) */}
        <div
          ref={gridRef}
          className="bento-grid relative grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3 lg:gap-4"
        >
          {cards.map((item, slotIndex) => {
            const style = VARIANT_STYLES[item.variant];
            return (
              <article
                key={item.id}
                data-flip-id={item.id}
                className={`bento-card flex flex-col justify-start gap-4 overflow-hidden rounded-[20px] p-5 will-change-transform lg:p-6 ${SLOT_SPANS[slotIndex]} ${style.card}`}
              >
                {/* Author Header (Top — clean borderless avatar) */}
                <div className="flex items-center gap-3">
                  <img
                    className="h-[42px] w-[42px] shrink-0 rounded-full object-cover object-[center_20%]"
                    src={item.avatar}
                    alt={item.author}
                    width="84"
                    height="84"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="min-w-0">
                    <span className="block font-display text-[0.92rem] font-bold leading-[1.2] tracking-[-0.015em]">
                      {item.author}
                    </span>
                    <span
                      className={`mt-0.5 block font-mono text-[0.68rem] leading-[1.3] ${style.role}`}
                    >
                      {item.role}
                    </span>
                  </div>
                </div>

                {/* Quote Copy */}
                <blockquote
                  className={`m-0 font-body text-[0.93rem] leading-[1.6] ${style.quote}`}
                >
                  {item.quote}
                </blockquote>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
