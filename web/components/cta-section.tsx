"use client"

import { useEffect, useRef, useState } from "react"
import { Phone } from "lucide-react"
import dynamic from "next/dynamic"

const DividerCanvas = dynamic(() => import("./divider-canvas"), {
  ssr: false,
  loading: () => null,
})

export default function CTASection() {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true)
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="relative py-24 lg:py-32 bg-charcoal overflow-hidden">
      {/* 3D background */}
      <div className="absolute inset-0 opacity-40">
        <DividerCanvas variant="gears" />
      </div>

      {/* Decorative */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,160,23,0.08)_0%,transparent_70%)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div ref={ref} className="relative mx-auto max-w-4xl px-4 lg:px-8 text-center">
        <h2
          className={`text-3xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          Ready To Transform <span className="text-primary">Your Ride?</span>
        </h2>
        <p
          className={`text-lg text-muted-foreground max-w-2xl mx-auto mb-10 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          style={{ transitionDelay: "200ms" }}
        >
          {"Whether it's a custom build, performance upgrade, or genuine parts — we're here to make your Royal Enfield dreams a reality."}
        </p>

        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: "400ms" }}
        >
          <a
            href="https://api.whatsapp.com/send?phone=917698089997&text=Hi%20Mahesh%20Auto%20Garage,%20I%20want%20to%20transform%20my%20ride!"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-button-hover px-8 py-4 bg-[#25D366] text-white font-bold uppercase tracking-wider rounded-lg hover:bg-[#1ea853] transition-all duration-500 ease-out"
          >
            WhatsApp Now
          </a>
          <a
            href="tel:+917698089997"
            className="cta-button-hover px-8 py-4 border-2 border-primary text-primary font-bold uppercase tracking-wider rounded-lg hover:bg-primary hover:text-primary-foreground transition-all duration-500 ease-out"
          >
            <Phone className="w-5 h-5 inline mr-2" />
            Call Now
          </a>
        </div>
      </div>
    </section>
  )
}
