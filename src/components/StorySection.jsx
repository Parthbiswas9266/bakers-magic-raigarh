import { motion } from 'framer-motion'
import TiltCard from './TiltCard'

export default function StorySection() {
  return (
    <section id="story" className="relative bg-[#A63A17] text-[#F6F1EA]">
      {/* Top wave */}
      <svg
        viewBox="0 0 1440 90"
        className="w-full h-12 md:h-20 -mt-12 md:-mt-20 block"
        preserveAspectRatio="none"
      >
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
            Every cake at Baker's Magick is layered with real buttercream, premium cocoa, and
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
      <svg
        viewBox="0 0 1440 90"
        className="w-full h-12 md:h-20 block bg-[#F6F1EA]"
        preserveAspectRatio="none"
      >
        <path
          d="M0,45 C320,95 640,0 960,55 C1200,90 1320,25 1440,35 L1440,0 L0,0 Z"
          fill="#A63A17"
        />
      </svg>
    </section>
  )
}