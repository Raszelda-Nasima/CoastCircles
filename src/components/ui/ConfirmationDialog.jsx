import { useEffect, useId, useRef } from 'react';
import Button from './Button';

// Modal dialog: focus moves into the dialog, Escape cancels, and focus returns to the trigger on close.
export default function ConfirmationDialog({ open, title, children, confirmLabel = 'Confirm', cancelLabel = 'Cancel', onConfirm, onCancel, busy = false, destructive = false }) {
  const titleId = useId();
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const previouslyFocused = document.activeElement;
    dialogRef.current?.querySelector('button')?.focus();
    const onKey = (event) => {
      if (event.key === 'Escape' && !busy) onCancel?.();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      previouslyFocused?.focus?.();
    };
  }, [open, busy, onCancel]);

  if (!open) return null;

  return (
    <div className="cc-dialog-backdrop" onMouseDown={(e) => e.target === e.currentTarget && !busy && onCancel?.()}>
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby={titleId} className="card cc-card p-4" style={{ maxWidth: '28rem', width: '100%' }}>
        <h2 id={titleId} className="h5">{title}</h2>
        <div className="text-muted mb-4">{children}</div>
        <div className="d-flex flex-column flex-sm-row justify-content-end gap-2">
          <Button variant="secondary" onClick={onCancel} disabled={busy}>
            {cancelLabel}
          </Button>
          <Button variant={destructive ? 'danger' : 'primary'} onClick={onConfirm} loading={busy}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
