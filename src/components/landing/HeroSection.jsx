import { useEffect, useRef, useState } from 'react';
import { HERO_STUDENTS } from '../../data/landingData';
import LanyardCard from './LanyardCard';

export default function HeroSection() {
  const stageRef = useRef(null);
  const slotRefs = useRef([]);
  const [wireData, setWireData] = useState({
    width: 1200,
    path: 'M 24 16 Q 600 56 1176 16',
    knots: [],
  });

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const updateWire = () => {
      if (window.innerWidth <= 860) return;
      const stageRect = stage.getBoundingClientRect();
      const W = stageRect.width;
      if (W <= 0) return;

      const x0 = Math.max(12, W * 0.025);
      const x2 = Math.min(W - 12, W * 0.975);
      const x1 = W * 0.5;
      const yEdge = 12;
      const yCtrl = 58;

      const path = `M ${x0.toFixed(1)} ${yEdge} Q ${x1.toFixed(1)} ${yCtrl} ${x2.toFixed(1)} ${yEdge}`;
      const knots = [];

      slotRefs.current.forEach((slot) => {
        if (!slot) return;
        const slotRect = slot.getBoundingClientRect();
        const centerX = slotRect.left - stageRect.left + slotRect.width * 0.5;
        const t = Math.max(0, Math.min(1, (centerX - x0) / (x2 - x0)));
        const oneMinusT = 1 - t;
        const wireY =
          oneMinusT * oneMinusT * yEdge +
          2 * oneMinusT * t * yCtrl +
          t * t * yEdge;

        const offsetTop = Math.max(0, wireY - 12);
        slot.style.setProperty('--wire-y', `${offsetTop.toFixed(1)}px`);
        knots.push({ cx: Number(centerX.toFixed(1)), cy: Number(wireY.toFixed(1)) });
      });

      setWireData({ width: Number(W.toFixed(1)), path, knots });
    };

    updateWire();

    let rafId = null;
    const scheduleUpdate = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateWire);
    };

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(scheduleUpdate);
      ro.observe(stage);
      return () => {
        cancelAnimationFrame(rafId);
        ro.disconnect();
      };
    }

    window.addEventListener('resize', scheduleUpdate, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  return (
    <section
      className="hero hero-bg relative flex min-h-[calc(100svh-76px)] flex-col justify-between pt-[clamp(1.5rem,3vw,2.75rem)] pb-[clamp(1.75rem,3vw,2.5rem)]"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(1.25rem,4vw,3.5rem)]">
        {/* Top Studio Editorial Header */}
        <div className="flex flex-col items-start justify-between gap-4 min-[861px]:flex-row min-[861px]:items-end min-[861px]:gap-8">
          <div className="hero__headline-group max-w-[680px]">
            <p className="mb-[0.85rem] inline-flex items-center gap-[0.55rem] font-mono text-[0.68rem] font-medium tracking-[0.14em] uppercase text-ink-subtle">
              <span
                className="h-[6px] w-[6px] shrink-0 rounded-full bg-brand-lavender"
                aria-hidden="true"
              />
              <span>FAIR TEAM ALLOCATION</span>
            </p>
            <h1
              id="hero-heading"
              className="m-0 font-display text-[clamp(2.45rem,4.7vw,4.35rem)] font-medium leading-[1.06] tracking-[-0.042em] text-ink-primary"
            >
              Group exercises
              <span className="block text-brand-lavender">just got easier.</span>
            </h1>
          </div>

          <div className="hero__aside max-w-[440px] pb-[0.35rem] min-[861px]:max-w-[286px]">
            <p className="m-0 mb-[0.9rem] text-[0.875rem] leading-[1.58] text-ink-muted">
              Different skills, balanced teams. Divide 43 or 500 students into
              fair, repeat-free groups in seconds without spreadsheets or
              arguments.
            </p>
            <div className="inline-flex items-center gap-2 font-mono text-[0.67rem] font-medium tracking-[0.13em] uppercase text-ink-subtle">
              <span
                className="h-[6px] w-[6px] shrink-0 rounded-full bg-accent-emerald"
                aria-hidden="true"
              />
              <span>04 STUDENTS, ONE BALANCED GROUP</span>
            </div>
          </div>
        </div>

        {/* Curved Catenary Wire + 4 Interactive Hanging Student Cards */}
        <div
          ref={stageRef}
          id="lanyard-stage"
          className="relative mx-auto mt-[clamp(1.4rem,3.2vw,2.5rem)] mb-[clamp(1.5rem,3vw,2.25rem)] w-full max-w-[1180px] pt-[12px]"
        >
          <svg
            id="lanyard-wire-svg"
            className="pointer-events-none absolute top-0 left-0 z-3 hidden h-[86px] w-full overflow-visible min-[861px]:block"
            viewBox={`0 0 ${wireData.width} 86`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d={wireData.path}
              fill="none"
              stroke="#c7c7d1"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            {wireData.knots.map((k, idx) => (
              <circle
                key={idx}
                cx={k.cx}
                cy={k.cy}
                r="3.6"
                fill="#bcbcc8"
                stroke="#ffffff"
                strokeWidth="1.5"
              />
            ))}
          </svg>

          <div
            id="lanyard-grid"
            className="relative z-2 mx-auto grid max-w-[300px] grid-cols-1 items-start gap-x-[1.15rem] gap-y-6 min-[581px]:max-w-none min-[581px]:grid-cols-2 min-[861px]:grid-cols-4 min-[861px]:gap-[1.15rem] lg:gap-[clamp(1rem,2.3vw,2.1rem)] lg:px-[clamp(0.25rem,2vw,1.5rem)]"
          >
            {HERO_STUDENTS.map((student, index) => (
              <LanyardCard
                key={student.id}
                student={student}
                index={index}
                slotRef={(el) => {
                  slotRefs.current[index] = el;
                }}
              />
            ))}
          </div>
        </div>

        {/* Whisper-Quiet Studio Caption Bar */}
        <div className="flex flex-col items-start justify-between gap-[0.4rem] pt-2 font-mono text-[0.66rem] font-medium tracking-[0.14em] uppercase text-ink-subtle min-[581px]:flex-row min-[581px]:items-center">
          <span>FAIR TEAMS, ZERO ARGUMENTS.</span>
          <span>HOVER TO FLIP &amp; SHIMMER · TAP ON MOBILE</span>
        </div>
      </div>
    </section>
  );
}
