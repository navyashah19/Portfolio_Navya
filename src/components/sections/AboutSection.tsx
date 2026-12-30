import { CheckCircle2, Compass, GraduationCap, Sparkles } from 'lucide-react'
import { EDUCATION, PROFILE } from '../../data'
import { Badge, Card, MotionReveal, Section, SectionHeading } from '../ui'

export function AboutSection() {
  const educationOverview = EDUCATION[0]

  return (
    <Section id="about" withDivider aria-labelledby="about-heading">
      <SectionHeading
        id="about-heading"
        eyebrow="About Me"
        title="Building a Strong Foundation in"
        highlightedText="Backend Engineering"
        subtitle="Focused on Java, databases, and core computer science fundamentals."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Authentic introduction */}
        <MotionReveal className="lg:col-span-7">
          <Card accentTop className="h-full">
            <h3 className="text-base font-semibold tracking-tight text-ink sm:text-lg">
              Introduction
            </h3>

            <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </Card>
        </MotionReveal>

        {/* Education overview snapshot */}
        {educationOverview ? (
          <MotionReveal delay={0.08} className="lg:col-span-5">
            <Card accentTop interactive className="flex h-full flex-col justify-between">
              <div>
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent-indigo/35 bg-accent-indigo/12 text-accent-blue">
                  <GraduationCap aria-hidden="true" className="h-5 w-5" />
                </div>

                <p className="font-mono text-[11px] font-medium tracking-wider text-accent-blue uppercase">
                  Education Overview
                </p>

                <h3 className="mt-2 text-lg font-semibold tracking-tight text-ink">
                  {educationOverview.degree}
                </h3>

                <p className="mt-1 text-sm font-medium text-ink-secondary">
                  {educationOverview.institution}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-line/70 pt-5">
                <Badge variant="default" mono>
                  Batch {educationOverview.period}
                </Badge>
                {educationOverview.score ? (
                  <Badge variant="accent" mono>
                    {educationOverview.score}
                  </Badge>
                ) : null}
              </div>
            </Card>
          </MotionReveal>
        ) : null}

        {/* Career interests */}
        <MotionReveal delay={0.12} className="lg:col-span-6">
          <Card className="h-full">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-accent-indigo/30 bg-accent-indigo/10 text-accent-blue">
                <Compass aria-hidden="true" className="h-4 w-4" />
              </span>
              <h3 className="text-base font-semibold tracking-tight text-ink">
                Career Interests
              </h3>
            </div>

            <ul className="mt-5 space-y-3">
              {PROFILE.careerInterests.map((interest) => (
                <li
                  key={interest}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-blue"
                  />
                  <span>{interest}</span>
                </li>
              ))}
            </ul>
          </Card>
        </MotionReveal>

        {/* Personal strengths */}
        <MotionReveal delay={0.16} className="lg:col-span-6">
          <Card className="h-full">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-accent-violet/30 bg-accent-violet/10 text-accent-violet">
                <Sparkles aria-hidden="true" className="h-4 w-4" />
              </span>
              <h3 className="text-base font-semibold tracking-tight text-ink">
                Key Strengths
              </h3>
            </div>

            <ul className="mt-5 space-y-3">
              {PROFILE.strengths.map((strength) => (
                <li
                  key={strength}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-violet"
                  />
                  <span>{strength}</span>
                </li>
              ))}
            </ul>
          </Card>
        </MotionReveal>
      </div>
    </Section>
  )
}
