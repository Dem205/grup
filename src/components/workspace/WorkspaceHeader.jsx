import { Link } from 'react-router-dom';
import ArrowLeft from 'reicon-react/icons/ArrowLeft';
import Bolt from 'reicon-react/icons/Bolt';
import Download from 'reicon-react/icons/Download';
import Upload from 'reicon-react/icons/Upload';
import FolderOpen from 'reicon-react/icons/FolderOpen';
import BrandWordmark from '../common/BrandWordmark';
import { getAccentMeta } from '../../lib/storage';

export default function WorkspaceHeader({
  activeCourse,
  isQuickMode,
  onBackToDashboard,
  onSaveQuickAsCourse,
  onExportBackup,
  onTriggerRestore,
  courseCount = 0,
}) {
  const accent = activeCourse ? getAccentMeta(activeCourse.accent) : null;

  return (
    <header className="sticky top-0 z-40 border-b border-ink-primary/8 bg-white/92 backdrop-blur-[14px]">
      <div className="mx-auto flex h-[68px] w-full max-w-[1280px] items-center justify-between gap-4 px-[clamp(1rem,3vw,2.25rem)]">
        {/* Left: Wordmark + optional Course / Quick Group Breadcrumb */}
        <div className="flex min-w-0 items-center gap-3">
          <Link
            to="/"
            title="Back to landing page"
            aria-label="Grüp landing page"
            className="inline-flex shrink-0 items-center select-none transition-opacity duration-200 hover:opacity-75"
          >
            <BrandWordmark variant="nav" className="h-[25px] w-auto" />
          </Link>

          <span className="h-5 w-px shrink-0 bg-ink-primary/12" aria-hidden="true" />

          {activeCourse ? (
            <div className="flex min-w-0 items-center gap-2.5">
              <button
                type="button"
                onClick={onBackToDashboard}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-subtle px-2.5 py-1.5 font-display text-[0.78rem] font-semibold text-ink-secondary transition-colors duration-200 hover:bg-ink-primary/8 hover:text-ink-primary"
              >
                <ArrowLeft size={14} weight="Outline" aria-hidden="true" />
                <span className="hidden sm:inline">Courses</span>
              </button>

              <span className="hidden text-ink-subtle sm:inline" aria-hidden="true">
                /
              </span>

              <div className="flex min-w-0 items-center gap-2">
                {isQuickMode ? (
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#fff7e2] text-[#b47b00]">
                    <Bolt size={14} weight="Filled" aria-hidden="true" />
                  </span>
                ) : (
                  <span
                    className={`h-2.5 w-2.5 shrink-0 rounded-full ${accent.bg}`}
                    aria-hidden="true"
                  />
                )}
                <span className="truncate font-display text-[0.94rem] font-bold tracking-[-0.02em] text-ink-primary">
                  {activeCourse.name}
                </span>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <span className="font-mono text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-ink-muted">
                Workspace
              </span>
              {courseCount > 0 && (
                <span className="hidden rounded-full bg-brand-lavender-tint px-2 py-0.5 font-mono text-[0.68rem] font-semibold text-brand-plum sm:inline-flex">
                  {courseCount}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Right: Context Actions */}
        <div className="flex shrink-0 items-center gap-2">
          {activeCourse ? (
            isQuickMode ? (
              <button
                type="button"
                onClick={onSaveQuickAsCourse}
                className="inline-flex items-center gap-1.5 rounded-full bg-brand-plum px-3.5 py-2 font-display text-[0.82rem] font-semibold text-white transition-colors duration-200 hover:bg-brand-plum-deep"
              >
                <FolderOpen size={15} weight="Outline" aria-hidden="true" />
                <span>Save as Course</span>
              </button>
            ) : (
              <span className="hidden items-center gap-1.5 rounded-full bg-subtle px-3 py-1.5 font-mono text-[0.68rem] font-medium text-ink-secondary sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-emerald" aria-hidden="true" />
                <span>Saved locally</span>
              </span>
            )
          ) : (
            <>
              <button
                type="button"
                onClick={onTriggerRestore}
                title="Restore courses from a JSON backup"
                aria-label="Restore backup"
                className="inline-flex items-center gap-1.5 rounded-full border border-ink-primary/10 bg-white px-3 py-2 font-display text-[0.8rem] font-semibold text-ink-secondary transition-colors duration-200 hover:border-ink-primary/20 hover:bg-subtle hover:text-ink-primary"
              >
                <Upload size={15} weight="Outline" aria-hidden="true" />
                <span className="hidden sm:inline">Restore</span>
              </button>
              <button
                type="button"
                onClick={onExportBackup}
                disabled={courseCount === 0}
                title={courseCount === 0 ? 'Create a course first to export a backup' : 'Download all courses as a JSON backup'}
                aria-label="Export backup"
                className="inline-flex items-center gap-1.5 rounded-full border border-ink-primary/10 bg-white px-3 py-2 font-display text-[0.8rem] font-semibold text-ink-secondary transition-colors duration-200 hover:border-ink-primary/20 hover:bg-subtle hover:text-ink-primary disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Download size={15} weight="Outline" aria-hidden="true" />
                <span className="hidden sm:inline">Backup</span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
