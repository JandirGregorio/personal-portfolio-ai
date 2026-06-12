import SectionKicker from './SectionKicker'
import Reveal from './Reveal'
import { profile } from '../data/profile'
import styles from './About.module.css'

export default function About() {
  const { bio, skills, creed, name } = profile
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .join('')

  return (
    <section
      id="about"
      className="section container"
      aria-labelledby="about-heading"
    >
      <header className={styles.head}>
        <SectionKicker index="02">About me</SectionKicker>
        <h2 id="about-heading" className={styles.heading}>
          A bit about me
        </h2>
      </header>

      <div className={styles.grid}>
        {/* Portrait tile */}
        <Reveal className={`${styles.tile} ${styles.portrait}`}>
          {/* TODO: swap this initials avatar for a real photo:
              <img src="/jandir.jpg" alt="Jandir Gregorio" /> */}
          <div className={styles.avatar} aria-hidden="true">
            {initials}
          </div>
          <p className={styles.portraitCaption}>
            That&apos;s me — building on the PERN stack and Python.
          </p>
        </Reveal>

        {/* Bio tile */}
        <Reveal className={`${styles.tile} ${styles.bio}`} delay={80}>
          {bio.map((para, i) => (
            <p key={i} className={styles.bioPara}>
              {para}
            </p>
          ))}
        </Reveal>

        {/* Skills tile */}
        <Reveal className={`${styles.tile} ${styles.skills}`} delay={120}>
          <h3 className={styles.tileTitle}>Toolbox</h3>
          <ul className={styles.chips}>
            {skills.map((s) => (
              <li key={s} className={styles.chip}>
                {s}
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Creed tile */}
        <Reveal className={`${styles.tile} ${styles.creed}`} delay={160}>
          <h3 className={styles.tileTitle}>Code by</h3>
          <ul className={styles.creedList}>
            {creed.map((c) => (
              <li key={c} className={styles.creedItem}>
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
