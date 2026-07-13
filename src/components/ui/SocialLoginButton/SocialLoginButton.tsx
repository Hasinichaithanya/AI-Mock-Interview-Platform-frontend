import { Button, type ButtonProps } from 'antd'
import googleLogo from '../../../assets/brand/google-logo.svg'
import './SocialLoginButton.css'

type SocialLoginButtonProps = Omit<ButtonProps, 'children'> & {
  provider?: 'google'
  label?: string
}

export default function SocialLoginButton({
  provider = 'google',
  label = 'Continue with Google',
  className = '',
  ...props
}: SocialLoginButtonProps) {
  const icon = provider === 'google' ? googleLogo : undefined

  return (
    <Button
      block
      size="large"
      className={`social-login-button social-login-button--${provider} ${className}`.trim()}
      {...props}
    >
      {icon && <img src={icon} alt="" className="social-login-button__icon" aria-hidden />}
      <span>{label}</span>
    </Button>
  )
}
