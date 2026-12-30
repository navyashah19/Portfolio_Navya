import { CheckCircle2, ExternalLink, FolderGit2, Server } from 'lucide-react'
import { PROJECTS } from '../../data'
import { Badge, Button, Card, GithubGlyph, MotionReveal, Section, SectionHeading } from '../ui'

export function ProjectsSection() {
  if (PROJECTS.length === 0) return null

  const isSingleFeatured = PROJECTS.length === 1

  return (
    <Section id="projects" withDivider aria-labelledby="projects-heading">
      <SectionHeading
        id="projects-heading"
        eyebrow="Projects"
        title="Featured"
        highlightedText="Work"
        subtitle="Hands-on software projects focused on Java and backend development."
      />

      <div className={isSingleFeatured ? 'grid gap-6' : 'grid gap-6 md:grid-cols-2'}>
        {PROJECTS.map((project, index) => {
          const hasRepo = Boolean(project.repoUrl && project.repoUrl.trim().length > 0)
          const hasLiveDemo = Boolean(project.liveUrl && project.liveUrl.trim().length > 0)

          return (
            <MotionReveal key={project.id} delay={index * 0.08}>
              <Card
                as="article"
                interactive
                accentTop
                padding="none"
                className={[
                  'overflow-hidden',
                  isSingleFeatured ? 'grid lg:grid-cols-12' : 'flex h-full flex-col',
                ].join(' ')}
              >
                {/* Optional project screenshot or clean placeholder visual */}
                <div
                  className={[
                    'relative overflow-hidden bg-surface',
                    isSingleFeatured
                      ? 'aspect-[16/10] border-b border-line/70 lg:col-span-5 lg:aspect-auto lg:min-h-[300px] lg:border-r lg:border-b-0'
                      : 'aspect-[16/9] border-b border-line/70',
                  ].join(' ')}
                >
                  {project.imageUrl ? (
                    <img
                      src={project.imageUrl}
                      alt={`${project.title} preview`}
                      className="h-full w-full object-cover object-center"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div
                      role="img"
                      aria-label={`${project.title} visual placeholder`}
                      className="relative flex h-full w-full flex-col items-center justify-center p-8 text-center"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-subtle-grid opacity-50 [mask-image:radial-gradient(circle_at_center,black_25%,transparent_80%)]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-10 -left-10 h-40 w-40 rounded-full bg-accent-blue/15 blur-2xl"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-accent-violet/15 blur-2xl"
                      />

                      <span className="relative mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-accent-indigo/35 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 text-accent-blue shadow-[0_0_28px_-6px_rgba(99,102,241,0.55)]">
                        <Server aria-hidden="true" className="h-7 w-7" />
                      </span>

                      <p className="relative font-mono text-[11px] font-medium tracking-[0.2em] text-accent-blue uppercase">
                        Backend Project
                      </p>
                      <p className="relative mt-1.5 text-lg font-semibold tracking-tight text-ink">
                        {project.title}
                      </p>

                      <div className="relative mt-4 flex flex-wrap items-center justify-center gap-2">
                        {project.techStack.map((tech) => (
                          <Badge key={tech} variant="muted" size="sm" mono>
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Project details */}
                <div
                  className={[
                    'flex flex-1 flex-col justify-between p-6 sm:p-8',
                    isSingleFeatured ? 'lg:col-span-7' : '',
                  ].join(' ')}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      {project.featured ? (
                        <Badge
                          variant="accent"
                          size="sm"
                          mono
                          icon={<FolderGit2 className="h-3 w-3" />}
                        >
                          Featured
                        </Badge>
                      ) : null}
                      {project.category.map((cat) => (
                        <Badge key={cat} variant="outline" size="sm" mono>
                          {cat}
                        </Badge>
                      ))}
                    </div>

                    <h3 className="mt-4 text-xl font-bold tracking-tight text-ink sm:text-2xl">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                      {project.summary}
                    </p>

                    {project.problem ? (
                      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                        {project.problem}
                      </p>
                    ) : null}

                    {project.architectureHighlights.length > 0 ? (
                      <div className="mt-5">
                        <p className="mb-2.5 font-mono text-[11px] tracking-wider text-ink-muted uppercase">
                          Highlights
                        </p>
                        <ul className="space-y-2">
                          {project.architectureHighlights.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                            >
                              <CheckCircle2
                                aria-hidden="true"
                                className="mt-0.5 h-4 w-4 shrink-0 text-accent-blue"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    {project.impact ? (
                      <p className="mt-4 text-sm text-ink-secondary">
                        <span className="font-medium text-ink">Impact:</span> {project.impact}
                      </p>
                    ) : null}
                  </div>

                  {/* Tech stack & optional repository/demo links */}
                  <div className="mt-6 flex flex-col gap-4 border-t border-line/60 pt-5">
                    <ul
                      aria-label={`Technologies used in ${project.title}`}
                      className="flex flex-wrap gap-2"
                    >
                      {project.techStack.map((tech) => (
                        <li key={tech}>
                          <Badge variant="default" mono>
                            {tech}
                          </Badge>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-3">
                      {hasRepo ? (
                        <Button
                          href={project.repoUrl}
                          variant="secondary"
                          size="sm"
                          target="_blank"
                          rel="noopener noreferrer"
                          leftIcon={<GithubGlyph className="h-4 w-4" />}
                        >
                          Source Code
                        </Button>
                      ) : null}

                      {hasLiveDemo ? (
                        <Button
                          href={project.liveUrl}
                          variant="primary"
                          size="sm"
                          target="_blank"
                          rel="noopener noreferrer"
                          rightIcon={<ExternalLink className="h-3.5 w-3.5" />}
                        >
                          Live Demo
                        </Button>
                      ) : null}

                      {!hasRepo && !hasLiveDemo ? (
                        <span className="font-mono text-xs text-ink-muted">
                          Repository link can be added in{' '}
                          <code className="text-ink-secondary">src/data/projects.ts</code>
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>
              </Card>
            </MotionReveal>
          )
        })}
      </div>
    </Section>
  )
}
