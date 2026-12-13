import { TESTIMONIALS } from '../../data/landingData';

const VARIANT_CLASSES = {
  plum: 'bg-[linear-gradient(145deg,#351264_0%,#240a47_100%)] text-white border-transparent hover:shadow-[0_24px_48px_-20px_rgba(53,18,100,0.55)]',
  lavender: 'bg-brand-lavender-tint border-[#7c72d8]/18 hover:shadow-soft hover:border-ink-primary/14',
  snow: 'bg-card border-ink-primary/8 hover:shadow-soft hover:border-ink-primary/14',
  cream: 'bg-surface-cream border-[#e69d00]/16 hover:shadow-soft hover:border-ink-primary/14',
  mint: 'bg-surface-mint-soft border-[#38b892]/18 hover:shadow-soft hover:border-ink-primary/14',
  white: 'bg-white border-ink-primary/8 hover:shadow-soft hover:border-ink-primary/14',
};

export default function TestimonialsSection() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-page py-[clamp(5rem,9vw,8.5rem)]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(1.25rem,4vw,3.5rem)]">
        <div className="mb-[clamp(2.5rem,5vw,3.75rem)] flex flex-col items-start justify-between gap-8 min-[581px]:flex-row min-[581px]:items-end">
          <div>
            <p className="mb-[0.85rem] inline-flex items-center gap-[0.55rem] font-mono text-[0.68rem] font-medium tracking-[0.14em] uppercase text-ink-subtle">
              <span
                className="h-[6px] w-[6px] shrink-0 rounded-full bg-brand-lavender"
                aria-hidden="true"
              />
              <span>CAMPUS VOICES</span>
            </p>
            <h2
              id="reviews-heading"
              className="m-0 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.04em] text-ink-primary"
            >
              Loved by lecturers &amp; course reps.
            </h2>
          </div>
          <p className="m-0 mt-[0.6rem] max-w-[460px] text-[1rem] text-ink-secondary">
            From 30-person seminars to 500-student faculty lectures, here is how
            campus teams use Grüp every semester.
          </p>
        </div>

        {/* 12-Column Asymmetric Bento Grid (Compact Layout + 7 Photographic Avatars) */}
        <div className="bento-grid grid grid-cols-12 gap-5">
          {TESTIMONIALS.map((item) => {
            const isPlum = item.variant === 'plum';
            return (
              <article
                key={item.id}
                className={`bento-card relative flex flex-col justify-between gap-6 rounded-[26px] border p-[clamp(1.5rem,2.8vw,2.15rem)] transition-all duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 ${item.spanClass} ${VARIANT_CLASSES[item.variant]}`}
              >
                {item.stat && (
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <span className="font-display text-[clamp(2.1rem,3.2vw,2.85rem)] font-extrabold leading-none tracking-[-0.045em] text-brand-plum">
                      {item.stat.number}
                    </span>
                    <div
                      className="inline-flex items-center gap-[0.35rem]"
                      aria-label={item.stat.ariaLabel}
                    >
                      {item.stat.pills.map((pill, idx) => (
                        <span
                          key={idx}
                          className="rounded-full bg-brand-plum/10 px-[0.55rem] py-[0.22rem] font-mono text-[0.7rem] font-semibold text-brand-plum"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {item.showQuoteMark ? (
                  <div>
                    <div
                      className="mb-[0.65rem] font-display text-[2.5rem] font-extrabold leading-[0.7] text-brand-lavender opacity-70"
                      aria-hidden="true"
                    >
                      “
                    </div>
                    <blockquote className="m-0 font-display text-[clamp(1.18rem,1.75vw,1.45rem)] font-medium leading-[1.5] tracking-[-0.018em] text-white">
                      {item.quote}
                    </blockquote>
                  </div>
                ) : (
                  <blockquote className="m-0 font-display text-[clamp(1.02rem,1.35vw,1.18rem)] font-medium leading-[1.5] tracking-[-0.018em] text-ink-primary">
                    {item.quote}
                  </blockquote>
                )}

                <div className="flex items-center gap-[0.85rem]">
                  <img
                    className={`h-[44px] w-[44px] shrink-0 rounded-full object-cover object-[center_20%] border-2 bg-subtle shadow-[0_4px_12px_-4px_rgba(17,17,22,0.22)] ${
                      isPlum ? 'border-white/35' : 'border-white/85'
                    }`}
                    src={item.avatar}
                    alt={item.author}
                    width="88"
                    height="88"
                    loading="lazy"
                    decoding="async"
                  />
                  <div>
                    <span className="block font-display text-[0.92rem] font-bold leading-[1.25]">
                      {item.author}
                    </span>
                    <span
                      className={`mt-[2px] block text-[0.8rem] ${
                        isPlum ? 'text-white/70' : 'text-ink-muted'
                      }`}
                    >
                      {item.role}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
