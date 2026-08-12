import { HeroSection } from '../sections/HeroSection'
import { AboutSection } from '../sections/AboutSection'
import { TimelineSection } from '../sections/TimelineSection'
import { RundownSection } from '../sections/RundownSection'
import { GallerySection } from '../sections/GallerySection'
import { FAQSection } from '../sections/FAQSection'
import { SponsorSection } from '../sections/SponsorSection'
import { ContactSection } from '../sections/ContactSection'

export function LandingPage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <TimelineSection />
      <RundownSection />
      <GallerySection />
      <FAQSection />
      <SponsorSection />
      <ContactSection />
    </>
  )
}
