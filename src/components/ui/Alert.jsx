import Icon from './Icon';

// Alerts cover the four spec feedback types: success, error, warning and information.
// Errors use role="alert"; others use role="status" so screen readers announce them politely.
const KINDS = {
  info: { cls: 'alert-info', icon: 'info-circle-fill', role: 'status', title: 'Information' },
  success: { cls: 'alert-success', icon: 'check-circle-fill', role: 'status', title: 'Success' },
  warning: { cls: 'alert-warning', icon: 'exclamation-triangle-fill', role: 'status', title: 'Warning' },
  error: { cls: 'alert-danger', icon: 'x-octagon-fill', role: 'alert', title: 'Something went wrong' },
};

export default function Alert({ kind = 'info', title, children, action, className = '' }) {
  const config = KINDS[kind] ?? KINDS.info;
  return (
    <div className={`alert ${config.cls} d-flex gap-3 mb-0 ${className}`.trim()} role={config.role}>
      <Icon name={config.icon} className="fs-5 mt-1" />
      <div className="flex-grow-1">
        <div className="fw-semibold">{title ?? config.title}</div>
        {children && <div className="mt-1">{children}</div>}
        {action && <div className="mt-2">{action}</div>}
      </div>
    </div>
  );
}
