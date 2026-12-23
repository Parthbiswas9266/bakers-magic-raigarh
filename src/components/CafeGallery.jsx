import TiltCard from './TiltCard'

const GALLERY_PHOTOS = [
  {
    src: '/images/cafe-interior.jpg',
    fallback:
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=80',
    title: 'Inside the Cafe',
    caption: 'Warm seating, dessert counters, and freshly stocked shelves in Raigarh.',
  },
  {
    src: '/images/cake-kitkat.jpg',
    fallback:
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=80',
    title: 'Custom Celebration Cakes',
    caption: 'Made-to-order birthday and theme cakes prepared fresh every day.',
  },
  {
    src: '/images/gift-hamper.jpg',
    fallback:
      'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=1000&q=80',
    title: 'Gift Boxes & Hampers',
    caption: 'Curated chocolate boxes and festive hampers ready for gifting.',
  },
]

export default function CafeGallery() {
  return (
    <section id="gallery" className="py-12 md:py-20">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center max-w-xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-[#A63A17]">
            A Look Inside
          </p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl mt-2 text-[#3D2118]">
            Inside Baker's Magick
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {GALLERY_PHOTOS.map((photo) => (
            <TiltCard key={photo.title}>
              <div className="bg-white rounded-3xl p-3 shadow-lg border border-[#3D2118]/5 h-full flex flex-col">
                <div className="rounded-2xl overflow-hidden h-64">
                  <img
                    src={photo.src}
                    onError={(e) => {
                      e.currentTarget.src = photo.fallback
                    }}
                    alt={photo.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-3">
                  <h3 className="font-display font-bold text-lg text-[#3D2118]">{photo.title}</h3>
                  <p className="text-xs sm:text-sm text-[#3D2118]/70 mt-1">{photo.caption}</p>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}