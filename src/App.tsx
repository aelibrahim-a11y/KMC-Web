/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect, lazy, Suspense } from "react";
import { AnimatePresence } from "motion/react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import WhatsAppButton from "./components/WhatsAppButton";
import { applySeo, getSeo } from "./seo/head";
import { markFirstPageShown } from "./lib/firstLoad";

// Lazy-loaded Pages to significantly improve initial bundle size & mobile performance
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Work = lazy(() => import("./pages/Work"));
const Services = lazy(() => import("./pages/Services"));
const Sectors = lazy(() => import("./pages/Sectors"));
const Contact = lazy(() => import("./pages/Contact"));
const ServicePage = lazy(() => import("./pages/ServicePage"));
const CaseStudy = lazy(() => import("./pages/CaseStudy"));
const ArHome = lazy(() => import("./pages/ArHome"));
const ArContact = lazy(() => import("./pages/ArContact"));
const Legal = lazy(() => import("./pages/Legal"));
const Privacy = lazy(() => import("./pages/Privacy"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Minimalist, high-performance loader placeholder for lazy chunks
function PageLoader() {
  return (
    <div className="w-full min-h-[50vh] flex items-center justify-center bg-paper">
      <div className="w-7 h-7 border-2 border-blue-soft/30 border-t-blue rounded-full animate-spin" />
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Keeps <title>, meta tags and structured data in sync on client-side navigation.
// The first paint already has the right tags from the prerendered HTML.
function SeoManager() {
  const { pathname } = useLocation();
  useEffect(() => {
    applySeo(getSeo(pathname));
  }, [pathname]);
  return null;
}

// Sits inside the same Suspense boundary as the page, so its effect only runs
// after the first page has hydrated. From then on entrance animations play.
function FirstPageShown() {
  useEffect(() => {
    markFirstPageShown();
  }, []);
  return null;
}

/**
 * The router is supplied by the entry point: BrowserRouter in the browser
 * (src/main.tsx) and StaticRouter when prerendering (src/entry-server.tsx).
 */
export default function App() {
  return (
    <>
      <ScrollToTop />
      <SeoManager />
      <div className="min-h-screen bg-paper flex flex-col">
        <CustomCursor />
        <Header />
        <main className="flex-grow pt-24">
          <AnimatePresence mode="wait">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/work" element={<Work />} />
                <Route path="/services" element={<Services />} />
                <Route path="/sectors" element={<Sectors />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/roof-waterproofing" element={<ServicePage />} />
                <Route path="/basement-waterproofing" element={<ServicePage />} />
                <Route path="/leak-detection" element={<ServicePage />} />
                <Route path="/projects/:slug" element={<CaseStudy />} />
                <Route path="/ar" element={<ArHome />} />
                <Route path="/ar/roof-waterproofing" element={<ServicePage />} />
                <Route path="/ar/damp-treatment" element={<ServicePage />} />
                <Route path="/ar/leak-detection" element={<ServicePage />} />
                <Route path="/ar/contact" element={<ArContact />} />
                <Route path="/legal" element={<Legal />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
              <FirstPageShown />
            </Suspense>
          </AnimatePresence>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </>
  );
}
