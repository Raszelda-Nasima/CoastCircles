import Button from './Button';
import Icon from './Icon';
import Alert from './Alert';

export function Card({ as: Tag = 'div', interactive = false, className = '', children, ...rest }) {
  return (
    <Tag className={`cc-card p-3 p-md-4 h-100 ${interactive ? 'cc-card-interactive' : ''} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}

export function LoadingState({ label = 'Loading…', rows = 3 }) {
  return (
    <div role="status" aria-live="polite" className="py-2">
      <span className="visually-hidden">{label}</span>
      <div className="d-grid gap-3" aria-hidden="true">
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="cc-skeleton" style={{ height: i === 0 ? '1.5rem' : '4.5rem', width: i === 0 ? '40%' : '100%' }} />
        ))}
      </div>
    </div>
  );
}

export function EmptyState({ icon = 'inbox', title, children, action }) {
  return (
    <div className="text-center py-5 px-3">
      <Icon name={icon} className="display-6 text-secondary" />
      <h2 className="h5 mt-3">{title}</h2>
      {children && <p className="text-muted mb-3 mx-auto" style={{ maxWidth: '32rem' }}>{children}</p>}
      {action}
    </div>
  );
}

export function ErrorState({ title = 'We could not load this content', message, onRetry, retrying = false }) {
  return (
    <Alert
      kind="error"
      title={title}
      action={
        onRetry && (
          <Button variant="secondary" onClick={onRetry} loading={retrying} loadingLabel="Retrying…">
            Try again
          </Button>
        )
      }
    >
      {message ?? 'Check your connection and try again. Your information has not been changed.'}
    </Alert>
  );
}

export function SuccessState({ title, children }) {
  return <Alert kind="success" title={title}>{children}</Alert>;
}

export function PermissionDeniedState({ title = 'You do not have access to this area', children }) {
  return (
    <EmptyState icon="shield-lock" title={title}>
      {children ?? 'This area is only available to users with the required permissions.'}
    </EmptyState>
  );
}
