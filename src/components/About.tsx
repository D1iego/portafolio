import { usePreferences } from '../context/PreferencesContext'
export function About() {
  const { tr } = usePreferences()
  return (
    <section id="perfil" className="border-t py-14 grid md:grid-cols-2 gap-4">
      <h2>{tr('Sobre mí', 'About me')}</h2>
      <div>
        <p>
          {tr(
            'Egresé de Ingeniería de Sistemas Computacionales en la Universidad Privada del Norte. En Tinkuy descubrí cuánto disfruto trabajar en los detalles que dan coherencia a una interfaz.',
            'I graduated from the Computer Systems Engineering program at Universidad Privada del Norte. At Tinkuy I discovered how much I enjoy the details that make an interface feel consistent.',
          )}
        </p>
        <p className="mt-4">
          {tr(
            'Me gusta encontrar patrones entre pantallas y convertirlos en componentes que el equipo pueda reutilizar. Busco seguir creciendo en un equipo donde diseño y desarrollo trabajen de cerca.',
            'I like spotting patterns across screens and turning them into reusable components. I want to grow in a team where designers and developers work closely together.',
          )}
        </p>
      </div>
    </section>
  )
}
