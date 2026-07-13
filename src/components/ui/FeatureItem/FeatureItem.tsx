import type { ReactNode } from 'react'
import './FeatureItem.css'

type FeatureItemProps = {
  icon: ReactNode
  title: string
  description: string
  iconClassName?: string
}

export default function FeatureItem({
  icon,
  title,
  description,
  iconClassName = '',
}: FeatureItemProps) {
  return (
    <article className="feature-item">
      <div className={`feature-item__icon ${iconClassName}`.trim()}>{icon}</div>
      <h3 className="feature-item__title">{title}</h3>
      <p className="feature-item__description">{description}</p>
    </article>
  )
}
