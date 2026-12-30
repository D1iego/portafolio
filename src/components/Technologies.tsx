import { usePreferences } from '../context/PreferencesContext'
import type { IconType } from 'react-icons'
import { FaHtml5, FaCss3Alt, FaReact, FaGitAlt, FaGithub } from 'react-icons/fa'
import {
  SiJavascript,
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiFigma,
  SiEslint,
  SiPrettier,
} from 'react-icons/si'
import { FiGitCommit } from 'react-icons/fi'
export function Technologies() {
  const { tr } = usePreferences()
  type Skill = [string, IconType, string]
  const groups: [string, Skill[]][] = [
    [
      'Frontend',
      [
        ['React', FaReact, '61dafb'],
        ['Next.js', SiNextdotjs, 'ffffff'],
        ['TypeScript', SiTypescript, '529cf3'],
        ['Tailwind CSS', SiTailwindcss, '38bdf8'],
        ['JavaScript', SiJavascript, 'f7df1e'],
        ['HTML5', FaHtml5, 'ff7043'],
        ['CSS3', FaCss3Alt, '56baff'],
      ],
    ],
    [
      tr('Herramientas', 'Tools'),
      [
        ['Git', FaGitAlt, 'ff694d'],
        ['GitHub', FaGithub, 'ffffff'],
        ['Figma', SiFigma, 'fa8ab7'],
      ],
    ],
    [
      tr('Calidad de código', 'Code quality'),
      [
        ['ESLint', SiEslint, 'a599ff'],
        ['Prettier', SiPrettier, 'ffcc74'],
        ['Husky', FiGitCommit, '60e6ce'],
      ],
    ],
  ]

  return (
    <section id="tecnologias" className="border-t py-12">
      <h2>{tr('Tecnologías', 'Technologies')}</h2>
      {groups.map(([name, items]) => (
        <div key={items[0][0]} className="tech">
          <small>{name}</small>
          <ul className="skills">
            {items.map(([label, Icon, color], index) => (
              <li key={label} className="chip" style={{ animationDelay: index * 40 + 'ms' }}>
                <Icon aria-hidden size={23} color={'#' + color} />
                {label}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}
