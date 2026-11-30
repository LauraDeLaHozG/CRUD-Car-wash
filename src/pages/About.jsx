import PageHeader from '../components/layout/PageHeader.jsx'
import AboutSection from '../components/sections/AboutSection.jsx'
import FactsSection from '../components/sections/FactsSection.jsx'
import TeamSection from '../components/sections/TeamSection.jsx'

export default function About() {
  return (
    <>
      <PageHeader title="About Us" />
      <AboutSection />
      <FactsSection />
      <TeamSection />
    </>
  )
}
