import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const MASCOT_VARIANT_CLASS = {
  violet: 'footer-dot-mascot--violet',
  gold: 'footer-dot-mascot--gold',
  magenta: 'footer-dot-mascot--magenta',
};

export function VelvetMascot({
  variant = 'violet',
  darkEyes = false,
  className = '',
  style,
  eyeRef,
  rootRef,
}) {
  const eyeColor = darkEyes ? 'bg-[#240a47]' : 'bg-[#fbfaff]';
  return (
    <span
      ref={rootRef}
      aria-hidden="true"
      style={style}
      className={`footer-dot-mascot inline-flex items-center justify-center overflow-hidden rounded-[28%] will-change-transform ${
        MASCOT_VARIANT_CLASS[variant] || MASCOT_VARIANT_CLASS.violet
      } ${className}`}
    >
      <span
        ref={eyeRef}
        className="relative z-2 inline-flex items-center gap-[0.18em] will-change-transform"
      >
        <span
          className={`mascot-eye mascot-eye--left block h-[0.95em] w-[0.52em] rounded-full shadow-[0_1px_2px_rgba(20,6,48,0.2)] ${eyeColor}`}
        />
        <span
          className={`mascot-eye mascot-eye--right block h-[0.95em] w-[0.52em] rounded-full shadow-[0_1px_2px_rgba(20,6,48,0.2)] ${eyeColor}`}
        />
      </span>
    </span>
  );
}

/**
 * Reusable empty-state scene: halftone risograph fanned cards + open plum folder
 * paired with three calm, cursor-tracking velvety blinking mascots.
 */
