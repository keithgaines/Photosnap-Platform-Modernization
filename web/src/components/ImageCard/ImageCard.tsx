import { Link, routes } from '@redwoodjs/router'
import { storySlug } from 'src/lib/stories'

interface ImageComponentProps { date: string; title: string; artist: string; backgroundImageSrc: string }
const ImageCard = ({ date, title, artist, backgroundImageSrc }: ImageComponentProps) => (
  <article className="image-wrapper" style={{ backgroundImage: `url(${backgroundImageSrc})` }}>
    <div className="image-info"><p>{date}</p><h3 className="image-title">{title}</h3><p className="image-artist">by {artist}</p></div>
    <Link className="image-body" to={routes.story({slug: storySlug(title)})} aria-label={`Read ${title}`}>Read story <img className="image-arrow" src="/shared/desktop/arrow.svg" alt="" /></Link>
  </article>
)
export default ImageCard
