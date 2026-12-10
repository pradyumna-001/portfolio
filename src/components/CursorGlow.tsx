import { useEffect, useRef, useState } from 'react'

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 768px)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const updateEnabled = () => {
      setEnabled(!mobileQuery.matches && !motionQuery.matches)
    }

    updateEnabled()
    mobileQuery.addEventListener('change', updateEnabled)
    motionQuery.addEventListener('change', updateEnabled)

    return () => {
      mobileQuery.removeEventListener('change', updateEnabled)
      motionQuery.removeEventListener('change', updateEnabled)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return

    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0
    let animationFrame = 0

    const handleMouseMove = (event: MouseEvent) => {
      targetX = event.clientX
      targetY = event.clientY
      if (glowRef.current) {
        glowRef.current.style.opacity = '1'
      }
    }

    const handleMouseLeave = () => {
      if (glowRef.current) {
        glowRef.current.style.opacity = '0'
      }
    }

    const animate = () => {
      currentX += (targetX - currentX) * 0.08
      currentY += (targetY - currentY) * 0.08

      if (glowRef.current) {
        glowRef.current.style.left = `${currentX}px`
        glowRef.current.style.top = `${currentY}px`
      }

      animationFrame = window.requestAnimationFrame(animate)
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.documentElement.addEventListener('mouseleave', handleMouseLeave)
    animationFrame = window.requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave)
      window.cancelAnimationFrame(animationFrame)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div
      ref={glowRef}
      className="fixed pointer-events-none z-[1] rounded-full opacity-0 transition-opacity duration-300"
      style={{
        width: '600px',
        height: '600px',
        transform: 'translate(-50%, -50%)',
        background:
          'radial-gradient(circle, rgba(59, 130, 246, 0.06) 0%, transparent 70%)',
        left: 0,
        top: 0,
      }}
      aria-hidden="true"
    />
  )
}
