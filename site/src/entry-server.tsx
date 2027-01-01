import { renderToString } from 'react-dom/server'
import App from './App'
import { resolveRoute, staticPaths } from './routes'
export { staticPaths }
export function render(path: string) {
  const route = resolveRoute(path)
  return {
    html: renderToString(<App path={path} />),
    title: route.title + ' | Photosnap',
    description: route.description,
  }
}
