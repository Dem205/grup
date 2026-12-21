import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DECK_STEPS } from '../../data/landingData';
import DeckIllustration from './DeckIllustrations';

gsap.registerPlugin(ScrollTrigger);

export default function HowItWorksSection() {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeStep, setActiveStep] = useState(0);

  const totalSteps = DECK_STEPS.length;
  const maxProgress = totalSteps - 1;

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const cardParts = cardRefs.current.map((card) => ({
      card,
      spineShadow: card?.querySelector('.deck-card__spine-shadow'),
      art: card?.querySelector('.deck-card__art'),
      text: card?.querySelector('.deck-card__text'),
    }));

    const renderDeck = (p) => {
      const nearest = Math.round(p);
      setActiveStep((prev) => (prev === nearest ? prev : nearest));

      const stageRect = stage.getBoundingClientRect();
      const exitDistance = Math.max(
        stageRect.height + 240,
        window.innerHeight * 0.96
      );

      cardParts.forEach(({ card, spineShadow, art, text }, i) => {
        if (!card) return;
        const delta = i - p;

        if (delta >= 0) {
          // Active front card (delta=0) or queued behind on left rising cleanly into place
          const depth = Math.min(delta, 3);
          const stepX = 44;
          const scaleStep = 0.075;
          const scale = 1 - depth * scaleStep;
          const x = -depth * stepX;

          const riseProgress = Math.min(delta, 1);
          const easedRise = Math.pow(riseProgress, 1.2);
          const y = delta < 1 ? Math.sin(delta * Math.PI) * 14 : 0;

          card.style.visibility = 'visible';
          card.style.opacity = '1';
          card.style.zIndex = String(40 - i * 5);
          card.style.pointerEvents = delta < 0.35 ? 'auto' : 'none';
          card.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;

          if (spineShadow) {
            spineShadow.style.opacity = i < totalSteps - 1 ? '1' : '0';
          }

          if (art) {
            art.style.transform = `translate3d(${(depth * 10).toFixed(1)}px, ${(easedRise * 44).toFixed(1)}px, 0)`;
          }

          if (text) {
            text.style.transform = `translate3d(0, ${(easedRise * 28).toFixed(1)}px, 0)`;
          }
        } else {
          // Outgoing card sliding physically UP off the stack — 100% solid (zero opacity fade)
          const out = Math.min(Math.abs(delta), 1);
          const easedOut = Math.pow(out, 1.08);

          const y = -easedOut * exitDistance;
          const x = easedOut * 22;
          const rot = -easedOut * 4.2;
          const scale = 1 - easedOut * 0.025;

          card.style.visibility = out >= 0.995 ? 'hidden' : 'visible';
          card.style.opacity = '1';
          card.style.zIndex = String(60 - i);
          card.style.pointerEvents = 'none';
          card.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`;

          if (spineShadow) {
            spineShadow.style.opacity = Math.max(0, 1 - out * 2.5).toFixed(3);
          }

          if (art) {
            art.style.transform = `translate3d(${(easedOut * 14).toFixed(1)}px, ${(-easedOut * 62).toFixed(1)}px, 0) rotate(${(-easedOut * 3.5).toFixed(2)}deg)`;
          }

          if (text) {
            text.style.transform = `translate3d(0, ${(-easedOut * 28).toFixed(1)}px, 0)`;
          }
        }
      });
    };

    const mm = gsap.matchMedia();

    mm.add('(min-width: 861px)', () => {
      renderDeck(0);

      const snapPoints = Array.from(
        { length: totalSteps },
        (_, idx) => idx / maxProgress
      );

      const st = ScrollTrigger.create({
        trigger: track,
        start: 'top top+=76',
        end: 'bottom bottom',
        scrub: prefersReducedMotion ? false : 0.22,
        snap: prefersReducedMotion
          ? false
          : {
              snapTo: snapPoints,
              duration: { min: 0.22, max: 0.45 },
              delay: 0.08,
              ease: 'power2.out',
              inertia: false,
            },
        onUpdate: (self) => {
          renderDeck(self.progress * maxProgress);
        },
      });

      return () => {
        st.kill();
        cardParts.forEach(({ card, spineShadow, art, text }) => {
          if (!card) return;
          card.style.transform = '';
          card.style.opacity = '';
          card.style.visibility = '';
          card.style.zIndex = '';
          card.style.pointerEvents = '';
          if (spineShadow) spineShadow.style.opacity = '';
          if (art) art.style.transform = '';
          if (text) text.style.transform = '';
        });
      };
    });

    return () => mm.revert();
  }, [totalSteps, maxProgress]);

  const jumpToStep = (idx) => {
    const track = trackRef.current;
    if (!track || window.innerWidth <= 860) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const trackRect = track.getBoundingClientRect();
    const trackTop = trackRect.top + window.scrollY;
    const navHeight = 76;
    const scrollableDistance = Math.max(
      1,
      track.offsetHeight - (window.innerHeight - navHeight)
    );
    const targetY =
      trackTop - navHeight + (idx / maxProgress) * scrollableDistance;

    window.scrollTo({
      top: targetY,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="how-it-works"
      aria-labelledby="hiw-heading"
      className="relative bg-page pt-[clamp(3.5rem,7vw,5.5rem)]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(1.25rem,4vw,3.5rem)]">
        <div className="mb-[clamp(1rem,2vw,1.5rem)] flex flex-col items-start justify-between gap-6 min-[581px]:flex-row min-[581px]:items-end">
          <div>
            <p className="mb-[0.85rem] inline-flex items-center gap-[0.55rem] font-mono text-[0.68rem] font-medium tracking-[0.14em] uppercase text-ink-subtle">
              <span
                className="h-[6px] w-[6px] shrink-0 rounded-full bg-brand-plum"
                aria-hidden="true"
              />
              <span>HOW GRÜP WORKS</span>
            </p>
            <h2
              id="hiw-heading"
              className="m-0 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.04em] text-ink-primary"
            >
              From raw class list to fair teams.
            </h2>
          </div>
          <p className="m-0 mt-[0.6rem] max-w-[460px] text-[1rem] text-ink-secondary">
            Scroll through the four steps. Every feature is designed for fast,
            repeatable university group work.
          </p>
        </div>
      </div>

      {/* Sticky Relay Slide-Up Scroll Track */}
      <div
        ref={trackRef}
        id="hiw-scroll-track"
        className="hiw-scroll-track relative min-[861px]:h-[340vh]"
      >
        <div className="relative flex flex-col items-center justify-center px-[clamp(1.25rem,4vw,3.5rem)] pt-6 pb-16 min-[861px]:sticky min-[861px]:top-[76px] min-[861px]:h-[calc(100svh-76px)] min-[861px]:overflow-clip min-[861px]:py-[clamp(1rem,2.5vw,2rem)]">
          <div className="relative w-full min-[861px]:ml-[clamp(64px,9.5vw,136px)] min-[861px]:w-[min(980px,82vw)]">
            <div
              ref={stageRef}
              id="deck-stage"
              className="relative flex w-full flex-col gap-6 min-[861px]:block min-[861px]:aspect-[16/7.5] min-[861px]:min-h-[390px] min-[861px]:max-h-[500px]"
            >
              {DECK_STEPS.map((step, i) => (
                <article
                  key={step.num}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  data-deck-index={step.index}
                  className="deck-card relative overflow-visible rounded-[2px] shadow-poster origin-bottom-left will-change-transform min-[861px]:absolute min-[861px]:inset-0"
                >
                  {/* Signature Angled Charcoal Left Spine Wedge */}
                  <div
                    className="deck-card__spine-shadow pointer-events-none absolute top-0 bottom-0 -left-[22px] -z-1 hidden w-[22px] bg-[#16161b] opacity-0 min-[861px]:block"
                    aria-hidden="true"
                  />

                  <div
                    className={`deck-card__surface relative grid h-full w-full grid-cols-1 items-center gap-7 overflow-hidden px-[1.65rem] py-8 text-white min-[861px]:grid-cols-[1.08fr_0.92fr] min-[861px]:gap-[clamp(1.5rem,3vw,3rem)] min-[861px]:px-[clamp(2rem,4.5vw,4rem)] min-[861px]:py-[clamp(2rem,4.5vw,3.75rem)] ${step.bgClass}`}
                  >
                    <div className="deck-card__text relative z-2 max-w-[470px]">
                      <span
                        className={`mb-[0.9rem] inline-flex items-center gap-2 font-mono text-[0.72rem] font-medium tracking-[0.14em] uppercase ${
                          step.isGold
                            ? 'text-white/96 [text-shadow:0_1px_10px_rgba(145,92,0,0.22)]'
                            : 'text-white/80'
                        }`}
                      >
                        {step.stepTag}
                      </span>
                      <h3
                        className={`m-0 mb-[1.1rem] font-poster text-[clamp(2.85rem,5.8vw,5.15rem)] font-black leading-[0.9] tracking-[-0.015em] uppercase text-white ${
                          step.isGold
                            ? '[text-shadow:0_2px_18px_rgba(140,88,0,0.18)]'
                            : ''
                        }`}
                      >
                        {step.titleLines[0]}
                        <br />
                        {step.titleLines[1]}
                      </h3>
                      <p
                        className={`m-0 max-w-[410px] font-body text-[clamp(0.95rem,1.25vw,1.08rem)] font-medium leading-[1.55] ${
                          step.isGold
                            ? 'text-white/96 [text-shadow:0_1px_10px_rgba(145,92,0,0.22)]'
                            : 'text-white/94'
                        }`}
                      >
                        {step.description}
                      </p>
                    </div>

                    <div
                      className="deck-card__art relative z-2 flex h-full items-center justify-center will-change-transform"
                      aria-hidden="true"
                    >
                      <DeckIllustration artKey={step.artKey} />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Interactive Step Pill Indicators */}
          <div
            className="relative z-80 mt-[clamp(1.35rem,2.5vw,2rem)] hidden flex-wrap items-center justify-center gap-[0.6rem] min-[861px]:flex"
            role="tablist"
            aria-label="How Grüp works steps"
          >
            {DECK_STEPS.map((step) => {
              const isActive = activeStep === step.index;
              return (
                <button
                  key={step.num}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => jumpToStep(step.index)}
                  className={`inline-flex items-center gap-2 rounded-full border px-[0.95rem] py-[0.45rem] font-display text-[0.8rem] font-semibold transition-all duration-250 ${
                    isActive
                      ? 'border-ink-primary bg-ink-primary text-white'
                      : 'border-ink-primary/8 bg-white text-ink-muted hover:border-ink-primary/14 hover:text-ink-primary'
                  }`}
                >
                  <span className="font-mono text-[0.68rem] opacity-72">
                    {step.num}
                  </span>
                  <span>{step.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
