"use client"

import { useState, useEffect, useRef } from "react"
import { MapPin, Phone, Clock, Send, CheckCircle2, Navigation, Instagram } from "lucide-react"

const WHATSAPP_NUMBER = "917698089997"
const PHONE_NUMBER = "+917698089997"
const PHONE_DISPLAY = "7698089997"
const ADDRESS = "1-2, Jalaram Apartment, Opposite Bahucharaji Temple, Near Sandesh Press, Bahucharaji Road, Karelibaug, Vadodara, Gujarat 390018"
const GOOGLE_MAPS_LINK = "https://maps.app.goo.gl/u3FjGYgjYHmu1Jq2A"
const INSTAGRAM_LINK = "https://www.instagram.com/maheshautogarag_9997/"

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" })
  const [submitted, setSubmitted] = useState(false)
  const [inView, setInView] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const text = `*New Enquiry from Website*%0A%0A*Name:* ${form.name}%0A*Phone:* ${form.phone}%0A*Message:* ${form.message}`
    window.open(`https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${text}`, "_blank")
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setForm({ name: "", phone: "", message: "" })
    }, 3000)
  }

  return (
    <section id="contact" className="relative py-20 sm:py-24 lg:py-32 bg-background overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/3 dark:bg-primary/5 blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div ref={sectionRef} className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <p
            className={`text-primary text-sm uppercase tracking-[0.3em] mb-3 font-semibold transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            Get In Touch
          </p>
          <h2
            className={`text-3xl md:text-5xl font-bold text-foreground text-balance transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ transitionDelay: "150ms" }}
          >
            Contact <span className="text-primary">Us</span>
          </h2>
          <div
            className={`mx-auto mt-4 w-20 h-1 bg-primary rounded-full transition-all duration-700 ${inView ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"}`}
            style={{ transitionDelay: "300ms" }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Form */}
          <div
            className={`bg-card border border-border rounded-2xl p-6 sm:p-8 transition-all duration-700 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: "400ms" }}
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                <div className="w-20 h-20 rounded-full bg-[#25D366]/20 flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-[#25D366]" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">Message Sent!</h3>
                <p className="text-muted-foreground">Redirecting you to WhatsApp...</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <h3 className="text-lg font-bold text-foreground mb-1">Send us a message via WhatsApp</h3>
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-foreground mb-2">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 resize-none"
                    placeholder="Tell us about your project or enquiry..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#25D366] text-white font-bold uppercase tracking-wider rounded-lg hover:bg-[#22c55e] transition-all duration-300 hover:shadow-lg hover:shadow-[#25D366]/25 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send via WhatsApp
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div
            className={`flex flex-col gap-4 sm:gap-5 transition-all duration-700 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: "500ms" }}
          >
            {/* Phone */}
            <div className="bg-card border border-border rounded-2xl p-5 sm:p-6 flex items-start gap-4 hover:border-primary/30 transition-colors duration-300">
              <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">Call / WhatsApp</h3>
                <a href={`tel:${PHONE_NUMBER}`} className="text-primary hover:underline font-semibold text-lg">
                  {PHONE_DISPLAY}
                </a>
                <p className="text-muted-foreground text-sm mt-1">Tap to call directly or message on WhatsApp</p>
              </div>
            </div>

            {/* Address */}
            <div className="bg-card border border-border rounded-2xl p-5 sm:p-6 flex items-start gap-4 hover:border-primary/30 transition-colors duration-300">
              <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">Location</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{ADDRESS}</p>
                <a
                  href={GOOGLE_MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-primary text-sm font-semibold mt-2 hover:underline"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  Get Directions
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-card border border-border rounded-2xl p-5 sm:p-6 flex items-start gap-4 hover:border-primary/30 transition-colors duration-300">
              <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">Working Hours</h3>
                <div className="text-muted-foreground text-sm flex flex-col gap-1">
                  <p>Monday - Saturday: 9:00 AM - 7:00 PM</p>
                  <p>Sunday: 10:00 AM - 2:00 PM</p>
                </div>
              </div>
            </div>

            {/* Instagram */}
            <div className="bg-card border border-border rounded-2xl p-5 sm:p-6 flex items-start gap-4 hover:border-primary/30 transition-colors duration-300">
              <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                <Instagram className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-1">Follow us on Instagram</h3>
                <a
                  href={INSTAGRAM_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline font-semibold text-sm"
                >
                  @maheshautogarag_9997
                </a>
                <p className="text-muted-foreground text-sm mt-1">Check out our latest builds and updates</p>
              </div>
            </div>


          </div>
        </div>
        {/* Full-width large map */}
        <div
          className={`mt-10 sm:mt-14 relative rounded-2xl overflow-hidden border border-border h-72 sm:h-96 lg:h-[28rem] bg-card transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
          style={{ transitionDelay: "700ms" }}
        >
          <iframe
            title="Mahesh Auto Garage - Full Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.169!2d73.1883!3d22.3106!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc8ab91a3ddab%3A0x9c5018136b8a22e!2sKarelibaug%2C%20Vadodara%2C%20Gujarat%20390018!5e0!3m2!1sen!2sin!4v1704000000000!5m2!1sen!2sin&gestureHandling=greedy"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="dark:invert dark:hue-rotate-180"
          />
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
            <div className="bg-background/90 backdrop-blur-md border border-border rounded-xl px-4 py-3">
              <p className="text-xs text-muted-foreground">Mahesh Auto Garage</p>
              <p className="text-sm font-semibold text-foreground">Karelibaug, Vadodara</p>
            </div>
            <a
              href={GOOGLE_MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 bg-primary text-primary-foreground text-sm font-bold rounded-xl hover:bg-primary/90 transition-all duration-300 flex items-center gap-2 hover:scale-105 active:scale-95"
            >
              <Navigation className="w-4 h-4" />
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
