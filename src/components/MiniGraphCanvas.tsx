import { useEffect, useId, useRef, useState } from 'react'

export interface MiniGraphCanvasProps {
  projectId: string
  categoria: string
}

interface GraphNode {
  bx: number
  by: number
  radius: number
  label: string
  color: string
  type: 'client' | 'policy' | 'claim' | 'preference' | 'event' | 'score' | 'negotiation' | 'insurer' | 'renewal'
}

interface TooltipState {
  label: string
  x: number
  y: number
}

const nodes: GraphNode[] = [
  { bx: 0.42, by: 0.38, radius: 14, label: 'Cliente', color: '#3b82f6', type: 'client' },
  { bx: 0.15, by: 0.18, radius: 8, label: 'Apólice', color: '#06b6d4', type: 'policy' },
  { bx: 0.28, by: 0.12, radius: 7, label: 'Apólice', color: '#06b6d4', type: 'policy' },
  { bx: 0.78, by: 0.15, radius: 8, label: 'Sinistro', color: '#f87171', type: 'claim' },
  { bx: 0.88, by: 0.35, radius: 7, label: 'Sinistro', color: '#f87171', type: 'claim' },
  { bx: 0.08, by: 0.55, radius: 6, label: 'Preferência', color: '#8b5cf6', type: 'preference' },
  { bx: 0.32, by: 0.75, radius: 7, label: 'Evento', color: '#22c55e', type: 'event' },
  { bx: 0.52, by: 0.85, radius: 6, label: 'Evento', color: '#22c55e', type: 'event' },
  { bx: 0.75, by: 0.72, radius: 7, label: 'Score', color: '#eab308', type: 'score' },
  { bx: 0.90, by: 0.60, radius: 6, label: 'Score', color: '#eab308', type: 'score' },
  { bx: 0.58, by: 0.18, radius: 7, label: 'Negociação', color: '#f59e0b', type: 'negotiation' },
  { bx: 0.18, by: 0.82, radius: 6, label: 'Seguradora', color: '#38bdf8', type: 'insurer' },
  { bx: 0.68, by: 0.52, radius: 6, label: 'Renovação', color: '#a78bfa', type: 'renewal' },
]

const edges: Array<[number, number]> = [
  [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7],
  [0, 8], [0, 9], [0, 10], [0, 12],
  [1, 11], [1, 12], [2, 10],
  [3, 1], [4, 8],
  [6, 9], [7, 12],
]

