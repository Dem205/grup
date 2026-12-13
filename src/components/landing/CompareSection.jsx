import { Link } from 'react-router-dom';
import BrandWordmark from '../common/BrandWordmark';
import { COMPARE_ROWS } from '../../data/landingData';

export default function CompareSection() {
  return (
    <section
      id="why-grup"
      aria-labelledby="compare-heading"
      className="compare-section relative overflow-clip bg-surface-mint pt-[clamp(5rem,9vw,8.5rem)] pb-[clamp(5.5rem,9vw,8.5rem)]"
    >
      {/* Parallax Depth Backdrop Orbs */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div
          className="compare-orb compare-orb--1 absolute -top-[140px] -right-[120px] h-[520px] w-[520px] rounded-full will-change-transform"
          data-parallax-speed="0.18"
        />
        <div
          className="compare-orb compare-orb--2 absolute -bottom-[120px] -left-[100px] h-[440px] w-[440px] rounded-full will-change-transform"
          data-parallax-speed="-0.14"
        />
      </div>

      <div className="mx-auto w-full max-w-[1280px] px-[clamp(1.25rem,4vw,3.5rem)]">
        <div className="relative z-2 mx-auto max-w-[1080px]">
          <div
            className="mb-[clamp(3rem,6vw,4.75rem)] text-center"
            data-parallax-header=""
          >
            <p className="mb-[0.85rem] inline-flex items-center gap-2 font-mono text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-[#111618]/62">
              <span
                className="h-[6px] w-[6px] shrink-0 rounded-full bg-brand-plum"
                aria-hidden="true"
              />
              <span>PROBLEM &amp; SOLUTION</span>
            </p>
            <h2
              id="compare-heading"
              className="m-0 font-poster text-[clamp(2.8rem,6.2vw,5.2rem)] font-black leading-[0.94] tracking-[-0.015em] uppercase text-[#131618]"
            >
              GROUPING WITHOUT THE CHAOS
            </h2>
          </div>

          <div
            className="flex flex-col gap-1"
            role="table"
            aria-label="Comparison between Grüp and manual grouping"
          >
            {/* Column Headers (hidden on compact mobile stacked cards) */}
            <div
              className="mb-[0.4rem] hidden grid-cols-[1.02fr_1.15fr_1.15fr] items-center gap-6 border-b border-[#131618]/8 px-5 pt-4 pb-[1.45rem] min-[861px]:grid"
              role="row"
            >
              <div role="columnheader">
                <span className="sr-only">Category</span>
              </div>
              <div
                role="columnheader"
                className="inline-flex items-center"
                aria-label="Grüp"
              >
                <BrandWordmark variant="compare" />
              </div>
              <div
                role="columnheader"
                className="font-display text-[1.08rem] font-bold tracking-[-0.02em] text-[#131618]"
              >
                Manual grouping
              </div>
            </div>

            {/* 8 Problem/Solution Comparison Rows */}
            {COMPARE_ROWS.map((row) => (
              <div
                key={row.label}
                role="row"
                className="compare-row--item mb-[0.6rem] grid grid-cols-1 items-center gap-[0.65rem] rounded-[16px] bg-white/42 p-[1.15rem] transition-all duration-250 min-[861px]:mb-0 min-[861px]:grid-cols-[1.02fr_1.15fr_1.15fr] min-[861px]:gap-6 min-[861px]:bg-transparent min-[861px]:px-5 min-[861px]:py-[1.05rem] min-[861px]:hover:translate-x-1 min-[861px]:hover:bg-white/42"
              >
                <div
                  className="font-display text-[0.96rem] font-bold tracking-[-0.015em] text-[#131618]"
                  role="rowheader"
                >
                  {row.label}
                </div>

                <div
                  className="flex items-center gap-[0.85rem] text-[0.95rem] font-medium leading-[1.4] text-[#131618]"
                  role="cell"
                >
                  <span
                    className="compare-badge--check inline-flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[5px] bg-[#131618] text-white"
                    aria-hidden="true"
                  >
                    <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                      <path
                        d="M2.5 7.4L5.6 10.4L11.5 3.8"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>{row.grup}</span>
                </div>

                <div
                  className="flex items-center gap-[0.85rem] text-[0.88rem] leading-[1.4] text-[#131618]/64 min-[861px]:text-[0.95rem]"
                  role="cell"
                >
                  <span
                    className="inline-flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[5px] bg-white/60 text-[#131618]/65"
                    aria-hidden="true"
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M2.5 6H9.5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  <span>{row.manual}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA Banner */}
          <div className="mt-[clamp(2.5rem,5vw,3.75rem)] flex flex-wrap items-center justify-between gap-5 rounded-[20px] border border-[#131618]/8 bg-white/56 px-7 py-[1.4rem] backdrop-blur-[8px]">
            <p className="m-0 font-display text-[1.02rem] font-semibold text-[#131618]">
              Ready to divide your next class in seconds?
              <span className="mt-[2px] block font-body text-[0.88rem] font-normal text-[#131618]/68">
                No sign-up required. Works directly in your browser.
              </span>
            </p>
            <Link
              to="/app"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink-primary px-5 py-[0.68rem] font-display text-[0.9rem] font-semibold tracking-[-0.015em] text-white border border-transparent transition-all duration-250 hover:-translate-y-px hover:bg-brand-plum hover:shadow-[0_10px_22px_-10px_rgba(53,18,100,0.55)]"
            >
              <span>Open Grüp Workspace</span>
              <span
                className="inline-flex transition-transform duration-250 group-hover:translate-x-[3px]"
                aria-hidden="true"
              >
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
