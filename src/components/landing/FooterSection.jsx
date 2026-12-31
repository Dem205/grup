import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import Crown from 'reicon-react/icons/Crown';
import Shuffle from 'reicon-react/icons/Shuffle';
import Users from 'reicon-react/icons/Users';
import BrandWordmark from '../common/BrandWordmark';
import { FOOTER_LINKS } from '../../data/landingData';

gsap.registerPlugin(ScrollTrigger, MorphSVGPlugin, Draggable, InertiaPlugin);

// Exact GSAP footer-bounce curvature scaled to a 1440x96 top cap (+4px overlap eliminates seams)
const WAVE_FLAT = 'M0,0 C0,0 293,0 720,0 S1440,0 1440,0 L1440,100 L0,100 Z';
const WAVE_DOWN = 'M0,0 C0,0 293,96 720,96 S1440,0 1440,0 L1440,100 L0,100 Z';

function MascotEyes({ eyeRef, dark = false }) {
  const colorClass = dark ? 'bg-[#240a47]' : 'bg-[#fbfaff]';
  return (
    <span
      ref={eyeRef}
      className="relative z-2 inline-flex items-center gap-[0.16em] will-change-transform"
    >
      <span
        className={`mascot-eye mascot-eye--left block h-[0.95em] w-[0.52em] rounded-full shadow-[0_1px_2px_rgba(20,6,48,0.22)] ${colorClass}`}
      />
      <span
        className={`mascot-eye mascot-eye--right block h-[0.95em] w-[0.52em] rounded-full shadow-[0_1px_2px_rgba(20,6,48,0.22)] ${colorClass}`}
      />
    </span>
  );
}

