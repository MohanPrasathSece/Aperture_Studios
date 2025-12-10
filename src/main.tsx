import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/globals.css'



// Initialize builder selection script (runs in iframe context)
import { initBuilderSelection } from '@yoamigo/template-base/core/lib'

// Register content for production builds
// This populates the content registry that StaticText/StaticImage read from
import { registerContent } from '@yoamigo/template-base/core/lib'
import content from './content'
registerContent(content)

// Initialize builder selection mode handling
initBuilderSelection()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
