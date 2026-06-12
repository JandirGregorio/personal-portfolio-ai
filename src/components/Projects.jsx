import ProjectCard from './ProjectCard'
import SectionKicker from './SectionKicker'
import Reveal from './Reveal'
import { projects } from '../data/projects'
import styles from './Projects.module.css'

export default function Projects() {
  return (
    <section
      id="work"
      className="section container"
      aria-labelledby="work-heading"
    >
      <header className={styles.head}>
        <SectionKicker index="01">Selected work</SectionKicker>
        <h2 id="work-heading" className={styles.heading}>
          Things I&apos;ve built
        </h2>
        <p className={styles.lede}>
          A few things I&apos;ve built recently — full-stack apps, APIs, and
          tools. Each one taught me something worth keeping.
        </p>
      </header>

      <div className={styles.grid}>
        {projects.map((project, i) => (
          <Reveal
            key={project.id}
            delay={(i % 3) * 70}
            className={`${styles.cell} ${project.featured ? styles.featuredCell : ''}`}
          >
            <ProjectCard project={project} featured={project.featured} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
