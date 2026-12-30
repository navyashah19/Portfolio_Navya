import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Send,
} from 'lucide-react'
import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { CONTACT_EMAIL, SOCIAL_LINKS } from '../../data'
import { Button, Card, MotionReveal, Section, SectionHeading, SocialLinks } from '../ui'

interface FormValues {
  name: string
  email: string
  subject: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'fallback' | 'error'

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const RAW_FORMSPREE_ENDPOINT =
  typeof import.meta.env.VITE_FORMSPREE_ENDPOINT === 'string'
    ? import.meta.env.VITE_FORMSPREE_ENDPOINT.trim()
    : ''

function getSafeHttpsEndpoint(rawUrl: string): string {
  if (!rawUrl) return ''
  try {
    const parsed = new URL(rawUrl)
    return parsed.protocol === 'https:' ? parsed.toString() : ''
  } catch {
    return ''
  }
}

const FORMSPREE_ENDPOINT = getSafeHttpsEndpoint(RAW_FORMSPREE_ENDPOINT)

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  if (!values.name.trim()) {
    errors.name = 'Please enter your full name.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please add a short subject.'
  }

  if (!values.message.trim()) {
    errors.message = 'Please write a message.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters long.'
  }

  return errors
}

function buildMailtoUrl(values: FormValues): string {
  const body = `Hi Navya,\n\n${values.message.trim()}\n\nBest regards,\n${values.name.trim()}\n${values.email.trim()}`
  const params = new URLSearchParams({
    subject: values.subject.trim(),
    body,
  })
  return `mailto:${CONTACT_EMAIL}?${params.toString()}`
}

const INPUT_BASE_CLASSES =
  'w-full rounded-xl border bg-surface/80 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-indigo'

