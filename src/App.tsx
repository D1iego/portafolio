import { useScrollReveal } from './hooks/useScrollReveal'
import { usePreferences } from './context/PreferencesContext'
import { Navigation } from './components/Navigation'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Technologies } from './components/Technologies'
import { Experience } from './components/Experience'
import { About } from './components/About'
import { Contact } from './components/Contact'
export function App() {
  useScrollReveal()
  const { tr } = usePreferences()
  return (
    <>
      <a href="#proyectos" className="skip">
        {tr('Saltar a proyectos', 'Skip to projects')}
      </a>
      <main id="inicio">
        <Navigation />
        <Hero />
        <Projects />
        <Technologies />
        <Experience />
        <About />
        <Contact />
      </main>
    </>
  )
}
