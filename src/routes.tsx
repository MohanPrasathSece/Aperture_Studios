import { Route, Switch } from 'wouter'

// Auto-discover pages from the pages directory
const pageModules = import.meta.glob('./pages/*.tsx', { eager: true }) as Record<
  string,
  { default: React.ComponentType }
>

export interface PageInfo {
  path: string
  label: string
}

// Build pages list from page modules (for YaLink dropdown)
export const pages: PageInfo[] = Object.entries(pageModules).map(([filePath]) => {
  const fileName = filePath.replace('./pages/', '').replace('.tsx', '')
  const routePath = fileName === 'index' ? '/' : `/${fileName}`
  // Generate label from filename: "index" -> "Home", "contact" -> "Contact"
  const label = fileName === 'index' ? 'Home' : fileName.charAt(0).toUpperCase() + fileName.slice(1)
  return { path: routePath, label }
})

// Build routes from page modules
const routes = Object.entries(pageModules).map(([path, module]) => {
  const fileName = path.replace('./pages/', '').replace('.tsx', '')
  const routePath = fileName === 'index' ? '/' : `/${fileName}`
  return { path: routePath, component: module.default }
})

export function AppRoutes() {
  return (
    <Switch>
      {routes.map(({ path, component: Component }) => (
        <Route key={path} path={path}>
          <Component />
        </Route>
      ))}
      {/* 404 fallback */}
      <Route>
        <div className="text-center py-20">
          <h1 className="text-4xl font-bold text-text mb-4">404</h1>
          <p className="text-text-muted">Page not found</p>
        </div>
      </Route>
    </Switch>
  )
}
