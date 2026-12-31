import { usePreferences } from '../context/PreferencesContext'
import { Andes } from './Andes'
import { socials } from '../data/contact'
import { FaLinkedin } from 'react-icons/fa'
import { FiDownload, FiArrowDown } from 'react-icons/fi'
export function Hero() {
  const { tr } = usePreferences()
  return (
    <header className="grid md:grid-cols-[1.1fr_1fr] items-center gap-6 py-12 lg:py-20">
      <div>
        <small className="availability">
          {tr('Disponible para trabajar', 'Available for work')}
        </small>
        <span className="place">{tr('Lima, Perú', 'Lima, Peru')}</span>
        <h1>
          Diego
          <br />
          Malasquez<span className="text-teal-300">.</span>
        </h1>
        <div className="text-2xl sm:text-3xl tracking-tight mb-4">
          {tr('Desarrollador frontend', 'Frontend developer')}
        </div>
        <p>
          {tr(
            'Tengo un año de experiencia en comercio electrónico. Transformo diseños de Figma en interfaces con React, Next.js y TypeScript, cuidando cada píxel.',
            'I have a year of experience in e-commerce. I turn Figma designs into pixel-perfect interfaces with React, Next.js and TypeScript.',
          )}
        </p>
        <div className="hero-actions flex gap-4 flex-wrap items-center mt-8 text-sm font-semibold">
          <a
            href="#proyectos"
            className="inline-flex items-center gap-2 rounded-full px-6 py-4 bg-teal-300 text-slate-950"
          >
            {tr('Ver proyectos', 'View projects')} <FiArrowDown aria-hidden />
          </a>
          <a
            className="flex items-center gap-2"
            download
            href={tr('./Diego-Malasquez-CV.pdf', './Diego-Malasquez-Frontend-Resume.pdf')}
          >
            <FiDownload />
            {tr('Descargar CV', 'Download CV')}
          </a>
          <a className="flex items-center gap-2 text-teal-200" href={socials[0][1]}>
            <FaLinkedin /> LinkedIn
          </a>
        </div>
      </div>
      <Andes />
    </header>
  )
}
