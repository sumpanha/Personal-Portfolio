import { Mail } from 'lucide-react'
import { FaGithub, FaLinkedinIn, FaTelegramPlane, FaTiktok } from 'react-icons/fa'

export const CONTACT_EMAIL = 'sumpanha1460@gmail.com'

export const TELEGRAM_USERNAME = (import.meta.env.VITE_TELEGRAM_USERNAME || 'Nhazz013')
  .trim()
  .replace(/^@+/, '')

export const TELEGRAM_URL = TELEGRAM_USERNAME ? `https://t.me/${TELEGRAM_USERNAME}` : ''

export const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/sumpanha', icon: FaGithub, external: true },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sum-panha-8092a1423/',
    icon: FaLinkedinIn,
    external: true,
  },
  ...(TELEGRAM_URL
    ? [{ label: 'Telegram', href: TELEGRAM_URL, icon: FaTelegramPlane, external: true }]
    : []),
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@ichimaru046',
    icon: FaTiktok,
    external: true,
  },
  { label: 'Email', href: `mailto:${CONTACT_EMAIL}`, icon: Mail, external: false },
]
