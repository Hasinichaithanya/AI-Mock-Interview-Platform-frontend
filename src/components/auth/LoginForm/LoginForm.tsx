import { LockOutlined, MailOutlined } from '@ant-design/icons'
import { Checkbox, Divider, Form, Typography } from 'antd'
import { Link } from 'react-router'
import { BrandLogo } from '../../ui/BrandLogo'
import { CustomInput, CustomPasswordInput } from '../../ui/CustomInput'
import { GradientButton } from '../../ui/GradientButton'
import { SocialLoginButton } from '../../ui/SocialLoginButton'
import './LoginForm.css'

type LoginFormValues = {
  email: string
  password: string
  remember: boolean
}

export default function LoginForm() {
  const [form] = Form.useForm<LoginFormValues>()

  const handleFinish = (values: LoginFormValues) => {
    console.log('Login submitted:', values)
  }

  return (
    <div className="login-form">
      <div className="login-form__inner">
        <BrandLogo className="login-form__logo" />

        <div className="login-form__intro">
          <Typography.Title level={2} className="login-form__title">
            Welcome back 👋
          </Typography.Title>
          <Typography.Paragraph className="login-form__description">
            Sign in to continue your AI-powered interview practice and accelerate your career
            journey.
          </Typography.Paragraph>
        </div>

        <SocialLoginButton className="login-form__social" />

        <Divider plain className="login-form__divider">
          or
        </Divider>

        <Form
          form={form}
          layout="vertical"
          requiredMark={false}
          initialValues={{ remember: true }}
          onFinish={handleFinish}
          className="login-form__fields"
        >
          <Form.Item
            label="Email address"
            name="email"
            rules={[
              { required: true, message: 'Please enter your email address' },
              { type: 'email', message: 'Please enter a valid email address' },
            ]}
          >
            <CustomInput
              prefixIcon={<MailOutlined />}
              placeholder="you@example.com"
              autoComplete="email"
            />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: 'Please enter your password' }]}
          >
            <CustomPasswordInput
              prefixIcon={<LockOutlined />}
              placeholder="Enter your password"
              autoComplete="current-password"
            />
          </Form.Item>

          <div className="login-form__options">
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox>Remember me</Checkbox>
            </Form.Item>
            <Link to="/forgot-password" className="login-form__link">
              Forgot password?
            </Link>
          </div>

          <Form.Item className="login-form__submit">
            <GradientButton htmlType="submit">Sign in to InterviewAI</GradientButton>
          </Form.Item>
        </Form>

        <p className="login-form__signup">
          Don&apos;t have an account?{' '}
          <Link to="/signup" className="login-form__link">
            Sign up
          </Link>
        </p>
      </div>

      <p className="login-form__legal">
        By signing in, you agree to our{' '}
        <Link to="/terms" className="login-form__link">
          Terms of Service
        </Link>{' '}
        and{' '}
        <Link to="/privacy" className="login-form__link">
          Privacy Policy
        </Link>
        .
      </p>
    </div>
  )
}
