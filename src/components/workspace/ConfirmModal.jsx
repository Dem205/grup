import { useRef } from 'react';
import CloseCircle from 'reicon-react/icons/CloseCircle';
import AnimatedModal from './AnimatedModal';

export default function ConfirmModal({
  open,
  title,
  description,
  confirmLabel = 'Delete',
  destructive = true,
  onCancel,
  onConfirm,
}) {
  // Preserve copy while exit transition plays out after parent clears deleteTarget
  const cachedRef = useRef({ title, description, confirmLabel });
  if (open) {
    cachedRef.current = { title, description, confirmLabel };
  }
  const display = open ? { title, description, confirmLabel } : cachedRef.current;

  return (
    <AnimatedModal
      open={open}
      onClose={onCancel}
      labelledBy="confirm-modal-title"
      maxWidthClass="max-w-[420px]"
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <h2
          id="confirm-modal-title"
          className="m-0 font-display text-[1.22rem] font-bold tracking-[-0.025em] text-ink-primary"
        >
          {display.title}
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
        {display.description}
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
          {display.confirmLabel}
        </button>
      </div>
    </AnimatedModal>
  );
}
