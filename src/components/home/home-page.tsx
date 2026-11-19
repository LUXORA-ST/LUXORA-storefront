import { CollectionsFeed } from '#/components/collections/collections-feed'
import { HomeHero } from '#/components/home/home-hero'

export function HomePage() {
  return (
    <>
      <HomeHero />
      <div id="collections">
        <CollectionsFeed />
      </div>
    </>
  )
}
