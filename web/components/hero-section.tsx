"use client"

import dynamic from "next/dynamic"
import { ChevronDown, Wrench, Settings, ShoppingBag } from "lucide-react"
import Image from "next/image"
import { useEffect, useState } from "react"

const WHATSAPP_NUMBER = "917698089997"

const Hero3DScene = dynamic(() => import("./hero-3d-scene"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 z-0 bg-background" />,
})

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    let start = 0
    const duration = 2000
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [target])
  return (
    <span>
      {count}
      {suffix}
    </span>
  )
}

const SERVICE_PILLS = [
  { icon: Wrench, label: "Modification" },
  { icon: Settings, label: "Service" },
  { icon: ShoppingBag, label: "Accessories" },
]

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    setLoaded(true)
  }, [])

  return (
    <section id="home" className="relative w-full min-h-screen overflow-hidden">
      {/* 3D Scene - behind everything */}
      <div className="absolute inset-0 z-0">
        <Hero3DScene />
      </div>

      {/* Base overlay - adapts to theme */}
      <div className="absolute inset-0 z-[1] bg-white/40 dark:bg-black/65" />

      {/* Main content -- two-column on desktop */}
      <div className="relative z-10 mx-auto max-w-7xl flex flex-col lg:flex-row items-center justify-between min-h-screen px-5 sm:px-8 pt-28 sm:pt-32 pb-16 gap-8 lg:gap-12">

        {/* LEFT: Text content */}
        <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left max-w-2xl">
          {/* Tagline */}
          <div
            className={`transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "200ms" }}
          >
            <span className="inline-block px-4 py-1.5 border border-primary/40 rounded-full text-primary text-[11px] sm:text-xs uppercase tracking-[0.25em] font-semibold bg-primary/5 backdrop-blur-sm">
              {"Vadodara's Premier Royal Enfield Workshop"}
            </span>
          </div>

          {/* Title */}
          <div
            className={`mt-6 sm:mt-8 transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ transitionDelay: "400ms" }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-balance font-serif">
              <span className="text-cta-red drop-shadow-[0_2px_20px_rgba(230,57,70,0.25)]">Mahesh Auto</span>
              <br />
              <span className="text-cta-red drop-shadow-[0_2px_20px_rgba(230,57,70,0.25)]">Garage</span>
            </h1>
            <p className="mt-4 text-lg sm:text-xl md:text-2xl text-foreground/90 font-light">
              Custom Builds <span className="text-primary font-semibold">&</span> Auto Parts
            </p>
          </div>

          {/* Subtitle */}
          <div
            className={`mt-4 transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "600ms" }}
          >
            <p className="text-sm sm:text-base text-muted-foreground max-w-lg leading-relaxed">
              Precision motorcycle modifications, expert servicing, and genuine accessories. 
              Trusted by 1000+ riders across Gujarat for over 20 years.
            </p>
          </div>

          {/* Service pills */}
          <div
            className={`mt-6 sm:mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3 transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "750ms" }}
          >
            {SERVICE_PILLS.map((pill) => (
              <div
                key={pill.label}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card/60 border border-border/60 backdrop-blur-sm hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 group cursor-default"
              >
                <pill.icon className="w-4 h-4 text-primary group-hover:scale-110 transition-transform duration-300" />
                <span className="text-xs sm:text-sm font-medium text-foreground/80 group-hover:text-foreground transition-colors">{pill.label}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row items-center gap-3 mt-8 sm:mt-10 w-full sm:w-auto transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ transitionDelay: "900ms" }}
          >
            <a
              href="#contact"
              className="cta-button-hover w-full sm:w-auto px-8 py-3.5 bg-cta-red text-white font-bold uppercase tracking-wider rounded-lg hover:bg-primary transition-all duration-500 ease-out text-center text-sm"
            >
              Get a Custom Quote
            </a>
            <a
              href={`https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent("Hi Mahesh Auto Garage, I need a custom quote")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-button-hover w-full sm:w-auto px-8 py-3.5 bg-[#25D366] text-white font-bold uppercase tracking-wider rounded-lg hover:bg-[#1ea853] transition-all duration-500 ease-out text-center text-sm"
            >
              Chat on WhatsApp
            </a>
          </div>

          {/* Stats */}
          <div
            className={`mt-10 sm:mt-12 flex items-center gap-6 sm:gap-10 transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ transitionDelay: "1100ms" }}
          >
            {[
              { target: 20, suffix: "+", label: "Years Exp." },
              { target: 10000, suffix: "+", label: "Custom Builds" },
              { target: 1000, suffix: "+", label: "Riders" },
            ].map((stat, i) => (
              <div key={stat.label} className="flex items-center gap-6 sm:gap-10">
                {i > 0 && <div className="w-px h-10 bg-border/50" />}
                <div className="text-center lg:text-left">
                  <p className="text-2xl sm:text-3xl font-bold text-primary">
                    <CountUp target={stat.target} suffix={stat.suffix} />
                  </p>
                  <p className="text-[10px] sm:text-xs uppercase tracking-wider text-muted-foreground mt-0.5">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Hero image with glow effect */}
        <div
          className={`flex-1 relative w-full max-w-xl lg:max-w-2xl transition-all duration-1000 ${loaded ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"}`}
          style={{ transitionDelay: "500ms" }}
        >
          {/* Ambient glow behind image */}
          <div className="absolute -inset-8 bg-primary/5 dark:bg-primary/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -inset-4 bg-cta-red/3 dark:bg-cta-red/5 rounded-full blur-2xl pointer-events-none" />

          <div className="relative rounded-2xl overflow-hidden border border-border shadow-2xl shadow-primary/10 dark:border-border/30 group">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/hero-bike.jpg"
                alt="Custom Royal Enfield motorcycle at Mahesh Auto Garage workshop"
                fill
                className="object-cover transition-transform duration-[2s] group-hover:scale-105"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {/* Overlay gradient on image */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-transparent lg:block hidden" />
            </div>

            {/* Badge on image */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <div className="bg-background/80 backdrop-blur-md border border-border/50 rounded-lg px-3 py-2">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Specialist In</p>
                <p className="text-sm font-bold text-primary">Royal Enfield</p>
              </div>
              <div className="bg-cta-red/90 backdrop-blur-md rounded-lg px-3 py-2">
                <p className="text-[10px] uppercase tracking-wider text-white/80">Since</p>
                <p className="text-sm font-bold text-white">2003</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <a href="#about" aria-label="Scroll to learn more">
          <ChevronDown className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
        </a>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-[5]" />
    </section>
  )
}
