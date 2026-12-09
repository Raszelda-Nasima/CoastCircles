export default function PageContainer({ title, eyebrow, actions, children, breadcrumbs }) {
  return (
    <div className="cc-page">
      {breadcrumbs}
      <header className="d-flex flex-column flex-md-row align-items-md-end justify-content-md-between gap-3 mb-4">
        <div>
          {eyebrow && <p className="text-uppercase small fw-semibold text-secondary-emphasis mb-1">{eyebrow}</p>}
          <h1 className="h2 mb-0">{title}</h1>
        </div>
        {actions && <div className="d-flex flex-wrap gap-2">{actions}</div>}
      </header>
      {children}
    </div>
  );
}
