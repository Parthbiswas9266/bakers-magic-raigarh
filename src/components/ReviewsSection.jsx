import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { REVIEWS } from '../data/bakeryData'

export default function ReviewsSection() {
  return (
    <section id="reviews" className="py-10 md:py-16">
      <div className="max-w-6xl mx-auto px-5">
        <div className="bg-[#E7D5D2] rounded-[2.5rem] px-6 py-16 md:py-24 relative overflow-hidden">
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-center text-[#3D2118] mb-12 relative z-10">
            Moments Worth
            <br />
            Returning For
          </h2>

          <div className="relative md:h-[420px] flex flex-col md:items-center md:justify-center gap-5">
            <img
              src="https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=900&q=80"
              alt="Decorated layered cake"
              className="w-64 h-64 sm:w-80 sm:h-80 object-cover rounded-full mx-auto shadow-2xl border-8 border-white/80 hover:scale-105 transition-transform duration-500"
            />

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
  )
}