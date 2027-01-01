import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { categories, stories, storyHref, type Story } from './stories'
import { resolveRoute } from './routes'
import { useLocalState } from './storage'
import './style.css'

const Arrow = () => <span aria-hidden="true">↗</span>
const Brand = () => (
  <a className="brand" href="/" aria-label="Photosnap home">
    <span className="brand-mark" aria-hidden="true">
      <span />
    </span>
    photosnap<span className="brand-dot">.</span>
  </a>
)
const primaryLinks = [
  ['Discover', '/stories'],
  ['For creators', '/features'],
  ['Pricing', '/pricing'],
]
function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false)
  const active = (href: string) =>
    path === href || (href === '/stories' && path.startsWith('/stories/'))
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Brand />
        <button
          className="menu-toggle"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}{' '}
          <span aria-hidden="true">{open ? '×' : '≡'}</span>
        </button>
        <nav
          id="navigation"
          className={open ? 'nav open' : 'nav'}
          aria-label="Primary"
          onKeyDown={(e) => {
            if (e.key === 'Escape') setOpen(false)
          }}
        >
          <div className="nav-links">
            {primaryLinks.map(([label, href]) => (
              <a
                key={href}
                href={href}
                aria-current={active(href) ? 'page' : undefined}
              >
                {label}
              </a>
            ))}
          </div>
          <div className="nav-actions">
            <a
              className="saved-link"
              href="/saved"
              aria-current={path === '/saved' ? 'page' : undefined}
            >
              Saved
            </a>
            <a className="button dark small" href="/studio">
              Start creating <Arrow />
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div>
          <Brand />
          <p>A more intentional way to experience photography.</p>
        </div>
        <nav aria-label="Footer" className="footer-links">
          {[
            ...primaryLinks,
            ['Saved stories', '/saved'],
            ['Story studio', '/studio'],
          ].map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Photosnap</span>
        <span>Interactive portfolio concept · No live accounts or billing</span>
      </div>
    </footer>
  )
}
const SavesContext = createContext<{
  saved: string[]
  toggle: (slug: string) => void
  ready: boolean
  failed: boolean
}>({ saved: [], toggle: () => {}, ready: false, failed: false })
function SaveProvider({ children }: { children: ReactNode }) {
  const local = useLocalState<string[]>('photosnap.saved.v1', [])
  const saved = Array.isArray(local.value)
    ? local.value.filter((s) => typeof s === 'string')
    : []
  const toggle = (slug: string) =>
    local.setValue((old) =>
      Array.isArray(old) && old.includes(slug)
        ? old.filter((s) => s !== slug)
        : [...(Array.isArray(old) ? old : []), slug]
    )
  return (
    <SavesContext.Provider
      value={{ saved, toggle, ready: local.ready, failed: local.failed }}
    >
      {children}
    </SavesContext.Provider>
  )
}
function SaveButton({ story }: { story: Story }) {
  const { saved, toggle, ready } = useContext(SavesContext)
  const selected = saved.includes(story.slug)
  return (
    <button
      className={'save-button' + (selected ? ' is-saved' : '')}
      type="button"
      disabled={!ready}
      aria-pressed={selected}
      aria-label={(selected ? 'Remove ' : 'Save ') + story.title}
      onClick={() => toggle(story.slug)}
    >
      <svg
        width="19"
        height="21"
        viewBox="0 0 20 22"
        fill={selected ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.7"
        aria-hidden="true"
      >
        <path d="M4 2.5h12v17l-6-4.5-6 4.5z" strokeLinejoin="round" />
      </svg>
    </button>
  )
}
function StoryCard({ story }: { story: Story }) {
  return (
    <article className="story-card">
      <div className="card-image">
        <a href={storyHref(story)} tabIndex={-1} aria-hidden="true">
          <img
            src={story.image}
            alt=""
            width="360"
            height="500"
            loading="lazy"
          />
        </a>
        <SaveButton story={story} />
      </div>
      <div className="card-meta">
        <span>{story.category}</span>
        <span>Photo essay</span>
      </div>
      <a className="card-title" href={storyHref(story)}>
        <h3>{story.title}</h3>
        <Arrow />
      </a>
      <p>By {story.author}</p>
    </article>
  )
}
function StoryGrid({ items }: { items: Story[] }) {
  return (
    <div className="story-grid">
      {items.map((story) => (
        <StoryCard key={story.slug} story={story} />
      ))}
    </div>
  )
}
function SectionHead({
  eyebrow,
  title,
  description,
  link,
}: {
  eyebrow?: string
  title: string
  description?: string
  link?: [string, string]
}) {
  return (
    <div className="section-head">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
        {description && <p className="muted">{description}</p>}
      </div>
      {link && (
        <a className="text-link" href={link[1]}>
          {link[0]} <Arrow />
        </a>
      )}
    </div>
  )
}
function Home() {
  return (
    <>
      <section className="hero container">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="signal" /> The visual storytelling platform
          </p>
          <h1>
            Stories worth
            <br className="desktop-break" /> slowing
            <br className="desktop-break" /> down for
            <span className="brand-dot">.</span>
          </h1>
          <p className="hero-description">
            Discover photographs with a point of view. Collect what moves you,
            and find the space to tell a story of your own.
          </p>
          <div className="hero-actions">
            <a className="button dark" href="/stories">
              Explore stories <Arrow />
            </a>
            <a className="text-link" href="/studio">
              Create a story <Arrow />
            </a>
          </div>
        </div>
        <div className="hero-image">
          <img
            src="/media/moon-of-appalacia.jpg"
            alt="A full moon above layered mountain ridges at twilight"
            fetchPriority="high"
            width="1440"
            height="650"
          />
          <div className="hero-image-caption">
            <div>
              <span className="eyebrow">Featured story</span>
              <h2>The moon over Appalachia</h2>
              <span>Nature · Photo essay</span>
            </div>
            <a
              href="/stories/moon-of-appalacia"
              className="round-link"
              aria-label="Read The moon over Appalachia"
            >
              <Arrow />
            </a>
          </div>
        </div>
      </section>
      <section className="container featured section-space">
        <SectionHead
          eyebrow="The editorial"
          title="A different perspective."
          description="Discover remarkable moments, one frame at a time."
          link={['View all stories', '/stories']}
        />
        <StoryGrid items={stories.slice(1, 5)} />
      </section>
      <section className="container creator-panel">
        <img
          src="/media/creator.jpg"
          alt="Photographer holding a camera"
          loading="lazy"
        />
        <div>
          <p className="eyebrow">For the curious and the creative</p>
          <h2>
            Your lens.
            <br />
            Your story.
          </h2>
          <p>
            Move beyond the endless feed. Compose your own visual essay and keep
            a draft in your private studio.
          </p>
          <a className="button light" href="/studio">
            Open the studio <Arrow />
          </a>
        </div>
      </section>
      <section className="container section-space">
        <SectionHead
          title="Find your next inspiration."
          link={['Explore the collection', '/stories']}
        />
        <div className="category-grid">
          {categories.slice(1).map((category) => (
            <a
              key={category}
              href={'/stories?category=' + category}
              className="category-tile"
            >
              {category}
              <Arrow />
            </a>
          ))}
        </div>
      </section>
    </>
  )
}
function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <section className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1>
        {title}
        <span className="brand-dot">.</span>
      </h1>
      <p>{description}</p>
    </section>
  )
}
function Discover() {
  const [category, setCategory] = useState<string>('All stories')
  const [search, setSearch] = useState('')
  // The query parameter is applied only on the client to preserve identical hydration.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get(
      'category'
    )
    if (requested && categories.some((c) => c === requested))
      setCategory(requested)
  }, [])
  const items = stories.filter(
    (s) =>
      (category === 'All stories' || s.category === category) &&
      [s.title, s.author, s.category, s.description]
        .join(' ')
        .toLowerCase()
        .includes(search.trim().toLowerCase())
  )
  return (
    <div className="container page-body">
      <PageIntro
        eyebrow="Explore the editorial"
        title="See the world differently"
        description="A collection of visual essays about places, perspectives, and the moments in between."
      />
      <div className="filter-bar">
        <div className="filters" aria-label="Story categories">
          {categories.map((c) => (
            <button
              type="button"
              key={c}
              aria-pressed={category === c}
              className={category === c ? 'filter active' : 'filter'}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="search">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search stories"
            aria-label="Search stories"
          />
        </label>
      </div>
      <p className="results" aria-live="polite">
        {items.length} {items.length === 1 ? 'story' : 'stories'}
      </p>
      {items.length ? (
        <StoryGrid items={items} />
      ) : (
        <div className="empty">
          <h2>No stories found</h2>
          <p>Try a different search or category.</p>
          <button
            className="button dark"
            onClick={() => {
              setSearch('')
              setCategory('All stories')
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}
function Detail({ story }: { story: Story }) {
  return (
    <div className="container page-body">
      <a className="text-link back" href="/stories">
        ← All stories
      </a>
      <section className="detail">
        <div className="detail-photo">
          <img src={story.image} alt={story.title} />
        </div>
        <div className="detail-text">
          <p className="eyebrow">{story.category} · Visual essay</p>
          <h1>{story.title}</h1>
          <p className="byline">Photography by {story.author}</p>
          <p className="detail-desc">{story.description}</p>
          <div className="detail-actions">
            <SaveButton story={story} />
            <span>Save to your collection</span>
          </div>
          <p className="note">
            Editorial descriptions are illustrative content for this portfolio
            concept.
          </p>
        </div>
      </section>
      <section className="section-space">
        <SectionHead
          title="More to explore"
          link={['All stories', '/stories']}
        />
        <StoryGrid
          items={stories
            .filter(
              (s) => s.slug !== story.slug && s.category === story.category
            )
            .concat(
              stories.filter(
                (s) => s.slug !== story.slug && s.category !== story.category
              )
            )
            .slice(0, 4)}
        />
      </section>
    </div>
  )
}
function Features() {
  return (
    <div className="container page-body">
      <PageIntro
        eyebrow="For creators"
        title="Make room for your perspective"
        description="A focused space for the photographs and stories that matter, designed around the experience rather than the feed."
      />
      <div className="feature-hero">
        <img
          src="/media/jetty.jpg"
          alt="A person looking out over still water"
        />
        <div>
          <h2>Photography first.</h2>
          <p>
            Browse a curated collection, save stories that inspire you, and
            compose a draft in a distraction-free studio.
          </p>
          <a className="button dark" href="/studio">
            Try story studio <Arrow />
          </a>
        </div>
      </div>
      <section className="feature-grid section-space">
        {[
          [
            'Discover',
            'Explore visual essays with search and category filters.',
            '/stories',
          ],
          [
            'Collect',
            'Keep a private collection of your favorite stories on this device.',
            '/saved',
          ],
          [
            'Create',
            'Compose and preview a story draft, saved locally in your browser.',
            '/studio',
          ],
        ].map(([title, body, href]) => (
          <article key={title} className="feature-card">
            <h2>{title}</h2>
            <p>{body}</p>
            <a className="text-link" href={href}>
              Try it <Arrow />
            </a>
          </article>
        ))}
      </section>
    </div>
  )
}
const plans = [
  {
    name: 'Explorer',
    monthly: 0,
    description: 'For the curious reader.',
    items: [
      'Browse the complete editorial',
      'Save stories locally',
      'Try the story studio',
    ],
    cta: 'Explore stories',
    href: '/stories',
  },
  {
    name: 'Creator',
    monthly: 12,
    description: 'For independent visual storytellers.',
    items: [
      'Everything in Explorer',
      'Proposed: publish visual essays',
      'Proposed: custom presentation',
    ],
    cta: 'Preview studio',
    href: '/studio',
  },
  {
    name: 'Studio',
    monthly: 24,
    description: 'For teams and creative collectives.',
    items: [
      'Everything in Creator',
      'Proposed: team workspaces',
      'Proposed: brand controls',
    ],
    cta: 'Explore features',
    href: '/features',
  },
]
function Pricing() {
  const [annual, setAnnual] = useState(false)
  return (
    <div className="container page-body">
      <PageIntro
        eyebrow="Plans & pricing"
        title="Space to grow"
        description="Explore the proposed Photosnap plans. The interactive portfolio demo is free; subscriptions and publishing are not available."
      />
      <div className="billing">
        <button
          type="button"
          className={!annual ? 'active' : ''}
          aria-pressed={!annual}
          onClick={() => setAnnual(false)}
        >
          Monthly
        </button>
        <button
          type="button"
          className={annual ? 'active' : ''}
          aria-pressed={annual}
          onClick={() => setAnnual(true)}
        >
          Yearly
        </button>
      </div>
      <div className="plan-grid">
        {plans.map((p, i) => (
          <article
            key={p.name}
            className={'plan ' + (i === 1 ? 'plan-featured' : '')}
          >
            <p className="eyebrow">{p.name}</p>
            <p>{p.description}</p>
            <div className="price">
              ${annual ? p.monthly * 10 : p.monthly}
              <span> / {annual ? 'year' : 'month'}</span>
            </div>
            <a
              className={'button ' + (i === 1 ? 'light' : 'dark')}
              href={p.href}
            >
              {p.cta} <Arrow />
            </a>
            <ul>
              {p.items.map((item) => (
                <li key={item}>
                  <span aria-hidden="true">✓</span> {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p className="note center">
        Prices are illustrative product concepts, not an offer to sell a
        subscription.
      </p>
    </div>
  )
}
function Saved() {
  const { saved, ready, failed } = useContext(SavesContext)
  const items = stories.filter((s) => saved.includes(s.slug))
  return (
    <div className="container page-body">
      <PageIntro
        eyebrow="Your library"
        title="Your collection"
        description="Keep the perspectives that speak to you. Your saved stories stay in this browser."
      />
      {failed && (
        <p role="status" className="note">
          Local storage is unavailable; changes may not persist.
        </p>
      )}
      {!ready ? (
        <p role="status">Loading your collection…</p>
      ) : items.length ? (
        <StoryGrid items={items} />
      ) : (
        <div className="empty">
          <h2>Nothing saved yet</h2>
          <p>Use the bookmark icon on any story to add it here.</p>
          <a className="button dark" href="/stories">
            Discover stories <Arrow />
          </a>
        </div>
      )}
    </div>
  )
}
type Draft = { title: string; body: string; cover: string }
function Studio() {
  const local = useLocalState<Draft>('photosnap.draft.v1', {
    title: '',
    body: '',
    cover: stories[0].slug,
  })
  const draft = {
    title: typeof local.value?.title === 'string' ? local.value.title : '',
    body: typeof local.value?.body === 'string' ? local.value.body : '',
    cover:
      typeof local.value?.cover === 'string'
        ? local.value.cover
        : stories[0].slug,
  }
  const cover = stories.find((s) => s.slug === draft.cover) || stories[0]
  const update = (field: keyof Draft, value: string) =>
    local.setValue((old) => ({ ...old, [field]: value }))
  return (
    <div className="container page-body">
      <PageIntro
        eyebrow="Creator studio"
        title="Tell your story"
        description="Choose a sample photograph and shape a short visual essay. Your draft is private to this browser and is never published automatically."
      />
      <div className="studio-grid">
        <form className="studio-form" onSubmit={(e) => e.preventDefault()}>
          <h2>Story details</h2>
          <label htmlFor="cover">Cover photograph</label>
          <select
            id="cover"
            value={cover.slug}
            onChange={(e) => update('cover', e.target.value)}
            disabled={!local.ready}
          >
            {stories.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
          </select>
          <label htmlFor="title">Story title</label>
          <input
            id="title"
            value={typeof draft.title === 'string' ? draft.title : ''}
            maxLength={100}
            placeholder="Give your story a title"
            onChange={(e) => update('title', e.target.value)}
            disabled={!local.ready}
          />
          <label htmlFor="body">Your story</label>
          <textarea
            id="body"
            value={typeof draft.body === 'string' ? draft.body : ''}
            maxLength={3000}
            rows={7}
            placeholder="Start with a moment, a place, or a feeling…"
            onChange={(e) => update('body', e.target.value)}
            disabled={!local.ready}
          />
          <p className="note" role="status">
            {local.failed
              ? 'Local storage unavailable; changes may not persist.'
              : local.ready
                ? 'Draft automatically saved on this device.'
                : 'Loading your draft…'}
          </p>
          <button
            className="text-link reset"
            type="button"
            disabled={!local.ready}
            onClick={() => {
              if (window.confirm('Clear this draft?'))
                local.setValue({ title: '', body: '', cover: stories[0].slug })
            }}
          >
            Clear draft
          </button>
        </form>
        <section className="studio-preview" aria-label="Story preview">
          <img src={cover.image} alt={cover.title} />
          <div>
            <p className="eyebrow">Live preview</p>
            <h2>{draft.title || 'Your story title'}</h2>
            <p>{draft.body || 'Your words will appear here as you write.'}</p>
          </div>
        </section>
      </div>
    </div>
  )
}
export default function App({ path }: { path: string }) {
  const route = resolveRoute(path)
  let page: ReactNode
  switch (route.kind) {
    case 'home':
      page = <Home />
      break
    case 'stories':
      page = <Discover />
      break
    case 'story':
      page = <Detail story={route.story} />
      break
    case 'features':
      page = <Features />
      break
    case 'pricing':
      page = <Pricing />
      break
    case 'saved':
      page = <Saved />
      break
    case 'studio':
      page = <Studio />
      break
    default:
      page = (
        <div className="container page-body">
          <PageIntro
            eyebrow="404"
            title="A different direction"
            description="This page isn't part of our collection."
          />
          <a className="button dark" href="/stories">
            Find a story <Arrow />
          </a>
        </div>
      )
  }
  return (
    <SaveProvider>
      <a className="skip" href="#main-content">
        Skip to content
      </a>
      <Header path={path.replace(/\/$/, '') || '/'} />
      <main id="main-content">{page}</main>
      <Footer />
    </SaveProvider>
  )
}
