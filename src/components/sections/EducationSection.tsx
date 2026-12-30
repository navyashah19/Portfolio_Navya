import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react'
import { EDUCATION } from '../../data'
import { Badge, Card, MotionReveal, Section, SectionHeading } from '../ui'

export function EducationSection() {
  if (EDUCATION.length === 0) return null

  return (
    <Section id="education" withDivider aria-labelledby="education-heading">
      <SectionHeading
        id="education-heading"
        eyebrow="Education"
        title="Academic"
        highlightedText="Background"
        subtitle="Formal computer science education and current academic standing."
      />

      <div className="relative pl-6 sm:pl-10">
        {/* Vertical gradient timeline rail */}
        <div
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-[7px] w-px bg-gradient-to-b from-accent-blue via-accent-indigo/70 to-accent-violet/25 sm:left-[11px]"
        />

        <ol className="space-y-6">
          {EDUCATION.map((item, index) => (
            <li key={item.id} className="relative">
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute top-7 -left-6 flex h-4 w-4 items-center justify-center rounded-full border border-accent-indigo/60 bg-canvas shadow-[0_0_16px_rgba(99,102,241,0.55)] sm:-left-10 sm:h-6 sm:w-6"
              >
                <span className="h-2 w-2 rounded-full bg-gradient-accent sm:h-2.5 sm:w-2.5" />
              </span>

              <MotionReveal delay={index * 0.08}>
                <Card as="article" interactive accentTop padding="lg">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4">
                      <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-accent-indigo/35 bg-gradient-to-br from-accent-blue/15 to-accent-violet/15 text-accent-blue sm:inline-flex">
                        <GraduationCap aria-hidden="true" className="h-6 w-6" />
                      </span>

                      <div>
                        <p className="font-mono text-[11px] font-medium tracking-wider text-accent-blue uppercase">
                          Undergraduate Degree
                        </p>
                        <h3 className="mt-1 text-lg font-semibold tracking-tight text-ink sm:text-xl">
                          {item.degree}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-ink-secondary sm:text-base">
                          {item.institution}
                        </p>

                        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-muted sm:text-sm">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar aria-hidden="true" className="h-3.5 w-3.5 text-accent-blue" />
                            <span>{item.period}</span>
                          </span>

                          {item.location ? (
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-accent-violet" />
                              <span>{item.location}</span>
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </div>

                    {item.score ? (
                      <div className="shrink-0 sm:text-right">
                        <Badge
                          variant="accent"
                          mono
                          icon={<Award className="h-3.5 w-3.5" />}
                          className="text-xs sm:text-[13px]"
                        >
                          {item.score}
                        </Badge>
                      </div>
                    ) : null}
                  </div>

                  {item.coursework && item.coursework.length > 0 ? (
                    <div className="mt-6 border-t border-line/60 pt-5">
                      <p className="mb-3 font-mono text-[11px] tracking-wider text-ink-muted uppercase">
                        Relevant Coursework
                      </p>
                      <ul className="flex flex-wrap gap-2">
                        {item.coursework.map((course) => (
                          <li key={course}>
                            <Badge variant="muted" size="sm">
                              {course}
                            </Badge>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {item.highlights && item.highlights.length > 0 ? (
                    <div className="mt-6 border-t border-line/60 pt-5">
                      <p className="mb-3 font-mono text-[11px] tracking-wider text-ink-muted uppercase">
                        Academic Highlights
                      </p>
                      <ul className="space-y-2 text-sm text-ink-secondary">
                        {item.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-accent"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </Card>
              </MotionReveal>
            </li>
          ))}
        </ol>

        {/* Subtle indicator keeping space for future academic milestones */}
        <MotionReveal delay={0.14} className="relative mt-6">
          <span
            aria-hidden="true"
            className="absolute top-1.5 -left-[22px] h-3 w-3 rounded-full border border-dashed border-accent-violet/50 bg-canvas sm:-left-[34px]"
          />
          <p className="font-mono text-xs text-ink-muted">
            Currently pursuing degree · Room reserved for future academic achievements and
            milestones.
          </p>
        </MotionReveal>
      </div>
    </Section>
  )
}
