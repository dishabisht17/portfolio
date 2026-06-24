import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY })
    const onEnter = (e) => {
      if (e.target.closest('a, button, [data-cursor-hover]')) setHovering(true)
    }
    const onLeave = (e) => {
      if (e.target.closest('a, button, [data-cursor-hover]')) setHovering(false)
    }
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', onEnter)
    window.addEventListener('mouseout', onLeave)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', onEnter)
      window.removeEventListener('mouseout', onLeave)
    }
  }, [])

  return (
    <motion.div
      className="hidden md:block fixed top-0 left-0 z-[200] pointer-events-none rounded-full"
      style={{
        background: hovering
          ? 'transparent'
          : 'linear-gradient(135deg, #8B5CF6, #22D3EE)',
        border: hovering ? '1.5px solid #D946EF' : 'none',
        mixBlendMode: hovering ? 'normal' : 'difference',
      }}
      animate={{
        x: pos.x - (hovering ? 22 : 6),
        y: pos.y - (hovering ? 22 : 6),
        width: hovering ? 44 : 12,
        height: hovering ? 44 : 12,
        opacity: 0.9,
      }}
      transition={{ type: 'spring', stiffness: 400, damping: 35, mass: 0.4 }}
    />
  )
}
