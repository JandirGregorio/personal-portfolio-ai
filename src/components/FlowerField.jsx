import { useEffect, useRef } from 'react'
import styles from './FlowerField.module.css'

/**
 * Interactive flower-field backdrop. Renders a grid of tiny dots that
 * bloom into 5-petal flowers and warm toward a rose tint as the cursor
 * approaches — a quiet nod to Clair Obscur: Expedition 33.
 *
 * Implemented on <canvas> for smoothness. Sits behind all content with
 * pointer-events disabled; the cursor is tracked on the window. Honors
 * prefers-reduced-motion (no idle sway; only a brief settle on move).
 */
const SPACING = 56 // px between grid points
const RADIUS = 150 // cursor influence radius
const PETALS = 5
const BASE_SIZE = 1.5 // resting "dot" radius
const MAX_SIZE = 7.5 // bloomed flower size near cursor
const BASE_ALPHA = 0.16
const MAX_ALPHA = 0.85

// Resting (gray) and bloomed (rose) colors per theme.
const PALETTES = {
  light: { base: [120, 120, 132], glow: [212, 110, 144] },
  dark: { base: [150, 150, 166], glow: [233, 156, 176] },
}

export default function FlowerField({ theme }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const palette = PALETTES[theme] || PALETTES.light

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let width = 0
    let height = 0
    let points = []
    let raf = null
    let running = false
    let tick = 0

    const target = { x: -9999, y: -9999 }
    const smooth = { x: -9999, y: -9999 }

    const mix = (a, b, f) => [
      a[0] + (b[0] - a[0]) * f,
      a[1] + (b[1] - a[1]) * f,
      a[2] + (b[2] - a[2]) * f,
    ]
    const rgba = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`

    function build() {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      points = []
      const cols = Math.ceil(width / SPACING) + 1
      const rows = Math.ceil(height / SPACING) + 1
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          points.push({
            x: c * SPACING + (Math.random() - 0.5) * SPACING * 0.4,
            y: r * SPACING + (Math.random() - 0.5) * SPACING * 0.4,
            rot: Math.random() * Math.PI * 2,
            phase: Math.random() * Math.PI * 2,
            dir: Math.random() > 0.5 ? 1 : -1,
          })
        }
      }
    }

    function drawFlower(x, y, size, rot, color, alpha) {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rot)
      ctx.fillStyle = rgba(color, alpha)
      const step = (Math.PI * 2) / PETALS
      for (let i = 0; i < PETALS; i++) {
        ctx.rotate(step)
        ctx.beginPath()
        ctx.ellipse(0, -size * 0.95, size * 0.45, size * 0.95, 0, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.beginPath()
      ctx.arc(0, 0, size * 0.34, 0, Math.PI * 2)
      ctx.fillStyle = rgba(color, Math.min(1, alpha * 1.3))
      ctx.fill()
      ctx.restore()
    }

    function render() {
      ctx.clearRect(0, 0, width, height)
      const mx = smooth.x
      const my = smooth.y
      for (let i = 0; i < points.length; i++) {
        const p = points[i]
        const dx = p.x - mx
        const dy = p.y - my
        const dist = Math.sqrt(dx * dx + dy * dy)
        const lin = dist < RADIUS ? 1 - dist / RADIUS : 0
        const f = lin * lin * (3 - 2 * lin) // smoothstep
        const size = BASE_SIZE + (MAX_SIZE - BASE_SIZE) * f
        const alpha = BASE_ALPHA + (MAX_ALPHA - BASE_ALPHA) * f
        const color = mix(palette.base, palette.glow, f)
        const sway = reduce ? 0 : Math.sin(tick * 0.02 + p.phase) * 0.12 * p.dir
        drawFlower(p.x, p.y, size, p.rot + sway + f * 0.7 * p.dir, color, alpha)
      }
    }

    function loop() {
      tick += 1
      smooth.x += (target.x - smooth.x) * 0.18
      smooth.y += (target.y - smooth.y) * 0.18
      render()

      const settling =
        Math.abs(target.x - smooth.x) > 0.5 ||
        Math.abs(target.y - smooth.y) > 0.5
      const cursorOnPage = target.x > -9000
      // Keep animating for idle sway while the cursor is on the page;
      // under reduced-motion only run long enough to settle a move.
      if ((!reduce && cursorOnPage) || settling) {
        raf = requestAnimationFrame(loop)
      } else {
        running = false
        render()
      }
    }

    function start() {
      if (running) return
      running = true
      raf = requestAnimationFrame(loop)
    }

    function onMove(e) {
      target.x = e.clientX
      target.y = e.clientY
      if (smooth.x < -9000) {
        smooth.x = target.x
        smooth.y = target.y
      }
      start()
    }
    function onLeaveWindow(e) {
      if (!e.relatedTarget) {
        target.x = -9999
        target.y = -9999
        start()
      }
    }
    function onResize() {
      build()
      render()
    }

    build()
    render()
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseout', onLeaveWindow, { passive: true })
    window.addEventListener('resize', onResize)

    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseout', onLeaveWindow)
      window.removeEventListener('resize', onResize)
    }
  }, [theme])

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
}
