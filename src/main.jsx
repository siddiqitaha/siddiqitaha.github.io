import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

// BrowserRouter for clean URLs. GitHub Pages serves public/404.html for unknown
// paths, which redirects to /?/<path>; the script in index.html restores the path
// before React mounts. Old /#/path links are mapped too (see index.html).
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
