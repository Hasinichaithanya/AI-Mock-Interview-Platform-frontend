import {
  AudioOutlined,
  FileTextOutlined,
  RiseOutlined,
  UserOutlined,
} from '@ant-design/icons'
import type { ReactNode } from 'react'

export type AuthFeature = {
  key: string
  icon: ReactNode
  title: string
  description: string
  iconClassName?: string
}

export const LOGIN_FEATURES: AuthFeature[] = [
  {
    key: 'ai-interviews',
    icon: <UserOutlined />,
    title: 'AI-Powered Interviews',
    description: 'Realistic mock interviews tailored to your goals and roles.',
  },
  {
    key: 'voice-practice',
    icon: <AudioOutlined />,
    title: 'Voice Practice',
    description: 'Speak your answers and get AI feedback on clarity and tone.',
  },
  {
    key: 'feedback',
    icon: <FileTextOutlined />,
    title: 'Personalized Feedback',
    description: 'Detailed insights to improve your answers and confidence.',
  },
  {
    key: 'progress',
    icon: <RiseOutlined />,
    title: 'Progress Tracking',
    description: 'Track your performance and see how you improve over time.',
    iconClassName: 'feature-item__icon--success',
  },
]

export const TRUSTED_COMPANIES = ['Google', 'Microsoft', 'Amazon', 'Meta', 'Adobe']
