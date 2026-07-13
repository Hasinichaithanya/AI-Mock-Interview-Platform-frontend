import { AuthSplitLayout } from '../../components/auth/AuthSplitLayout'
import { LoginForm } from '../../components/auth/LoginForm'
import { LoginMarketingPanel } from '../../components/auth/LoginMarketingPanel'
import './Login.css'

export default function Login() {
  return (
    <div className="login-page">
      <AuthSplitLayout
        formPanel={<LoginForm />}
        marketingPanel={<LoginMarketingPanel />}
      />
    </div>
  )
}
