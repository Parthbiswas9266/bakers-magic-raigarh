import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Phone,
  MapPin,
  Clock,
  Plus,
  Check,
  Star,
  Sparkles,
  MessageCircle,
  CakeSlice,
  Coffee,
} from 'lucide-react'
import TiltCard from './components/TiltCard'

const SIGNATURE_CAKES = [
  {
    id: 'truffle',
    name: 'Belgian Truffle',
    price: '₹650',
    tag: 'Bestseller',
    weight: '500g',
    desc: 'Rich dark chocolate sponge layered with silky ganache.',
    image:
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'biscoff',
    name: 'Lotus Biscoff Crown',
    price: '₹850',
    tag: 'Chef Special',
    weight: '500g',
    desc: 'Caramelized biscuit crunch with whipped cream cheese frosting.',
    image:
      'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80',
    featured: true,
  },
  {
    id: 'red-velvet',
    name: 'Red Velvet Dream',
    price: '₹720',
    tag: 'Eggless Available',
    weight: '500g',
    desc: 'Velvety cocoa layers topped with classic tangy cream frosting.',
    image:
      'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'berry',
    name: 'Strawberry Chantilly',
    price: '₹690',
    tag: 'Cafe Favorite',
    weight: '500g',
    desc: 'Airy vanilla sponge with fresh berry compote and light cream.',
    image:
      'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'butterscotch',
    name: 'Salted Butterscotch',
    price: '₹590',
    tag: 'Classic',
    weight: '500g',
    desc: 'Golden praline crunch folded into caramel whipped cream.',
    image:
      'https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'blueberry',
    name: 'Blueberry Cheesecake',
    price: '₹920',
    tag: 'New',
    weight: '500g',
    desc: 'Smooth baked cheesecake finished with wild blueberry glaze.',
    image:
      'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=80',
  },
]

const REVIEWS = [
  {
    name: 'Riya Sharma',
    text: 'Best custom birthday cake we ever ordered in Raigarh. Moist sponge and zero excess sweetness!',
    pos: 'md:top-10 md:left-4',
  },
  {
    name: 'Ankit Verma',
    text: 'The Belgian Truffle paired with their iced latte is our weekend ritual.',
    pos: 'md:top-14 md:right-6',
  },
  {
    name: 'Neha Agrawal',
    text: 'Always fresh, super neat finishing on theme cakes, and quick delivery.',
    pos: 'md:bottom-16 md:left-8',
  },
  {
    name: 'Sourabh Patel',
    text: 'Cozy bakery vibe and the Lotus Biscoff slice is genuinely unforgettable.',
    pos: 'md:bottom-10 md:right-8',
  },
]

// Update these placeholders with the real Bakers Magic Raigarh details whenever ready
const PHONE_DISPLAY = '+91 98765 43210'
const PHONE_RAW = '919876543210'

