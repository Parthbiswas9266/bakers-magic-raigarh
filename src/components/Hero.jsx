import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { UtensilsCrossed } from 'lucide-react'
import InteractiveDots from './InteractiveDots'

const FLOATING_CHIPS = [
  { size: 'w-4 h-4', pos: 'top-8 -left-10 sm:-left-16', color: 'bg-[#3D2118]', depth: 26, rotate: 20 },
  { size: 'w-3 h-3', pos: 'top-24 -right-8 sm:-right-14', color: 'bg-[#A63A17]', depth: -22, rotate: 45 },
  { size: 'w-5 h-3.5', pos: 'bottom-28 -left-12 sm:-left-20', color: 'bg-[#6F3B27]', depth: -30, rotate: -18 },
  { size: 'w-4 h-4', pos: 'bottom-14 -right-10 sm:-right-16', color: 'bg-[#3D2118]', depth: 28, rotate: 35 },
  { size: 'w-2.5 h-2.5', pos: '-top-6 left-16', color: 'bg-[#C98D68]', depth: -18, rotate: 12 },
  { size: 'w-3.5 h-2.5', pos: '-bottom-6 right-16', color: 'bg-[#A63A17]/80', depth: 22, rotate: -30 },
]

export default function Hero() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2
      const y = (e.clientY / window.innerHeight - 0.5) * 2
      setMouse({ x, y })
    }
    window.addEventListener('mousemove', handleMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  return (
    <section
      id="top"
      className="relative pt-12 pb-20 md:pt-16 md:pb-28 overflow-hidden bg-[#F6F1EA]"
    >
      {/* Mouse-reactive dot grid background */}
      <InteractiveDots />

      <div className="max-w-6xl mx-auto px-5 relative z-10">
        {/* Decorative curved ribbon behind hero */}
        <svg
          viewBox="0 0 1200 220"
          className="pointer-events-none absolute top-1/2 -left-10 w-[115%] -translate-y-1/2 opacity-30"
          fill="none"
        >
          <path
            d="M0 150 C 260 220, 420 20, 680 120 C 920 210, 1080 60, 1200 90"
            stroke="#C98D68"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center relative z-10"
        >
          <h1 className="font-display font-bold text-5xl sm:text-6xl md:text-8xl leading-[0.98] tracking-tight text-[#3D2118]">
            An Elevated{' '}
            <span className="text-[#A63A17] inline-block hover:scale-105 transition-transform">
              Cake & Cafe
            </span>
            <br />
            Experience
          </h1>
        </motion.div>

        <div className="mt-10 md:mt-12 grid md:grid-cols-12 items-center gap-8 relative z-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="md:col-span-3 text-center md:text-left order-2 md:order-1"
          >
            <p className="font-display text-lg font-semibold text-[#3D2118]">
              Cakes, Food & Vibes
            </p>
            <p className="text-sm text-[#3D2118]/75 mt-1 leading-relaxed">
              Handcrafted celebration cakes, gift hampers, Indian & Asian dining, pasta,
              coffee, and thick shakes—all under one roof in Raigarh.
            </p>
            <div className="mt-4 flex items-center justify-center md:justify-start gap-2 text-xs font-semibold text-[#A63A17]">
              <UtensilsCrossed className="w-4 h-4" />
              Dine-in cafe & takeaway bakery
            </div>
          </motion.div>

          <div className="md:col-span-6 flex justify-center relative order-1 md:order-2">
            {/* Floating parallax chips around the cake */}
            {FLOATING_CHIPS.map((chip, idx) => (
              <div
                key={idx}
                style={{
                  transform: `translate3d(${mouse.x * chip.depth}px, ${
                    mouse.y * chip.depth
                  }px, 0) rotate(${chip.rotate}deg)`,
                  transition: 'transform 0.18s ease-out',
                }}
                className={`pointer-events-none absolute ${chip.pos} ${chip.size} ${chip.color} rounded-full shadow-md opacity-80 hidden sm:block`}
              />
            ))}

            <div
              style={{
                transform: `perspective(1200px) rotateY(${mouse.x * 10}deg) rotateX(${
                  mouse.y * -8
                }deg) translate3d(${mouse.x * 12}px, ${mouse.y * 8}px, 0)`,
                transition: 'transform 0.15s ease-out',
              }}
              className="relative w-72 h-72 sm:w-96 sm:h-96 md:w-[400px] md:h-[400px] animate-float-slow"
            >
              <div className="absolute inset-4 rounded-full bg-[#A63A17]/20 blur-3xl -z-10" />
              <img
                src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=85"
                alt="Signature chocolate cake at Baker's Magick Raigarh"
                className="w-full h-full object-cover rounded-[2.75rem] shadow-[0_30px_70px_-15px_rgba(61,33,24,0.45)] border-8 border-white"
              />

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.1, rotate: -6 }}
                whileTap={{ scale: 0.95 }}
                className="sticker-badge absolute -bottom-4 -left-4 sm:bottom-2 sm:-left-10 bg-[#A63A17] text-white font-display font-bold text-lg sm:text-xl leading-tight px-6 py-5 shadow-xl text-center"
              >
                Visit
                <br />
                us
              </motion.a>
            </div>
          </div>

          <div className="md:col-span-3 hidden md:flex flex-col items-end gap-3 order-3">
            <div className="bg-white/90 backdrop-blur px-4 py-3 rounded-2xl shadow-md border border-[#3D2118]/5 text-right hover:-translate-y-1 transition-transform">
              <p className="font-display text-2xl font-bold text-[#A63A17]">100%</p>
              <p className="text-xs text-[#3D2118]/70">Pure veg kitchen</p>
            </div>
            <div className="bg-white/90 backdrop-blur px-4 py-3 rounded-2xl shadow-md border border-[#3D2118]/5 text-right hover:-translate-y-1 transition-transform">
              <p className="font-display text-2xl font-bold text-[#3D2118]">Eggless</p>
              <p className="text-xs text-[#3D2118]/70">Fresh cakes & pastries</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}