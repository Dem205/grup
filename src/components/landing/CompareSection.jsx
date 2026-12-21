import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PITCH_SPLITS } from '../../data/landingData';

gsap.registerPlugin(ScrollTrigger);

// Deterministic pseudo-random offset per character index so animations are rich yet stable
function getCharScatter(seed) {
  const s1 = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  const r1 = s1 - Math.floor(s1);
  const s2 = Math.sin(seed * 39.3468 + 11.135) * 24634.6345;
  const r2 = s2 - Math.floor(s2);

  // Alternate high/low vertical entry arcs (-175%..-55% or +55%..+175%)
  const sign = seed % 2 === 0 ? -1 : 1;
  const yPercent = sign * (65 + r1 * 115);
  const rotation = (r2 * 2 - 1) * 20;
  return { yPercent, rotation };
}

// Structured tokens for the horizontal stream (preserves exact wording + restrained color pops)
const STREAM_TOKENS = [
  { type: 'text', value: 'Grüp', tone: 'ink', bold: true, immediate: true },
  { type: 'text', value: 'turns', tone: 'ink', immediate: true },
  { type: 'text', value: 'messy', tone: 'ink', immediate: true },
  { type: 'text', value: 'class', tone: 'ink' },
  { type: 'text', value: 'lists', tone: 'ink' },
  { type: 'charm', kind: 'counter' },
  { type: 'text', value: 'into', tone: 'muted' },
  { type: 'text', value: 'fair,', tone: 'pop-violet' },
  { type: 'text', value: 'balanced', tone: 'pop-violet' },
  { type: 'charm', kind: 'squircle' },
  { type: 'text', value: 'teams', tone: 'muted' },
  { type: 'text', value: 'in', tone: 'muted' },
  { type: 'text', value: 'seconds,', tone: 'ink' },
  { type: 'text', value: 'balancing', tone: 'muted' },
  { type: 'text', value: 'departments', tone: 'ink' },
  { type: 'text', value: 'and', tone: 'muted' },
  { type: 'text', value: 'skill', tone: 'ink' },
  { type: 'text', value: 'levels,', tone: 'ink' },
  { type: 'text', value: 'distributing', tone: 'muted' },
  { type: 'text', value: 'odd', tone: 'ink' },
  { type: 'text', value: 'remainders', tone: 'ink' },
  { type: 'pill', value: 'cleanly.' },
];

const TONE_CLASS = {
  ink: 'text-ink-primary',
  muted: 'text-[#a0a0aa]',
  'pop-violet': 'text-[#5b46c8]',
  'pop-lavender': 'text-brand-lavender',
};

function CounterCharm({ currentSplit, onCycle, size = 'desktop' }) {
  const isMobile = size === 'mobile';
  return (
    <button
      type="button"
      onClick={onCycle}
      title={`Click to preview another split (${currentSplit.detail})`}
      aria-label={`Live class split preview: ${currentSplit.display} (${currentSplit.detail}). Click to cycle example.`}
      className={`group relative inline-flex items-center align-middle focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-plum ${
        isMobile ? 'mx-[0.08em] -translate-y-[0.04em]' : 'mx-[0.12em] -translate-y-[0.04em]'
      }`}
    >
      <span
        className={`relative inline-flex items-center justify-center bg-gradient-to-b from-[#f5f5f8] to-[#dadbe4] shadow-[0_10px_22px_-6px_rgba(17,17,22,0.24),0_3px_0_#c2c3d0,inset_0_1px_0_rgba(255,255,255,0.95)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] [transform:perspective(300px)_rotateY(-10deg)_rotateX(5deg)] group-hover:-translate-y-[4px] group-hover:scale-[1.07] group-hover:[transform:perspective(300px)_rotateY(-3deg)_rotateX(1deg)] group-active:scale-[0.95] ${
          isMobile ? 'rounded-[12px] p-[3.5px]' : 'rounded-[18px] p-[5.5px]'
        }`}
      >
        <span
          className={`inline-flex items-center justify-center gap-[0.1em] bg-[#16171d] font-mono font-semibold leading-none tracking-[-0.03em] text-[#f5f6fb] shadow-[inset_0_2px_4px_rgba(0,0,0,0.65)] ${
            isMobile
              ? 'min-w-[3.6rem] rounded-[8px] px-[0.55rem] py-[0.34rem] text-[0.86rem]'
              : 'min-w-[6.4rem] rounded-[12px] px-[1.05rem] py-[0.68rem] text-[clamp(1.25rem,2.1vw,1.95rem)]'
          }`}
        >
          <span>{currentSplit.from}</span>
          <span className="text-[#56dfc4]">→</span>
          <span className="text-[#ffca44]">{currentSplit.to}</span>
        </span>
      </span>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-11 left-1/2 hidden -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full bg-ink-primary px-3 py-1 font-mono text-[0.68rem] font-medium tracking-[0.02em] text-white opacity-0 shadow-soft transition-all duration-250 group-hover:translate-y-0 group-hover:opacity-100 sm:block"
      >
        {currentSplit.detail}
      </span>
    </button>
  );
}

