import type { ReactNode } from 'react'
import { layout } from '../lib/layout'

export type PageHeaderProps = {
  title: string
  description?: string
  actions?: ReactNode
}

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <header className={layout.header}>
      <div className={layout.heading}>
        <h1 className={layout.title}>{title}</h1>
        {description && <p className={layout.description}>{description}</p>}
      </div>
      {actions}
    </header>
  )
}
