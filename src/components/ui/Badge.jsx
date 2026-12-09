import Icon from './Icon';

// Status is conveyed by icon and text, never colour alone (spec 17.2).
const TONES = {
  neutral: { cls: 'text-bg-light border', icon: 'info-circle', label: 'Status' },
  info: { cls: 'text-bg-primary', icon: 'info-circle-fill', label: 'Information' },
  success: { cls: 'text-bg-success', icon: 'check-circle-fill', label: 'Success' },
  warning: { cls: 'text-bg-warning', icon: 'exclamation-triangle-fill', label: 'Warning' },
  danger: { cls: 'text-bg-danger', icon: 'x-circle-fill', label: 'Error' },
};

export default function Badge({ tone = 'neutral', children, className = '' }) {
  const config = TONES[tone] ?? TONES.neutral;
  return (
    <span className={`badge rounded-pill d-inline-flex align-items-center gap-1 ${config.cls} ${className}`.trim()}>
      <Icon name={config.icon} label={config.label} />
      {children}
    </span>
  );
}
