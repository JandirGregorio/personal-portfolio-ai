import { useState } from 'react'
import SectionKicker from './SectionKicker'
import Icon from './Icon'
import Reveal from './Reveal'
import { profile } from '../data/profile'
import styles from './Contact.module.css'

const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID
const FORM_ENABLED = Boolean(FORMSPREE_ID) && !FORMSPREE_ID.startsWith('TODO')
const FORM_ENDPOINT = `https://formspree.io/f/${FORMSPREE_ID}`

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Contact() {
  const { email, socials, resumeUrl } = profile
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error

  function validate() {
    const next = {}
    if (!values.name.trim()) next.name = 'Please tell me your name.'
    if (!values.email.trim()) next.email = 'An email lets me reply.'
    else if (!EMAIL_RE.test(values.email))
      next.email = 'That email doesn’t look right.'
    if (!values.message.trim()) next.message = 'A short message, please.'
    return next
  }

  function handleBlur(e) {
    const { name } = e.target
    const next = validate()
    setErrors((prev) => ({ ...prev, [name]: next[name] }))
  }

  function handleChange(e) {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.values(next).some(Boolean)) {
      // Focus the first invalid field.
      const firstInvalid = ['name', 'email', 'message'].find((k) => next[k])
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }
    if (!FORM_ENABLED) return

    setStatus('submitting')
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(e.target),
      })
      if (res.ok) {
        setStatus('success')
        setValues({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      id="contact"
      className="section container"
      aria-labelledby="contact-heading"
    >
      <header className={styles.head}>
        <SectionKicker index="03">Contact</SectionKicker>
        <h2 id="contact-heading" className={styles.heading}>
          Let&apos;s build something
        </h2>
        <p className={styles.lede}>
          Got a project, a role, or just want to talk shop? Drop me a line —
          I read everything.
        </p>
      </header>

      <div className={styles.grid}>
        {/* Links tile */}
        <Reveal className={`${styles.tile} ${styles.linksTile}`}>
          <a href={`mailto:${email}`} className={styles.emailBig}>
            {email}
          </a>
          <ul className={styles.socials}>
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  className={styles.social}
                  {...(s.icon !== 'mail'
                    ? { target: '_blank', rel: 'noreferrer' }
                    : {})}
                >
                  <Icon name={s.icon} size={20} />
                  <span className={styles.socialLabel}>{s.label}</span>
                  <span className={styles.socialHandle}>{s.handle}</span>
                  <Icon name="arrowUpRight" size={16} className={styles.socialArrow} />
                </a>
              </li>
            ))}
          </ul>
          {resumeUrl && (
            <a href={resumeUrl} className={styles.resume} download>
              <Icon name="download" size={18} />
              Download résumé
            </a>
          )}
        </Reveal>

        {/* Form tile */}
        <Reveal className={`${styles.tile} ${styles.formTile}`} delay={80}>
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'err-name' : undefined}
              />
              {errors.name && (
                <p id="err-name" className={styles.error} role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'err-email' : undefined}
              />
              {errors.email && (
                <p id="err-email" className={styles.error} role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={values.message}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'err-message' : undefined}
              />
              {errors.message && (
                <p id="err-message" className={styles.error} role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className={styles.submit}
              disabled={status === 'submitting' || !FORM_ENABLED}
            >
              {status === 'submitting' ? 'Sending…' : 'Send message'}
              {status !== 'submitting' && <Icon name="arrow" size={18} />}
            </button>

            {/* Live region for submit + config feedback. */}
            <p className={styles.formStatus} role="status" aria-live="polite">
              {!FORM_ENABLED &&
                'Form delivery isn’t configured yet — please use the email link above.'}
              {FORM_ENABLED &&
                status === 'success' &&
                'Thanks! Your message is on its way.'}
              {FORM_ENABLED &&
                status === 'error' &&
                'Something went wrong. Please email me directly instead.'}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
