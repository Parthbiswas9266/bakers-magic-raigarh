import { Phone, MapPin, Clock, MessageCircle, ExternalLink } from 'lucide-react'
import { CONTACT_INFO } from '../data/bakeryData'

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 md:py-28 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 bg-white rounded-[2rem] p-8 md:p-10 shadow-xl border border-[#3D2118]/5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#A63A17]">
                Visit or Call Us
              </p>
              <h2 className="font-display font-bold text-4xl sm:text-5xl mt-2 leading-tight">
                Find Us in
                <br />
                Raigarh
              </h2>
              <p className="text-sm text-[#3D2118]/75 mt-4 leading-relaxed">
                Drop by for cakes, coffee, or a full meal with friends and family. Call us for
                table info or custom celebration cake inquiries.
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
                      href={`tel:+${CONTACT_INFO.phoneRaw}`}
                      className="font-display text-2xl font-bold text-[#3D2118] hover:text-[#A63A17] transition-colors"
                    >
                      {CONTACT_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#A63A17]/10 text-[#A63A17] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#3D2118]/60 uppercase">Location</p>
                    <p className="text-sm font-medium text-[#3D2118]">{CONTACT_INFO.address}</p>
                    <a
                      href={CONTACT_INFO.mapLinkUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#A63A17] hover:underline mt-1"
                    >
                      Open in Google Maps <ExternalLink className="w-3 h-3" />
                    </a>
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
                    <p className="text-sm font-medium text-[#3D2118]">{CONTACT_INFO.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`tel:+${CONTACT_INFO.phoneRaw}`}
                className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 bg-[#A63A17] hover:bg-[#8c2f11] text-white font-semibold py-3.5 px-5 rounded-full shadow-md transition-all"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
              <a
                href={`https://wa.me/${CONTACT_INFO.phoneRaw}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 bg-[#3D2118] hover:bg-[#2B1711] text-white font-semibold py-3.5 px-5 rounded-full shadow-md transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-[2rem] p-3 shadow-xl border border-[#3D2118]/5 min-h-[380px]">
            <iframe
              title="Baker's Magick Raigarh Exact Location Map"
              src={CONTACT_INFO.mapEmbedUrl}
              className="w-full h-full min-h-[360px] rounded-[1.5rem] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}