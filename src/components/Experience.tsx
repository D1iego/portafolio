import { usePreferences } from '../context/PreferencesContext'
export function Experience() {
  const { tr } = usePreferences()
  return (
    <section id="trabajo" className="border-t py-12">
      <h2>{tr('Experiencia profesional', 'Professional experience')}</h2>
      <article className="mt-7 grid md:grid-cols-[2fr_3fr] gap-6">
        <div className="timeline">
          <small>Feb 2025 — Feb 2026</small>
          <h3 className="mt-3">{tr('Desarrollador frontend', 'Frontend developer')}</h3>
          <p>
            Paytan y Asociados E.I.R.L.
            <br />
            {tr('Prácticas · ', 'Internship · ')}
            {tr('Lima, Perú', 'Lima, Peru')}
          </p>
        </div>
        <div>
          <h3>Tinkuy</h3>
          <p>
            {tr(
              'Trabajé en una plataforma de comercio electrónico que conecta a artesanos peruanos con compradores de Perú y del extranjero.',
              'I worked on an e-commerce platform connecting Peruvian artisans with buyers in Peru and abroad.',
            )}
          </p>
          <ul className="list-disc pl-5 space-y-3 leading-relaxed text-slate-300 marker:text-teal-300">
            <li>
              {tr(
                'Convertí los diseños de Figma en componentes reutilizables, cuidando la tipografía, los espacios y la alineación de cada pantalla.',
                'I translated Figma designs into reusable components, matching typography, spacing and alignment across screens.',
              )}
            </li>
            <li>
              {tr(
                'Configuré ESLint, Prettier y Husky desde el inicio para detectar errores y mantener un formato de código uniforme.',
                'I set up ESLint, Prettier and Husky to catch errors and keep code formatting consistent.',
              )}
            </li>
            <li>
              {tr(
                'Participé en la integración parcial de las API del backend.',
                'I contributed to the partial integration of backend APIs.',
              )}
            </li>
          </ul>
          <div className="flex gap-2 flex-wrap mt-6">
            {['React', 'Next.js', 'TypeScript', 'Tailwind CSS'].map((t) => (
              <span key={t} className="rounded-full px-3 py-1 text-sm bg-teal-300/10 text-teal-200">
                {t}
              </span>
            ))}
          </div>
        </div>
      </article>
    </section>
  )
}
