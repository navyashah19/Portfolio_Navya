import { ArrowRight, Download, GraduationCap } from 'lucide-react'
import { EDUCATION, PROFILE } from '../../data'
import { Badge, Button, MotionReveal, ProfileAvatar, Section, SocialLinks } from '../ui'

export function HomeSection() {
  const primaryEducation = EDUCATION[0]
  const hasResume = Boolean(PROFILE.resumeUrl && PROFILE.resumeUrl.trim().length > 0)

  return (
    <Section id="home" spacing="hero" aria-labelledby="home-heading">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Intro copy */}
        <MotionReveal immediate className="order-2 lg:order-1 lg:col-span-7">
          {primaryEducation ? (
            <Badge
              variant="accent"
              mono
              icon={<GraduationCap className="h-3.5 w-3.5" />}
              className="mb-5 max-w-full rounded-2xl whitespace-normal text-left sm:rounded-full"
            >
              {primaryEducation.degree} · {primaryEducation.institution} · {primaryEducation.period}
            </Badge>
          ) : null}

          <p className="font-mono text-xs font-medium tracking-[0.2em] text-accent-blue uppercase sm:text-sm">
            Hello, I&apos;m
          </p>

          <h1
            id="home-heading"
            className="mt-2 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            {PROFILE.name}
          </h1>

          <p className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl lg:text-3xl">
            <span className="text-gradient">{PROFILE.role}</span>
          </p>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base lg:text-[17px]">
            {PROFILE.tagline}
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              href="#projects"
              size="lg"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              View Projects
            </Button>

            {hasResume ? (
              <Button
                href={PROFILE.resumeUrl}
                variant="secondary"
                size="lg"
                download
                leftIcon={<Download className="h-4 w-4" />}
              >
                Download Resume
              </Button>
            ) : null}
          </div>

          {/* Verified social profiles */}
          {PROFILE.socials.length > 0 ? (
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <SocialLinks
                links={PROFILE.socials}
                size="md"
                showLabels
                ariaLabel="Connect with Navya Kumari"
              />
            </div>
          ) : null}

          {/* Quick recruiter snapshot */}
          {PROFILE.highlights.length > 0 ? (
            <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-line/70 pt-6 sm:grid-cols-4">
              {PROFILE.highlights.map((item) => (
                <div key={item.label}>
                  <dt className="font-mono text-[11px] tracking-wide text-ink-muted uppercase">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-ink sm:text-[15px]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </MotionReveal>

        {/* Profile photo placeholder */}
        <MotionReveal
          immediate
          delay={0.1}
          direction="up"
          distance={16}
          className="order-1 lg:order-2 lg:col-span-5"
        >
          <ProfileAvatar
            src={PROFILE.photoUrl}
            alt={`Portrait of ${PROFILE.name}`}
            initials={PROFILE.initials}
          />
        </MotionReveal>
      </div>
    </Section>
  )
}
