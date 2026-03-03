"use client"

import dynamic from "next/dynamic"

const Header = dynamic(() => import("@/components/header"), { ssr: false })
const HeroSection = dynamic(() => import("@/components/hero-section"), { ssr: false })
const WhyChooseUs = dynamic(() => import("@/components/why-choose-us"), { ssr: false })
const SceneDivider = dynamic(() => import("@/components/scene-divider"), { ssr: false })
const ServicesSection = dynamic(() => import("@/components/services-section"), { ssr: false })
const GallerySection = dynamic(() => import("@/components/gallery-section"), { ssr: false })
const TestimonialsSection = dynamic(() => import("@/components/testimonials-section"), { ssr: false })
const CTASection = dynamic(() => import("@/components/cta-section"), { ssr: false })
const ContactSection = dynamic(() => import("@/components/contact-section"), { ssr: false })
const Footer = dynamic(() => import("@/components/footer"), { ssr: false })
const WhatsAppSticky = dynamic(() => import("@/components/whatsapp-sticky"), { ssr: false })

export default function AppShell() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Header />
      <HeroSection />
      <WhyChooseUs />
      <SceneDivider variant="chain" />
      <ServicesSection />
      <SceneDivider variant="gears" />
      <GallerySection />
      <TestimonialsSection />
      <CTASection />
      <ContactSection />
      <Footer />
      <WhatsAppSticky />
    </main>
  )
}
