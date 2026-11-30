import HeroCarousel from '../components/sections/HeroCarousel.jsx'
import AboutSection from '../components/sections/AboutSection.jsx'
import ServiceSection from '../components/sections/ServiceSection.jsx'
import FactsSection from '../components/sections/FactsSection.jsx'
import PriceSection from '../components/sections/PriceSection.jsx'
import LocationSection from '../components/sections/LocationSection.jsx'
import TeamSection from '../components/sections/TeamSection.jsx'
import TestimonialSection from '../components/sections/TestimonialSection.jsx'
import BlogSection from '../components/sections/BlogSection.jsx'

export default function Home() {
  return (
    <>
      <HeroCarousel />
      <AboutSection />
      <ServiceSection />
      <FactsSection />
      <PriceSection />
      <LocationSection />
      <TeamSection />
      <TestimonialSection />
      <BlogSection />
    </>
  )
}
