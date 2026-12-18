import React,{useState,useEffect,createContext,useContext,type ReactNode} from 'react'
import {createRoot} from 'react-dom/client'
import './style.css'
type Preferences={en:boolean;dark:boolean;setEn:(next:boolean)=>void;setDark:(next:boolean)=>void;tr:(es:string,english:string)=>string}
const Context=createContext<Preferences|null>(null)
function usePreferences(){return useContext(Context)!}
function PreferencesProvider({children}:{children:ReactNode}){
 const [en,updateEn]=useState(()=>new URLSearchParams(location.search).get("lang")==="en"||(!location.search&&localStorage.getItem("portfolio-language")==="en"))
 const [dark,updateDark]=useState(()=>localStorage.getItem("portfolio-theme")!=="light")
 function setEn(next:boolean){updateEn(next);localStorage.setItem("portfolio-language",next?"en":"es");const url=new URL(location.href);url.searchParams.set("lang",next?"en":"es");history.replaceState(null,"",url)}
 function setDark(next:boolean){updateDark(next);localStorage.setItem("portfolio-theme",next?"dark":"light")}
 useEffect(()=>{document.documentElement.lang=en?"en":"es";document.documentElement.dataset.theme=dark?"dark":"light";document.title="Diego Malasquez | "+(en?"Frontend developer":"Desarrollador frontend")},[en,dark])
 return <Context.Provider value={{en,dark,setEn,setDark,tr:(es,english)=>en?english:es}}>{children}</Context.Provider>
}
const mail='diegorma03@gmail.com'
function Andes(){const {tr}=usePreferences();
 return <svg className="andes" onPointerMove={e=>{
 if(e.pointerType!=='mouse') return
 const box=e.currentTarget.getBoundingClientRect()
 e.currentTarget.style.setProperty('--dx',((e.clientX-box.left)/box.width-.5)*12+'px')
}} onPointerLeave={e=>e.currentTarget.style.setProperty('--dx','0px')} viewBox="0 0 540 480" role="img" aria-label={tr("Andes al atardecer","Andes at sunset")}>
 <defs>
 <linearGradient id="sky" x2="0" y2="1"><stop stopColor="#092535"/><stop offset=".69" stopColor="#339f9d"/><stop offset="1" stopColor="#ffe2ab"/></linearGradient>
 <linearGradient id="sun" x2="0" y2="1"><stop stopColor="#fff1be"/><stop offset="1" stopColor="#ff8655"/></linearGradient>
 <clipPath id="frame"><rect x="26" y="34" width="488" height="406" rx="190"/></clipPath>
 </defs>
 <g clipPath="url(#frame)">
 <path fill="url(#sky)" d="M0 0H540V480H0z"/>
 {Array.from({length:85},(_,i)=><circle className="star" style={{animationDelay:(i%9)*.15+"s"}} key={i} cx={i*173%540} cy={i*i*17%213} r={i%3*.45+.4} fill="#fff" opacity=".7"/>)}
 <circle className="sun" cx="318" cy="201" r="97" fill="url(#sun)"/>
 {[0,1,2,3,4].map(i=><path key={i} stroke="#67aeaa" strokeWidth={i+1} d={'M208 '+(204+i*14)+'h220'}/>)}
 <path fill="#32787e" d="M0 255L82 160 127 213 189 182 264 260 366 179 396 209 455 145 540 216V480H0Z"/>
 <path fill="#155366" d="M0 175L106 250 208 126 237 165 251 166 335 268 432 206 540 310V480H0Z"/>
 <path fill="#9ce6d9" d="M124 228L208 126 237 165 251 166 289 213 241 178 247 194 215 158 210 187 199 163 168 212 173 188Z"/>
 <path fill="#0b3649" d="M208 126L228 201 216 197 267 276 171 326 320 285 362 247 438 177 540 260V480H0V232L115 301 191 225Z"/>
 <path className="ridge" fill="#092334" d="M0 213L135 268 259 350 411 281 540 210V480H0Z"/>
 {Array.from({length:23},(_,i)=><path key={i} fill="none" stroke="#40cbb3" opacity=".6" d={'M0 '+(226+i*9)+'C165 '+(246+i*11)+' 220 '+(440+i*4)+' 379 '+(318+i*7)+'T580 '+(248+i*10)}/>)}
 </g>
 <rect x="17" y="25" width="506" height="424" rx="201" stroke="#37616b" fill="none"/>
 <path stroke="#80ffe5" strokeWidth="2" d="M77 72v32M61 88h32M465 369v40M445 389h40"/>
 </svg>
}
import type {IconType} from 'react-icons'
import {FaHtml5,FaCss3Alt,FaReact,FaGitAlt,FaGithub,FaLinkedin} from 'react-icons/fa'
import {SiJavascript,SiTypescript,SiNextdotjs,SiTailwindcss,SiFigma,SiEslint,SiPrettier} from 'react-icons/si'
import {FiSun,FiMoon,FiArrowDown,FiArrowUpRight,FiCopy,FiMail,FiDownload,FiGitCommit} from 'react-icons/fi'
function Technologies(){const {tr}=usePreferences();
type Skill=[string,IconType,string]
const groups:[string,Skill[]][]=[
 ['Frontend', [['React',FaReact,'61dafb'],['Next.js',SiNextdotjs,'ffffff'],['TypeScript',SiTypescript,'529cf3'],['Tailwind CSS',SiTailwindcss,'38bdf8'],['JavaScript',SiJavascript,'f7df1e'],['HTML5',FaHtml5,'ff7043'],['CSS3',FaCss3Alt,'56baff']]],
 [tr('Herramientas','Tools'), [['Git',FaGitAlt,'ff694d'],['GitHub',FaGithub,'ffffff'],['Figma',SiFigma,'fa8ab7'],]] , [tr('Calidad de código','Code quality'), [['ESLint',SiEslint,'a599ff'],['Prettier',SiPrettier,'ffcc74'],['Husky',FiGitCommit,'60e6ce']]]
]

return <section id="tecnologias" className="border-t py-12"><h2>{tr("Tecnologías","Technologies")}</h2>
{groups.map(([name,items])=><div key={name} className="tech"><small>{name}</small>
<ul className="skills">{items.map(([label,Icon,color])=><li key={label} className="chip"><Icon aria-hidden size={23} color={'#'+color}/>{label}</li>)}</ul></div>)}</section>}
const socials:[string,string,IconType][]=[["LinkedIn","https://www.linkedin.com/in/diego-malasquez-aqq28",FaLinkedin],["GitHub","https://github.com/D1iego",FaGithub]]
function Contact(){const {tr}=usePreferences();let [status,set]=useState('')
async function copy(){try{await navigator.clipboard.writeText(mail);set(tr('Correo copiado','Email copied'))}catch{set(tr('Selecciona la dirección para copiarla manualmente.','Select the address to copy it manually.'))}}
return <footer id="contacto" className="border-t py-14"><small>{tr("Contacto","Contact")}</small><h2>{tr("¿Trabajamos juntos?","Let’s work together")}</h2>
<div className="flex items-center gap-4 flex-wrap mt-6"><a className="flex items-center gap-2 text-teal-200 sm:text-2xl" href={'mailto:'+mail}><FiMail/>{mail}</a><button className="chip" onClick={copy}><FiCopy/>{tr("Copiar correo","Copy email")}</button>
{socials.map(([name,url,Icon])=><a key={name} className="chip" href={url}><Icon/>{name}</a>)}</div>
<p role="status" className="mt-3">{status}</p></footer>}
function App(){const {tr,en,setEn,dark,setDark}=usePreferences();return <><a href="#proyectos" className="skip">{tr("Saltar a proyectos","Skip to projects")}</a><main id="inicio">
<nav className="flex items-center gap-3 sm:gap-10 py-6 border-b text-xs sm:text-sm"><a className="mr-auto font-bold text-2xl tracking-tighter" href="#inicio">DM<span className="text-teal-300">.</span></a><a href="#proyectos">{tr("Proyectos","Projects")}</a><a className="techlink" href="#tecnologias">{tr("Tecnologías","Technologies")}</a><a href="#trabajo">{tr("Experiencia","Experience")}</a><a href="#perfil">{tr("Sobre mí","About me")}</a><a href="#contacto">{tr("Contacto","Contact")} <FiArrowUpRight aria-hidden className="inline"/></a><div className="preferences"><div className="languages" role="group" aria-label={tr("Idioma","Language")}>{(["es","en"] as const).map(lang=><button key={lang} lang={lang} aria-pressed={en===(lang==="en")} onClick={()=>setEn(lang==="en")}>{lang.toUpperCase()}</button>)}</div><button className="theme" aria-label={tr(dark?"Usar modo claro":"Usar modo oscuro",dark?"Use light mode":"Use dark mode")} onClick={()=>setDark(!dark)}>{dark?<FiSun/>:<FiMoon/>}</button></div></nav>
<header className="grid md:grid-cols-[1.1fr_1fr] items-center gap-6 py-12 lg:py-20">
<div><small>● &nbsp; {tr("Disponible para trabajar","Available for work")}</small><span className="place">{tr("Lima, Perú","Lima, Peru")}</span><h1>Diego<br/>Malasquez<span className="text-teal-300">.</span></h1>
<div className="text-2xl sm:text-3xl tracking-tight mb-4">{tr("Desarrollador frontend","Frontend developer")}</div>
<p>{tr("Tengo un año de experiencia en comercio electrónico. Transformo diseños de Figma en interfaces con React, Next.js y TypeScript, cuidando cada píxel.","I have a year of experience in e-commerce. I turn Figma designs into pixel-perfect interfaces with React, Next.js and TypeScript.")}</p>
<div className="flex gap-4 flex-wrap items-center mt-8 text-sm font-semibold"><a href="#proyectos" className="rounded-full px-6 py-4 bg-teal-300 text-slate-950">{tr("Ver proyectos","View projects")} <FiArrowDown aria-hidden/></a><a className="flex items-center gap-2" download href="./Diego-Malasquez-CV.pdf"><FiDownload/>{tr("Descargar CV","Download CV (ES)")}</a><a className="flex items-center gap-2 text-teal-200" href={socials[0][1]}><FaLinkedin/> LinkedIn</a></div></div>
<Andes/></header>
<Projects/><Technologies/>
<section id="trabajo" className="border-t py-12"><h2>{tr("Experiencia profesional","Professional experience")}</h2>
<article className="mt-7 grid md:grid-cols-[2fr_3fr] gap-6">
<div className="timeline"><small>Feb 2025 — Feb 2026</small><h3 className="mt-3">{tr("Desarrollador frontend","Frontend developer")}</h3><p>Paytan y Asociados E.I.R.L.<br/>{tr("Prácticas · ","Internship · ")}{tr('Lima, Perú','Lima, Peru')}</p></div>
<div><h3>Tinkuy</h3><p>{tr("Trabajé en una plataforma de comercio electrónico que conecta a artesanos peruanos con compradores de Perú y del extranjero.","I worked on an e-commerce platform connecting Peruvian artisans with buyers in Peru and abroad.")}</p>
<ul className="list-disc pl-5 space-y-3 leading-relaxed text-slate-300 marker:text-teal-300">
<li>{tr("Convertí los diseños de Figma en componentes reutilizables, cuidando la tipografía, los espacios y la alineación de cada pantalla.","I translated Figma designs into reusable components, matching typography, spacing and alignment across screens.")}</li>
<li>{tr("Configuré ESLint, Prettier y Husky desde el inicio para detectar errores y mantener un formato de código uniforme.","I set up ESLint, Prettier and Husky to catch errors and keep code formatting consistent.")}</li>
<li>{tr("Participé en la integración parcial de las API del backend.","I contributed to the partial integration of backend APIs.")}</li></ul>
<div className="flex gap-2 flex-wrap mt-6">{['React','Next.js','TypeScript','Tailwind CSS'].map(t=><span key={t} className="rounded-full px-3 py-1 text-sm bg-teal-300/10 text-teal-200">{t}</span>)}</div></div></article></section>
<section id="perfil" className="border-t py-14 grid md:grid-cols-2 gap-4"><h2>{tr("Sobre mí","About me")}</h2><div><p>{tr("Egresé de Ingeniería de Sistemas Computacionales en la Universidad Privada del Norte. En Tinkuy descubrí cuánto disfruto trabajar en los detalles que dan coherencia a una interfaz.","I graduated from the Computer Systems Engineering program at Universidad Privada del Norte. At Tinkuy I discovered how much I enjoy the details that make an interface feel consistent.")}</p><p className="mt-4">{tr("Me gusta encontrar patrones entre pantallas y convertirlos en componentes que el equipo pueda reutilizar. Busco seguir creciendo en un equipo donde diseño y desarrollo trabajen de cerca.","I like spotting patterns across screens and turning them into reusable components. I want to grow in a team where designers and developers work closely together.")}</p></div></section>
<Contact/></main></>}
createRoot(document.getElementById('root')!).render(<PreferencesProvider><App/></PreferencesProvider>)

