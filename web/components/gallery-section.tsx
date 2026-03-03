"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight, GripHorizontal } from "lucide-react"
import useEmblaCarousel from "embla-carousel-react"

const GALLERY_ITEMS = [
  {
    src: "/images/gallery-1.jpg",
    title: "Bullet 350 Cafe Racer",
    caption: "Complete cafe racer conversion with clip-ons, rear-sets and custom matte black with gold pinstripe paint.",
    tag: "Modification",
  },
  {
    src: "/images/gallery-2.jpg",
    title: "Classic 350 Bobber Build",
    caption: "Chrome tank bobber with custom low-rider stance, chopped fenders and upgraded suspension.",
    tag: "Custom Build",
  },
  {
    src: "/images/gallery-3.jpg",
    title: "Vintage Scrambler Restoration",
    caption: "Full frame-up restoration with scrambler conversion, knobby tires and olive drab finish.",
    tag: "Restoration",
  },
  {
    src: "/images/gallery-4.jpg",
    title: "Continental GT Racer",
    caption: "Racing-spec build with clip-ons, rear-sets, custom exhaust and red/black racing livery.",
    tag: "Performance",
  },
  {
    src: "/images/gallery-5.jpg",
    title: "Interceptor 650 Tracker",
    caption: "Flat-track conversion with custom tank, number plate, wide bars and gold/black scheme.",
    tag: "Custom Build",
  },
  {
    src: "/images/gallery-6.jpg",
    title: "Himalayan Adventure",
    caption: "Expedition-ready build with custom luggage racks, crash bars and long-range fuel tank.",
    tag: "Adventure",
  },
]