export default function FooterSection() {
  const footerRef = useRef(null);
  const wavePathRef = useRef(null);
  const stickerRefs = useRef([]);
  const dotVioletRef = useRef(null);
  const dotGoldRef = useRef(null);
  const buddySpinRef = useRef(null);
  const eyeClusterRefs = useRef([]);

  const spinMascot = (el, eyeCluster, { includeY = true } = {}) => {
    if (!el) return;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const rightEye = eyeCluster?.querySelector('.mascot-eye--right');
    gsap.killTweensOf(el, includeY ? 'rotation,scale,y' : 'rotation,scale');

    const tl = gsap.timeline();
    tl.to(el, {
      scale: 0.84,
      ...(includeY ? { y: 4 } : {}),
      rotation: -16,
      duration: 0.12,
      ease: 'power2.in',
    })
      .to(el, {
        scale: 1.18,
        ...(includeY ? { y: -10 } : {}),
        rotation: 372,
        duration: 0.48,
        ease: 'back.out(1.7)',
      })
      .to(el, {
        scale: 1,
        ...(includeY ? { y: 0 } : {}),
        rotation: 360,
        duration: 0.65,
        ease: 'elastic.out(1.1, 0.5)',
        onComplete: () => gsap.set(el, { rotation: 0 }),
      });

    if (rightEye) {
      gsap.killTweensOf(rightEye, 'scaleY');
      gsap.set(rightEye, { scaleY: 1 });
      gsap
        .timeline()
        .to(rightEye, { scaleY: 0.14, duration: 0.1, delay: 0.22, ease: 'power2.in' })
        .to(rightEye, { scaleY: 1, duration: 0.22, delay: 0.14, ease: 'back.out(2)' });
    }
  };

  useEffect(() => {
    const footer = footerRef.current;
    const wavePath = wavePathRef.current;
    if (!footer || !wavePath) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // 1. GSAP MorphSVG velocity-scaled bouncy top edge
    const waveTrigger = prefersReducedMotion
      ? null
      : ScrollTrigger.create({
          trigger: footer,
          start: 'top bottom',
          onEnter: (self) => {
            const velocity = Math.abs(self.getVelocity());
            const variation = gsap.utils.clamp(0.08, 0.56, velocity / 6500);
            gsap.fromTo(
              wavePath,
              { morphSVG: WAVE_DOWN },
              {
                duration: 2,
                morphSVG: WAVE_FLAT,
                ease: `elastic.out(${(1 + variation).toFixed(3)}, ${(1 - variation).toFixed(3)})`,
                overwrite: true,
              }
            );
          },
        });

    // 2. Draggable + InertiaPlugin tactile sticker sandbox bounded inside the footer
    const validStickers = stickerRefs.current.filter(Boolean);
    const draggables = [];

    if (validStickers.length) {
      validStickers.forEach((sticker) => {
        const baseRotate = Number(sticker.dataset.rotate || 0);
        gsap.set(sticker, { rotation: baseRotate });

        const [instance] = Draggable.create(sticker, {
          type: 'x,y',
          bounds: footer,
          inertia: true,
          edgeResistance: 0.72,
          cursor: 'grab',
          activeCursor: 'grabbing',
          onPress() {
            sticker.classList.add('is-dragging');
            gsap.to(sticker, {
              scale: 1.12,
              zIndex: 30,
              duration: 0.18,
              ease: 'power2.out',
            });
          },
          onRelease() {
            sticker.classList.remove('is-dragging');
            gsap.to(sticker, {
              scale: 1,
              zIndex: 12,
              duration: 0.35,
              ease: 'back.out(2)',
            });
          },
          onThrowComplete() {
            gsap.to(sticker, {
              rotation: baseRotate + gsap.utils.random(-6, 6),
              duration: 0.35,
              ease: 'power2.out',
            });
          },
        });
        draggables.push(instance);
      });
    }

    // 3. Staggered playful drop-in when scrolling into the footer (fromTo stays immune to StrictMode)
    let stickerEntrance = null;
    if (!prefersReducedMotion && validStickers.length) {
      stickerEntrance = gsap.fromTo(
        validStickers,
        { y: -48, opacity: 0, scale: 0.78 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.72,
          stagger: 0.065,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: '.footer-monument',
            start: 'top 90%',
            once: true,
          },
        }
      );
    }

    // 4. Cursor-tracking eyes on both living Ü mascot dots + buddy sticker
    const trackers = eyeClusterRefs.current
      .filter(Boolean)
      .map((cluster) => ({
        cluster,
        xTo: gsap.quickTo(cluster, 'x', { duration: 0.28, ease: 'power3.out' }),
        yTo: gsap.quickTo(cluster, 'y', { duration: 0.28, ease: 'power3.out' }),
      }));

    const onPointerMove = (event) => {
      if (prefersReducedMotion) return;
      trackers.forEach(({ cluster, xTo, yTo }) => {
        const parent = cluster.parentElement;
        if (!parent) return;
        const rect = parent.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = event.clientX - cx;
        const dy = event.clientY - cy;
        const dist = Math.hypot(dx, dy) || 1;
        const maxShiftX = Math.max(2.2, rect.width * 0.14);
        const maxShiftY = Math.max(1.8, rect.height * 0.13);
        const ratio = Math.min(1, dist / 220);
        xTo((dx / dist) * maxShiftX * ratio);
        yTo((dy / dist) * maxShiftY * ratio);
      });
    };

    const onPointerLeave = () => {
      trackers.forEach(({ xTo, yTo }) => {
        xTo(0);
        yTo(0);
      });
    };

    footer.addEventListener('pointermove', onPointerMove);
    footer.addEventListener('pointerleave', onPointerLeave);

    // 5. Independent staggered auto-spin loops (squeeze, spin, wink, elastic settle) when visible
    const timers = new Set();
    let visibilityTrigger = null;
    let isLoopActive = false;

    const scheduleMascot = (getEl, eyeIdx, initialDelay, minInterval, maxInterval) => {
      const tick = () => {
        if (!isLoopActive) return;
        const el = getEl();
        if (el) {
          spinMascot(el, eyeClusterRefs.current[eyeIdx]);
        }
        const nextDelay = gsap.utils.random(minInterval, maxInterval);
        const id = window.setTimeout(() => {
          timers.delete(id);
          tick();
        }, nextDelay);
        timers.add(id);
      };

      const startId = window.setTimeout(() => {
        timers.delete(startId);
        tick();
      }, initialDelay);
      timers.add(startId);
    };

    const startAutoLoops = () => {
      if (isLoopActive || prefersReducedMotion) return;
      isLoopActive = true;
      scheduleMascot(() => dotVioletRef.current, 0, 1200, 4400, 6200);
      scheduleMascot(() => buddySpinRef.current, 2, 2300, 5600, 7600);
      scheduleMascot(() => dotGoldRef.current, 1, 3400, 5000, 7000);
    };

    const stopAutoLoops = () => {
      isLoopActive = false;
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
    };

    if (!prefersReducedMotion) {
      visibilityTrigger = ScrollTrigger.create({
        trigger: footer,
        start: 'top 95%',
        end: 'bottom top',
        onEnter: startAutoLoops,
        onEnterBack: startAutoLoops,
        onLeave: stopAutoLoops,
        onLeaveBack: stopAutoLoops,
      });

      // Handle initial load already scrolled down near the footer
      const rect = footer.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
        startAutoLoops();
      }
    }

    return () => {
      if (waveTrigger) waveTrigger.kill();
      if (stickerEntrance) stickerEntrance.kill();
      if (visibilityTrigger) visibilityTrigger.kill();
      stopAutoLoops();
      draggables.forEach((d) => d.kill());
      gsap.set(validStickers, { clearProps: 'transform,opacity,zIndex' });
      [dotVioletRef.current, dotGoldRef.current, buddySpinRef.current]
        .filter(Boolean)
        .forEach((el) => {
          gsap.killTweensOf(el);
          gsap.set(el, { clearProps: 'transform' });
        });
      footer.removeEventListener('pointermove', onPointerMove);
      footer.removeEventListener('pointerleave', onPointerLeave);
      gsap.killTweensOf(wavePath);
      wavePath.setAttribute('d', WAVE_FLAT);
    };
  }, []);

  const setStickerRef = (idx) => (el) => {
    stickerRefs.current[idx] = el;
  };

  const setEyeRef = (idx) => (el) => {
    eyeClusterRefs.current[idx] = el;
  };

  return (
    <footer
      ref={footerRef}
      id="footer"
      className="relative z-10 overflow-x-clip pt-[clamp(3rem,5vw,4.5rem)] pb-[clamp(1.25rem,2vw,1.65rem)] text-[#f6f1ff]"
    >
      {/* GSAP MorphSVG velocity-scaled bouncy top edge (deep royal plum) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[48px] w-full overflow-visible fill-brand-plum-deep min-[861px]:h-[72px]"
      >
        <path ref={wavePathRef} d={WAVE_FLAT} />
      </svg>

      {/* Solid deep-plum backdrop starting cleanly beneath the wave cap (2px overlap avoids DPR hairlines) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[46px] z-0 bg-brand-plum-deep min-[861px]:top-[70px]"
      />

      {/* Subtle ambient plum/violet depth glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[48px] z-0 overflow-hidden min-[861px]:top-[72px]"
      >
        <div className="absolute -bottom-28 left-[12%] h-[280px] w-[420px] rounded-full bg-[#5b46c8]/28 blur-[110px]" />
      </div>

      {/* Compact Single-Column Links (inspired by Lucky Air Balloon) */}
      <div className="relative z-1 mx-auto w-full max-w-[1280px] px-[clamp(1.25rem,4vw,3.5rem)]">
        <div className="mb-[clamp(1rem,2vw,1.25rem)] flex flex-col items-start gap-3.5">
          <a
            href="#top"
            className="inline-flex items-center select-none transition-opacity duration-200 hover:opacity-80"
            aria-label="Grüp Home"
          >
            <BrandWordmark variant="footer" />
          </a>

          <nav aria-label="Footer navigation">
            <ul className="m-0 flex list-none flex-col items-start gap-[0.3rem] p-0">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label} className={link.isPill ? 'mt-2' : undefined}>
                  {link.to ? (
                    <Link
                      to={link.to}
                      className="inline-block font-display text-[0.98rem] font-bold leading-[1.3] tracking-[-0.02em] text-[#f6f1ff] transition-all duration-200 hover:translate-x-[3px] hover:text-[#ffd166]"
                    >
                      {link.label}
                    </Link>
                  ) : link.isPill ? (
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 font-display text-[0.86rem] font-bold leading-none tracking-[-0.01em] text-brand-plum-deep shadow-[0_8px_20px_-8px_rgba(9,2,22,0.55)] transition-all duration-200 hover:-translate-y-px hover:bg-[#ffd166] hover:shadow-[0_12px_24px_-8px_rgba(9,2,22,0.65)]"
                    >
                      <span>{link.label}</span>
                      <span
                        aria-hidden="true"
                        className="inline-flex transition-transform duration-200 group-hover:-translate-y-[2px]"
                      >
                        ↑
                      </span>
                    </a>
                  ) : (
                    <a
                      href={link.href}
                      className="inline-block font-display text-[0.98rem] font-bold leading-[1.3] tracking-[-0.02em] text-[#f6f1ff] transition-all duration-200 hover:translate-x-[3px] hover:text-[#ffd166]"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Monumental GRÜP Wordmark + Living Ü Mascots + Draggable Campus Sticker Sandbox */}
      <div className="footer-monument relative z-10 mx-auto mb-[clamp(0.75rem,1.5vw,1.1rem)] w-full max-w-[960px] px-[clamp(0.75rem,2.2vw,2rem)] pt-3 pb-2 min-[861px]:pt-1 min-[861px]:pb-1">
        {/* Subtle interactive micro-hint */}
        <p
          aria-hidden="true"
          className="m-0 mb-2 hidden text-right font-mono text-[0.62rem] tracking-[0.14em] uppercase text-[#c8b5e8]/45 min-[861px]:block"
        >
          Drag stickers · Click Ü dots
        </p>

        {/* Wordmark rig: SVG + two living cursor-tracking Ü mascot dots move together */}
        <div className="footer-wordmark-rig relative w-full">
          <svg
            className="footer-monument__svg block h-auto w-full text-brand-lilac"
            viewBox="0 0 1200 326"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* G */}
            <path
              fill="currentColor"
              d="M148 70C58 70 6 116 6 193C6 270 58 318 148 318C228 318 274 282 274 214V174H142V232H192C190 250 174 260 148 260C112 260 92 238 92 193C92 148 112 128 148 128C174 128 190 138 196 156H272C264 102 220 70 148 70Z"
            />
            {/* R */}
            <path
              fill="currentColor"
              fillRule="evenodd"
              clipRule="evenodd"
              d="M312 74H478C542 74 580 108 580 160C580 194 562 219 532 230L586 314H490L446 240H398V314H312V74ZM398 134V184H462C482 184 494 174 494 159C494 144 482 134 462 134H398Z"
            />
            {/* U (umlaut dots are rendered as live HTML mascot buttons below) */}
            <path
              fill="currentColor"
              d="M620 74H708V212C708 242 726 258 757 258C788 258 806 242 806 212V74H894V216C894 284 844 318 757 318C670 318 620 284 620 216V74Z"
            />
            {/* P */}
            <path
              fill="currentColor"
              fillRule="evenodd"
              clipRule="evenodd"
              d="M932 74H1096C1158 74 1196 110 1196 166C1196 222 1158 256 1096 256H1018V314H932V74ZM1018 134V196H1082C1102 196 1114 184 1114 165C1114 146 1102 134 1082 134H1018Z"
            />
          </svg>

          {/* Living Left Ü Mascot (Velvety Violet) */}
          <button
            ref={dotVioletRef}
            type="button"
            onClick={() => spinMascot(dotVioletRef.current, eyeClusterRefs.current[0])}
            aria-label="Spin left Ü mascot"
            className="footer-dot-mascot footer-dot-mascot--violet absolute z-15 flex items-center justify-center overflow-hidden rounded-[26%] p-0 text-[clamp(7px,1.2vw,13px)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd166]"
            style={{
              left: '56.6%',
              top: '1.2%',
              width: '5.5%',
              height: '16.2%',
            }}
          >
            <MascotEyes eyeRef={setEyeRef(0)} />
          </button>

          {/* Living Right Ü Mascot (Velvety Gold) */}
          <button
            ref={dotGoldRef}
            type="button"
            onClick={() => spinMascot(dotGoldRef.current, eyeClusterRefs.current[1])}
            aria-label="Spin right Ü mascot"
            className="footer-dot-mascot footer-dot-mascot--gold absolute z-15 flex items-center justify-center overflow-hidden rounded-[26%] p-0 text-[clamp(7px,1.2vw,13px)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd166]"
            style={{
              left: '64.1%',
              top: '1.2%',
              width: '5.5%',
              height: '16.2%',
            }}
          >
            <MascotEyes eyeRef={setEyeRef(1)} dark />
          </button>
        </div>

        {/* Tactile Draggable & Flickable Die-Cut Campus Stickers */}
        <div className="pointer-events-none absolute inset-0 z-12">
          {/* 1. Mini Split Counter Sticker (43 -> 4) */}
          <div
            ref={setStickerRef(0)}
            data-rotate="-9"
            className="footer-sticker pointer-events-auto absolute top-[6%] left-[2%] inline-flex items-center rounded-[12px] bg-[#16171d] px-2.5 py-1 font-mono text-[0.7rem] font-bold leading-none text-[#f5f6fb] min-[861px]:top-[5%] min-[861px]:left-[0%] min-[861px]:rounded-[14px] min-[861px]:px-3.5 min-[861px]:py-2 min-[861px]:text-[0.88rem]"
          >
            <span>43</span>
            <span className="mx-0.5 text-[#56dfc4]">→</span>
            <span className="text-[#ffd166]">4</span>
          </div>

          {/* 2. Fair Split Mint Pill (visible mobile + desktop) */}
          <div
            ref={setStickerRef(1)}
            data-rotate="7"
            className="footer-sticker pointer-events-auto absolute bottom-[-4%] left-[4%] inline-flex items-center gap-1 rounded-full bg-surface-mint px-2.5 py-1 font-display text-[0.64rem] font-extrabold tracking-[0.02em] uppercase text-brand-plum-deep min-[861px]:bottom-[-4%] min-[861px]:left-[12%] min-[861px]:gap-1.5 min-[861px]:px-3.5 min-[861px]:py-1.5 min-[861px]:text-[0.78rem]"
          >
            <Users size={13} weight="Filled" color="#240a47" aria-hidden="true" />
            <span>Fair Split</span>
          </div>

          {/* 3. Team Lead Gold Badge (visible mobile + desktop) */}
          <div
            ref={setStickerRef(2)}
            data-rotate="9"
            className="footer-sticker pointer-events-auto absolute top-[3%] right-[2%] inline-flex items-center gap-1 rounded-full bg-pop-gold px-2.5 py-1 font-display text-[0.64rem] font-extrabold tracking-[0.02em] uppercase text-brand-plum-deep min-[861px]:top-[15%] min-[861px]:right-[1%] min-[861px]:gap-1.5 min-[861px]:px-3.5 min-[861px]:py-1.5 min-[861px]:text-[0.78rem]"
          >
            <Crown size={13} weight="Filled" color="#240a47" aria-hidden="true" />
            <span>Team Lead</span>
          </div>

          {/* 4. IFT301 Cobalt Course Tag (desktop) */}
          <div
            ref={setStickerRef(3)}
            data-rotate="-7"
            className="footer-sticker pointer-events-auto hidden items-center rounded-[10px] bg-pop-cobalt px-3 py-1.5 font-mono text-[0.74rem] font-bold tracking-[0.03em] text-white min-[861px]:inline-flex min-[861px]:absolute min-[861px]:top-[10%] min-[861px]:left-[36%]"
          >
            IFT301 · GRP 2
          </div>

          {/* 5. Velvety Magenta Winking Mini Buddy Sticker (outer div draggable, inner span auto-spins) */}
          <div
            ref={setStickerRef(4)}
            data-rotate="12"
            className="footer-sticker footer-sticker--borderless pointer-events-auto hidden rounded-[28%] min-[861px]:inline-flex min-[861px]:absolute min-[861px]:bottom-[-5%] min-[861px]:left-[55%] min-[861px]:h-[42px] min-[861px]:w-[50px] min-[861px]:text-[11px]"
            aria-hidden="true"
          >
            <span
              ref={buddySpinRef}
              onClick={() => spinMascot(buddySpinRef.current, eyeClusterRefs.current[2])}
              className="footer-dot-mascot footer-dot-mascot--magenta flex h-full w-full items-center justify-center rounded-[28%]"
            >
              <MascotEyes eyeRef={setEyeRef(2)} />
            </span>
          </div>

          {/* 6. No Repeats Magenta Stamp (desktop) */}
          <div
            ref={setStickerRef(5)}
            data-rotate="-8"
            className="footer-sticker pointer-events-auto hidden items-center gap-1.5 rounded-full bg-pop-magenta px-3.5 py-1.5 font-display text-[0.78rem] font-extrabold tracking-[0.02em] uppercase text-white min-[861px]:inline-flex min-[861px]:absolute min-[861px]:right-[6%] min-[861px]:bottom-[-3%]"
          >
            <Shuffle size={13} weight="Outline" color="#ffffff" aria-hidden="true" />
            <span>No Repeats</span>
          </div>
        </div>
      </div>

      {/* Bottom Legal Strip */}
      <div className="relative z-1 mx-auto mt-3 w-full max-w-[1280px] px-[clamp(1.25rem,4vw,3.5rem)]">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-t border-[#eeddfb]/12 pt-4 text-[0.76rem] leading-[1.55] text-[#c8b5e8]/76">
          <div className="flex max-w-[440px] flex-col gap-1">
            <p className="m-0 font-medium text-[#eeddfb]/88">© 2026 Grüp</p>
            <p className="m-0">
              Intelligent team formation built for university lecturers,
              teaching assistants, and class representatives.
            </p>
          </div>
          <p className="m-0">
            Built by <span className="font-bold text-[#ffd166]">Ademilade</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
