import type { ReactNode } from 'react'
import './AuthSplitLayout.css'

type AuthSplitLayoutProps = {
  formPanel: ReactNode
  marketingPanel: ReactNode
  className?: string
}

export default function AuthSplitLayout({
  formPanel,
  marketingPanel,
  className = '',
}: AuthSplitLayoutProps) {
  return (
    <div className={`auth-split-layout ${className}`.trim()}>
      <section className="auth-split-layout__form">{formPanel}</section>
      <section className="auth-split-layout__marketing">{marketingPanel}</section>
    </div>
  )
}
