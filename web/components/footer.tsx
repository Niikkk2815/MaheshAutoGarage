"use client"

import { Instagram, Facebook, ArrowUp, Wrench, Phone, MapPin } from "lucide-react"
import { useEffect, useState } from "react"

const WHATSAPP_NUMBER = "917698089997"
const PHONE_NUMBER = "+917698089997"
const PHONE_DISPLAY = "7698089997"
const ADDRESS = "1-2, Jalaram Apartment, Opp. Bahucharaji Temple, Near Sandesh Press, Bahucharaji Road, Karelibaug, Vadodara, Gujarat 390018"
const GOOGLE_MAPS_LINK = "https://maps.app.goo.gl/u3FjGYgjYHmu1Jq2A"
const INSTAGRAM_LINK = "https://www.instagram.com/maheshautogarag_9997/"

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
]

const SERVICES_LINKS = [
  "Custom Builds",
  "Engine Tuning",
  "Parts & Accessories",
  "Suspension Upgrades",
  "Diagnostics",
]

export default function Footer() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <footer className="relative bg-charcoal border-t border-border">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-cta-red flex items-center justify-center text-white font-bold text-lg">
                M
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-cta-red text-lg leading-tight tracking-wide">MAHESH AUTO GARAGE</span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-primary">Royal Enfield Specialists</span>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mt-4">
              {"Vadodara's premier destination for Royal Enfield custom builds, genuine parts, and expert motorcycle services."}
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href={INSTAGRAM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary hover:bg-primary/5 transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-[#25D366] hover:border-[#25D366] hover:bg-[#25D366]/5 transition-all duration-300"
                aria-label="WhatsApp"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com/maheshautogarage"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary hover:bg-primary/5 transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-foreground font-bold uppercase tracking-wider text-sm mb-6">Quick Links</h3>
            <nav className="flex flex-col gap-3" aria-label="Footer navigation">
              {QUICK_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-muted-foreground text-sm hover:text-primary hover:translate-x-1 transition-all duration-300"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-foreground font-bold uppercase tracking-wider text-sm mb-6">Our Services</h3>
            <div className="flex flex-col gap-3">
              {SERVICES_LINKS.map((service) => (
                <a
                  key={service}
                  href="#services"
                  className="text-muted-foreground text-sm hover:text-primary hover:translate-x-1 transition-all duration-300 flex items-center gap-2"
                >
                  <Wrench className="w-3 h-3 text-primary/50" />
                  {service}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-foreground font-bold uppercase tracking-wider text-sm mb-6">Contact Info</h3>
            <div className="flex flex-col gap-4">
              <a href={`tel:${PHONE_NUMBER}`} className="flex items-center gap-2 text-muted-foreground text-sm hover:text-primary transition-colors">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                {PHONE_DISPLAY}
              </a>
              <a href={GOOGLE_MAPS_LINK} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 text-muted-foreground text-sm hover:text-primary transition-colors">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span className="leading-relaxed">{ADDRESS}</span>
              </a>
              <a href={INSTAGRAM_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground text-sm hover:text-primary transition-colors">
                <Instagram className="w-4 h-4 text-primary shrink-0" />
                @maheshautogarag_9997
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 sm:mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs text-center sm:text-left">
            &copy; {new Date().getFullYear()} Mahesh Auto Garage. All rights reserved.
          </p>
          <p className="text-muted-foreground text-xs text-center sm:text-right">Karelibaug, Vadodara, Gujarat 390018</p>
        </div>
      </div>

      {/* Back to top */}
      <a
        href="#home"
        className={`fixed bottom-24 right-6 z-40 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/20 hover:scale-110 active:scale-95 transition-all duration-300 ${
          showTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5" />
      </a>
    </footer>
  )
}
