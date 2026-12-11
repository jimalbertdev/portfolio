import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { LanguageProvider } from './lib/LanguageProvider'
import { ScrollToTop } from './components/ScrollToTop'
import { Home } from './pages/Home'

const CaseStudy = lazy(() =>
  import('./pages/CaseStudy').then((module) => ({ default: module.CaseStudy })),
)

const Cases = lazy(() => import('./pages/Cases').then((module) => ({ default: module.Cases })))

const Tools = lazy(() => import('./pages/Tools').then((module) => ({ default: module.Tools })))

const Brief = lazy(() => import('./pages/Brief').then((module) => ({ default: module.Brief })))

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter basename={basename}>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/casos"
            element={
              <Suspense fallback={<div className="min-h-screen bg-ink-950" />}>
                <Cases />
              </Suspense>
            }
          />
          <Route
            path="/brief"
            element={
              <Suspense fallback={<div className="min-h-screen bg-ink-950" />}>
                <Brief />
              </Suspense>
            }
          />
          <Route
            path="/herramientas"
            element={
              <Suspense fallback={<div className="min-h-screen bg-ink-950" />}>
                <Tools />
              </Suspense>
            }
          />
          <Route
            path="/casos/:slug"
            element={
              <Suspense fallback={<div className="min-h-screen bg-ink-950" />}>
                <CaseStudy />
              </Suspense>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  )
}
