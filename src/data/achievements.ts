import type { AchievementItem } from '../types/portfolio'
import { CERTIFICATIONS } from './certifications'
import { EDUCATION } from './education'
import { PROJECTS } from './projects'

export interface LearningMilestone {
  id: string
  category: 'Academic' | 'Certification' | 'Project' | 'Focus'
  title: string
  period?: string
  description: string
}

/**
 * Add verified external awards, hackathon results, rankings, or coding milestones here.
 * Intentionally left empty until real entries are provided.
 */
export const ACHIEVEMENTS: readonly AchievementItem[] = []

/**
 * Tasteful, strictly verified technical and learning milestones derived
 * from confirmed education, certifications, and project data.
 */
export const LEARNING_MILESTONES: readonly LearningMilestone[] = [
  ...(EDUCATION[0]
    ? [
        {
          id: 'academic-standing',
          category: 'Academic' as const,
          title: EDUCATION[0].score
            ? `${EDUCATION[0].score} in ${EDUCATION[0].degree}`
            : EDUCATION[0].degree,
          period: EDUCATION[0].period,
          description: `Pursuing undergraduate studies in Computer Science Engineering at ${EDUCATION[0].institution}.`,
        },
      ]
    : []),
  ...(CERTIFICATIONS.length > 0
    ? [
        {
          id: 'verified-certifications',
          category: 'Certification' as const,
          title: `${CERTIFICATIONS.length} Industry Certifications Completed`,
          description: CERTIFICATIONS.map((cert) => `${cert.issuer} ${cert.title}`).join(' · '),
        },
      ]
    : []),
  ...(PROJECTS.length > 0
    ? [
        {
          id: 'backend-project-milestone',
          category: 'Project' as const,
          title: PROJECTS[0].title,
          description: `Applied ${PROJECTS[0].techStack.join(' and ')} to build a backend-focused project.`,
        },
      ]
    : []),
  {
    id: 'continuous-backend-learning',
    category: 'Focus',
    title: 'Ongoing Java Backend & DSA Growth',
    description:
      'Building deeper proficiency across Java, Spring Boot, JDBC, relational and NoSQL databases (MySQL, SQL, MongoDB), and Data Structures and Algorithms.',
  },
]
