import { Phone, CakeSlice } from 'lucide-react'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#F6F1EA]/85 border-b border-[#3D2118]/8">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <a
          href="#top"
          className="font-display text-2xl font-bold text-[#A63A17] tracking-tight flex items-center gap-2"
        >
          <CakeSlice className="w-6 h-6" />
          baker's magick
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3D2118]/85">
          <a href="#story" className="hover:text-[#A63A17] transition-colors">
            Story
          </a>
          <a href="#cakes" className="hover:text-[#A63A17] transition-colors">
            Cakes
          </a>
          <a href="#menu" className="hover:text-[#A63A17] transition-colors">
            Cafe Menu
          </a>
          <a href="#reviews" className="hover:text-[#A63A17] transition-colors">
            Guests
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
  )
}