function Projects() {
  const { tr } = usePreferences()
  const projects = [
    {
      name: 'FlowTask', image: 'flowtask.jpg', tools: ['React', 'TypeScript', 'Supabase'],
      description: tr('Organicé las tareas en un tablero Kanban y un calendario para que se pueda ver tanto el estado del trabajo como las próximas entregas.', 'I built a Kanban board and calendar so people can track work in progress and see upcoming deadlines.'),
      demo: 'https://flowtask-lac.vercel.app/', repo: 'https://github.com/D1iego/flowtask'
    },
    {
      name: 'Volta', image: 'volta.jpg', tools: ['Next.js', 'TypeScript', 'Zustand'],
      description: tr('Construí el recorrido de compra de una tienda de tecnología, desde buscar un producto en el catálogo hasta revisar el carrito y completar un pedido de prueba.', 'I built the shopping experience for an electronics store, from searching the catalog to reviewing the cart and placing a demo order.'),
      demo: 'https://volta-two-gamma.vercel.app/', repo: 'https://github.com/D1iego/volta',
      review: 'https://github.com/D1iego/volta/pull/1'
    },
    {
      name: 'RetroJump', image: 'retrojump.jpg', tools: ['Unity', 'C#', 'WebGL'],
      description: tr('En este juego de plataformas grupal programé el movimiento, el doble salto y los disparos. También implementé los enemigos, la salud del personaje y el paso entre niveles.', 'For this team platformer I programmed movement, double jumping and shooting. I also implemented enemies, player health and transitions between levels.'),
      demo: 'https://steady-marshmallow-27ff7c.netlify.app/', repo: 'https://github.com/D1iego/Retrojump'
    }
  ]
  return <section id="proyectos" className="border-t py-12">
    <h2>{tr('Proyectos', 'Projects')}</h2>
    <div className="project-grid">{projects.map(project =>
      <article className="project" key={project.name}>
        <img src={'./' + project.image} loading="lazy" alt={tr('Captura de ', 'Screenshot of ') + project.name}/>
        <div className="project-copy">
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          <ul className="stack">{project.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
          <div className="project-links">
            <a href={project.demo}>{project.name === 'RetroJump' ? tr('Jugar', 'Play') : tr('Abrir app', 'Open app')} ↗</a>
            <a href={project.repo}>{tr('Código', 'Source')}</a>
            {project.review && <a href={project.review}>Pull request</a>}
          </div>
        </div>
      </article>
    )}</div>
  </section>
}
