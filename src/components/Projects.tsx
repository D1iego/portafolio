import { usePreferences } from '../context/PreferencesContext'
import { getProjects } from '../data/projects'
export function Projects() {
  const { tr } = usePreferences()
  const projects = getProjects(tr)
  return (
    <section id="proyectos" className="border-t py-12">
      <h2>{tr('Proyectos', 'Projects')}</h2>
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project" key={project.name}>
            <div className="overflow-hidden">
              <img
                src={'./' + project.image}
                srcSet={project.srcSet}
                sizes="(max-width: 760px) 89vw, (max-width: 1337px) calc(44.5vw - 10px), 585px"
                loading="lazy"
                alt={tr('Captura de ', 'Screenshot of ') + project.name}
              />
            </div>
            <div className="project-copy">
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <ul className="stack">
                {project.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
              <div className="project-links">
                <a href={project.demo}>
                  {project.name === 'RetroJump' ? tr('Jugar', 'Play') : tr('Abrir app', 'Open app')}{' '}
                  <span className="sr-only">{project.name}</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <a href={project.repo}>
                  {tr('Código', 'Source')}
                  <span className="sr-only">
                    {tr(' de ', ' for ')}
                    {project.name}
                  </span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
