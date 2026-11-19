import { AboutContact } from '#/components/about/about-contact'
import { AboutHero } from '#/components/about/about-hero'
import { AboutOfferings } from '#/components/about/about-offerings'
import { AboutPhilosophy } from '#/components/about/about-philosophy'
import { AboutStory } from '#/components/about/about-story'

export function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutStory />
      <AboutOfferings />
      <AboutPhilosophy />
      <AboutContact />
    </>
  )
}
