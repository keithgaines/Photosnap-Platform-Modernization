import { createRoot, hydrateRoot } from 'react-dom/client'

import App from './App'

const rootElement = document.getElementById('redwood-app')

if (!rootElement) {
  throw new Error(
    "Could not find the element with ID 'redwood-app'. Check web/src/index.html."
  )
}

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, <App />)
} else {
  createRoot(rootElement).render(<App />)
}
