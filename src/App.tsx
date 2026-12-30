import { MotionConfig } from 'framer-motion'
import { Footer, Navbar, PageBackground } from './components/layout'
import {
  AboutSection,
  AchievementsSection,
  CertificationsSection,
  ContactSection,
  EducationSection,
  HomeSection,
  ProjectsSection,
  SkillsSection,
} from './components/sections'
import { NAV_ITEMS, PROFILE, SOCIAL_LINKS } from './data'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="relative min-h-screen text-ink">
        <PageBackground />
        <Navbar items={NAV_ITEMS} brandLabel={PROFILE.name} socials={SOCIAL_LINKS} />

        <main id="main-content" className="relative z-10">
          <HomeSection />
          <AboutSection />
          <SkillsSection />
          <EducationSection />
          <CertificationsSection />
          <ProjectsSection />
          <AchievementsSection />
          <ContactSection />
        </main>

        <Footer
          brandLabel={PROFILE.name}
          items={NAV_ITEMS}
          copyrightOwner={PROFILE.name}
          socials={SOCIAL_LINKS}
        />
      </div>
    </MotionConfig>
  )
}

export default App