function getInputClasses(hasError: boolean): string {
  return [
    INPUT_BASE_CLASSES,
    hasError
      ? 'border-red-400/70 focus-visible:border-red-400'
      : 'border-line hover:border-line-hover focus-visible:border-accent-indigo',
  ].join(' ')
}

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [feedbackMessage, setFeedbackMessage] = useState('')
  const [fallbackMailtoUrl, setFallbackMailtoUrl] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = event.target.name as keyof FormValues
    const value = event.target.value

    setValues((prev) => ({ ...prev, [field]: value }))

    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }

    if (status === 'success' || status === 'error' || status === 'fallback') {
      setStatus('idle')
      setFeedbackMessage('')
      setFallbackMailtoUrl('')
    }
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      setCopiedEmail(false)
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validationErrors = validateForm(values)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatus('idle')
      setFeedbackMessage('')
      return
    }

    setErrors({})

    // Fallback cleanly to a pre-filled mailto: draft when Formspree is not configured.
    if (!FORMSPREE_ENDPOINT) {
      const mailtoUrl = buildMailtoUrl(values)
      setFallbackMailtoUrl(mailtoUrl)
      setStatus('fallback')
      setFeedbackMessage(
        'Form service is not configured yet, so your message is ready to send via your email app.',
      )
      window.location.href = mailtoUrl
      return
    }

    setStatus('submitting')
    setFeedbackMessage('')

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      })

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`)
      }

      setStatus('success')
      setFeedbackMessage('Thank you! Your message has been sent successfully.')
      setValues(INITIAL_VALUES)
    } catch {
      const mailtoUrl = buildMailtoUrl(values)
      setFallbackMailtoUrl(mailtoUrl)
      setStatus('error')
      setFeedbackMessage(
        'Unable to send the message right now. Please try again or send directly via email.',
      )
    }
  }

  const isSubmitting = status === 'submitting'

  return (
    <Section id="contact" withDivider aria-labelledby="contact-heading">
      <SectionHeading
        id="contact-heading"
        eyebrow="Contact"
        title="Let's"
        highlightedText="Connect"
        subtitle="Feel free to reach out for Java backend learning collaborations, opportunities, or technical conversations."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Direct channels */}
        <MotionReveal className="lg:col-span-5">
          <Card accentTop className="flex h-full flex-col justify-between gap-8">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-ink">
                Direct Contact
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                I&apos;m happy to connect with recruiters, engineers, and fellow learners via email
                or professional profiles below.
              </p>

              {/* Email box with copy control */}
              <div className="mt-6 rounded-xl border border-line bg-surface/75 p-4">
                <p className="font-mono text-[11px] tracking-wider text-ink-muted uppercase">
                  Email Address
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex min-w-0 items-center gap-2 text-sm font-medium break-all text-ink transition-colors hover:text-accent-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-indigo"
                  >
                    <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-accent-blue" />
                    <span>{CONTACT_EMAIL}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={copiedEmail ? 'Email address copied' : 'Copy email address'}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-line bg-surface-elevated px-2.5 py-1.5 font-mono text-[11px] font-medium text-ink-secondary transition-colors hover:border-line-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-indigo"
                  >
                    {copiedEmail ? (
                      <>
                        <Check aria-hidden="true" className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="border-t border-line/60 pt-6">
              <p className="mb-3 font-mono text-[11px] tracking-wider text-ink-muted uppercase">
                Online Profiles
              </p>
              <SocialLinks
                links={SOCIAL_LINKS}
                size="md"
                showLabels
                ariaLabel="Contact social profiles"
              />
            </div>
          </Card>
        </MotionReveal>

        {/* Contact form */}
        <MotionReveal delay={0.08} className="lg:col-span-7">
          <Card accentTop className="h-full">
            <h3 className="text-lg font-semibold tracking-tight text-ink">
              Send a Message
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
              {FORMSPREE_ENDPOINT
                ? 'All fields are required. Your message will be sent directly.'
                : 'All fields are required. Until a Formspree endpoint is configured, submitting opens a pre-filled email draft.'}
            </p>

            <form noValidate onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-ink-secondary sm:text-sm"
                  >
                    Full Name <span className="text-accent-violet">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={getInputClasses(Boolean(errors.name))}
                  />
                  {errors.name ? (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-ink-secondary sm:text-sm"
                  >
                    Email <span className="text-accent-violet">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={getInputClasses(Boolean(errors.email))}
                  />
                  {errors.email ? (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-ink-secondary sm:text-sm"
                >
                  Subject <span className="text-accent-violet">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={handleChange}
                  placeholder="What is this regarding?"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={getInputClasses(Boolean(errors.subject))}
                />
                {errors.subject ? (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-1.5 text-xs text-red-400"
                  >
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-ink-secondary sm:text-sm"
                >
                  Message <span className="text-accent-violet">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`${getInputClasses(Boolean(errors.message))} resize-y`}
                />
                {errors.message ? (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs text-red-400"
                  >
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {/* Accessible status feedback */}
              {status !== 'idle' && status !== 'submitting' && feedbackMessage ? (
                <div
                  role={status === 'error' ? 'alert' : 'status'}
                  aria-live="polite"
                  className={[
                    'flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed sm:text-sm',
                    status === 'success'
                      ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
                      : status === 'error'
                        ? 'border-red-500/35 bg-red-500/10 text-red-200'
                        : 'border-accent-indigo/35 bg-accent-indigo/10 text-blue-200',
                  ].join(' ')}
                >
                  {status === 'success' ? (
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <div className="space-y-1.5">
                    <p>{feedbackMessage}</p>
                    {fallbackMailtoUrl ? (
                      <a
                        href={fallbackMailtoUrl}
                        className="inline-flex items-center gap-1.5 font-medium underline underline-offset-4 hover:text-white"
                      >
                        <Mail aria-hidden="true" className="h-3.5 w-3.5" />
                        <span>Open email draft</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  leftIcon={
                    isSubmitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )
                  }
                >
                  {isSubmitting
                    ? 'Sending...'
                    : FORMSPREE_ENDPOINT
                      ? 'Send Message'
                      : 'Compose Email'}
                </Button>

                {!FORMSPREE_ENDPOINT ? (
                  <p className="font-mono text-[11px] text-ink-muted">
                    Configure{' '}
                    <code className="text-ink-secondary">VITE_FORMSPREE_ENDPOINT</code> for direct
                    submit
                  </p>
                ) : null}
              </div>
            </form>
          </Card>
        </MotionReveal>
      </div>
    </Section>
  )
}
