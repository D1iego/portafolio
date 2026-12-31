import { usePreferences } from '../context/PreferencesContext'
import { useRef, useState } from 'react'
import { FiMenu, FiX, FiSun, FiMoon, FiArrowUpRight } from 'react-icons/fi'
export function Navigation() {
  const { tr, en, setEn, dark, setDark } = usePreferences()
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  return (
    <nav
      className="flex items-center py-6 border-b text-sm"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          setOpen(false)
          toggle.current?.focus()
        }
      }}
    >
      <a
        className="mr-auto font-bold text-2xl tracking-tighter"
        href="#inicio"
        onClick={() => setOpen(false)}
      >
        DM<span className="text-teal-300">.</span>
      </a>
      <button
        ref={toggle}
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="sections"
        aria-label={open ? tr('Cerrar menú', 'Close menu') : tr('Abrir menú', 'Open menu')}
        onClick={() => setOpen(!open)}
      >
        {open ? <FiX /> : <FiMenu />}
      </button>
      <div id="sections" onClick={() => setOpen(false)}>
        <a href="#proyectos">{tr('Proyectos', 'Projects')}</a>
        <a href="#tecnologias">{tr('Tecnologías', 'Technologies')}</a>
        <a href="#trabajo">{tr('Experiencia', 'Experience')}</a>
        <a href="#perfil">{tr('Sobre mí', 'About me')}</a>
        <a href="#contacto">
          {tr('Contacto', 'Contact')} <FiArrowUpRight aria-hidden className="inline" />
        </a>
      </div>
      <div className="preferences">
        <div className="languages" role="group" aria-label={tr('Idioma', 'Language')}>
          {(['es', 'en'] as const).map((lang) => (
            <button
              key={lang}
              lang={lang}
              aria-pressed={en === (lang === 'en')}
              onClick={() => setEn(lang === 'en')}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>
        <button
          className="theme"
          aria-label={tr(
            dark ? 'Usar modo claro' : 'Usar modo oscuro',
            dark ? 'Use light mode' : 'Use dark mode',
          )}
          onClick={() => setDark(!dark)}
        >
          {dark ? <FiSun /> : <FiMoon />}
        </button>
      </div>
    </nav>
  )
}
