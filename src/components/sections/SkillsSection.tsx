import { Code2, Database, Layout, Server, Wrench } from 'lucide-react'
import type { ReactNode } from 'react'
import { SKILL_GROUPS } from '../../data'
import type { SkillIconKey } from '../../types/portfolio'
import { Badge, Card, MotionReveal, Section, SectionHeading } from '../ui'

function renderSkillIcon(iconKey: SkillIconKey): ReactNode {
  const iconClass = 'h-5 w-5'

  switch (iconKey) {
    case 'code':
      return <Code2 aria-hidden="true" className={iconClass} />
    case 'server':
      return <Server aria-hidden="true" className={iconClass} />
    case 'database':
      return <Database aria-hidden="true" className={iconClass} />
    case 'layout':
      return <Layout aria-hidden="true" className={iconClass} />
    case 'wrench':
      return <Wrench aria-hidden="true" className={iconClass} />
  }
}

export function SkillsSection() {
  return (
    <Section id="skills" withDivider aria-labelledby="skills-heading">
      <SectionHeading
        id="skills-heading"
        eyebrow="Technical Skills"
        title="Technologies &"
        highlightedText="Core Fundamentals"
        subtitle="A structured overview of the languages, backend stack, databases, frontend basics, and tools I work with."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group, index) => {
          const isWideLastCard =
            SKILL_GROUPS.length === 5 && index === SKILL_GROUPS.length - 1

          return (
            <MotionReveal
              key={group.id}
              delay={index * 0.06}
              className={isWideLastCard ? 'sm:col-span-2 lg:col-span-2' : ''}
            >
              <Card
                as="article"
                interactive
                accentTop
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent-indigo/35 bg-gradient-to-br from-accent-blue/15 to-accent-violet/15 text-accent-blue">
                      {renderSkillIcon(group.iconKey)}
                    </span>
                    <h3 className="text-base font-semibold tracking-tight text-ink">
                      {group.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-ink-muted sm:text-sm">
                    {group.description}
                  </p>
                </div>

                <ul
                  aria-label={`${group.title} skills`}
                  className="mt-5 flex flex-wrap gap-2 border-t border-line/60 pt-4"
                >
                  {group.skills.map((skill) => (
                    <li key={skill}>
                      <Badge variant="default" mono className="whitespace-normal">
                        {skill}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </Card>
            </MotionReveal>
          )
        })}
      </div>
    </Section>
  )
}
