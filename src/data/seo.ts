export const site = 'https://portafolio-diego-malasquez.vercel.app/'

export function metadata(lang: 'es' | 'en') {
  const en = lang === 'en'
  const title = 'Diego Malasquez | ' + (en ? 'Frontend developer' : 'Desarrollador frontend')
  const description = en
    ? 'Frontend developer based in Lima, Peru. Explore my React, Next.js and TypeScript projects, e-commerce experience and source code on GitHub.'
    : 'Desarrollador frontend en Lima, Perú. Conoce mis proyectos con React, Next.js y TypeScript, mi experiencia en comercio electrónico y mi código en GitHub.'
  const image = site + 'card-' + lang + '.png'
  const alt = en
    ? 'Diego Malasquez, frontend developer in Lima, Peru. The Andes at sunset.'
    : 'Diego Malasquez, desarrollador frontend en Lima, Perú. Los Andes al atardecer.'

  return {
    lang,
    title,
    description,
    image,
    alt,
    url: en ? site + '?lang=en' : site,
    locale: en ? 'en_US' : 'es_PE',
    alternate: en ? 'es_PE' : 'en_US',
  }
}

// Keep the initial HTML and the live document in sync after a language switch.
export function updateMetadata(lang: 'es' | 'en') {
  const data = metadata(lang)
  document.documentElement.lang = lang
  document.title = data.title
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', data.url)

  const tags = {
    description: data.description,
    'og:title': data.title,
    'og:description': data.description,
    'og:url': data.url,
    'og:locale': data.locale,
    'og:locale:alternate': data.alternate,
    'og:image': data.image,
    'og:image:alt': data.alt,
    'twitter:title': data.title,
    'twitter:description': data.description,
    'twitter:image': data.image,
    'twitter:image:alt': data.alt,
  }
  for (const [key, value] of Object.entries(tags)) {
    document
      .querySelector(`meta[name="${key}"], meta[property="${key}"]`)
      ?.setAttribute('content', value)
  }
}
