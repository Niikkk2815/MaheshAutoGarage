"use client"

import { useEffect, useRef, useState } from "react"
import { Shield, Award, Wrench, Users } from "lucide-react"

const FEATURES = [
  {
    icon: Award,
    title: "Decades of Experience",
    description: "Over 20 years of mastering Royal Enfield custom builds and restorations in Vadodara.",
    stat: "20+",
    statLabel: "Years",
  },
  {
    icon: Shield,
    title: "Genuine Auto Parts",
    description: "Only authentic, certified parts ensuring your ride stays true to its legacy.",
    stat: "100%",
    statLabel: "Genuine",
  },
  {
    icon: Wrench,
    title: "Custom Builds Gallery",
    description: "Each build is a masterpiece — from cafe racers to bobbers, crafted with passion.",
    stat: "500+",
    statLabel: "Builds",
  },
  {
    icon: Users,
    title: "100% Satisfaction",
    description: "Hundreds of happy riders trust Mahesh Auto Garage for their Royal Enfield needs.",
    stat: "100%",
    statLabel: "Happy",
  },
]

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setInView(true)
    }, { threshold })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, inView }
}

export default function WhyChooseUs() {
  const { ref, inView } = useInView()

  return (
    <section id="about" className="relative py-24 lg:py-32 bg-charcoal overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent to-primary" />
      <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-primary/3 dark:bg-primary/5 blur-3xl" />
      <div className="absolute bottom-20 left-10 w-48 h-48 rounded-full bg-primary/2 dark:bg-cta-red/5 blur-3xl" />

      <div ref={ref} className="mx-auto max-w-7xl px-4 lg:px-8 relative">
        <div className="text-center mb-16">
          <p
            className={`text-primary text-sm uppercase tracking-[0.3em] mb-3 font-semibold transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            Why Riders Trust Us
          </p>
          <h2
            className={`text-3xl md:text-5xl font-bold text-foreground text-balance transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ transitionDelay: "150ms" }}
          >
            Built on Trust. Driven by <span className="text-primary">Passion.</span>
          </h2>
          <div
            className={`mx-auto mt-4 w-20 h-1 bg-primary rounded-full transition-all duration-700 ${inView ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"}`}
            style={{ transitionDelay: "300ms" }}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, i) => (
            <div
              key={feature.title}
              className={`group relative bg-background/50 border border-border rounded-xl p-8 text-center transition-all duration-700 hover:border-primary/50 hover:bg-background/80 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-2 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${400 + i * 150}ms` }}
            >
              {/* Stat badge */}
              <div className="absolute -top-3 -right-3 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {feature.stat} {feature.statLabel}
              </div>

              <div className="mx-auto mb-5 w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-500">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary group-hover:w-3/4 transition-all duration-500 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