export default function GallerySection() {
  const [lightbox, setLightbox] = useState<number | null>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)

  // Embla carousel - main slider
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    skipSnaps: false,
    dragFree: false,
    containScroll: false,
  })

  // Lightbox carousel
  const [lightboxRef, lightboxApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    startIndex: lightbox ?? 0,
  })

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])
  const scrollTo = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi])

  // Track selected slide and progress bar
  useEffect(() => {
    if (!emblaApi) return
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap())
    const onScroll = () => {
      const progress = Math.max(0, Math.min(1, emblaApi.scrollProgress()))
      setScrollProgress(progress)
    }
    emblaApi.on("select", onSelect)
    emblaApi.on("scroll", onScroll)
    onSelect()
    onScroll()
    return () => {
      emblaApi.off("select", onSelect)
      emblaApi.off("scroll", onScroll)
    }
  }, [emblaApi])

  // Section in-view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold: 0.05 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  // Lightbox keyboard navigation
  useEffect(() => {
    if (lightbox === null) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null)
      if (e.key === "ArrowRight") lightboxApi?.scrollNext()
      if (e.key === "ArrowLeft") lightboxApi?.scrollPrev()
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [lightbox, lightboxApi])

  // Lock body scroll when lightbox is open
  useEffect(() => {
    document.body.style.overflow = lightbox !== null ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [lightbox])

  // Sync lightbox start index
  useEffect(() => {
    if (lightbox !== null && lightboxApi) {
      lightboxApi.scrollTo(lightbox, true)
    }
  }, [lightbox, lightboxApi])

  return (
    <section id="gallery" className="relative py-20 sm:py-24 lg:py-32 bg-background overflow-hidden">
      {/* Top border accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div ref={sectionRef}>
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14 px-4">
          <p
            className={`text-primary text-xs sm:text-sm uppercase tracking-[0.3em] mb-3 font-semibold transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            Our Work
          </p>
          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-bold text-foreground text-balance transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ transitionDelay: "150ms" }}
          >
            Custom Build <span className="text-primary">Portfolio</span>
          </h2>
          <div
            className={`mx-auto mt-4 w-20 h-1 bg-primary rounded-full transition-all duration-700 ${inView ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"}`}
            style={{ transitionDelay: "300ms" }}
          />
          <p
            className={`mt-4 text-muted-foreground text-sm sm:text-base max-w-md mx-auto transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "400ms" }}
          >
            Every build tells a story. Swipe to explore our proudest transformations.
          </p>
        </div>

        {/* Carousel */}
        <div
          className={`relative transition-all duration-1000 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
          style={{ transitionDelay: "500ms" }}
        >
          {/* Prev / Next buttons */}
          <button
            onClick={scrollPrev}
            className="absolute left-2 sm:left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-background/80 dark:bg-card/80 backdrop-blur-md border border-border shadow-lg flex items-center justify-center text-foreground hover:text-primary hover:border-primary/50 transition-all duration-300 hover:scale-110 active:scale-95"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
          <button
            onClick={scrollNext}
            className="absolute right-2 sm:right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-background/80 dark:bg-card/80 backdrop-blur-md border border-border shadow-lg flex items-center justify-center text-foreground hover:text-primary hover:border-primary/50 transition-all duration-300 hover:scale-110 active:scale-95"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Embla viewport */}
          <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
            <div className="flex">
              {GALLERY_ITEMS.map((item, i) => {
                const isActive = i === selectedIndex
                return (
                  <div
                    key={item.title}
                    className="flex-[0_0_85%] sm:flex-[0_0_70%] lg:flex-[0_0_55%] min-w-0 px-2 sm:px-3 lg:px-4"
                  >
                    <div
                      className={`relative rounded-2xl overflow-hidden transition-all duration-500 ${
                        isActive
                          ? "scale-100 opacity-100 shadow-2xl shadow-primary/15 dark:shadow-primary/10"
                          : "scale-[0.92] opacity-60 shadow-lg"
                      }`}
                    >
                      {/* Image */}
                      <div className="relative aspect-[16/10]">
                        <Image
                          src={item.src}
                          alt={item.title}
                          fill
                          className="object-cover"
                          loading={i < 3 ? "eager" : "lazy"}
                          sizes="(max-width: 640px) 85vw, (max-width: 1024px) 70vw, 55vw"
                        />

                        {/* Gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                        {/* Tag */}
                        <div className="absolute top-4 left-4 z-10">
                          <span className="inline-block bg-primary text-white text-[10px] sm:text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
                            {item.tag}
                          </span>
                        </div>

                        {/* Expand button */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            setLightbox(i)
                          }}
                          className={`absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center transition-all duration-300 hover:bg-white/40 hover:scale-110 ${
                            isActive ? "opacity-100" : "opacity-0"
                          }`}
                          aria-label={`Expand ${item.title}`}
                        >
                          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>

                        {/* Bottom caption */}
                        <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 z-10">
                          <h3 className="text-white font-bold text-base sm:text-lg lg:text-xl leading-tight drop-shadow-lg">
                            {item.title}
                          </h3>
                          <p className={`text-white/70 text-xs sm:text-sm mt-1.5 line-clamp-2 transition-all duration-500 ${
                            isActive ? "max-h-20 opacity-100" : "max-h-0 opacity-0"
                          }`}>
                            {item.caption}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Drag hint */}
          <div className={`flex items-center justify-center gap-2 mt-6 text-muted-foreground/50 text-xs transition-all duration-700 ${inView ? "opacity-100" : "opacity-0"}`} style={{ transitionDelay: "800ms" }}>
            <GripHorizontal className="w-4 h-4" />
            <span>Drag or swipe to explore</span>
          </div>

          {/* Progress bar + dots */}
          <div className="mt-5 flex flex-col items-center gap-4 px-4">
            {/* Scroll progress bar */}
            <div className="w-full max-w-xs h-0.5 bg-border rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-150 ease-out"
                style={{ width: `${scrollProgress * 100}%` }}
              />
            </div>

            {/* Dot navigation */}
            <div className="flex items-center gap-2">
              {GALLERY_ITEMS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => scrollTo(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === selectedIndex
                      ? "w-8 h-2.5 bg-primary"
                      : "w-2.5 h-2.5 bg-border hover:bg-muted-foreground/40"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            {/* Counter */}
            <p className="text-muted-foreground/60 text-xs font-medium tabular-nums">
              {String(selectedIndex + 1).padStart(2, "0")} / {String(GALLERY_ITEMS.length).padStart(2, "0")}
            </p>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center"
          role="dialog"
          aria-label="Image lightbox"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightbox(null)
          }}
        >
          {/* Close button */}
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white/70 hover:text-white transition-colors z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/20 flex items-center justify-center bg-white/5 backdrop-blur-sm"
            aria-label="Close lightbox"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Lightbox carousel */}
          <div className="w-full max-w-6xl px-4" ref={lightboxRef}>
            <div className="flex">
              {GALLERY_ITEMS.map((item) => (
                <div key={item.title} className="flex-[0_0_100%] min-w-0 px-2">
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden">
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      className="object-contain bg-black"
                      sizes="95vw"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Lightbox info */}
          <div className="mt-5 text-center px-4">
            <span className="text-primary text-xs font-bold uppercase tracking-wider">
              {GALLERY_ITEMS[lightbox]?.tag}
            </span>
            <h3 className="text-white font-bold text-lg sm:text-xl mt-1">
              {GALLERY_ITEMS[lightbox]?.title}
            </h3>
            <p className="text-white/50 text-xs sm:text-sm mt-1 max-w-lg mx-auto">
              {GALLERY_ITEMS[lightbox]?.caption}
            </p>
          </div>

          {/* Lightbox nav arrows */}
          <button
            onClick={() => lightboxApi?.scrollPrev()}
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/20 flex items-center justify-center bg-white/5 backdrop-blur-sm"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
          <button
            onClick={() => lightboxApi?.scrollNext()}
            className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/20 flex items-center justify-center bg-white/5 backdrop-blur-sm"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>
      )}
    </section>
  )
}
