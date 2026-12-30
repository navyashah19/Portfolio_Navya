export type SectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'education'
  | 'certifications'
  | 'projects'
  | 'achievements'
  | 'contact'

export interface NavItem {
  id: SectionId
  label: string
}

export interface SocialLink {
  label: string
  href: string
  platform: 'github' | 'linkedin' | 'email' | 'leetcode' | 'website'
}

export interface ProfileHighlight {
  label: string
  value: string
  hint?: string
}

export interface Profile {
  name: string
  initials: string
  role: string
  headline: string
  tagline: string
  location?: string
  availability?: string
  email: string
  resumeUrl?: string
  photoUrl?: string
  aboutParagraphs: string[]
  careerInterests: string[]
  strengths: string[]
  highlights: ProfileHighlight[]
  socials: SocialLink[]
}

export type SkillIconKey = 'code' | 'server' | 'database' | 'layout' | 'wrench'

export interface SkillGroup {
  id: string
  title: string
  description: string
  iconKey: SkillIconKey
  skills: string[]
}

export interface EducationItem {
  id: string
  degree: string
  institution: string
  location?: string
  period: string
  score?: string
  coursework?: string[]
  highlights?: string[]
}

export interface CertificationItem {
  id: string
  title: string
  issuer: string
  issueDate?: string
  credentialId?: string
  credentialUrl?: string
  imageUrl?: string
  skills?: string[]
}

export type ProjectCategory = 'All' | 'Spring Boot' | 'Microservices' | 'APIs' | 'Databases'

export interface ProjectItem {
  id: string
  title: string
  summary: string
  problem?: string
  architectureHighlights: string[]
  impact?: string
  category: Exclude<ProjectCategory, 'All'>[]
  techStack: string[]
  imageUrl?: string
  repoUrl?: string
  liveUrl?: string
  featured?: boolean
}

export interface AchievementItem {
  id: string
  title: string
  organization: string
  date: string
  metric?: string
  description: string
  link?: string
}
