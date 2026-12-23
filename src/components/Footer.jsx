export default function Footer() {
  return (
    <footer className="bg-[#2B1711] text-[#F6F1EA] relative overflow-hidden">
      <svg
        viewBox="0 0 1440 80"
        className="w-full h-10 md:h-16 block bg-[#F6F1EA]"
        preserveAspectRatio="none"
      >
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
            <a href="#story" className="hover:text-white">
              Story
            </a>
            <a href="#cakes" className="hover:text-white">
              Cakes
            </a>
            <a href="#reviews" className="hover:text-white">
              Reviews
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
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
  )
}