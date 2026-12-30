import { useEffect } from 'react'
export function useScrollReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        target.classList.add('revealed')
        observer.unobserve(target)
      }
    })

    document
      .querySelectorAll('.project, .skills li, #trabajo article, #perfil > div, #contacto')
      .forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])
}
