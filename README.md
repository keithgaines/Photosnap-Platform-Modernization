# Photosnap — visual storytelling platform

Photosnap is an editorial photography product concept and an engineering case study. The public experience is designed around discovering, collecting, and composing visual stories rather than reproducing a tutorial layout.

## Product scope

- Responsive editorial homepage, searchable/filterable story library, and 17 individual photo essays.
- Saved stories and a creator studio with a live preview, persisted locally in the browser.
- Feature and proposed-plan pages with a functional billing-period comparison.
- Keyboard-accessible navigation, semantic landmarks, visible focus states, reduced-motion support, meaningful image alternatives, and responsive image layouts.
- No authentication, publishing, payment processing, image uploads, or analytics. Proposed subscription features are clearly labeled. Photography and original author credits are retained from the existing project; new editorial descriptions are illustrative.

## Architecture

```
site/                       Public product (React + TypeScript + Vite)
  src/                      Routes, story catalog, pages, local-state hook, styles
  public/media/             Curated existing photography assets
  scripts/                  Static rendering and artifact integrity checks
  package-lock.json         Independent, reproducible npm dependency graph
  dist/                     Generated static HTML, CSS, JavaScript, and media
web/                        Original Redwood web workspace, retained for reference
api/                        Original Redwood/Prisma workspace, retained for future backend work
vercel.json                 Static-only deployment and route mapping
```

The product compiles its client assets with Vite and renders React to HTML at build time for every public route. React hydrates the existing markup in the browser for search, filters, bookmarks, pricing and drafting. Native links and pre-rendered documents ensure the editorial content is visible even before JavaScript loads. Vite's content-hashed bundles are referenced from the generated HTML.

```mermaid
flowchart LR
    A[Git repository] --> B[Vite client build]
    A --> C[React static rendering]
    B --> D[Static HTML and assets]
    C --> D
    D --> E[Build integrity checks]
    E --> F[Vercel CDN]
    F --> G[Browser + local storage]
```

### Architecture decisions

- **Static delivery:** the public product has no server-side data dependency. Vercel deploys only the generated site and must not package the legacy API into functions. The database may remain offline.
- **Independent frontend:** the product does not import Redwood's runtime or API providers. Its own lockfile isolates frontend dependencies from the retained legacy workspaces.
- **Explicit routing:** only known page patterns are mapped to HTML; missing asset requests are not redirected to a success-status SPA document.
- **Privacy:** bookmarks and drafts use browser storage only. Clear the draft in the studio or remove bookmarked stories individually. No user identity or telemetry is collected by the application.
- **Content:** a typed catalog centralizes story metadata and route slugs; a build check verifies every generated internal link and asset.
- **Deployment:** the existing root package remains the Vercel static builder entry and delegates to the isolated frontend. Legacy workspace installation is still an overhead on Vercel; no API build or migration is executed.

## Local development

Requires Node.js 22.12+ (the Vercel root project uses Node 24).

```bash
npm --prefix site ci
npm --prefix site run dev
```

## Production build and verification

```bash
npm --prefix site ci
npm --prefix site run build
npm --prefix site run preview
```

The production build type-checks the application, bundles client JavaScript/CSS, generates HTML for each public page, and checks local links and asset paths. The generated site contains no serverless functions.

The root `vercel-build` script runs the same build. The static builder publishes `site/dist` only, so neither a Prisma database URL nor database connectivity is required.

## Release acceptance

- Confirm the preview reports Ready and zero deployed functions.
- Check home, discover, story detail, pricing, features, saved, and studio.
- Verify mobile navigation, search and filters, bookmarks, draft persistence, and billing-period toggle.
- Verify direct page navigation, refreshes, real asset content types, and missing-asset 404s.
- Review responsive layout on a small phone and desktop before promoting production.
