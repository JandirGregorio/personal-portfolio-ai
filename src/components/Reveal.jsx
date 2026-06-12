import { useInView } from '../hooks/useInView'

/**
 * Wraps children in an element that fades/slides up when scrolled
 * into view. Honors prefers-reduced-motion via the global .reveal
 * styles (which simply no-op under reduced motion).
 *
 * @param {number} delay - stagger delay in ms
 * @param {string} as - element tag to render
 */
export default function Reveal({
  children,
  delay = 0,
  as: Tag = 'div',
  className = '',
  ...rest
}) {
  const [ref, inView] = useInView()
  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`.trim()}
      data-visible={inView}
      style={{ '--reveal-delay': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
