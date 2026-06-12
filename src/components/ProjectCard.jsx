import Icon from './Icon'
import styles from './Projects.module.css'

/**
 * A single project tile. The whole card is an <article>; links are
 * real anchors. `featured` makes it span the larger bento cell.
 */
export default function ProjectCard({ project, featured = false }) {
  const { title, description, tech, repo, live, accent } = project
  const titleId = `project-${project.id}`

  return (
    <article
      className={`${styles.card} ${featured ? styles.featured : ''}`}
      aria-labelledby={titleId}
      style={{ '--card-accent': accent }}
    >
      <div className={styles.cover} aria-hidden="true">
        <Icon name="code" size={featured ? 40 : 30} className={styles.coverIcon} />
      </div>

      <div className={styles.body}>
        <h3 id={titleId} className={styles.cardTitle}>
          {title}
        </h3>
        <p className={styles.cardDesc}>{description}</p>

        <ul className={styles.tech}>
          {tech.map((t) => (
            <li key={t} className={styles.chip}>
              {t}
            </li>
          ))}
        </ul>

        <div className={styles.cardLinks}>
          {live && (
            <a
              href={live}
              className={styles.cardLink}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="external" size={16} />
              Live demo
              <span className="sr-only"> for {title} (opens in a new tab)</span>
            </a>
          )}
          {repo && (
            <a
              href={repo}
              className={styles.cardLink}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="github" size={16} />
              Code
              <span className="sr-only"> for {title} (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
