import TiltCard from './TiltCard'
import { SIGNATURE_CAKES } from '../data/bakeryData'

export default function CakesSection() {
  return (
    <section id="cakes" className="py-20 md:py-28 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <p className="text-sm sm:text-base text-[#3D2118]/75 max-w-sm leading-relaxed">
            Hover over any card to feel the 3D tilt. Visit our Raigarh counter to explore daily
            fresh cakes, pastries, and curated gift hampers.
          </p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-right leading-none">
            Cakes &
            <br />
            <span className="text-[#A63A17]">Sweet Gifts</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {SIGNATURE_CAKES.map((cake) => (
            <TiltCard key={cake.id} className={cake.featured ? 'lg:-translate-y-4' : ''}>
              <div className="bg-white rounded-3xl p-4 shadow-[0_18px_40px_-18px_rgba(61,33,24,0.22)] border border-[#3D2118]/5 h-full flex flex-col">
                <div className="relative rounded-2xl overflow-hidden h-60">
                  <img
                    src={cake.image}
                    alt={cake.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <span className="absolute top-3 left-3 bg-[#A63A17] text-white font-display font-semibold text-xs px-3.5 py-1.5 rounded-full shadow-md">
                    {cake.tag}
                  </span>
                </div>

                <div className="pt-4 px-1 flex-1 flex flex-col">
                  <h3 className="font-display font-bold text-xl text-[#3D2118]">{cake.name}</h3>
                  <p className="text-sm text-[#3D2118]/70 mt-2 leading-relaxed flex-1">
                    {cake.desc}
                  </p>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}