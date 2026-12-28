import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { Header } from './components/layout/Header'
import { Hero } from './components/sections/Hero'
import { Features } from './components/sections/Features'
import { HowItWorks } from './components/sections/HowItWorks'
import { Pricing } from './components/sections/Pricing'
import { WebsiteTypes } from './components/sections/WebsiteTypes'
import { CTA } from './components/sections/CTA'
import { Footer } from './components/layout/Footer'
import { PageMeta } from './components/layout/PageMeta'
import { ScrollToTop } from './components/layout/ScrollToTop'
import {
  AboutUs,
  Contact,
  NotFound,
  PrivacyPolicy,
  Products,
  RequestDemo,
  TermsAndConditions,
  TermsOfUse,
  Verify
} from './components/pages'

function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <HowItWorks />
      <Pricing />
      <WebsiteTypes />
      <CTA />
    </>
  )
}

/**
 * The shared site furniture.
 */
function SiteChrome() {
  return (
    <div className="app">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

/** All routes, without a router, so the browser and the build can share them. */
export function AppRoutes() {
  return (
    <>
      <PageMeta />
      <ScrollToTop />
      <Routes>
        {/* The demo request screen renders without the header and footer */}
        <Route path="/request-demo" element={<RequestDemo />} />
        {/* On the live site vercel.json redirects these before React loads */}
        <Route path="/demo" element={<Navigate to="/request-demo" replace />} />
        <Route path="/login" element={<Navigate to="/request-demo" replace />} />
        <Route path="/signup" element={<Navigate to="/request-demo" replace />} />

        <Route element={<SiteChrome />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/products" element={<Products />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-use" element={<TermsOfUse />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
