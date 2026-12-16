import type { ReactNode } from 'react'

type BrowserFrameProps = {
  children: ReactNode
  label: string
  className?: string
}

export function BrowserFrame({ children, label, className }: BrowserFrameProps) {
  const classes = className ? `browser ${className}` : 'browser'

  return (
    <figure className={classes} aria-label={label}>
      <div className="browser-bar" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="browser-body">{children}</div>
    </figure>
  )
}
