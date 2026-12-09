// Bootstrap Icons wrapper. Decorative by default; pass a label to expose it to assistive tech.
export default function Icon({ name, label, className = '' }) {
  return (
    <i
      className={`bi bi-${name} ${className}`.trim()}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
