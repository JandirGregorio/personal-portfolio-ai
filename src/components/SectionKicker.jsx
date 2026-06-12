import styles from './SectionKicker.module.css'

/**
 * Editorial section overline, e.g. "01 / Selected work".
 * The index number carries the accent color.
 */
export default function SectionKicker({ index, children }) {
  return (
    <p className={styles.kicker}>
      <span className={styles.index}>{index}</span>
      <span className={styles.divider} aria-hidden="true">
        /
      </span>
      {children}
    </p>
  )
}
