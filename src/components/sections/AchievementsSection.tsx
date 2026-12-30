import {
  Award,
  BookOpen,
  Code2,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Plus,
  Trophy,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { ACHIEVEMENTS, LEARNING_MILESTONES } from '../../data'
import type { LearningMilestone } from '../../data'
import { Badge, Button, Card, MotionReveal, Section, SectionHeading } from '../ui'

function renderMilestoneIcon(category: LearningMilestone['category']): ReactNode {
  const iconClass = 'h-5 w-5'

  switch (category) {
    case 'Academic':
      return <GraduationCap aria-hidden="true" className={iconClass} />
    case 'Certification':
      return <Award aria-hidden="true" className={iconClass} />
    case 'Project':
      return <FolderGit2 aria-hidden="true" className={iconClass} />
    case 'Focus':
      return <Code2 aria-hidden="true" className={iconClass} />
  }
}

export function AchievementsSection() {
  const hasVerifiedAchievements = ACHIEVEMENTS.length > 0

  return (
    <Section id="achievements" withDivider aria-labelledby="achievements-heading">
      <SectionHeading
        id="achievements-heading"
        eyebrow="Achievements & Milestones"
        title={hasVerifiedAchievements ? 'Highlights &' : 'Learning'}
        highlightedText={hasVerifiedAchievements ? 'Recognition' : 'Milestones'}
        subtitle={
          hasVerifiedAchievements
            ? 'Verified technical achievements, coding milestones, and recognitions.'
            : 'Verified academic, certification, and technical progress on my path toward Java Backend Development.'
        }
      />

      {hasVerifiedAchievements ? (
        <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((item, index) => (
            <MotionReveal key={item.id} delay={index * 0.06}>
              <Card
                as="article"
                interactive
                accentTop
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent-indigo/35 bg-gradient-to-br from-accent-blue/15 to-accent-violet/15 text-accent-blue">
                      <Trophy aria-hidden="true" className="h-5 w-5" />
                    </span>
                    {item.metric ? (
                      <Badge variant="accent" size="sm" mono>
                        {item.metric}
                      </Badge>
                    ) : null}
                  </div>

                  <h3 className="mt-4 text-base font-semibold tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-ink-muted">
                    {item.organization} · {item.date}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                </div>

                {item.link ? (
                  <div className="mt-5 border-t border-line/60 pt-4">
                    <Button
                      href={item.link}
                      variant="outline"
                      size="sm"
                      target="_blank"
                      rel="noopener noreferrer"
                      rightIcon={<ExternalLink className="h-3.5 w-3.5" />}
                    >
                      View Details
                    </Button>
                  </div>
                ) : null}
              </Card>
            </MotionReveal>
          ))}
        </div>
      ) : null}

      {/* Verified learning & technical milestones */}
      <div className="grid gap-5 sm:grid-cols-2">
        {LEARNING_MILESTONES.map((milestone, index) => (
          <MotionReveal key={milestone.id} delay={index * 0.06}>
            <Card as="article" interactive accentTop className="h-full">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent-indigo/35 bg-gradient-to-br from-accent-blue/15 to-accent-violet/15 text-accent-blue">
                    {renderMilestoneIcon(milestone.category)}
                  </span>
                  <div>
                    <Badge variant="outline" size="sm" mono>
                      {milestone.category}
                    </Badge>
                    {milestone.period ? (
                      <p className="mt-1 font-mono text-[11px] text-ink-muted">
                        {milestone.period}
                      </p>
                    ) : null}
                  </div>
                </div>
              </div>

              <h3 className="mt-4 text-base font-semibold tracking-tight text-ink sm:text-[17px]">
                {milestone.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {milestone.description}
              </p>
            </Card>
          </MotionReveal>
        ))}
      </div>

      {/* Tasteful placeholder reserving space for future verified awards/coding milestones */}
      {!hasVerifiedAchievements ? (
        <MotionReveal delay={0.2} className="mt-6">
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-line-hover/60 bg-surface/40 px-5 py-4 backdrop-blur-sm sm:flex-row sm:items-center sm:px-6">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent-violet/30 bg-accent-violet/10 text-accent-violet">
                <BookOpen aria-hidden="true" className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-medium text-ink">
                  Future Awards &amp; Coding Milestones
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-ink-muted sm:text-[13px]">
                  Verified hackathon results, competitive programming milestones, and recognitions
                  will be added here in{' '}
                  <code className="font-mono text-ink-secondary">src/data/achievements.ts</code>.
                </p>
              </div>
            </div>

            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface-elevated/70 px-3 py-1 font-mono text-[11px] text-ink-muted">
              <Plus aria-hidden="true" className="h-3 w-3 text-accent-blue" />
              Ready for updates
            </span>
          </div>
        </MotionReveal>
      ) : null}
    </Section>
  )
}
