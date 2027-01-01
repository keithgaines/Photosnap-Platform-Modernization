import { findStory, stories } from './stories'
export function resolveRoute(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/'
  const story = path.startsWith('/stories/')
    ? findStory(path.slice(9))
    : undefined
  if (story)
    return {
      kind: 'story' as const,
      title: story.title,
      description: story.description,
      story,
    }
  switch (path) {
    case '/':
      return {
        kind: 'home' as const,
        title: 'Stories worth slowing down for',
        description:
          'Discover a more intentional way to experience visual stories.',
      }
    case '/stories':
      return {
        kind: 'stories' as const,
        title: 'Discover stories',
        description: 'Explore visual essays by subject and photographer.',
      }
    case '/features':
      return {
        kind: 'features' as const,
        title: 'A space for visual storytellers',
        description: 'Discover, collect and compose photo stories.',
      }
    case '/pricing':
      return {
        kind: 'pricing' as const,
        title: 'Plans & pricing',
        description:
          'Explore the proposed product plans and what is included in the demo.',
      }
    case '/saved':
      return {
        kind: 'saved' as const,
        title: 'Your collection',
        description: 'Revisit the stories you saved on this device.',
      }
    case '/studio':
      return {
        kind: 'studio' as const,
        title: 'Story studio',
        description: 'Compose a photo story draft privately on this device.',
      }
    default:
      return {
        kind: 'notfound' as const,
        title: 'Page not found',
        description: 'Find your next story on Photosnap.',
      }
  }
}
export const staticPaths = [
  '/',
  '/stories',
  '/features',
  '/pricing',
  '/saved',
  '/studio',
  ...stories.map((s) => '/stories/' + s.slug),
]
