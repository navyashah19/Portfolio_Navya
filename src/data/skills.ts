import type { SkillGroup } from '../types/portfolio'

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming Languages',
    description: 'Core languages used for problem-solving, backend logic, and web fundamentals.',
    iconKey: 'code',
    skills: ['Java', 'Python', 'JavaScript'],
  },
  {
    id: 'backend',
    title: 'Backend Technologies',
    description: 'Server-side frameworks and database connectivity tools for Java applications.',
    iconKey: 'server',
    skills: ['Spring Boot', 'JDBC'],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Relational and document data storage with structured query fundamentals.',
    iconKey: 'database',
    skills: ['MySQL', 'SQL', 'MongoDB'],
  },
  {
    id: 'frontend',
    title: 'Frontend Technologies',
    description: 'Semantic markup and responsive styling fundamentals for web interfaces.',
    iconKey: 'layout',
    skills: ['HTML', 'CSS'],
  },
  {
    id: 'fundamentals-tools',
    title: 'CS Fundamentals & Development Tools',
    description: 'Problem-solving foundations and version-control workflow tools.',
    iconKey: 'wrench',
    skills: ['Data Structures and Algorithms', 'Git', 'GitHub'],
  },
]
