import { useEffect, lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Experience from './pages/Experience'
import Projects from './pages/Projects'
import Certifications from './pages/Certifications'

// Lazy-loaded: the markdown + syntax-highlighting stack is only needed on the Writing pages.
const Writing = lazy(() => import('./pages/Writing'))
const Article = lazy(() => import('./pages/Article'))
// Internal layout playgrounds — dev builds only.
const Lab = import.meta.env.DEV ? lazy(() => import('./pages/Lab')) : null
const CapLab = import.meta.env.DEV ? lazy(() => import('./pages/CapLab')) : null

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function Page({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      {children}
    </motion.main>
  )
}

export default function App() {
  const location = useLocation()
  return (
    <div className="flex min-h-screen flex-col">
      <Nav />
      <ScrollToTop />
      <div className="flex-1">
        <AnimatePresence mode="wait">
          <Suspense fallback={null}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Page><Home /></Page>} />
            <Route path="/about" element={<Page><About /></Page>} />
            <Route path="/experience" element={<Page><Experience /></Page>} />
            <Route path="/projects" element={<Page><Projects /></Page>} />
            <Route path="/certifications" element={<Page><Certifications /></Page>} />
            <Route path="/writing" element={<Page><Writing /></Page>} />
            <Route path="/writing/:slug" element={<Page><Article /></Page>} />
            {Lab && <Route path="/lab" element={<Page><Lab /></Page>} />}
            {CapLab && <Route path="/caplab" element={<Page><CapLab /></Page>} />}
          </Routes>
          </Suspense>
        </AnimatePresence>
      </div>
      <Footer />
    </div>
  )
}
