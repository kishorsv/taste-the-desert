import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

const container = document.getElementById('root')

if (!container) {
  throw new Error('Taste the Desert: root element #root was not found in index.html')
}

// Intentionally not using <StrictMode>: in development it double-mounts effects,
// which would create duplicate GSAP ScrollTrigger instances and pinned sections.
createRoot(container).render(<App />)
