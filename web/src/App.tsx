import { FatalErrorBoundary, RedwoodProvider } from '@redwoodjs/web'
import { RedwoodApolloProvider } from '@redwoodjs/web/apollo'

import Routes from 'src/Routes'
import FatalErrorPage from 'src/pages/FatalErrorPage/FatalErrorPage'

import './index.css'
import './navbar.css'
import './features.css'
import './imagecard.css'
import './pricing.css'
import './stories.css'
import './footer.css'

const App = () => (
  <FatalErrorBoundary page={FatalErrorPage}>
    <RedwoodProvider titleTemplate="%PageTitle">
      <RedwoodApolloProvider
        graphQLClientConfig={{
          uri: '/.redwood/functions/graphql',
        }}
      >
        <Routes />
      </RedwoodApolloProvider>
    </RedwoodProvider>
  </FatalErrorBoundary>
)

export default App
