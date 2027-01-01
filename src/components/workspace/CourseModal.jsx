import { useEffect, useRef, useState } from 'react';
import CloseCircle from 'reicon-react/icons/CloseCircle';
import Check from 'reicon-react/icons/Check';
import { COURSE_ACCENTS } from '../../lib/storage';

export default function CourseModal({
  open,
  mode = 'create',
  initialCourse = null,
  titleOverride = '',
  submitLabelOverride = '',
  onClose,
  onSubmit,
}) {
  const [name, setName] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [accent, setAccent] = useState('plum');
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setName(initialCourse?.name && !initialCourse?.isQuick ? initialCourse.name : '');
    setSubtitle(
      initialCourse?.subtitle && !initialCourse?.isQuick ? initialCourse.subtitle : ''
    );
    setAccent(
      initialCourse?.accent && !initialCourse?.isQuick ? initialCourse.accent : 'plum'
    );
    setError('');
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(timer);
  }, [open, initialCourse]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const isEdit = mode === 'edit';
  const heading = titleOverride || (isEdit ? 'Edit course details' : 'Create a new course');
  const submitLabel = submitLabelOverride || (isEdit ? 'Save changes' : 'Create course');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Enter a course code or name to continue.');
      inputRef.current?.focus();
      return;
    }
    onSubmit({ name: trimmed, subtitle: subtitle.trim(), accent });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-primary/40 p-4 backdrop-blur-[4px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
    >
      <div className="w-full max-w-[460px] rounded-[24px] border border-ink-primary/8 bg-white p-6 shadow-poster sm:p-7">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2
              id="course-modal-title"
              className="m-0 font-display text-[1.35rem] font-bold tracking-[-0.03em] text-ink-primary"
            >
              {heading}
            </h2>
            <p className="m-0 mt-1 text-[0.88rem] text-ink-secondary">
              {isEdit
                ? 'Update the course label, subtitle, or card color.'
                : 'Keep rosters, group settings, and past sessions organized in one place.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-subtle hover:text-ink-primary"
          >
            <CloseCircle size={20} weight="Outline" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label
              htmlFor="course-name-input"
              className="mb-1.5 block font-display text-[0.84rem] font-semibold text-ink-primary"
            >
              Course code or name <span className="text-accent-rose">*</span>
            </label>
            <input
              ref={inputRef}
              id="course-name-input"
              type="text"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                if (error) setError('');
              }}
              placeholder="e.g. IFT301 or Capstone Studio"
              maxLength={60}
              className="w-full rounded-[14px] border border-ink-primary/14 bg-subtle/60 px-4 py-3 text-[0.94rem] text-ink-primary placeholder:text-ink-subtle transition-colors focus:border-brand-plum focus:bg-white"
            />
            {error && (
              <p className="m-0 mt-1.5 text-[0.8rem] font-medium text-accent-rose">{error}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="course-subtitle-input"
              className="mb-1.5 block font-display text-[0.84rem] font-semibold text-ink-primary"
            >
              Subtitle or semester <span className="font-normal text-ink-muted">(optional)</span>
            </label>
            <input
              id="course-subtitle-input"
              type="text"
              value={subtitle}
              onChange={(event) => setSubtitle(event.target.value)}
              placeholder="e.g. Web & Cloud Systems, Harmattan 2026"
              maxLength={80}
              className="w-full rounded-[14px] border border-ink-primary/14 bg-subtle/60 px-4 py-3 text-[0.94rem] text-ink-primary placeholder:text-ink-subtle transition-colors focus:border-brand-plum focus:bg-white"
            />
          </div>

          <div>
            <span className="mb-2 block font-display text-[0.84rem] font-semibold text-ink-primary">
              Color accent
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              {COURSE_ACCENTS.map((item) => {
                const selected = accent === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setAccent(item.id)}
                    aria-label={item.label}
                    aria-pressed={selected}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-150 ${item.bg} ${
                      selected ? 'scale-110 shadow-[0_6px_14px_-4px_rgba(17,17,22,0.4)]' : 'opacity-78 hover:scale-105 hover:opacity-100'
                    }`}
                  >
                    {selected && <Check size={16} weight="Outline" color="#ffffff" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-subtle px-4 py-2.5 font-display text-[0.86rem] font-semibold text-ink-secondary transition-colors hover:bg-ink-primary/10 hover:text-ink-primary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-brand-plum px-5 py-2.5 font-display text-[0.86rem] font-semibold text-white transition-colors hover:bg-brand-plum-deep"
            >
              {submitLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