function SquircleCharm({ size = 'desktop' }) {
  const isMobile = size === 'mobile';
  return (
    <span
      className={`grup-squircle group relative inline-flex cursor-default items-center justify-center bg-[#7b6fe0] align-middle shadow-[0_8px_20px_-8px_rgba(91,70,200,0.5),inset_0_1px_0_rgba(255,255,255,0.34)] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-brand-plum ${
        isMobile
          ? 'mx-[0.06em] h-[0.76em] w-[0.92em] translate-y-[0.04em] rounded-[0.28em]'
          : 'mx-[0.1em] h-[0.76em] w-[0.94em] -translate-y-[0.03em] rounded-[0.26em]'
      }`}
      aria-hidden="true"
    >
      <span className="inline-flex items-center gap-[0.12em]">
        <span className="squircle-eye squircle-eye--left block h-[0.19em] w-[0.11em] rounded-full bg-white" />
        <span className="squircle-eye squircle-eye--right block h-[0.19em] w-[0.11em] rounded-full bg-white" />
      </span>
    </span>
  );
}

export default function CompareSection() {
  const [splitIndex, setSplitIndex] = useState(0);
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);

  const currentSplit = PITCH_SPLITS[splitIndex];
  const cycleSplit = () => {
    setSplitIndex((prev) => (prev + 1) % PITCH_SPLITS.length);
  };

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const progressBar = progressBarRef.current;
    if (!section || !track) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 861px)', () => {
      const getTravel = () => {
        const vw = window.innerWidth;
        return Math.max(0, track.scrollWidth - vw);
      };

      // Master pinned horizontal scroll tween (ease: "none" is mandatory for containerAnimation)
      const scrollTween = gsap.to(track, {
        x: () => -getTravel(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 0.65,
          start: 'top top+=76',
          end: () => `+=${Math.round(Math.max(1800, getTravel() * 0.92))}`,
          invalidateOnRefresh: true,
          refreshPriority: 1,
          onUpdate: (self) => {
            if (progressBar) {
              progressBar.style.transform = `scaleX(${self.progress.toFixed(4)})`;
            }
          },
        },
      });

      // Exact GSAP horizontal-text per-character scatter & back.out settle via containerAnimation
      const chars = Array.from(track.querySelectorAll('.ht-char'));
      chars.forEach((charEl, idx) => {
        const { yPercent, rotation } = getCharScatter(idx + 1);
        gsap.from(charEl, {
          yPercent,
          rotation,
          opacity: 0.25,
          ease: 'back.out(1.25)',
          scrollTrigger: {
            trigger: charEl,
            containerAnimation: scrollTween,
            start: 'left 100%',
            end: 'left 56%',
            scrub: 0.75,
          },
        });
      });

      // Inline charms & highlight pill get their own lively playful arc via containerAnimation
      const charms = Array.from(track.querySelectorAll('.ht-charm-item'));
      charms.forEach((charmEl, idx) => {
        gsap.from(charmEl, {
          yPercent: idx % 2 === 0 ? -115 : 120,
          rotation: idx % 2 === 0 ? -15 : 15,
          scale: 0.72,
          opacity: 0,
          ease: 'back.out(1.6)',
          scrollTrigger: {
            trigger: charmEl,
            containerAnimation: scrollTween,
            start: 'left 100%',
            end: 'left 58%',
            scrub: 0.75,
          },
        });
      });

      // Refresh downstream triggers (Bento grid, Footer) once pin-spacer height is calculated
      ScrollTrigger.refresh();
    });

    return () => {
      mm.revert();
    };
  }, []);

  let runningCharIdx = 0;

  return (
    <section
      ref={sectionRef}
      id="why-grup"
      aria-labelledby="pitch-heading"
      className="relative overflow-hidden border-y border-ink-primary/6 bg-page"
    >
      {/* Subtle Restrained Ambient Color Glows (Whisper-Light) */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div className="absolute -top-24 right-[14%] h-[340px] w-[340px] rounded-full bg-[#a8a3dc]/12 blur-[90px]" />
        <div className="absolute -bottom-24 left-[12%] h-[300px] w-[300px] rounded-full bg-[#b8e6e0]/22 blur-[90px]" />
      </div>

      {/* ================================================================
          DESKTOP (>= 861px): Pinned GSAP Horizontal Text Scroll Stage
          ================================================================ */}
      <div className="relative z-2 hidden min-[861px]:flex h-[calc(100svh-76px)] min-h-[520px] flex-col justify-between py-10">
        {/* Top Micro-Header */}
        <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between px-[clamp(1.25rem,4vw,3.5rem)]">
          <p className="m-0 inline-flex items-center gap-2 font-mono text-[0.7rem] font-medium tracking-[0.14em] uppercase text-ink-subtle">
            <span className="h-[6px] w-[6px] rounded-full bg-[#5b46c8]" aria-hidden="true" />
            <span>WHY GRÜP?</span>
          </p>
          <span className="font-mono text-[0.68rem] tracking-[0.12em] uppercase text-ink-subtle">
            SCROLL TO READ · CLICK COUNTER TO SHUFFLE →
          </span>
        </div>

        {/* Horizontal Scrubbing Display Track */}
        <div className="relative flex flex-1 items-center overflow-visible">
          <h2 id="pitch-heading" className="sr-only">
            Grüp turns messy class lists into fair, balanced teams, balancing
            departments and skill levels, distributing odd remainders cleanly
            in seconds
          </h2>

          <div
            ref={trackRef}
            aria-hidden="false"
            className="flex w-max items-center gap-[0.34em] pl-[10vw] pr-[40vw] font-display text-[clamp(3.6rem,6.6vw,6.15rem)] font-medium leading-none tracking-[-0.04em] select-none will-change-transform"
          >
            {STREAM_TOKENS.map((token, tIdx) => {
              if (token.type === 'charm') {
                return (
                  <span
                    key={`charm-${tIdx}`}
                    className="ht-charm-item inline-flex items-center will-change-transform"
                  >
                    {token.kind === 'counter' ? (
                      <CounterCharm
                        currentSplit={currentSplit}
                        onCycle={cycleSplit}
                        size="desktop"
                      />
                    ) : (
                      <SquircleCharm size="desktop" />
                    )}
                  </span>
                );
              }

              if (token.type === 'pill') {
                return (
                  <span
                    key={`pill-${tIdx}`}
                    className="ht-charm-item mx-[0.06em] inline-flex shrink-0 items-center whitespace-nowrap rounded-[0.3em] bg-[#f0a800] px-6 py-6 font-semibold text-white shadow-[0_12px_26px_-10px_rgba(240,168,0,0.55),inset_0_1px_0_rgba(255,255,255,0.28)] [text-shadow:0_1px_8px_rgba(145,92,0,0.18)] will-change-transform"
                  >
                    {token.value}
                  </span>
                );
              }

              const chars = Array.from(token.value);
              return (
                <span
                  key={`word-${tIdx}`}
                  className={`inline-flex whitespace-nowrap ${TONE_CLASS[token.tone]} ${
                    token.bold ? 'font-bold' : ''
                  }`}
                >
                  {chars.map((ch, cIdx) => {
                    runningCharIdx += 1;
                    // Keep the very first 2–3 words calm on screen as anchor before scrolling starts
                    const shouldAnimate = !token.immediate;
                    return (
                      <span
                        key={`${tIdx}-${cIdx}-${runningCharIdx}`}
                        className={
                          shouldAnimate
                            ? 'ht-char inline-block will-change-transform'
                            : 'inline-block'
                        }
                      >
                        {ch}
                      </span>
                    );
                  })}
                </span>
              );
            })}
          </div>
        </div>

        {/* Bottom Whisper Bar + Scroll Progress Line */}
        <div className="mx-auto w-full max-w-[1280px] px-[clamp(1.25rem,4vw,3.5rem)]">
          <div className="mb-4 h-[3px] w-full overflow-hidden rounded-full bg-ink-primary/8">
            <div
              ref={progressBarRef}
              style={{ transform: 'scaleX(0)' }}
              className="h-full w-full origin-left bg-[#5b46c8]"
            />
          </div>
          <div className="flex items-center justify-between gap-4">
            <p className="m-0 font-body text-[0.9rem] text-[#8d8d99]">
              Zero sign-up, zero spreadsheets. 100% private in your browser.
            </p>
            <Link
              to="/app"
              className="group inline-flex items-center gap-1.5 font-display text-[0.9rem] font-semibold text-brand-plum transition-colors hover:text-ink-primary"
            >
              <span>Open Grüp Workspace</span>
              <span
                className="inline-flex transition-transform duration-200 group-hover:translate-x-[3px]"
                aria-hidden="true"
              >
                →
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* ================================================================
          MOBILE / TABLET (<= 860px): Clean Wrapped Editorial Layout
          ================================================================ */}
      <div className="relative z-2 mx-auto block w-full max-w-[1280px] px-[clamp(1.25rem,4vw,3.5rem)] py-20 min-[861px]:hidden">
        <div className="max-w-[680px]">
          <p className="m-0 mb-3 inline-flex items-center gap-2 font-mono text-[0.68rem] font-medium tracking-[0.14em] uppercase text-ink-subtle">
            <span className="h-[6px] w-[6px] rounded-full bg-[#5b46c8]" aria-hidden="true" />
            <span>WHY GRÜP</span>
          </p>

          <p className="m-0 font-display text-[clamp(2rem,7vw,2.7rem)] font-medium  tracking-[-0.038em] text-[#a0a0aa]">
            <span className="font-bold text-ink-primary">Grüp</span>{' '}
            <span className="text-ink-primary">turns messy class lists</span>{' '}
            <CounterCharm
              currentSplit={currentSplit}
              onCycle={cycleSplit}
              size="mobile"
            />{' '}
            into <span className="text-[#5b46c8]">fair, balanced</span>{' '}
            <SquircleCharm size="mobile" /> teams in{' '}
            <span className="text-ink-primary">seconds.</span>
          </p>

          <p className="m-0 mt-6 font-body text-[0.96rem] text-[#8d8d99]">
            Balancing <span className="font-medium text-ink-primary">departments and skill levels</span>,
            distributing <span className="font-medium text-ink-primary">odd remainders</span>{' '}
            <span className="inline-block rounded-[0.45em] bg-[#f0a800] px-2 py-0.5 font-semibold text-white shadow-[0_6px_14px_-6px_rgba(240,168,0,0.55)]">
              cleanly.
            </span>{' '}
            Zero sign-up, all private in your browser with{' '}
            <Link
              to="/app"
              className="font-display font-extrabold italic tracking-[-0.04em] text-brand-plum"
            >
              Grüp.
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
