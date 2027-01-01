import { useEffect } from 'react';
import CloseCircle from 'reicon-react/icons/CloseCircle';

export default function ConfirmModal({
  open,
  title,
  description,
  confirmLabel = 'Delete',
  destructive = true,
  onCancel,
  onConfirm,
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onCancel();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-primary/40 p-4 backdrop-blur-[4px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div className="w-full max-w-[420px] rounded-[24px] border border-ink-primary/8 bg-white p-6 shadow-poster">
        <div className="mb-3 flex items-start justify-between gap-3">
          <h2
            id="confirm-modal-title"
            className="m-0 font-display text-[1.22rem] font-bold tracking-[-0.025em] text-ink-primary"
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close dialog"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-subtle hover:text-ink-primary"
          >
            <CloseCircle size={20} weight="Outline" />
          </button>
        </div>
        <p className="m-0 mb-6 text-[0.9rem] leading-[1.6] text-ink-secondary">
          {description}
        </p>
        <div className="flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full bg-subtle px-4 py-2.5 font-display text-[0.86rem] font-semibold text-ink-secondary transition-colors hover:bg-ink-primary/10 hover:text-ink-primary"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`rounded-full px-5 py-2.5 font-display text-[0.86rem] font-semibold text-white transition-colors ${
              destructive
                ? 'bg-accent-rose hover:bg-[#b51c50]'
                : 'bg-brand-plum hover:bg-brand-plum-deep'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
