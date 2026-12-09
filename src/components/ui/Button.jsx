import { forwardRef } from 'react';

const VARIANTS = {
  primary: 'btn-primary',
  secondary: 'btn-outline-primary',
  quiet: 'btn-link text-decoration-none',
  danger: 'btn-outline-danger',
};

// Loading and disabled states are built in, so every action follows the same pattern (spec 17.21).
const Button = forwardRef(function Button(
  { variant = 'primary', loading = false, disabled = false, loadingLabel = 'Working…', children, className = '', type = 'button', ...rest },
  ref,
) {
  const isDisabled = disabled || loading;
  return (
    <button
      ref={ref}
      type={type}
      className={`btn cc-touch ${VARIANTS[variant] ?? VARIANTS.primary} ${className}`.trim()}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? (
        <>
          <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />
          {loadingLabel}
        </>
      ) : (
        children
      )}
    </button>
  );
});

export default Button;
