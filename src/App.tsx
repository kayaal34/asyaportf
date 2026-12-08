import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ContentProvider } from './content/store'
import { Analytics } from './components/Analytics'
import { SitePage } from './pages/SitePage'
import { SmoothScroll } from './components/SmoothScroll'
import { SiteChrome } from './components/SiteChrome'

const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })))
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })))
const ServicesPage = lazy(() => import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })))
const AiPage = lazy(() => import('./pages/AiPage').then((m) => ({ default: m.AiPage })))
const CasesPage = lazy(() => import('./pages/CasesPage').then((m) => ({ default: m.CasesPage })))
const LegalPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.LegalPage })))
const AdminApp = lazy(() => import('./admin/AdminApp').then((m) => ({ default: m.AdminApp })))
const AdminReset = lazy(() => import('./admin/AdminReset').then((m) => ({ default: m.AdminReset })))

export default function App() {
  return (
    <ContentProvider>
      <BrowserRouter>
        <Analytics />
        <SmoothScroll />
        <SiteChrome />
        <Suspense fallback={<div className="min-h-screen bg-paper" />}>
          <Routes>
            <Route path="/" element={<SitePage />} />
            <Route path="/cases" element={<CasesPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/ai" element={<AiPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<LegalPage kind="privacy" />} />
            <Route path="/consent" element={<LegalPage kind="consent" />} />
            <Route path="/admin" element={<AdminApp />} />
            <Route path="/admin/reset" element={<AdminReset />} />
            <Route path="*" element={<SitePage />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ContentProvider>
  )
}
