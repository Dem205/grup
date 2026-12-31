import { Link } from 'react-router-dom';

export default function WorkspacePage() {
  return (
    <main className="workspace-stub-bg grid min-h-svh place-items-center p-8">
      <div className="max-w-[520px] rounded-[26px] border border-ink-primary/8 bg-white px-10 py-12 text-center shadow-card">
        <span className="mb-5 inline-block rounded-full bg-brand-lavender-tint px-3 py-[0.35rem] font-mono text-[0.7rem] tracking-[0.14em] uppercase text-brand-plum">
          Phase 2 Ready
        </span>
        <h1 className="m-0 mb-3 font-display text-[2rem] font-bold tracking-[-0.035em] text-ink-primary">
          Grüp Workspace
        </h1>
        <p className="m-0 mb-8 text-ink-secondary">
          Course dashboard, Excel/CSV column mapping, balanced grouping, role
          assignment, repeat prevention, and exports will live right here soon as I have the time to push. Until then, please be patient. 😭🙏🏽
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-ink-primary px-5 py-[0.68rem] font-display text-[0.9rem] font-semibold tracking-[-0.015em] text-white transition-all duration-250 hover:-translate-y-px hover:bg-brand-plum hover:shadow-[0_10px_22px_-10px_rgba(53,18,100,0.55)]"
        >
          <span>← Back to Landing Page</span>
        </Link>
      </div>
    </main>
  );
}
