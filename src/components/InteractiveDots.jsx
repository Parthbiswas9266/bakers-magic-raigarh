import { useEffect, useRef } from 'react'

export default function InteractiveDots() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let animationFrameId
    let width = 0
    let height = 0
    const spacing = 28
    const mouse = { x: -1000, y: -1000 }
    let dots = []

    const buildDots = () => {
      const parent = canvas.parentElement
      width = canvas.width = parent.offsetWidth
      height = canvas.height = parent.offsetHeight
      dots = []

      for (let x = spacing / 2; x < width; x += spacing) {
        for (let y = spacing / 2; y < height; y += spacing) {
          dots.push({
            baseX: x,
            baseY: y,
            x,
            y,
            radius: 1.5,
          })
        }
      }
    }

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }

    const handleMouseLeave = () => {
      mouse.x = -1000
      mouse.y = -1000
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i]
        const dx = mouse.x - dot.baseX
        const dy = mouse.y - dot.baseY
        const dist = Math.sqrt(dx * dx + dy * dy)
        const maxDist = 140

        if (dist < maxDist) {
          const force = (maxDist - dist) / maxDist
          const angle = Math.atan2(dy, dx)
          const push = force * 14

          // Gently push dots away from cursor and enlarge/warm them up
          dot.x += (dot.baseX - Math.cos(angle) * push - dot.x) * 0.16
          dot.y += (dot.baseY - Math.sin(angle) * push - dot.y) * 0.16
          const r = dot.radius + force * 2.1

          ctx.beginPath()
          ctx.arc(dot.x, dot.y, r, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(166, 58, 23, ${0.18 + force * 0.45})`
          ctx.fill()
        } else {
          dot.x += (dot.baseX - dot.x) * 0.08
          dot.y += (dot.baseY - dot.y) * 0.08

          ctx.beginPath()
          ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2)
          ctx.fillStyle = 'rgba(61, 33, 24, 0.10)'
          ctx.fill()
        }
      }

      animationFrameId = requestAnimationFrame(draw)
    }

    buildDots()
    draw()

    window.addEventListener('resize', buildDots)
    const parent = canvas.parentElement
    parent.addEventListener('mousemove', handleMouseMove)
    parent.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', buildDots)
      parent.removeEventListener('mousemove', handleMouseMove)
      parent.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 w-full h-full z-0"
      aria-hidden="true"
    />
  )
}