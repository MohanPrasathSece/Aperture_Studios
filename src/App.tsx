import { ContentStoreProvider } from '@yoamigo/template-base/core/components'
import { Router } from '@yoamigo/template-base/core/router'
import { useScrollToTop } from '@yoamigo/template-base/core/hooks'
import { Layout } from './components/Layout'
import { AppRoutes, pages } from './routes'

function AppContent() {
  // Scroll to top when route changes
  useScrollToTop()

  return (
    <Layout>
      <AppRoutes />
    </Layout>
  )
}

export default function App() {
  return (
    <ContentStoreProvider pages={pages}>
      <Router>
        <AppContent />
      </Router>
    </ContentStoreProvider>
  )
}
