import authGradientBg from '../../../assets/backgrounds/auth-gradient-bg.svg'
import aiRobotHero from '../../../assets/illustrations/ai-robot-hero.svg'
import { FeatureItem } from '../../ui/FeatureItem'
import { LOGIN_FEATURES, TRUSTED_COMPANIES } from '../constants/loginFeatures'
import './LoginMarketingPanel.css'

export default function LoginMarketingPanel() {
  return (
    <div className="login-marketing-panel">
      <img
        src={authGradientBg}
        alt=""
        aria-hidden
        className="login-marketing-panel__bg"
      />

      <div className="login-marketing-panel__content">
        <header className="login-marketing-panel__header">
          <h2 className="login-marketing-panel__title">Practice smarter. Interview better.</h2>
          <p className="login-marketing-panel__subtitle">
            AI-powered mock interviews with real-time feedback to help you land your dream job.
          </p>
        </header>

        <div className="login-marketing-panel__hero">
          <img
            src={aiRobotHero}
            alt="AI robot conducting a mock interview with live feedback cards"
            className="login-marketing-panel__hero-image"
          />
        </div>

        <div className="login-marketing-panel__features">
          {LOGIN_FEATURES.map((feature) => (
            <FeatureItem
              key={feature.key}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              iconClassName={feature.iconClassName}
            />
          ))}
        </div>

        <footer className="login-marketing-panel__trusted">
          <p className="login-marketing-panel__trusted-label">Trusted by job seekers at</p>
          <ul className="login-marketing-panel__company-list">
            {TRUSTED_COMPANIES.map((company) => (
              <li key={company} className="login-marketing-panel__company">
                {company}
              </li>
            ))}
          </ul>
        </footer>
      </div>
    </div>
  )
}
