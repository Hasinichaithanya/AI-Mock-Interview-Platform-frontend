import { Input, type InputProps } from 'antd'
import type { ReactNode } from 'react'
import './CustomInput.css'

type CustomInputProps = InputProps & {
  prefixIcon?: ReactNode
}

export function CustomInput({ prefixIcon, className = '', ...props }: CustomInputProps) {
  return (
    <Input
      size="large"
      prefix={prefixIcon}
      className={`custom-input ${className}`.trim()}
      {...props}
    />
  )
}

type CustomPasswordInputProps = Omit<InputProps, 'type'> & {
  prefixIcon?: ReactNode
}

export function CustomPasswordInput({
  prefixIcon,
  className = '',
  ...props
}: CustomPasswordInputProps) {
  return (
    <Input.Password
      size="large"
      prefix={prefixIcon}
      className={`custom-input ${className}`.trim()}
      {...props}
    />
  )
}
