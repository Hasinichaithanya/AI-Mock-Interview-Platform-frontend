import { Button, type ButtonProps } from 'antd'
import './GradientButton.css'

type GradientButtonProps = ButtonProps

export default function GradientButton({
  className = '',
  type = 'primary',
  ...props
}: GradientButtonProps) {
  return (
    <Button
      type={type}
      size="large"
      block
      className={`gradient-button ${className}`.trim()}
      {...props}
    />
  )
}
