import { useEffect, useState } from 'react'
import JollyRoger from './JollyRoger'
import ThemeToggle from './ThemeToggle'
import { sections } from '../data/profile'
import styles from './Nav.module.css'

/**
 * Floating sticky pill nav: jolly roger logo, section links with
 * scroll-spy (aria-current), theme toggle, and a thin scroll-progress
 * bar.
 */
export default function Nav({ activeId, progress, theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={styles.header}>
      <nav
        className={styles.pill}
        data-scrolled={scrolled}
        aria-label="Primary"
      >
        <a href="#home" className={styles.brand} aria-label={`${'Jandir Gregorio'} — home`}>
          <JollyRoger size={28} className={styles.logo} />
          <span className={styles.wordmark}>Jandir&nbsp;G.</span>
        </a>

        <ul className={styles.links}>
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className={styles.link}
                aria-current={activeId === s.id ? 'true' : undefined}
              >
                <span className={styles.linkIndex} aria-hidden="true">
                  {s.index}
                </span>
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>

        {/* Scroll-progress bar */}
        <div
          className={styles.progress}
          style={{ '--progress': progress }}
          aria-hidden="true"
        />
      </nav>
    </header>
  )
}
