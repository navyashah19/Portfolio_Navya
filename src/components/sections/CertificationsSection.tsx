import { Award, Calendar, ExternalLink, ShieldCheck } from 'lucide-react'
import { CERTIFICATIONS } from '../../data'
import { Badge, Button, Card, MotionReveal, Section, SectionHeading } from '../ui'

export function CertificationsSection() {
  if (CERTIFICATIONS.length === 0) return null

  return (
    <Section id="certifications" withDivider aria-labelledby="certifications-heading">
      <SectionHeading
        id="certifications-heading"
        eyebrow="Certifications"
        title="Verified"
        highlightedText="Credentials"
        subtitle="Industry-recognized certifications strengthening my programming and web foundations."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {CERTIFICATIONS.map((cert, index) => (
          <MotionReveal key={cert.id} delay={index * 0.08}>
            <Card
              as="article"
              interactive
              accentTop
              padding="none"
              className="flex h-full flex-col overflow-hidden"
            >
              {/* Optional certificate image or clean branded placeholder */}
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-line/70 bg-surface">
                {cert.imageUrl ? (
                  <img
                    src={cert.imageUrl}
                    alt={`${cert.title} certificate from ${cert.issuer}`}
                    className="h-full w-full object-cover object-center"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={`${cert.title} issued by ${cert.issuer} (certificate preview placeholder)`}
                    className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-subtle-grid opacity-45 [mask-image:radial-gradient(circle_at_center,black_25%,transparent_80%)]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-4 rounded-xl border border-dashed border-accent-indigo/25"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-accent-violet/15 blur-2xl"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-12 -left-12 h-36 w-36 rounded-full bg-accent-blue/15 blur-2xl"
                    />

                    <span className="relative mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-accent-indigo/35 bg-gradient-to-br from-accent-blue/20 to-accent-violet/20 text-accent-blue shadow-[0_0_24px_-6px_rgba(99,102,241,0.55)]">
                      <Award aria-hidden="true" className="h-6 w-6" />
                    </span>

                    <p className="relative font-mono text-[11px] font-medium tracking-[0.2em] text-ink-muted uppercase">
                      {cert.issuer}
                    </p>
                    <p className="relative mt-1 max-w-xs text-sm font-semibold text-ink sm:text-base">
                      {cert.title}
                    </p>
                  </div>
                )}
              </div>

              {/* Certificate details */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge
                      variant="accent"
                      mono
                      size="sm"
                      icon={<ShieldCheck className="h-3 w-3" />}
                    >
                      {cert.issuer}
                    </Badge>

                    {cert.issueDate ? (
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                        <Calendar aria-hidden="true" className="h-3.5 w-3.5" />
                        <span>{cert.issueDate}</span>
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink">
                    {cert.title}
                  </h3>

                  {cert.credentialId ? (
                    <p className="mt-1.5 font-mono text-xs text-ink-muted">
                      Credential ID: <span className="text-ink-secondary">{cert.credentialId}</span>
                    </p>
                  ) : null}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line/60 pt-4">
                  {cert.skills && cert.skills.length > 0 ? (
                    <ul
                      aria-label={`Skills covered by ${cert.title}`}
                      className="flex flex-wrap gap-2"
                    >
                      {cert.skills.map((skill) => (
                        <li key={skill}>
                          <Badge variant="default" size="sm" mono>
                            {skill}
                          </Badge>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <span />
                  )}

                  {cert.credentialUrl ? (
                    <Button
                      href={cert.credentialUrl}
                      variant="outline"
                      size="sm"
                      target="_blank"
                      rel="noopener noreferrer"
                      rightIcon={<ExternalLink className="h-3.5 w-3.5" />}
                    >
                      Verify
                    </Button>
                  ) : null}
                </div>
              </div>
            </Card>
          </MotionReveal>
        ))}
      </div>
    </Section>
  )
}
