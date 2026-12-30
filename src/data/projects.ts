import type { Preferences } from '../context/PreferencesContext'
export function getProjects(tr: Preferences['tr']) {
  return [
    {
      name: 'FlowTask',
      image: 'flowtask.jpg',
      tools: ['React', 'TypeScript', 'Supabase'],
      description: tr(
        'Organicé las tareas en un tablero Kanban y un calendario para que se pueda ver tanto el estado del trabajo como las próximas entregas.',
        'I built a Kanban board and calendar so people can track work in progress and see upcoming deadlines.',
      ),
      demo: 'https://flowtask-lac.vercel.app/',
      repo: 'https://github.com/D1iego/flowtask',
    },
    {
      name: 'Volta',
      image: 'volta.jpg',
      tools: ['Next.js', 'TypeScript', 'Zustand'],
      description: tr(
        'Construí el recorrido de compra de una tienda de tecnología, desde buscar un producto en el catálogo hasta revisar el carrito y completar un pedido de prueba.',
        'I built the shopping experience for an electronics store, from searching the catalog to reviewing the cart and placing a demo order.',
      ),
      demo: 'https://volta-two-gamma.vercel.app/',
      repo: 'https://github.com/D1iego/volta',
    },
    {
      name: 'RetroJump',
      image: 'retrojump.jpg',
      tools: ['Unity', 'C#', 'WebGL'],
      description: tr(
        'En este juego de plataformas grupal programé el movimiento, el doble salto y los disparos. También implementé los enemigos, la salud del personaje y el paso entre niveles.',
        'For this team platformer I programmed movement, double jumping and shooting. I also implemented enemies, player health and transitions between levels.',
      ),
      demo: 'https://steady-marshmallow-27ff7c.netlify.app/',
      repo: 'https://github.com/D1iego/Retrojump',
    },
  ]
}
