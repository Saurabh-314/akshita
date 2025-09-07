import Header from './components/Header'
import HeroSection from './components/HeroSection'
import HighlightsSection from './components/HighlightsSection'
import VenueShowcase from './components/VenueShowcase'
import SpecialFeatures from './components/SpecialFeatures'
import TestimonialsSection from './components/TestimonialsSection'
import AboutResort from './components/AboutResort'
import GallerySection from './components/GallerySection'
import ContactSection from './components/ContactSection'
import BlogSection from './components/BlogSection'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <HighlightsSection />
      <VenueShowcase />
      <SpecialFeatures />
      <TestimonialsSection />
      <AboutResort />
      <GallerySection />
      <ContactSection />
      <BlogSection />
      <Footer />
    </main>
  )
}