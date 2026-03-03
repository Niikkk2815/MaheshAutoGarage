"use client"

import { useState, useEffect } from "react"
import { Menu, X, Phone, Sun, Moon } from "lucide-react"
import { useTheme } from "next-themes"

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "tel:+917698089997", external: true },
]

const WHATSAPP_NUMBER = "917698089997"
const PHONE_NUMBER = "+917698089997"

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => { setMounted(true) }, [])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)
      const sections = NAV_LINKS.map((l) => l.href.replace("#", ""))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.getBoundingClientRect().top <= 150) {
          setActiveSection(sections[i])
          break
        }
      }
    }
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [mobileOpen])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/95 backdrop-blur-xl border-b border-border shadow-lg shadow-primary/5"
          : "bg-background/70 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto max-w-7xl flex items-center justify-between px-4 py-3 lg:px-8 lg:py-4">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 group shrink-0">
          <div className="w-10 h-10 rounded-full bg-cta-red flex items-center justify-center text-white font-bold text-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-cta-red/30">
            M
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-cta-red text-base sm:text-lg leading-tight tracking-wide">MAHESH AUTO GARAGE</span>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] text-primary">Royal Enfield Specialists</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const isExternal = "external" in link && link.external
            const isActive = !isExternal && activeSection === link.href.replace("#", "")
            return (
              <a
                key={link.label}
                href={link.href}
                {...(isExternal ? {} : {})}
                className={`text-sm uppercase tracking-widest transition-colors duration-300 relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:bg-primary after:transition-all after:duration-300 ${
                  isActive
                    ? "text-primary after:w-full"
                    : "text-muted-foreground hover:text-primary after:w-0 hover:after:w-full"
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2.5 rounded-full border border-border hover:bg-card hover:border-primary/30 transition-all duration-300"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="w-4 h-4 text-primary" /> : <Moon className="w-4 h-4 text-primary" />}
            </button>
          )}
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 p-2 rounded-full hover:bg-card"
            aria-label="Call us"
          >
            <Phone className="w-4 h-4" />
            <span className="text-xs">7698089997</span>
          </a>
          <a
            href={`https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent("Hi Mahesh Auto Garage, I need a custom quote")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-[#25D366] text-white text-sm font-semibold rounded-lg hover:bg-[#22c55e] transition-all duration-300 hover:shadow-lg hover:shadow-[#25D366]/20 hover:scale-105 active:scale-95"
          >
            Chat on WhatsApp
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-foreground p-2 rounded-lg hover:bg-card transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      <div
        className={`lg:hidden fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Sidebar */}
      <div
        className={`lg:hidden fixed top-0 right-0 z-[100] h-dvh w-[280px] max-w-[85vw] border-l border-border shadow-2xl shadow-black/40 transition-transform duration-300 ease-out flex flex-col ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ backgroundColor: "var(--background)" }}
      >
        {/* Solid background fallback to block any bleed-through */}
        <div className="absolute inset-0 bg-background -z-10" />

        {/* Sidebar header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-cta-red flex items-center justify-center text-white font-bold text-sm">M</div>
            <div className="flex flex-col">
              <span className="font-bold text-cta-red text-sm tracking-wide leading-tight">MAHESH AUTO</span>
              <span className="text-[9px] text-muted-foreground uppercase tracking-widest">Garage</span>
            </div>
          </div>
          <button
            className="text-muted-foreground p-2 rounded-lg hover:bg-muted hover:text-foreground transition-colors"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex flex-col px-3 py-5 gap-1 flex-1 overflow-y-auto" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => {
            const isExternal = "external" in link && link.external
            const isActive = !isExternal && activeSection === link.href.replace("#", "")
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`text-sm uppercase tracking-widest py-3 px-4 rounded-xl transition-all duration-200 font-medium ${
                  isActive
                    ? "text-primary bg-primary/10 border-l-[3px] border-primary"
                    : "text-foreground hover:text-primary hover:bg-muted/60"
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        {/* Sidebar actions */}
        <div className="px-3 pb-5 flex flex-col gap-2 border-t border-border pt-4 shrink-0">
          {mounted && (
            <button
              onClick={() => {
                setTheme(theme === "dark" ? "light" : "dark")
                setMobileOpen(false)
              }}
              className="flex items-center gap-3 py-3 px-4 rounded-xl text-sm font-medium text-foreground hover:bg-muted/60 transition-colors"
            >
              {theme === "dark" ? <Sun className="w-4 h-4 text-primary" /> : <Moon className="w-4 h-4 text-primary" />}
              {theme === "dark" ? "Light Mode" : "Dark Mode"}
            </button>
          )}
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="flex items-center gap-3 py-3 px-4 rounded-xl text-sm font-medium text-foreground hover:bg-muted/60 transition-colors"
          >
            <Phone className="w-4 h-4 text-primary" />
            +91 76980 89997
          </a>
          <a
            href={`https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent("Hi Mahesh Auto Garage, I need a custom quote")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3 bg-[#25D366] text-white text-center text-sm font-bold rounded-xl hover:bg-[#22c55e] transition-colors mt-1"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </header>
  )
}
