import { MetaTags } from '@redwoodjs/web'

import ImageCard from 'src/components/ImageCard/ImageCard'
import StoriesIntro from 'src/components/StoriesIntro/StoriesIntro'

import { stories } from 'src/lib/stories'

const StoriesPage = () => {
  return (
    <>
      <MetaTags title="Stories" description="Stories page" />

      <StoriesIntro />

      <section id="photo-stories" className="stories-grid" aria-label="Photo stories">
        {stories.map((story) => (
          <ImageCard
            key={`${story.title}-${story.date}`}
            date={story.date}
            title={story.title}
            artist={story.artist}
            backgroundImageSrc={story.backgroundImageSrc}
          />
        ))}
      </section>
    </>
  )
}

export default StoriesPage
