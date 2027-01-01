export type Category = 'Nature' | 'Travel' | 'Culture' | 'Architecture'
type StoryInput = [
  slug: string,
  title: string,
  category: Category,
  author: string,
  description: string,
]
const entries: StoryInput[] = [
  [
    'moon-of-appalacia',
    'The moon over Appalachia',
    'Nature',
    'John Appleseed',
    'A quiet evening in the mountains, where the last light settles between layers of blue.',
  ],
  [
    'mountains',
    'The Mountains',
    'Nature',
    'John Appleseed',
    'A study of scale, solitude, and the places that remind us how small we are.',
  ],
  [
    'cityscapes',
    'Sunset Cityscapes',
    'Architecture',
    'Benjamin Cruz',
    'The city changes character as the day recedes and the streets begin to glow.',
  ],
  [
    '18-days-voyage',
    '18 Days Voyage',
    'Travel',
    'Alexei Borodin',
    'A journey measured not in miles, but in the moments in between.',
  ],
  [
    'architecturals',
    'Architecturals',
    'Architecture',
    'Samantha Brooke',
    'Looking up at familiar structures to discover unfamiliar rhythms of light and form.',
  ],
  [
    'world-tour',
    'World Tour 2019',
    'Travel',
    'Timothy Wagner',
    'A collection of places that invite us to pause and look a little closer.',
  ],
  [
    'unforeseen-corners',
    'Unforeseen Corners',
    'Nature',
    'William Malcolm',
    'The unexpected beauty of a solitary silhouette at the end of the day.',
  ],
  [
    'king-on-africa',
    'King on Africa: Part II',
    'Nature',
    'Tim Hillenburg',
    'An intimate portrait of the wild, composed around stillness and attention.',
  ],
  [
    'trip-to-nowhere',
    'The Trip to Nowhere',
    'Travel',
    'Felicia Rourke',
    'Sometimes the most memorable destinations are the ones we never planned to find.',
  ],
  [
    'rage-of-the-sea',
    'Rage of the Sea',
    'Nature',
    'Mohammed Abdul',
    'The changing surface of water, caught between turbulence and reflection.',
  ],
  [
    'running-free',
    'Running Free',
    'Nature',
    'Michelle',
    'A fleeting encounter with movement, freedom, and a landscape without boundaries.',
  ],
  [
    'behind-the-waves',
    'Behind the Waves',
    'Nature',
    'Lamarr Wilson',
    'A close look at the restless choreography of the ocean.',
  ],
  [
    'calm-waters',
    'Calm Waters',
    'Nature',
    'Samantha Brooke',
    'Soft tones and distant horizons create an invitation to slow down.',
  ],
  [
    'milky-way',
    'The Milky Way',
    'Nature',
    'Benjamin Cruz',
    'A view into the night sky and the extraordinary scale beyond our everyday lives.',
  ],
  [
    'dark-forest',
    'Night at the Dark Forest',
    'Nature',
    'Mohammed Abdul',
    'A landscape shaped by shadow, texture, and the spaces between trees.',
  ],
  [
    'somwarpet',
    'Somwarpet’s Beauty',
    'Culture',
    'Michelle',
    'A study of color and detail in a familiar landscape.',
  ],
  [
    'land-of-dreams',
    'Land of Dreams',
    'Culture',
    'William Malcolm',
    'A quiet architectural landmark surrounded by the cool hues of dusk.',
  ],
]
export const categories = [
  'All stories',
  'Nature',
  'Travel',
  'Culture',
  'Architecture',
] as const
export const stories = entries.map(
  ([slug, title, category, author, description]) => ({
    slug,
    title,
    category,
    author,
    description,
    image: '/media/' + slug + '.jpg',
  })
)
export type Story = (typeof stories)[number]
export const storyHref = (story: Story) => '/stories/' + story.slug
export const findStory = (slug: string) => stories.find((s) => s.slug === slug)
