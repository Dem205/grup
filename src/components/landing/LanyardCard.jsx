import { useEffect, useRef, useState } from 'react';

export default function LanyardCard({ student, index, slotRef }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isTilting, setIsTilting] = useState(false);

  const localSlotRef = useRef(null);
  const pendulumRef = useRef(null);
  const cardRef = useRef(null);
  const backFaceRef = useRef(null);

  const physicsRef = useRef({
    angle: student.restTilt,
    velocity: 0,
    rafId: null,
    tiltTimer: null,
    isHovered: false,
  });

  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const isTouchLike = () =>
    window.matchMedia('(hover: none), (pointer: coarse)').matches;

  const kickPendulum = (impulse) => {
    if (prefersReducedMotion()) return;
    const state = physicsRef.current;
    state.velocity += impulse;

    const tick = () => {
      const pendulum = pendulumRef.current;
      if (!pendulum) {
        state.rafId = null;
        return;
      }
      const force = (student.restTilt - state.angle) * 0.068;
      state.velocity = (state.velocity + force) * 0.875;
      state.angle += state.velocity;

      pendulum.style.transform = `rotate(${state.angle.toFixed(3)}deg)`;

      if (
        Math.abs(student.restTilt - state.angle) > 0.015 ||
        Math.abs(state.velocity) > 0.015
      ) {
        state.rafId = requestAnimationFrame(tick);
      } else {
        state.angle = student.restTilt;
        state.velocity = 0;
        pendulum.style.transform = `rotate(${student.restTilt}deg)`;
        state.rafId = null;
      }
    };

    if (!state.rafId) {
      state.rafId = requestAnimationFrame(tick);
    }
  };

  useEffect(() => {
    let settleTimer = null;
    if (!prefersReducedMotion()) {
      settleTimer = setTimeout(() => {
        kickPendulum((index % 2 === 0 ? 1 : -1) * 0.42);
      }, 280 + index * 110);
    }
    return () => {
      clearTimeout(settleTimer);
      clearTimeout(physicsRef.current.tiltTimer);
      if (physicsRef.current.rafId) {
        cancelAnimationFrame(physicsRef.current.rafId);
      }
    };
  }, [index, student.restTilt]);

  const applyFlipState = (flipped, entryDir = 1) => {
    setIsFlipped(flipped);
    kickPendulum(entryDir * (flipped ? 0.52 : -0.38));

    clearTimeout(physicsRef.current.tiltTimer);
    if (flipped && !prefersReducedMotion()) {
      physicsRef.current.tiltTimer = setTimeout(() => {
        if (physicsRef.current.isHovered) {
          setIsTilting(true);
        }
      }, 480);
    } else {
      setIsTilting(false);
      if (cardRef.current) {
        cardRef.current.style.setProperty('--tilt-x', '0deg');
        cardRef.current.style.setProperty('--tilt-z', '0deg');
      }
    }
  };

  const handlePointerEnter = (event) => {
    if (event.pointerType === 'touch' || isTouchLike()) return;
    physicsRef.current.isHovered = true;
    const rect = localSlotRef.current.getBoundingClientRect();
    const entrySide = event.clientX < rect.left + rect.width * 0.5 ? 1 : -1;
    applyFlipState(true, entrySide);
  };

  const handlePointerMove = (event) => {
    if (event.pointerType === 'touch' || !physicsRef.current.isHovered) return;
    const card = cardRef.current;
    const backFace = backFaceRef.current;
    if (!card || !backFace) return;

    const rect = card.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));

    backFace.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    backFace.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);

    if (isTilting && !prefersReducedMotion()) {
      const tiltX = (0.5 - py) * 7.5;
      const tiltZ = (px - 0.5) * 2.2;
      card.style.setProperty('--tilt-x', `${tiltX.toFixed(2)}deg`);
      card.style.setProperty('--tilt-z', `${tiltZ.toFixed(2)}deg`);
    }
  };

  const handlePointerLeave = (event) => {
    if (event.pointerType === 'touch' || isTouchLike()) return;
    physicsRef.current.isHovered = false;
    const rect = localSlotRef.current.getBoundingClientRect();
    const exitSide = event.clientX < rect.left + rect.width * 0.5 ? -1 : 1;
    applyFlipState(false, exitSide);
  };

  const handleClick = (event) => {
    if (!isTouchLike() && event.detail !== 0) return;
    applyFlipState(!isFlipped, 1);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      applyFlipState(!isFlipped, 1);
    }
  };

  const setCombinedRef = (node) => {
    localSlotRef.current = node;
    if (slotRef) slotRef(node);
  };

  return (
    <article
      ref={setCombinedRef}
      tabIndex={0}
      role="button"
      aria-label={`${student.name} — ${student.department}. Hover or press Enter to flip student card.`}
      aria-pressed={isFlipped}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      style={{
        '--wire-y': student.wireY,
        '--cord-len': student.cordLen,
        '--rest-tilt': `${student.restTilt}deg`,
        paddingTop: 'var(--wire-y, 24px)',
      }}
      className={`lanyard-slot group relative flex flex-col items-center cursor-pointer outline-none [-webkit-tap-highlight-color:transparent] ${
        isFlipped ? 'is-flipped' : ''
      } ${isTilting ? 'is-tilting' : ''}`}
    >
      <div
        ref={pendulumRef}
        className="lanyard-pendulum relative flex w-full flex-col items-center origin-[50%_0%] will-change-transform"
        style={{ transform: `rotate(${student.restTilt}deg)` }}
      >
        {/* Vertical Cord (hidden cleanly on <=860px mobile stack) */}
        <div
          className="lanyard-cord-line relative z-1 hidden min-[861px]:block w-[1.6px]"
          style={{ height: 'var(--cord-len, 64px)' }}
          aria-hidden="true"
        />

        {/* Metallic Clip Grommet */}
        <div
          className="lanyard-clip relative z-4 mt-0 min-[861px]:-mt-[3px] -mb-[7px] flex h-[16px] w-[22px] items-center justify-center rounded-t-[6px] rounded-b-[4px]"
          aria-hidden="true"
        />

        {/* 3D Card Perspective Stage */}
        <div className="badge-scene relative w-full aspect-[0.72]">
          <div ref={cardRef} className="badge-card relative h-full w-full">
            {/* FRONT FACE */}
            <div className="badge-face badge-face--front absolute inset-0 z-2 flex flex-col overflow-hidden rounded-[17px] lg:rounded-[20px] border border-ink-primary/6.5 p-[12px_12px_11px] lg:p-[15px_15px_14px]">
              <div
                className="badge-glare pointer-events-none absolute inset-0 z-5 opacity-0"
                aria-hidden="true"
              />
              <div className="mb-[10px] flex items-center justify-between pt-[2px] font-mono text-[0.6rem] font-medium tracking-[0.11em] uppercase text-ink-subtle">
                <span>{student.courseGroup}</span>
                <span>#{student.id}</span>
              </div>
              <div className="relative mb-[14px] w-full aspect-square overflow-hidden rounded-[14px] bg-subtle">
                <img
                  className="h-full w-full object-cover object-top transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  src={student.image}
                  alt={`3D clay portrait of ${student.name}`}
                  width="420"
                  height="420"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
              <div className="mb-auto">
                <h2 className="m-0 font-display text-[clamp(0.98rem,1.35vw,1.18rem)] font-semibold leading-[1.2] tracking-[-0.025em] text-ink-primary">
                  {student.name}
                </h2>
                <p className="mt-[3px] mb-0 text-[0.76rem] leading-[1.35] text-ink-muted">
                  {student.department}
                </p>
              </div>
              <div className="mt-[12px] flex items-center justify-between border-t border-ink-primary/7 pt-[10px]">
                <span className="font-mono text-[0.58rem] font-medium tracking-[0.12em] uppercase text-ink-secondary">
                  <span className="badge-cta-label--hover">HOVER TO FLIP</span>
                  <span className="badge-cta-label--tap">TAP TO FLIP</span>
                </span>
                <span
                  className="inline-flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full bg-ink-primary text-white transition-all duration-300 group-hover:scale-108 group-hover:bg-brand-plum"
                  aria-hidden="true"
                >
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M3.2 8.8L8.8 3.2M8.8 3.2H4.2M8.8 3.2V7.8"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </div>

            {/* BACK FACE (Iridescent Holographic Shimmer) */}
            <div
              ref={backFaceRef}
              className="badge-face badge-face--back absolute inset-0 flex flex-col overflow-hidden rounded-[17px] lg:rounded-[20px] border border-[#7c72d8]/24 p-[14px_12px_12px] lg:p-[16px_15px_14px] text-ink-primary"
            >
              <div
                className="badge-glare pointer-events-none absolute inset-0 z-5 opacity-0"
                aria-hidden="true"
              />
              <div className="relative z-2 flex h-full flex-col">
                <div className="mb-[12px] flex items-center justify-between font-mono text-[0.58rem] font-medium tracking-[0.12em] uppercase text-ink-primary/56">
                  <span>STUDENT / {student.id}</span>
                  <span
                    className="inline-flex h-[22px] w-[22px] items-center justify-center rounded-full border border-ink-primary/8 bg-white/65 text-ink-primary"
                    aria-hidden="true"
                  >
                    <svg width="11" height="11" viewBox="0 0 14 14" fill="none">
                      <path
                        d="M2.5 7A4.5 4.5 0 0 1 10.5 4.2M11.5 7A4.5 4.5 0 0 1 3.5 9.8"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                      <path
                        d="M9.8 2.2L10.7 4.4L8.4 4.7"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>

                <div className="mb-[10px] flex items-center gap-[10px]">
                  <img
                    className="h-[36px] w-[36px] shrink-0 rounded-full border-2 border-white/90 object-cover shadow-[0_3px_10px_rgba(53,18,100,0.14)]"
                    src={student.image}
                    alt=""
                    width="72"
                    height="72"
                  />
                  <div>
                    <p className="m-0 font-display text-[0.95rem] font-bold leading-[1.15] tracking-[-0.025em] text-ink-primary">
                      {student.name}
                    </p>
                    <span className="mt-[2px] inline-block text-[0.69rem] font-semibold text-brand-plum">
                      {student.role}
                    </span>
                  </div>
                </div>

                <p className="m-0 mb-[11px] text-[0.69rem] leading-[1.45] text-ink-primary/68">
                  {student.bio}
                </p>

                <span className="mb-[5px] font-mono text-[0.54rem] font-semibold tracking-[0.13em] uppercase text-ink-primary/48">
                  ASSIGNMENT DETAILS
                </span>
                <ul className="m-0 mb-auto list-none p-0">
                  <li className="flex items-center justify-between gap-2 border-t border-ink-primary/9 py-[5.5px] text-[0.69rem]">
                    <span className="text-ink-primary/56">Department</span>
                    <strong className="text-right font-semibold text-ink-primary">
                      {student.department}
                    </strong>
                  </li>
                  <li className="flex items-center justify-between gap-2 border-t border-ink-primary/9 py-[5.5px] text-[0.69rem]">
                    <span className="text-ink-primary/56">Skill Level</span>
                    <strong className="text-right font-semibold text-ink-primary">
                      {student.skill}
                    </strong>
                  </li>
                  <li className="flex items-center justify-between gap-2 border-t border-ink-primary/9 py-[5.5px] text-[0.69rem]">
                    <span className="text-ink-primary/56">Past Repeats</span>
                    <strong className="text-right font-semibold text-ink-primary">
                      {student.repeats}
                    </strong>
                  </li>
                </ul>

                <div className="mt-[10px] flex items-end justify-between gap-2">
                  <div className="flex flex-col gap-[2px]">
                    <span className="font-mono text-[0.52rem] tracking-[0.12em] uppercase text-ink-primary/48">
                      MATRIC NO.
                    </span>
                    <span className="font-mono text-[0.66rem] font-medium text-ink-primary">
                      {student.matric}
                    </span>
                  </div>

                  <div className="flex shrink-0 flex-col items-center gap-[2px]" aria-hidden="true">
                    <svg
                      viewBox="0 0 25 25"
                      fill="#141418"
                      className="h-[38px] w-[38px] rounded-[5px] bg-white/78 p-[3px]"
                    >
                      <path d="M1 1h7v7H1zM2 2v5h5V2zM3.5 3.5h2v2h-2zM17 1h7v7h-7zM18 2v5h5V2zM19.5 3.5h2v2h-2zM1 17h7v7H1zM2 18v5h5v-5zM3.5 19.5h2v2h-2z" />
                      {student.qrRects.map((r, idx) => (
                        <rect key={idx} x={r.x} y={r.y} width={r.w} height={r.h} />
                      ))}
                    </svg>
                    <span className="font-mono text-[0.46rem] tracking-[0.12em] uppercase text-ink-primary/56">
                      GRÜP ID
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