export function EmptyCoursesScene() {
  const sceneRef = useRef(null);
  const mascotRefs = useRef([]);
  const eyeRefs = useRef([]);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    // Gentle cursor-tracking eyes across the workspace viewport
    const trackers = eyeRefs.current
      .filter(Boolean)
      .map((cluster) => ({
        cluster,
        xTo: gsap.quickTo(cluster, 'x', { duration: 0.34, ease: 'power3.out' }),
        yTo: gsap.quickTo(cluster, 'y', { duration: 0.34, ease: 'power3.out' }),
      }));

    const onPointerMove = (event) => {
      trackers.forEach(({ cluster, xTo, yTo }) => {
        const parent = cluster.parentElement;
        if (!parent) return;
        const rect = parent.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = event.clientX - cx;
        const dy = event.clientY - cy;
        const dist = Math.hypot(dx, dy) || 1;
        const ratio = Math.min(1, dist / 260);
        xTo((dx / dist) * Math.max(2.2, rect.width * 0.14) * ratio);
        yTo((dy / dist) * Math.max(1.8, rect.height * 0.13) * ratio);
      });
    };

    const onPointerLeave = () => {
      trackers.forEach(({ xTo, yTo }) => {
        xTo(0);
        yTo(0);
      });
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    // Calm staggered natural winks with a soft slight head tilt
    const baseTilts = [-10, 10, -6];
    const timers = new Set();
    let active = true;

    const scheduleWink = (idx, initialDelay, minDelay, maxDelay) => {
      const tick = () => {
        if (!active) return;
        const cluster = eyeRefs.current[idx];
        const body = mascotRefs.current[idx];
        const rightEye = cluster?.querySelector('.mascot-eye--right');
        const restTilt = baseTilts[idx] || 0;

        if (rightEye) {
          gsap.killTweensOf(rightEye, 'scaleY');
          gsap.set(rightEye, { scaleY: 1 });
          gsap
            .timeline()
            .to(rightEye, { scaleY: 0.14, duration: 0.1, ease: 'power2.in' })
            .to(rightEye, { scaleY: 1, duration: 0.22, delay: 0.12, ease: 'back.out(2)' });
        }

        if (body) {
          gsap
            .timeline()
            .to(body, {
              rotation: restTilt + (idx % 2 === 0 ? -7 : 7),
              y: -3,
              duration: 0.16,
              ease: 'power2.out',
            })
            .to(body, {
              rotation: restTilt,
              y: 0,
              duration: 0.48,
              ease: 'elastic.out(1, 0.55)',
            });
        }

        const nextId = window.setTimeout(() => {
          timers.delete(nextId);
          tick();
        }, gsap.utils.random(minDelay, maxDelay));
        timers.add(nextId);
      };

      const startId = window.setTimeout(() => {
        timers.delete(startId);
        tick();
      }, initialDelay);
      timers.add(startId);
    };

    mascotRefs.current.forEach((el, idx) => {
      if (el) gsap.set(el, { rotation: baseTilts[idx] || 0 });
    });

    scheduleWink(0, 1400, 3800, 5600);
    scheduleWink(1, 2900, 4800, 6800);
    scheduleWink(2, 4200, 5400, 7400);

    return () => {
      active = false;
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      eyeRefs.current.filter(Boolean).forEach((el) => gsap.killTweensOf(el));
      mascotRefs.current.filter(Boolean).forEach((el) => {
        gsap.killTweensOf(el);
        gsap.set(el, { clearProps: 'transform' });
      });
    };
  }, []);

  return (
    <div
      ref={sceneRef}
      className="workspace-empty-scene relative mx-auto h-[230px] w-full max-w-[390px] select-none sm:h-[255px] sm:max-w-[430px]"
      aria-hidden="true"
    >
      {/* Whisper-soft brand ambient wash behind the halftone folder */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[190px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#eeddfb]/75 blur-[52px]" />
      <div className="pointer-events-none absolute top-[26%] right-[12%] h-[110px] w-[140px] rounded-full bg-[#fff2c8]/85 blur-[42px]" />

      {/* Halftone Risograph Fanned Cards + Open Folder */}
      <svg
        className="relative z-1 h-full w-full overflow-visible"
        viewBox="0 0 430 250"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left tilted Cobalt group card */}
        <g className="workspace-scene-card workspace-scene-card--left">
          <g transform="rotate(-13 116 146)">
            <rect x="64" y="64" width="118" height="148" rx="18" fill="#3B8BFF" />
            <rect
              x="64"
              y="64"
              width="118"
              height="148"
              rx="18"
              fill="url(#halftone-blue)"
              opacity="0.52"
            />
            <rect x="82" y="88" width="44" height="12" rx="6" fill="#FFFFFF" opacity="0.92" />
            <rect x="82" y="114" width="82" height="8" rx="4" fill="#FFFFFF" opacity="0.72" />
            <rect x="82" y="132" width="66" height="8" rx="4" fill="#FFFFFF" opacity="0.72" />
            <rect x="82" y="150" width="76" height="8" rx="4" fill="#FFFFFF" opacity="0.72" />
            <circle cx="88" cy="184" r="6" fill="#B8E6E0" />
            <circle cx="104" cy="184" r="6" fill="#FFD166" />
          </g>
        </g>

        {/* Right tilted Gold balanced team card */}
        <g className="workspace-scene-card workspace-scene-card--right">
          <g transform="rotate(12 314 146)">
            <rect x="252" y="68" width="118" height="148" rx="18" fill="#F0A800" />
            <rect
              x="252"
              y="68"
              width="118"
              height="148"
              rx="18"
              fill="url(#halftone-dark)"
              opacity="0.22"
            />
            <rect x="270" y="92" width="48" height="12" rx="6" fill="#240A47" opacity="0.88" />
            <rect x="270" y="118" width="80" height="8" rx="4" fill="#FFFFFF" opacity="0.86" />
            <rect x="270" y="136" width="62" height="8" rx="4" fill="#FFFFFF" opacity="0.86" />
            <rect x="270" y="154" width="74" height="8" rx="4" fill="#FFFFFF" opacity="0.86" />
            <rect x="270" y="176" width="38" height="16" rx="8" fill="#351264" />
          </g>
        </g>

        {/* Center Deep-Plum Open Course Folder with Halftone Grain & Peeking Lilac Sheet */}
        <g className="workspace-scene-card workspace-scene-card--center">
          {/* Folder back tab */}
          <path
            d="M118 82C118 71 127 62 138 62H184C191 62 197 66 201 72L209 84C212 89 218 92 224 92H296C307 92 316 101 316 112V200C316 211 307 220 296 220H138C127 220 118 211 118 200V82Z"
            fill="#240A47"
          />

          {/* Crisp peeking roster sheet */}
          <g className="workspace-scene-sheet">
            <rect x="138" y="80" width="154" height="114" rx="12" fill="#EEDDFB" />
            <rect
              x="138"
              y="80"
              width="154"
              height="114"
              rx="12"
              fill="url(#halftone-plum)"
              opacity="0.16"
            />
            <rect x="156" y="100" width="64" height="8" rx="4" fill="#351264" opacity="0.72" />
            <rect x="156" y="118" width="112" height="7" rx="3.5" fill="#FFFFFF" />
            <rect x="156" y="133" width="94" height="7" rx="3.5" fill="#FFFFFF" />
          </g>

          {/* Front deep-plum folder pocket */}
          <path
            d="M112 126C112 117 119 110 128 110H304C313 110 320 117 320 126V202C320 214 310 224 298 224H134C122 224 112 214 112 202V126Z"
            fill="#351264"
          />
          <path
            d="M112 146H320V202C320 214 310 224 298 224H134C122 224 112 214 112 202V146Z"
            fill="url(#halftone-plum)"
            opacity="0.45"
          />
          {/* Subtle mint highlight pill + crisp mini emblem on folder face */}
          <rect x="134" y="182" width="54" height="18" rx="9" fill="#B8E6E0" />
          <rect x="196" y="182" width="38" height="18" rx="9" fill="#FFFFFF" opacity="0.22" />
          <circle cx="290" cy="191" r="9" fill="#F0A800" />
          <path
            d="M286.5 191L289.2 193.6L294 188.6"
            stroke="#240A47"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>

      {/* Living Borderless Velvety Mascots (calm staggered winks + cursor-tracking eyes) */}
      <VelvetMascot
        variant="violet"
        rootRef={(el) => {
          mascotRefs.current[0] = el;
        }}
        eyeRef={(el) => {
          eyeRefs.current[0] = el;
        }}
        className="absolute top-[11%] left-[18%] z-2 h-[42px] w-[50px] text-[10px] sm:top-[10%] sm:left-[19%] sm:h-[46px] sm:w-[56px] sm:text-[11px]"
      />

      <VelvetMascot
        variant="gold"
        darkEyes
        rootRef={(el) => {
          mascotRefs.current[1] = el;
        }}
        eyeRef={(el) => {
          eyeRefs.current[1] = el;
        }}
        className="absolute top-[10%] right-[16%] z-2 h-[38px] w-[46px] text-[9.5px] sm:top-[9%] sm:right-[17%] sm:h-[42px] sm:w-[52px] sm:text-[10.5px]"
      />

      <VelvetMascot
        variant="magenta"
        rootRef={(el) => {
          mascotRefs.current[2] = el;
        }}
        eyeRef={(el) => {
          eyeRefs.current[2] = el;
        }}
        className="absolute bottom-[4%] right-[20%] z-2 h-[34px] w-[42px] text-[8.5px] sm:bottom-[3%] sm:right-[21%] sm:h-[38px] sm:w-[46px] sm:text-[9.5px]"
      />
    </div>
  );
}
