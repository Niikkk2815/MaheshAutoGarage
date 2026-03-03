"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"

const TESTIMONIALS = [
  {
    name: "Rajesh Patel",
    location: "Vadodara",
    rating: 5,
    text: "Mahesh Auto Garage transformed my Bullet 350 into a stunning cafe racer. The craftsmanship is unmatched in Vadodara. Couldn't be happier with the result!",
    bike: "Royal Enfield Bullet 350",
    initials: "RP",
  },
  {
    name: "Amit Shah",
    location: "Ahmedabad",
    rating: 5,
    text: "Drove 100km just to get my Classic 350 serviced here. Their engine tuning made my bike feel brand new. Genuine parts and honest pricing.",
    bike: "Royal Enfield Classic 350",
    initials: "AS",
  },
  {
    name: "Vikram Desai",
    location: "Vadodara",
    rating: 5,
    text: "The custom exhaust and suspension upgrade was phenomenal. My Continental GT handles like a dream now. These guys know Royal Enfield inside out.",
    bike: "Royal Enfield Continental GT",
    initials: "VD",
  },
  {
    name: "Karan Mehta",
    location: "Surat",
    rating: 5,
    text: "Best motorcycle workshop in Gujarat. Period. Got a full scrambler conversion done on my Himalayan and it's absolutely brilliant. Highly recommended!",
    bike: "Royal Enfield Himalayan",
    initials: "KM",
  },
  {
    name: "Priya Sharma",
    location: "Vadodara",
    rating: 5,
    text: "As a woman rider, I was nervous about finding a trustworthy garage. Mahesh Auto Garage treated me with respect and delivered exceptional work on my Interceptor.",
    bike: "Royal Enfield Interceptor 650",
    initials: "PS",
  },
]

export default function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const [inView, setInView] = useState(false)
  const [, setDirection] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  const next = useCallback(() => {
    setDirection(1)
    setActive((p) => (p + 1) % TESTIMONIALS.length)
  }, [])

  const prev = useCallback(() => {
    setDirection(-1)
    setActive((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true)
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next])

  const testimonial = TESTIMONIALS[active]

  return (
    <section className="relative py-24 lg:py-32 bg-background overflow-hidden">
      <div className="absolute top-20 left-10 w-80 h-80 rounded-full bg-primary/3 dark:bg-primary/5 blur-3xl" />
      <div className="absolute bottom-10 right-10 w-64 h-64 rounded-full bg-primary/2 dark:bg-cta-red/3 blur-3xl" />

      <div ref={sectionRef} className="mx-auto max-w-5xl px-4 lg:px-8 relative">
        <div className="text-center mb-16">
          <p
            className={`text-primary text-sm uppercase tracking-[0.3em] mb-3 font-semibold transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            Rider Reviews
          </p>
          <h2
            className={`text-3xl md:text-5xl font-bold text-foreground text-balance transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ transitionDelay: "150ms" }}
          >
            What Our <span className="text-primary">Customers</span> Say
          </h2>
          <div
            className={`mx-auto mt-4 w-20 h-1 bg-primary rounded-full transition-all duration-700 ${inView ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"}`}
            style={{ transitionDelay: "300ms" }}
          />
        </div>

        <div
          className={`relative bg-card border border-border rounded-2xl p-8 md:p-12 transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
          style={{ transitionDelay: "400ms" }}
        >
          <Quote className="absolute top-6 left-6 w-16 h-16 text-primary/10" />

          <div className="relative text-center" key={active}>
            {/* Stars */}
            <div className="flex items-center justify-center gap-1 mb-6">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-primary text-primary" />
              ))}
            </div>

            {/* Quote */}
            <blockquote className="text-lg md:text-xl text-foreground leading-relaxed mb-8 font-serif italic max-w-3xl mx-auto">
              &ldquo;{testimonial.text}&rdquo;
            </blockquote>

            {/* Author */}
            <div>
              <div className="w-16 h-16 mx-auto rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center mb-3">
                <span className="text-primary font-bold text-lg">{testimonial.initials}</span>
              </div>
              <p className="text-foreground font-bold text-lg">{testimonial.name}</p>
              <p className="text-muted-foreground text-sm">{testimonial.location}</p>
              <p className="text-primary text-xs mt-1 uppercase tracking-wider font-semibold">{testimonial.bike}</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={prev}
              className="p-3 rounded-full border border-border text-muted-foreground hover:text-primary hover:border-primary hover:bg-primary/5 transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > active ? 1 : -1)
                    setActive(i)
                  }}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    i === active ? "bg-primary w-8" : "bg-border w-2 hover:bg-muted-foreground"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="p-3 rounded-full border border-border text-muted-foreground hover:text-primary hover:border-primary hover:bg-primary/5 transition-all duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
