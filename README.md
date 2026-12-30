# Diego Malásquez | Portafolio frontend

Portafolio profesional bilingüe con mi experiencia, tecnologías y proyectos personales.

## Demo
https://portafolio-diego-malasquez.vercel.app/

## Tecnologías
- React 19
- TypeScript
- Tailwind CSS
- Vite

## Características
- Español e inglés.
- Modo claro y oscuro.
- Diseño responsive.
- Proyectos: FlowTask, Volta y RetroJump.
- CV descargable en ambos idiomas.

## Desarrollo local
Requiere Node.js 22.12 o superior.

1. Ejecuta `npm ci`.
2. Ejecuta `npm run dev`.

## Producción
Ejecuta `npm run build` para comprobar los tipos y generar el sitio en `dist/`.

## Estructura
- `main.tsx` inicia React y carga las preferencias.
- `src/App.tsx` organiza las secciones de la página.
- `src/components/` contiene la navegación, la ilustración y las secciones.
- `src/context/` gestiona el tema y el idioma.
- `src/hooks/` controla las animaciones al hacer scroll.
- `src/data/` reúne los proyectos y los datos de contacto.
- `style.css`: estilos.
- `public/`: imágenes y ambos CV.



## SEO y tarjetas sociales

Vite usa `index.html` y `src/data/seo.ts` para generar HTML con metadatos en español e inglés.
En producción, `vercel.json` sirve `dist/en.html` cuando la URL incluye `?lang=en`.
Para probar ambas páginas tras compilar, ejecuta `npx vite preview` y abre `/` y `/?lang=en`.

Las tarjetas de 1200 × 630 están en `public/card-es.png` y `public/card-en.png`.
Si cambia el dominio, actualiza `site` en `src/data/seo.ts`, `public/robots.txt`, `public/sitemap.xml` y la URL de la demo.