export function MiniGraphCanvas({ projectId, categoria }: MiniGraphCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const frameRef = useRef<number | null>(null)
  const hoverRef = useRef(-1)
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const timeRef = useRef(0)
  const [tooltip, setTooltip] = useState<TooltipState | null>(null)
  const instructionsId = useId()

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return
    const canvasElement = canvas
    const containerElement = container

    const context = canvas.getContext('2d')
    if (!context) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0
    let height = 0
    let resizeTimeout = 0

    function resize() {
      const rect = containerElement.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvasElement.width = Math.round(width * dpr)
      canvasElement.height = Math.round(height * dpr)
      canvasElement.style.width = `${width}px`
      canvasElement.style.height = `${height}px`
      context?.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw()
    }

    function nodePosition(node: GraphNode) {
      return { x: node.bx * width, y: node.by * height }
    }

    function findHoveredNode() {
      if (mouseRef.current.x === -1000 && hoverRef.current >= 0) return
      hoverRef.current = -1
      for (let index = 0; index < nodes.length; index += 1) {
        const node = nodes[index]
        if (!node) continue
        const position = nodePosition(node)
        const dx = mouseRef.current.x - position.x
        const dy = mouseRef.current.y - position.y
        if (Math.sqrt(dx * dx + dy * dy) <= node.radius + 12) {
          hoverRef.current = index
          return
        }
      }
    }

    function draw() {
      if (!context) return
      context.clearRect(0, 0, width, height)
      findHoveredNode()
      const hoveredNode = hoverRef.current

      edges.forEach(([a, b], edgeIndex) => {
        const centerX = 0.42
        const centerY = 0.38
        const nodeA = nodes[a]
        const nodeB = nodes[b]
        if (!nodeA || !nodeB) return
        const distanceA = Math.hypot(nodeA.bx - centerX, nodeA.by - centerY)
        const distanceB = Math.hypot(nodeB.bx - centerX, nodeB.by - centerY)
        const startIndex = distanceA <= distanceB ? a : b
        const endIndex = startIndex === a ? b : a
        const startNode = nodes[startIndex]
        const endNode = nodes[endIndex]
        if (!startNode || !endNode) return
        const start = nodePosition(startNode)
        const end = nodePosition(endNode)
        const midpointX = (start.x + end.x) / 2
        const midpointY = (start.y + end.y) / 2
        const sineOffset = Math.sin(edgeIndex * 1.7) * 18
        const controlX = midpointX + sineOffset
        const controlY = midpointY - sineOffset
        const highlighted = hoveredNode === a || hoveredNode === b

        context.beginPath()
        context.moveTo(start.x, start.y)
        context.quadraticCurveTo(controlX, controlY, end.x, end.y)
        context.strokeStyle = `rgba(59, 130, 246, ${highlighted ? 0.35 : 0.1})`
        context.lineWidth = highlighted ? 1.5 : 0.8
        context.stroke()

        if (reducedMotion.matches) return

        const speed = 0.012 + (edgeIndex % 3) * 0.004
        const particleOffset = (timeRef.current * speed + edgeIndex * 0.4) % 1

        ;[particleOffset, (particleOffset + 0.5) % 1].forEach((progress) => {
          const inverse = 1 - progress
          const particleX =
            inverse * inverse * start.x +
            2 * inverse * progress * controlX +
            progress * progress * end.x
          const particleY =
            inverse * inverse * start.y +
            2 * inverse * progress * controlY +
            progress * progress * end.y

          context.beginPath()
          context.arc(particleX, particleY, highlighted ? 2.5 : 1.8, 0, Math.PI * 2)
          context.fillStyle = `rgba(96, 165, 250, ${Math.sin(progress * Math.PI) * (highlighted ? 0.9 : 0.5)})`
          context.fill()
        })
      })

      nodes.forEach((node, index) => {
        const position = nodePosition(node)
        const isHovered = hoveredNode === index
        const isConnected = hoveredNode >= 0 && edges.some(
          ([a, b]) => (a === hoveredNode && b === index) || (b === hoveredNode && a === index),
        )
        const isDimmed = hoveredNode >= 0 && !isHovered && !isConnected
        const pulse = reducedMotion.matches ? 0 : Math.sin(timeRef.current * 0.025 + index * 1.3) * 3
        const glowRadius = node.radius + pulse + (isHovered ? 14 : 8)
        const glow = context.createRadialGradient(position.x, position.y, 0, position.x, position.y, glowRadius)

        glow.addColorStop(0, `${node.color}${isHovered ? '33' : '15'}`)
        glow.addColorStop(1, `${node.color}00`)
        context.beginPath()
        context.arc(position.x, position.y, glowRadius, 0, Math.PI * 2)
        context.fillStyle = glow
        context.fill()

        if (isHovered) {
          context.beginPath()
          context.arc(position.x, position.y, node.radius + 4, 0, Math.PI * 2)
          context.strokeStyle = `${node.color}44`
          context.lineWidth = 1
          context.stroke()
        }

        context.globalAlpha = isDimmed ? 0.25 : 1
        context.beginPath()
        context.arc(position.x, position.y, node.radius, 0, Math.PI * 2)
        context.fillStyle = node.color
        context.fill()

        context.beginPath()
        context.arc(position.x, position.y - node.radius * 0.3, node.radius * 0.5, 0, Math.PI * 2)
        context.fillStyle = 'rgba(255,255,255,0.12)'
        context.fill()

        context.globalAlpha = isDimmed ? 0.15 : isHovered ? 1 : 0.65
        context.font = `${node.type === 'client' ? 700 : isHovered ? 600 : 400} ${node.type === 'client' && isHovered ? 13 : node.type === 'client' ? 12 : isHovered ? 11 : 10}px Inter, sans-serif`
        context.textAlign = 'center'
        context.fillStyle = node.type === 'client' ? '#f1f5f9' : '#e2e8f0'
        context.fillText(node.label, position.x, position.y + node.radius + (isHovered ? 18 : 16))
        context.globalAlpha = 1
      })

      canvasElement.style.cursor = hoveredNode >= 0 ? 'pointer' : 'default'
      if (!reducedMotion.matches && !document.hidden) {
        timeRef.current += 1
      }
    }

    function animate() {
      draw()
      if (!reducedMotion.matches && !document.hidden) {
        frameRef.current = window.requestAnimationFrame(animate)
      } else {
        frameRef.current = null
      }
    }

    function startAnimation() {
      if (frameRef.current !== null) return
      if (reducedMotion.matches || document.hidden) {
        draw()
        return
      }
      frameRef.current = window.requestAnimationFrame(animate)
    }

    function stopAnimation() {
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current)
        frameRef.current = null
      }
    }

    function handleVisibility() {
      if (document.hidden) stopAnimation()
      else startAnimation()
    }

    function handleMotionPreference() {
      stopAnimation()
      startAnimation()
    }

    function handlePointerMove(event: PointerEvent) {
      const rect = canvasElement.getBoundingClientRect()
      mouseRef.current = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      }

      findHoveredNode()
      if (hoverRef.current >= 0) {
        const hoveredNode = nodes[hoverRef.current]
        if (!hoveredNode) return
        const position = nodePosition(hoveredNode)
        setTooltip({
          label: hoveredNode.label,
          x: position.x,
          y: position.y,
        })
      } else {
        setTooltip(null)
      }
      if (reducedMotion.matches) draw()
    }

    function handlePointerLeave() {
      mouseRef.current = { x: -1000, y: -1000 }
      hoverRef.current = -1
      setTooltip(null)
      if (reducedMotion.matches) draw()
    }

    function handleKeyDown(event: KeyboardEvent) {
      const navigationKeys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End', 'Escape']
      if (!navigationKeys.includes(event.key)) return
      event.preventDefault()

      if (event.key === 'Escape') {
        mouseRef.current = { x: -1000, y: -1000 }
        hoverRef.current = -1
        setTooltip(null)
        draw()
        return
      }

      let nextIndex = hoverRef.current
      if (event.key === 'Home') nextIndex = 0
      else if (event.key === 'End') nextIndex = nodes.length - 1
      else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        nextIndex = nextIndex < 0 ? 0 : (nextIndex + 1) % nodes.length
      } else {
        nextIndex = nextIndex < 0 ? nodes.length - 1 : (nextIndex - 1 + nodes.length) % nodes.length
      }

      hoverRef.current = nextIndex
      mouseRef.current = { x: -1000, y: -1000 }
      const node = nodes[nextIndex]
      if (!node) return
      const position = nodePosition(node)
      setTooltip({ label: node.label, x: position.x, y: position.y })
      draw()
    }

    function handleResize() {
      window.clearTimeout(resizeTimeout)
      resizeTimeout = window.setTimeout(resize, 120)
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(container)
    canvas.addEventListener('pointermove', handlePointerMove)
    canvas.addEventListener('pointerleave', handlePointerLeave)
    canvas.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)
    document.addEventListener('visibilitychange', handleVisibility)
    reducedMotion.addEventListener('change', handleMotionPreference)

    resize()
    startAnimation()

    return () => {
      stopAnimation()
      resizeObserver.disconnect()
      canvas.removeEventListener('pointermove', handlePointerMove)
      canvas.removeEventListener('pointerleave', handlePointerLeave)
      canvas.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('visibilitychange', handleVisibility)
      reducedMotion.removeEventListener('change', handleMotionPreference)
      window.clearTimeout(resizeTimeout)
    }
  }, [projectId, categoria])

  return (
    <section className="mini-graph-section" aria-label="Memória em grafo do projeto">
      <h3 className="mini-graph-heading">
        <span>Memória em grafo</span>
        <span className="mini-graph-badge">Tempo real</span>
      </h3>
      <div ref={containerRef} className="mini-graph-container">
        <canvas
          ref={canvasRef}
          className="mini-graph-canvas"
          role="img"
          tabIndex={0}
          aria-describedby={instructionsId}
          aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown Home End Escape"
          aria-label={`Visualização animada da memória em grafo para ${projectId}, categoria ${categoria}`}
        />
        <span id={instructionsId} className="sr-only">
          Use as setas para navegar pelos nós. Pressione Home ou End para ir ao primeiro ou último nó. Escape limpa a seleção.
        </span>
        {tooltip && (
          <span
            className="mini-graph-tooltip"
            role="tooltip"
            style={{ left: tooltip.x, top: tooltip.y }}
          >
            {tooltip.label}
          </span>
        )}
        <span className="sr-only" aria-live="polite">
          {tooltip?.label ?? ''}
        </span>
      </div>
    </section>
  )
}
