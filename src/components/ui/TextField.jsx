import { useId } from 'react';

// Labels are always visible (spec 17.22). Errors are linked with aria-describedby.
export default function TextField({ label, id, hint, error, as = 'input', className = '', ...rest }) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(' ') || undefined;
  const Control = as;

  return (
    <div className={`mb-3 ${className}`.trim()}>
      <label htmlFor={inputId} className="form-label">
        {label}
      </label>
      <Control
        id={inputId}
        className={`form-control${error ? ' is-invalid' : ''}`}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...rest}
      />
      {hint && (
        <div id={hintId} className="form-text">
          {hint}
        </div>
      )}
      {error && (
        <div id={errorId} className="invalid-feedback d-block">
          {error}
        </div>
      )}
    </div>
  );
}
