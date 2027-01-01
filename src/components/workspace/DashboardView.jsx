import { useMemo, useState } from 'react';
import Add from 'reicon-react/icons/Add';
import ArrowRight from 'reicon-react/icons/ArrowRight';
import Bolt from 'reicon-react/icons/Bolt';
import Clock from 'reicon-react/icons/Clock';
import Copy from 'reicon-react/icons/Copy';
import Edit from 'reicon-react/icons/Edit';
import FolderOpen from 'reicon-react/icons/FolderOpen';
import History from 'reicon-react/icons/History';
import Search from 'reicon-react/icons/Search';
import Trash from 'reicon-react/icons/Trash';
import Users from 'reicon-react/icons/Users';
import { formatRelativeTime, getAccentMeta } from '../../lib/storage';

export default function DashboardView({
  courses,
  onCreateCourse,
  onOpenCourse,
  onOpenQuickGroup,
  onEditCourse,
  onDuplicateCourse,
  onDeleteCourse,
  onTriggerRestore,
}) {
  const [query, setQuery] = useState('');

  const totals = useMemo(() => {
    const students = courses.reduce((sum, c) => sum + (c.roster?.length || 0), 0);
    const sessions = courses.reduce((sum, c) => sum + (c.sessions?.length || 0), 0);
    return { courses: courses.length, students, sessions };
  }, [courses]);

  const filteredCourses = useMemo(() => {
    const sorted = [...courses].sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
    const q = query.trim().toLowerCase();
    if (!q) return sorted;
    return sorted.filter(
      (course) =>
        course.name.toLowerCase().includes(q) ||
        (course.subtitle || '').toLowerCase().includes(q)
    );
  }, [courses, query]);

  return (
    <main className="mx-auto w-full max-w-[1280px] px-[clamp(1rem,3vw,2.25rem)] pt-10 pb-20">
      {/* Studio Top Row */}
      <section className="mb-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="m-0 mb-2 inline-flex items-center gap-2 font-mono text-[0.68rem] font-semibold tracking-[0.14em] uppercase text-ink-muted">
            <span className="h-[6px] w-[6px] rounded-full bg-brand-plum" aria-hidden="true" />
            <span>Grüp Studio</span>
          </p>
          <h1 className="m-0 font-display text-[clamp(1.85rem,3.4vw,2.65rem)] font-bold leading-[1.08] tracking-[-0.04em] text-ink-primary">
            {courses.length === 0 ? 'Start your first split.' : 'Your courses.'}
          </h1>
          <p className="m-0 mt-2 max-w-[540px] text-[0.95rem] text-ink-secondary">
            {courses.length === 0
              ? 'Save courses to reuse class lists and prevent repeat pairings, or jump straight into Quick Group for a one-off split.'
              : 'Pick a course to manage rosters, generate balanced teams, and track past group history.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenQuickGroup}
            className="group inline-flex items-center gap-2 rounded-full border border-ink-primary/10 bg-white px-4 py-2.5 font-display text-[0.88rem] font-semibold text-ink-primary shadow-[0_6px_18px_-10px_rgba(17,17,22,0.16)] transition-colors duration-200 hover:border-[#f0a800]/50 hover:bg-[#fff7e2]"
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#fff7e2] text-[#b47b00]">
              <Bolt size={13} weight="Filled" aria-hidden="true" />
            </span>
            <span>Quick Group</span>
          </button>

          <button
            type="button"
            onClick={onCreateCourse}
            className="inline-flex items-center gap-2 rounded-full bg-brand-plum px-5 py-2.5 font-display text-[0.88rem] font-semibold text-white shadow-[0_10px_22px_-10px_rgba(53,18,100,0.45)] transition-colors duration-200 hover:bg-brand-plum-deep"
          >
            <Add size={16} weight="Outline" aria-hidden="true" />
            <span>New Course</span>
          </button>
        </div>
      </section>

      {courses.length === 0 ? (
        /* Crisp Empty State (zero unsolicited demo data) */
        <section className="grid grid-cols-1 gap-5 md:grid-cols-[1.2fr_1fr]">
          <button
            type="button"
            onClick={onCreateCourse}
            className="group flex flex-col justify-between rounded-[26px] bg-brand-plum p-7 text-left text-white shadow-[0_20px_44px_-22px_rgba(53,18,100,0.55)] transition-colors duration-200 hover:bg-brand-plum-deep sm:p-9"
          >
            <div>
              <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-[16px] bg-white/14 text-white">
                <FolderOpen size={24} weight="Outline" aria-hidden="true" />
              </span>
              <h2 className="m-0 font-display text-[1.5rem] font-bold tracking-[-0.03em]">
                Create a Course
              </h2>
              <p className="m-0 mt-2 max-w-[420px] text-[0.94rem] leading-[1.6] text-[#e7d9f7]">
                Best for weekly labs, seminars, and project modules. Reuse your
                attendance list across sessions and let Grüp prevent repeat
                pairings automatically.
              </p>
            </div>
            <div className="mt-8 inline-flex items-center gap-2 font-display text-[0.9rem] font-semibold text-[#ffd166]">
              <span>Create first course</span>
              <ArrowRight
                size={16}
                weight="Outline"
                className="transition-transform duration-200 group-hover:translate-x-[3px]"
                aria-hidden="true"
              />
            </div>
          </button>

          <div className="flex flex-col gap-5">
            <button
              type="button"
              onClick={onOpenQuickGroup}
              className="group flex flex-1 flex-col justify-between rounded-[26px] border border-ink-primary/8 bg-white p-7 text-left shadow-soft transition-colors duration-200 hover:border-[#f0a800]/55 hover:bg-[#fffaf0]"
            >
              <div>
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-[15px] bg-[#fff7e2] text-[#c08300]">
                  <Bolt size={22} weight="Filled" aria-hidden="true" />
                </span>
                <h2 className="m-0 font-display text-[1.28rem] font-bold tracking-[-0.025em] text-ink-primary">
                  Quick Group
                </h2>
                <p className="m-0 mt-1.5 text-[0.9rem] leading-[1.58] text-ink-secondary">
                  Need teams in seconds? Open a scratch session now and save it
                  as a course later only if you want to keep history.
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 font-display text-[0.88rem] font-semibold text-ink-primary">
                <span>Open Quick Group</span>
                <ArrowRight
                  size={15}
                  weight="Outline"
                  className="transition-transform duration-200 group-hover:translate-x-[3px]"
                  aria-hidden="true"
                />
              </div>
            </button>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[20px] border border-ink-primary/8 bg-white px-5 py-4 text-[0.84rem] text-ink-secondary">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent-emerald" aria-hidden="true" />
                <span>Stored locally in this browser</span>
              </div>
              <button
                type="button"
                onClick={onTriggerRestore}
                className="font-display text-[0.82rem] font-semibold text-brand-plum transition-colors hover:text-ink-primary"
              >
                Restore backup
              </button>
            </div>
          </div>
        </section>
      ) : (
        <>
          {/* Compact Metrics + Search Bar */}
          <section className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 font-mono text-[0.74rem] font-medium text-ink-secondary border border-ink-primary/8">
                <FolderOpen size={14} weight="Outline" className="text-brand-plum" aria-hidden="true" />
                <strong className="font-semibold text-ink-primary">{totals.courses}</strong>
                <span>{totals.courses === 1 ? 'course' : 'courses'}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 font-mono text-[0.74rem] font-medium text-ink-secondary border border-ink-primary/8">
                <Users size={14} weight="Outline" className="text-[#1e6bf1]" aria-hidden="true" />
                <strong className="font-semibold text-ink-primary">{totals.students}</strong>
                <span>{totals.students === 1 ? 'student' : 'students'}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 font-mono text-[0.74rem] font-medium text-ink-secondary border border-ink-primary/8">
                <History size={14} weight="Outline" className="text-[#b30e4b]" aria-hidden="true" />
                <strong className="font-semibold text-ink-primary">{totals.sessions}</strong>
                <span>{totals.sessions === 1 ? 'session' : 'sessions'}</span>
              </span>
            </div>

            {courses.length >= 3 && (
              <div className="relative w-full sm:w-[260px]">
                <Search
                  size={15}
                  weight="Outline"
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink-muted"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Filter courses..."
                  aria-label="Filter courses"
                  className="w-full rounded-full border border-ink-primary/10 bg-white py-2 pr-4 pl-9 text-[0.86rem] text-ink-primary placeholder:text-ink-subtle transition-colors focus:border-brand-plum"
                />
              </div>
            )}
          </section>

          {/* Saved Courses Grid */}
          {filteredCourses.length === 0 ? (
            <div className="rounded-[24px] border border-ink-primary/8 bg-white px-6 py-12 text-center">
              <p className="m-0 font-display text-[1.05rem] font-semibold text-ink-primary">
                No courses match &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-3 font-display text-[0.86rem] font-semibold text-brand-plum transition-colors hover:text-ink-primary"
              >
                Clear search
              </button>
            </div>
          ) : (
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCourses.map((course) => {
                const accent = getAccentMeta(course.accent);
                const studentCount = course.roster?.length || 0;
                const sessionCount = course.sessions?.length || 0;

                return (
                  <article
                    key={course.id}
                    className="group relative flex flex-col justify-between rounded-[24px] border border-ink-primary/8 bg-white p-6 shadow-[0_8px_24px_-16px_rgba(17,17,22,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:border-ink-primary/16 hover:shadow-[0_18px_36px_-20px_rgba(53,18,100,0.22)]"
                  >
                    <div>
                      {/* Card Header: Accent Dot + Quick Actions */}
                      <div className="mb-5 flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.08em] ${accent.soft} ${accent.text}`}
                        >
                          <span className={`h-2 w-2 rounded-full ${accent.bg}`} aria-hidden="true" />
                          <span>Course</span>
                        </span>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation();
                              onEditCourse(course);
                            }}
                            title="Rename or edit course"
                            aria-label={`Edit ${course.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-subtle hover:text-ink-primary"
                          >
                            <Edit size={15} weight="Outline" />
                          </button>
                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation();
                              onDuplicateCourse(course);
                            }}
                            title="Duplicate course roster"
                            aria-label={`Duplicate ${course.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-subtle hover:text-ink-primary"
                          >
                            <Copy size={15} weight="Outline" />
                          </button>
                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation();
                              onDeleteCourse(course);
                            }}
                            title="Delete course"
                            aria-label={`Delete ${course.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-[#fdeef4] hover:text-accent-rose"
                          >
                            <Trash size={15} weight="Outline" />
                          </button>
                        </div>
                      </div>

                      {/* Clickable Body Area */}
                      <button
                        type="button"
                        onClick={() => onOpenCourse(course.id)}
                        className="block w-full text-left"
                      >
                        <h2 className="m-0 font-display text-[1.32rem] font-bold tracking-[-0.03em] text-ink-primary transition-colors group-hover:text-brand-plum">
                          {course.name}
                        </h2>
                        <p className="m-0 mt-1 min-h-[1.35rem] line-clamp-1 text-[0.88rem] text-ink-secondary">
                          {course.subtitle || 'Ready for rosters and group sessions'}
                        </p>
                      </button>
                    </div>

                    {/* Footer Stats + Open Trigger */}
                    <button
                      type="button"
                      onClick={() => onOpenCourse(course.id)}
                      className="mt-6 flex w-full items-center justify-between border-t border-ink-primary/8 pt-4 text-left"
                    >
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.72rem] text-ink-muted">
                        <span className="inline-flex items-center gap-1">
                          <Users size={13} weight="Outline" aria-hidden="true" />
                          <span>
                            {studentCount} {studentCount === 1 ? 'student' : 'students'}
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock size={13} weight="Outline" aria-hidden="true" />
                          <span>{formatRelativeTime(course.updatedAt)}</span>
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 font-display text-[0.82rem] font-semibold text-brand-plum">
                        <span>{sessionCount > 0 ? `${sessionCount} saved` : 'Open'}</span>
                        <ArrowRight
                          size={14}
                          weight="Outline"
                          className="transition-transform duration-200 group-hover:translate-x-[2px]"
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  </article>
                );
              })}

              {/* Add Course Quick Tile */}
              <button
                type="button"
                onClick={onCreateCourse}
                className="group flex min-h-[196px] flex-col items-center justify-center gap-2.5 rounded-[24px] border border-dashed border-ink-primary/18 bg-white/60 p-6 text-center transition-colors duration-200 hover:border-brand-plum/45 hover:bg-white"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-lavender-tint text-brand-plum transition-transform duration-200 group-hover:scale-105">
                  <Add size={20} weight="Outline" aria-hidden="true" />
                </span>
                <span className="font-display text-[0.95rem] font-bold text-ink-primary">
                  Add another course
                </span>
                <span className="text-[0.82rem] text-ink-muted">
                  Keep rosters and histories separated
                </span>
              </button>
            </section>
          )}
        </>
      )}
    </main>
  );
}
