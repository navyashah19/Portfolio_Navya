import type { Profile } from '../types/portfolio'
import { CONTACT_EMAIL, SOCIAL_LINKS } from './socials'

export const PROFILE: Profile = {
  name: 'Navya Kumari',
  initials: 'NK',
  role: 'Java Backend Developer',
  headline: 'Aspiring Java Backend Developer',
  tagline:
    'B.Tech Computer Science Engineering student at Parul University focused on building clean, reliable backend applications with Java, Spring Boot, and databases.',
  email: CONTACT_EMAIL,
  // Add a real file path (e.g. '/resume.pdf') once your resume PDF is placed in public/.
  resumeUrl: undefined,
  // Replace with an imported image or public path (e.g. '/profile.jpg') when ready.
  photoUrl: undefined,
  aboutParagraphs: [
    'I am Navya Kumari, a B.Tech Computer Science Engineering student at Parul University (2024–2028) with a CGPA of 8.13/10. My primary career direction is Java Backend Development.',
    'I enjoy working on structured server-side logic, data modeling, and problem-solving using Java, Spring Boot, JDBC, and both relational and NoSQL databases such as MySQL and MongoDB.',
    'Alongside backend fundamentals, I continuously strengthen my grasp of Data Structures and Algorithms, Python, JavaScript, web essentials (HTML and CSS), and collaborative workflows using Git and GitHub.',
  ],
  careerInterests: [
    'Java & Spring Boot backend development',
    'Database design and query fundamentals (SQL, MySQL & MongoDB)',
    'Data Structures and Algorithms problem-solving',
    'Writing clean, maintainable, and readable code',
  ],
  strengths: [
    'Strong academic foundation in Computer Science Engineering',
    'Structured, detail-oriented approach to backend logic and data',
    'Consistent focus on core programming fundamentals',
    'Comfortable learning modern tools and version-control workflows',
  ],
  highlights: [
    { label: 'Career Goal', value: 'Java Backend' },
    { label: 'Degree', value: 'B.Tech CSE' },
    { label: 'Batch', value: '2024–2028' },
    { label: 'CGPA', value: '8.13 / 10' },
  ],
  socials: [...SOCIAL_LINKS],
}
