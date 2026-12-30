import { usePreferences } from '../context/PreferencesContext'
import { useState } from 'react'
import { FiCopy, FiMail } from 'react-icons/fi'
import { mail, socials } from '../data/contact'
export function Contact() {
  const { tr } = usePreferences()
  const [status, setStatus] = useState<'copied' | 'manual' | null>(null)
  async function copy() {
    try {
      await navigator.clipboard.writeText(mail)
      setStatus('copied')
    } catch {
      setStatus('manual')
    }
  }
  return (
    <footer id="contacto" className="border-t py-14">
      <small>{tr('Contacto', 'Contact')}</small>
      <h2>{tr('¿Trabajamos juntos?', 'Let’s work together')}</h2>
      <div className="flex items-center gap-4 flex-wrap mt-6">
        <a className="flex items-center gap-2 text-teal-200 sm:text-2xl" href={'mailto:' + mail}>
          <FiMail />
          {mail}
        </a>
        <button className="chip" onClick={copy}>
          <FiCopy />
          {tr('Copiar correo', 'Copy email')}
        </button>
        {socials.map(([name, url, Icon]) => (
          <a key={name} className="chip" href={url}>
            <Icon />
            {name}
          </a>
        ))}
      </div>
      <p role="status" className="mt-3">
        {status === 'copied' && tr('Correo copiado', 'Email copied')}
        {status === 'manual' &&
          tr(
            'Selecciona la dirección para copiarla manualmente.',
            'Select the address to copy it manually.',
          )}
      </p>
    </footer>
  )
}
