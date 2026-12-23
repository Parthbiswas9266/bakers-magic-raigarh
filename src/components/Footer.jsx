import { CONTACT_INFO } from '../data/bakeryData'

const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/bakersmagick/?hl=en',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/bakersmagick',
  },
  {
    label: 'WhatsApp',
    href: `https://wa.me/${CONTACT_INFO.phoneRaw}`,
  },
  {
    label: 'Zomato',
    href: 'https://www.zomato.com/raigarh/bakers-magick-raigarh-locality/order',
  },
]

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
        <div className="font-display font-bold text-[11vw] md:text-[105px] leading-none text-[#A63A17]/85 text-center select-none tracking-tight">
          baker's magick
        </div>

        <div className="mt-10 pt-8 border-t border-[#F6F1EA]/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap justify-center gap-6 text-sm text-[#F6F1EA]/75">
            <a href="#story" className="hover:text-white transition-colors">
              Story
            </a>
            <a href="#cakes" className="hover:text-white transition-colors">
              Cakes
            </a>
            <a href="#menu" className="hover:text-white transition-colors">
              Cafe Menu
            </a>
            <a href="#reviews" className="hover:text-white transition-colors">
              Reviews
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2 rounded-full border border-[#F6F1EA]/25 text-sm font-medium hover:bg-[#A63A17] hover:border-[#A63A17] transition-all hover:-rotate-3"
              >
                {social.label}
              </a>
            ))}
          </div>

          <p className="text-xs text-[#F6F1EA]/50">
            © {new Date().getFullYear()} Baker's Magick, Raigarh.
          </p>
        </div>
      </div>
    </footer>
  )
}