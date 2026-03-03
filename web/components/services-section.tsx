"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ArrowRight, Wrench, Gauge, ShoppingBag, CircleDot, Settings } from "lucide-react"

const SERVICES = [
  {
    title: "Custom Royal Enfield Builds",
    description:
      "From cafe racers to bobbers, we transform your Royal Enfield into a one-of-a-kind masterpiece that turns heads on every road.",
    image: "/images/service-custom-build.jpg",
    icon: Wrench,
  },
  {
    title: "Engine Tuning & Performance",
    description:
      "Unlock your bike's full potential with precision engine tuning, performance upgrades, and dyno-tested power gains.",
    image: "/images/service-engine.jpg",
    icon: Gauge,
  },
  {
    title: "Parts & Accessories Sales",
    description:
      "Genuine and premium aftermarket parts — exhausts, air filters, seats, handlebars, and every accessory your ride needs.",
    image: "/images/service-parts.jpg",
    icon: ShoppingBag,
  },
  {
    title: "Suspension & Brake Upgrades",
    description:
      "Premium suspension setups and high-performance brake systems for confidence-inspiring handling and stopping power.",
    image: "/images/service-suspension.jpg",
    icon: CircleDot,
  },
  {
    title: "Diagnostics & Workshop",
    description:
      "State-of-the-art diagnostics, regular servicing, and full workshop support to keep your Royal Enfield in peak condition.",
    image: "/images/service-diagnostics.jpg",
    icon: Settings,
  },
]

const FeaturedIcon = SERVICES[0].icon

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true)
      },
      { threshold: 0.05 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" className="relative py-24 lg:py-32 bg-background overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/3 dark:bg-primary/5 blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-primary/2 dark:bg-cta-red/3 blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div ref={sectionRef} className="mx-auto max-w-7xl px-4 lg:px-8 relative">
        <div className="text-center mb-16">
          <p
            className={`text-primary text-sm uppercase tracking-[0.3em] mb-3 font-semibold transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            What We Do
          </p>
          <h2
            className={`text-3xl md:text-5xl font-bold text-foreground text-balance transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ transitionDelay: "150ms" }}
          >
            Our Expert <span className="text-primary">Services</span>
          </h2>
          <div
            className={`mx-auto mt-4 w-20 h-1 bg-primary rounded-full transition-all duration-700 ${inView ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"}`}
            style={{ transitionDelay: "300ms" }}
          />
        </div>

        {/* Feature service - first card large */}
        <div
          className={`mb-6 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          style={{ transitionDelay: "400ms" }}
        >
          <div className="group relative rounded-2xl overflow-hidden border border-border bg-card hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-64 lg:h-96 overflow-hidden">
                <Image
                  src={SERVICES[0].image}
                  alt={SERVICES[0].title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/60 lg:block hidden" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent lg:hidden" />
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-500">
                  <FeaturedIcon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                  {SERVICES[0].title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{SERVICES[0].description}</p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-4 transition-all duration-300"
                >
                  Get Started <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Other services in grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.slice(1).map((service, i) => (
            <div
              key={service.title}
              className={`group relative rounded-xl overflow-hidden border border-border bg-card transition-all duration-700 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${500 + i * 100}ms` }}
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
                <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm border border-border flex items-center justify-center">
                  <service.icon className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{service.description}</p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-primary text-sm font-semibold hover:gap-3 transition-all duration-300"
                >
                  Enquire Now <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
