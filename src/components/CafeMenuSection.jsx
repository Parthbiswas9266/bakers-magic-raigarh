import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CAFE_MENU_CATEGORIES } from '../data/bakeryData'

export default function CafeMenuSection() {
  const [activeId, setActiveId] = useState(CAFE_MENU_CATEGORIES[0].id)
  const activeCategory = CAFE_MENU_CATEGORIES.find((c) => c.id === activeId)
  const isTwoColumns = activeCategory.sections.length === 2

  return (
    <section id="menu" className="py-16 md:py-24 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-[#A63A17]">
            More Than a Bakery
          </p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl mt-2 text-[#3D2118]">
            The Full Cafe Menu
          </h2>
          <p className="text-sm sm:text-base text-[#3D2118]/75 mt-3">
            From tandoor platters and creamy pastas to thick shakes and specialty coffee - explore
            what's cooking at our Raigarh cafe.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {CAFE_MENU_CATEGORIES.map((cat) => {
            const isActive = cat.id === activeId
            return (
              <button
                key={cat.id}
                onClick={() => setActiveId(cat.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#A63A17] text-white shadow-md scale-105'
                    : 'bg-white text-[#3D2118] border border-[#3D2118]/10 hover:border-[#A63A17]/40'
                }`}
              >
                {cat.title}
              </button>
            )
          })}
        </div>

        {/* Active Menu Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className={`grid gap-6 ${
              isTwoColumns
                ? 'md:grid-cols-2 max-w-4xl mx-auto'
                : 'md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {activeCategory.sections.map((section) => (
              <div
                key={section.name}
                className="bg-white rounded-3xl p-6 shadow-md border border-[#3D2118]/5 hover:shadow-xl transition-shadow"
              >
                <h3 className="font-display font-bold text-xl text-[#A63A17] mb-4 pb-2 border-b border-[#3D2118]/10">
                  {section.name}
                </h3>
                <ul className="space-y-2.5">
                  {section.items.map((item) => (
                    <li
                      key={item}
                      className="text-sm font-medium text-[#3D2118]/85 flex items-center gap-2.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#A63A17]/60 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}