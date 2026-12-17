"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Phone, MapPin } from "lucide-react"
import { WHATSAPP_DEMO, PHONE_TEL, PHONE_DISPLAY } from "@/components/mobile-contact-bar"
import { BrandLogo } from "@/components/brand-logo"

export function FinalCTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="contact" className="py-10 sm:py-16 px-4 relative flex justify-center overflow-hidden">
      {/* Bottom ambient glow - using brand colors */}
      <div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full pointer-events-none z-0"
        style={{
          background: "radial-gradient(circle, rgba(0,180,176,0.15) 0%, transparent 70%)",
          filter: "blur(70px)",
          transform: "translateY(50%)"
        }}
      />

      <motion.div
        ref={ref}
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-4xl relative z-10"
      >
        <div className="p-10 sm:p-16 rounded-[32px] border border-white/5 bg-[#0a0a0a] shadow-2xl flex flex-col items-center text-center relative overflow-hidden">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-brand font-bold uppercase text-white mb-8 tracking-normal max-w-3xl leading-[1.15]">
            Ready to scale your business with the ultimate Point of Sale?
          </h2>

          <a
            href={WHATSAPP_DEMO}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-xl px-8 h-14 text-sm sm:text-base font-bold text-white shadow-lg shadow-[#00b4b0]/20 hover:scale-105 active:scale-95 transition-all"
            style={{ background: "linear-gradient(to right, #00b4b0, #7bc832)" }}
          >
            {/* KandyCoder brand logo */}
            <BrandLogo variant="white" className="text-xl" />
            <span className="w-[1px] h-4 bg-white/30 mx-1" aria-hidden="true" />
            Book a free demo
          </a>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-sm text-zinc-400">
            <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-2 hover:text-white transition-colors">
              <Phone className="w-4 h-4 text-[#7bc832]" aria-hidden="true" />
              {PHONE_DISPLAY}
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#7bc832]" aria-hidden="true" />
              Kandy, Sri Lanka
            </span>
          </div>

          <p className="mt-6 text-sm sm:text-base text-zinc-500 font-medium">
            Join hundreds of businesses across Sri Lanka already streamlining their checkout.
          </p>
        </div>
      </motion.div>
    </section>
  )
}
