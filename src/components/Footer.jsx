import JollyRoger from './JollyRoger'
import { profile } from '../data/profile'
import styles from './Footer.module.css'

export default function Footer() {
  const year = 2026 // TODO: set dynamically if you prefer a living year

  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} container`}>
        <p className={styles.copy}>
          © {year} {profile.name}
        </p>
        <a
          href="#home"
          className={styles.mark}
          aria-label="Back to top"
          title="Back to top"
        >
          <JollyRoger size={20} />
        </a>
        <p className={styles.note}>Designed &amp; built with React &amp; Vite</p>
      </div>
    </footer>
  )
}
