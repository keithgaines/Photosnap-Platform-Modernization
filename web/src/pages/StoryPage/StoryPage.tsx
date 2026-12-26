import { Link, routes } from '@redwoodjs/router'
import { MetaTags } from '@redwoodjs/web'
import { stories, storySlug } from 'src/lib/stories'

type Props = { slug: string }
const StoryPage = ({ slug }: Props) => {
  const story = stories.find(item => storySlug(item.title) === slug)
  if (!story) return <section className="page-section story-detail"><h1>Story not found</h1><Link to={routes.stories()}>Browse all stories</Link></section>
  return <article className="page-section story-detail"><MetaTags title={story.title} description={`Photography by ${story.artist}`} /><Link to={routes.stories()}>← All stories</Link><h1>{story.title}</h1><p>{story.date} · By {story.artist}</p><img src={story.backgroundImageSrc.replace('/mobile/', '/desktop/')} alt={story.title} /><p>Explore the world through the lens of {story.artist}. This photograph is part of the Photosnap editorial collection.</p></article>
}
export default StoryPage
