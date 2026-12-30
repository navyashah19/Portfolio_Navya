import type { SocialLink } from '../types/portfolio'

export const CONTACT_EMAIL = 'navyakri1900@gmail.com'

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    platform: 'github',
    label: 'GitHub',
    href: 'https://github.com/navyashah19',
  },
  {
    platform: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/navya-kumari-13363b36a',
  },
  {
    platform: 'email',
    label: 'Email',
    href: `mailto:${CONTACT_EMAIL}`,
  },
]