export default function App() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  const [selected, setSelected] = useState({})

  useEffect(() => {
    const handleMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2
      const y = (e.clientY / window.innerHeight - 0.5) * 2
      setMouse({ x, y })
    }
    window.addEventListener('mousemove', handleMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  const toggleItem = (id) => {
    setSelected((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="min-h-screen bg-[#F6F1EA] text-[#3D2118] bg-dots">
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#F6F1EA]/85 border-b border-[#3D2118]/8">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <a
            href="#top"
            className="font-display text-2xl font-bold text-[#A63A17] tracking-tight flex items-center gap-2"
          >
            <CakeSlice className="w-6 h-6" />
            bakers magic
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3D2118]/85">
            <a href="#story" className="hover:text-[#A63A17] transition-colors">
              Story
            </a>
            <a href="#cakes" className="hover:text-[#A63A17] transition-colors">
              Cakes
            </a>
            <a href="#reviews" className="hover:text-[#A63A17] transition-colors">
              Guests
            </a>
            <a href="#contact" className="hover:text-[#A63A17] transition-colors">
              Visit
            </a>
          </nav>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-[#A63A17] hover:bg-[#8c2f11] text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
          >
            <Phone className="w-4 h-4" />
            Contact
          </a>
        </div>
      </header>

      {/* HERO SECTION */}
      <section id="top" className="relative pt-10 pb-20 md:pt-14 md:pb-28 overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 relative">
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

          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center relative z-10"
          >
            <p className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/80 border border-[#3D2118]/10 text-xs font-semibold uppercase tracking-widest text-[#A63A17] mb-5 shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              Bakery & Cafe • Raigarh
            </p>
            <h1 className="font-display font-bold text-5xl sm:text-6xl md:text-8xl leading-[0.95] tracking-tight text-[#3D2118]">
              An Elevated{' '}
              <span className="text-[#A63A17] inline-block hover:scale-105 transition-transform">
                Cake
              </span>
              <br />
              Experience
            </h1>
          </motion.div>

          {/* Hero Centerpiece with 3D mouse parallax */}
          <div className="mt-8 md:-mt-6 grid md:grid-cols-12 items-center gap-6 relative z-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="md:col-span-3 text-center md:text-left order-2 md:order-1"
            >
              <p className="font-display text-lg font-semibold text-[#3D2118]">
                Custom Celebrations
              </p>
              <p className="text-sm text-[#3D2118]/75 mt-1 leading-relaxed">
                Handcrafted birthday, anniversary, and theme cakes baked fresh daily—with eggless
                options and specialty cafe coffee.
              </p>
              <div className="mt-4 flex items-center justify-center md:justify-start gap-2 text-xs font-semibold text-[#A63A17]">
                <Coffee className="w-4 h-4" />
                Paired with fresh brews
              </div>
            </motion.div>

            <div className="md:col-span-6 flex justify-center relative order-1 md:order-2">
              <div
                style={{
                  transform: `perspective(1200px) rotateY(${mouse.x * 10}deg) rotateX(${
                    mouse.y * -8
                  }deg) translate3d(${mouse.x * 12}px, ${mouse.y * 8}px, 0)`,
                  transition: 'transform 0.15s ease-out',
                }}
                className="relative w-72 h-72 sm:w-96 sm:h-96 md:w-[420px] md:h-[420px] animate-float-slow"
              >
                <div className="absolute inset-4 rounded-full bg-[#A63A17]/20 blur-3xl -z-10" />
                <img
                  src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=85"
                  alt="Signature chocolate celebration cake at Bakers Magic Raigarh"
                  className="w-full h-full object-cover rounded-[2.75rem] shadow-[0_30px_70px_-15px_rgba(61,33,24,0.45)] border-8 border-white"
                />

                {/* Scalloped Order Now Badge */}
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.1, rotate: -6 }}
                  whileTap={{ scale: 0.95 }}
                  className="sticker-badge absolute -bottom-4 -left-4 sm:bottom-2 sm:-left-10 bg-[#A63A17] text-white font-display font-bold text-lg sm:text-xl leading-tight px-6 py-5 shadow-xl text-center"
                >
                  Order
                  <br />
                  now
                </motion.a>
              </div>
            </div>

            <div className="md:col-span-3 hidden md:flex flex-col items-end gap-3 order-3">
              <div className="bg-white/90 backdrop-blur px-4 py-3 rounded-2xl shadow-md border border-[#3D2118]/5 text-right hover:-translate-y-1 transition-transform">
                <p className="font-display text-2xl font-bold text-[#A63A17]">100%</p>
                <p className="text-xs text-[#3D2118]/70">Freshly baked daily</p>
              </div>
              <div className="bg-white/90 backdrop-blur px-4 py-3 rounded-2xl shadow-md border border-[#3D2118]/5 text-right hover:-translate-y-1 transition-transform">
                <p className="font-display text-2xl font-bold text-[#3D2118]">Eggless</p>
                <p className="text-xs text-[#3D2118]/70">Available on all cakes</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WAVY TERRACOTTA STORY BAND */}
      <section id="story" className="relative bg-[#A63A17] text-[#F6F1EA]">
        {/* Top wave */}
        <svg viewBox="0 0 1440 90" className="w-full h-12 md:h-20 -mt-12 md:-mt-20 block" preserveAspectRatio="none">
          <path
            d="M0,45 C240,95 480,0 720,45 C960,90 1200,10 1440,50 L1440,90 L0,90 Z"
            fill="#A63A17"
          />
        </svg>

        <div className="max-w-6xl mx-auto px-5 py-16 md:py-24 grid md:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, rotate: -6, y: 20 }}
            whileInView={{ opacity: 1, rotate: -3, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5"
          >
            <TiltCard>
              <img
                src="https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80"
                alt="Freshly frosted pastries and bakery treats"
                className="w-full h-80 md:h-96 object-cover rounded-3xl shadow-2xl border-4 border-[#F6F1EA]/25"
              />
            </TiltCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="md:col-span-7 md:pl-8"
          >
            <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl leading-[1.02]">
              Crafted Beyond
              <br />
              the Ordinary
            </h2>
            <p className="mt-6 text-[#F6F1EA]/90 text-base sm:text-lg leading-relaxed max-w-xl">
              Every cake at Bakers Magic is layered with real buttercream, premium cocoa, and
              freshly whipped cream. Whether you need a show-stopping wedding tier, a quick
              birthday surprise in Raigarh, or a warm pastry with evening coffee, we bake it to
              remember.
            </p>
            <a
              href="#cakes"
              className="mt-8 inline-flex items-center gap-2 bg-[#F6F1EA] text-[#3D2118] font-semibold px-6 py-3 rounded-full hover:bg-white hover:scale-105 transition-all shadow-lg"
            >
              Explore Signature Cakes
            </a>
          </motion.div>
        </div>

        {/* Bottom wave */}
        <svg viewBox="0 0 1440 90" className="w-full h-12 md:h-20 block bg-[#F6F1EA]" preserveAspectRatio="none">
          <path
            d="M0,45 C320,95 640,0 960,55 C1200,90 1320,25 1440,35 L1440,0 L0,0 Z"
            fill="#A63A17"
          />
        </svg>
      </section>

      {/* SIGNATURE CAKES GRID (3D TILT CARDS) */}
      <section id="cakes" className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <p className="text-sm sm:text-base text-[#3D2118]/75 max-w-sm leading-relaxed">
              Hover over any cake to feel the 3D card tilt. Tap the <span className="font-bold">+</span>{' '}
              button to shortlist flavors before calling or messaging us.
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-right leading-none">
              Curated for
              <br />
              <span className="text-[#A63A17]">Sweet Cravings</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {SIGNATURE_CAKES.map((cake) => {
              const isAdded = !!selected[cake.id]
              return (
                <TiltCard key={cake.id} className={cake.featured ? 'lg:-translate-y-4' : ''}>
                  <div className="bg-white rounded-3xl p-4 shadow-[0_18px_40px_-18px_rgba(61,33,24,0.22)] border border-[#3D2118]/5 h-full flex flex-col">
                    <div className="relative rounded-2xl overflow-hidden h-60">
                      <img
                        src={cake.image}
                        alt={cake.name}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                      <span className="absolute top-3 left-3 bg-[#A63A17] text-white font-display font-bold text-sm px-3.5 py-1 rounded-full shadow-md">
                        {cake.price}
                      </span>
                      <button
                        onClick={() => toggleItem(cake.id)}
                        aria-label={`Shortlist ${cake.name}`}
                        className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all cursor-pointer ${
                          isAdded
                            ? 'bg-emerald-600 text-white scale-110'
                            : 'bg-[#3D2118] text-white hover:bg-[#A63A17]'
                        }`}
                      >
                        {isAdded ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                      </button>
                    </div>

                    <div className="pt-4 px-1 flex-1 flex flex-col">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display font-bold text-xl text-[#3D2118]">
                          {cake.name}
                        </h3>
                        <span className="text-xs font-semibold text-[#A63A17] bg-[#F6F1EA] px-2.5 py-1 rounded-full">
                          {cake.weight}
                        </span>
                      </div>
                      <p className="text-sm text-[#3D2118]/70 mt-2 leading-relaxed flex-1">
                        {cake.desc}
                      </p>
                      <p className="mt-3 text-xs font-semibold text-[#3D2118]/55 uppercase tracking-wider">
                        {cake.tag}
                      </p>
                    </div>
                  </div>
                </TiltCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* REVIEWS BAND */}
      <section id="reviews" className="py-10 md:py-16">
        <div className="max-w-6xl mx-auto px-5">
          <div className="bg-[#E7D5D2] rounded-[2.5rem] px-6 py-16 md:py-24 relative overflow-hidden">
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-center text-[#3D2118] mb-12 relative z-10">
              Moments Worth
              <br />
              Returning For
            </h2>

            <div className="relative md:h-[420px] flex flex-col md:items-center md:justify-center gap-5">
              {/* Centerpiece cake image */}
              <img
                src="https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=900&q=80"
                alt="Decorated layered cake"
                className="w-64 h-64 sm:w-80 sm:h-80 object-cover rounded-full mx-auto shadow-2xl border-8 border-white/80 hover:scale-105 transition-transform duration-500"
              />

              {/* Floating review bubbles */}
              {REVIEWS.map((review, i) => (
                <motion.div
                  key={review.name}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`md:absolute ${review.pos} md:w-72 bg-white/90 backdrop-blur rounded-2xl p-4 shadow-lg border border-white hover:-translate-y-1 transition-transform`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="inline-block bg-[#A63A17] text-white text-xs font-semibold px-2.5 py-0.5 rounded-full">
                      {review.name}
                    </span>
                    <div className="flex text-amber-500">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star key={idx} className="w-3 h-3 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-[#3D2118]/80 leading-relaxed">
                    “{review.text}”
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT & MAP SECTION */}
      <section id="contact" className="py-20 md:py-28 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-5">
          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Contact Info / Mobile Number Card */}
            <div className="lg:col-span-5 bg-white rounded-[2rem] p-8 md:p-10 shadow-xl border border-[#3D2118]/5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#A63A17]">
                  Visit or Call Us
                </p>
                <h2 className="font-display font-bold text-4xl sm:text-5xl mt-2 leading-tight">
                  Order Your
                  <br />
                  Cake Today
                </h2>
                <p className="text-sm text-[#3D2118]/75 mt-4 leading-relaxed">
                  Call or WhatsApp us for custom cake designs, same-day availability, and bulk
                  party orders in Raigarh.
                </p>

                <div className="mt-8 space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-[#A63A17]/10 text-[#A63A17] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#3D2118]/60 uppercase">
                        Mobile Number
                      </p>
                      <a
                        href={`tel:+${PHONE_RAW}`}
                        className="font-display text-2xl font-bold text-[#3D2118] hover:text-[#A63A17] transition-colors"
                      >
                        {PHONE_DISPLAY}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-[#A63A17]/10 text-[#A63A17] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#3D2118]/60 uppercase">Location</p>
                      <p className="text-sm font-medium text-[#3D2118]">
                        Bakers Magic, Raigarh, Chhattisgarh 496001
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-[#A63A17]/10 text-[#A63A17] flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#3D2118]/60 uppercase">
                        Opening Hours
                      </p>
                      <p className="text-sm font-medium text-[#3D2118]">
                        Open Daily • 10:00 AM – 10:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`tel:+${PHONE_RAW}`}
                  className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 bg-[#A63A17] hover:bg-[#8c2f11] text-white font-semibold py-3.5 px-5 rounded-full shadow-md transition-all"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
                <a
                  href={`https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(
                    'Hi Bakers Magic! I would like to inquire about ordering a cake.'
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 bg-[#3D2118] hover:bg-[#2B1711] text-white font-semibold py-3.5 px-5 rounded-full shadow-md transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="lg:col-span-7 bg-white rounded-[2rem] p-3 shadow-xl border border-[#3D2118]/5 min-h-[380px]">
              <iframe
                title="Bakers Magic Raigarh Location Map"
                src="https://www.google.com/maps?q=Raigarh,Chhattisgarh,India&output=embed"
                className="w-full h-full min-h-[360px] rounded-[1.5rem] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#2B1711] text-[#F6F1EA] relative overflow-hidden">
        <svg viewBox="0 0 1440 80" className="w-full h-10 md:h-16 block bg-[#F6F1EA]" preserveAspectRatio="none">
          <path
            d="M0,35 C360,90 720,0 1080,45 C1260,65 1380,20 1440,30 L1440,80 L0,80 Z"
            fill="#2B1711"
          />
        </svg>

        <div className="max-w-6xl mx-auto px-5 pt-6 pb-12">
          <div className="font-display font-bold text-[13vw] md:text-[115px] leading-none text-[#A63A17]/85 text-center select-none tracking-tight">
            bakers magic
          </div>

          <div className="mt-10 pt-8 border-t border-[#F6F1EA]/10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-wrap justify-center gap-6 text-sm text-[#F6F1EA]/75">
              <a href="#story" className="hover:text-white">Story</a>
              <a href="#cakes" className="hover:text-white">Cakes</a>
              <a href="#reviews" className="hover:text-white">Reviews</a>
              <a href="#contact" className="hover:text-white">Contact</a>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              {['Instagram', 'Facebook', 'WhatsApp'].map((label) => (
                <a
                  key={label}
                  href="#contact"
                  className="px-5 py-2 rounded-full border border-[#F6F1EA]/25 text-sm font-medium hover:bg-[#A63A17] hover:border-[#A63A17] transition-all hover:-rotate-3"
                >
                  {label}
                </a>
              ))}
            </div>

            <p className="text-xs text-[#F6F1EA]/50">
              © {new Date().getFullYear()} Bakers Magic, Raigarh.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}