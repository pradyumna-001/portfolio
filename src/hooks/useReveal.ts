import { useEffect, useRef, useState } from 'react'

export function useReveal<T extends HTMLElement>(options: IntersectionObserverInit = {}) {
  const ref = useRef<T>(null)
  const [isVisible, setIsVisible] = useState(false)
  const { root = null, rootMargin = '0px 0px -60px 0px', threshold = 0.08 } = options

  useEffect(() => {
    const element = ref.current
    if (!element) return

    let timeoutId: number | undefined
    // Fallback: se o observador não disparar (ex.: visualizadores de arquivo
    // em alguns celulares), o conteúdo aparece mesmo assim após 1s.
    const fallbackId = window.setTimeout(() => setIsVisible(true), 1000)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return
        if (!entry.isIntersecting) return

        const delay = Number.parseInt(entry.target.getAttribute('data-delay') ?? '0', 10)
        timeoutId = window.setTimeout(() => setIsVisible(true), Number.isNaN(delay) ? 0 : delay)
        observer.unobserve(entry.target)
      },
      {
        root,
        rootMargin,
        threshold,
      },
    )

    observer.observe(element)
    return () => {
      if (timeoutId !== undefined) window.clearTimeout(timeoutId)
      window.clearTimeout(fallbackId)
      observer.disconnect()
    }
  }, [root, rootMargin, threshold])

  return [ref, isVisible] as const
}
