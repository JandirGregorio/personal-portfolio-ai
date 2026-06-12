import JollyRoger from './JollyRoger'
import Icon from './Icon'
import Reveal from './Reveal'
import { profile } from '../data/profile'
import styles from './Hero.module.css'

export default function Hero() {
  const { name, role, affiliation, intro, stats, now } = profile

  return (
    <section
      id="home"
      className={`${styles.hero} container`}
      aria-labelledby="hero-name"
    >
      <div className={styles.grid}>
        {/* Identity tile */}
        <Reveal className={`${styles.tile} ${styles.identity}`}>
          <p className={styles.eyebrow}>
            <span className={styles.statusDot} aria-hidden="true" />
            Available for opportunities
          </p>
          <h1 id="hero-name" className={styles.name}>
            {name}
          </h1>
          <p className={styles.role}>
            {role} <span className={styles.affiliation}>· {affiliation}</span>
          </p>
          <p className={styles.intro}>{intro}</p>
          <div className={styles.ctas}>
            <a href="#work" className={styles.ctaPrimary}>
              View work
              <Icon name="arrow" size={18} />
            </a>
            <a href="#contact" className={styles.ctaGhost}>
              Get in touch
            </a>
          </div>
          <JollyRoger
            size={260}
            className={styles.watermark}
          />
        </Reveal>

        {/* Stats tile */}
        <Reveal className={`${styles.tile} ${styles.stats}`} delay={80}>
          <ul className={styles.statList}>
            {stats.map((s) => (
              <li key={s.label} className={styles.stat}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Now-playing tile (a small personality hint) */}
        <Reveal
          className={`${styles.tile} ${styles.watching}`}
          delay={160}
        >
          <p className={styles.watchingKicker}>
            <Icon name="external" size={14} />
            {now.label}
          </p>
          <p className={styles.watchingTitle}>{now.title}</p>
          <p className={styles.watchingDetail}>{now.detail}</p>
          <div
            className={styles.progressTrack}
            role="img"
            aria-label={`${now.title}, ${now.detail}, around ${Math.round(
              now.progress * 100,
            )} percent through`}
          >
            <span
              className={styles.progressFill}
              style={{ '--w': now.progress }}
            />
          </div>
          <p className={styles.watchingEp}>{now.meta}</p>
        </Reveal>
      </div>
    </section>
  )
}
