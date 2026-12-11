import type { ReactNode } from 'react'

export type ButtonKind = 'primary' | 'secondary' | 'danger'

export function PrimaryButton({ children, onClick, kind = 'primary', disabled = false, title }: { children: ReactNode; onClick: () => void; kind?: ButtonKind; disabled?: boolean; title?: string }) {
  return (
    <button className={`primary-button ${kind}`} onClick={onClick} disabled={disabled} title={title}>
      {children}
    </button>
  )
}

export function BackHeader({ id, title, back }: { id: string; title: string; back: () => void }) {
  return (
    <div className="back-header">
      <button onClick={back} aria-label="Go back">
        ←
      </button>
      <div>
        <span>{id}</span>
        <h1>{title}</h1>
      </div>
    </div>
  )
}

export function EmptyState({ title, text, action, onAction }: { title: string; text: string; action: string; onAction: () => void }) {
  return (
    <div className="empty-state">
      <h2>{title}</h2>
      <p>{text}</p>
      <PrimaryButton onClick={onAction}>{action}</PrimaryButton>
    </div>
  )
}

// Shown wherever a backend action would run. It states the action did not happen.
export function PendingNotice({ children }: { children: ReactNode }) {
  return (
    <div className="pending-notice" role="status">
      <b>Pending integration</b>
      <p>{children}</p>
    </div>
  )
}
