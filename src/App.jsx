import { useEffect } from 'react'
import Nav from './components/Nav'
import FlowerField from './components/FlowerField'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useTheme } from './hooks/useTheme'
import { useScrollSpy } from './hooks/useScrollSpy'
import { useScrollProgress } from './hooks/useScrollProgress'
import { sections } from './data/profile'

const sectionIds = sections.map((s) => s.id)

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const activeId = useScrollSpy(sectionIds)
  const progress = useScrollProgress()

  // Remove the first-paint transition guard once mounted so theme
  // changes animate but the initial render doesn't flash.
  useEffect(() => {
    document.body.classList.add('no-transition')
    const id = window.requestAnimationFrame(() => {
      document.body.classList.remove('no-transition')
    })
    return () => window.cancelAnimationFrame(id)
  }, [])

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <FlowerField theme={theme} />

      <Nav
        activeId={activeId}
        progress={progress}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main">
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
