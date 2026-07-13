import logoFull from '../../../assets/brand/logo-full.svg'
import logoSymbol from '../../../assets/brand/logo-symbol.svg'
import './BrandLogo.css'

type BrandLogoProps = {
  variant?: 'full' | 'symbol'
  className?: string
}

export default function BrandLogo({ variant = 'full', className = '' }: BrandLogoProps) {
  const src = variant === 'full' ? logoFull : logoSymbol
  const alt = 'InterviewAI'

  return (
    <img
      src={src}
      alt={alt}
      className={`brand-logo brand-logo--${variant} ${className}`.trim()}
    />
  )
}
