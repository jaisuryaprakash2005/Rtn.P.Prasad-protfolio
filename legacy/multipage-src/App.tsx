import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { SmoothScrollProvider, useSmoothScroll } from './hooks/smoothScroll';
import { OverlayProvider } from './components/Overlays';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import Intro from './components/Intro';
import { EASE } from './components/fx';
import { waLink } from './data/company';
import Home from './pages/Home';

const About = lazy(() => import('./pages/About'));
const Companies = lazy(() => import('./pages/Companies'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const Awards = lazy(() => import('./pages/Awards'));
const Testimonials = lazy(() => import('./pages/Testimonials'));
const Media = lazy(() => import('./pages/Media'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

/** Curtain wipe between pages: charcoal panel with an orange hairline. */
function Page({ children }: { children: ReactNode }) {
  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 0.5, delay: 0.25 } }} exit={{ opacity: 0, transition: { duration: 0.2 } }}>
        {children}
      </motion.div>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[110] origin-top bg-char"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0, transition: { duration: 0.7, ease: EASE, delay: 0.05 } }}
        exit={{ scaleY: 0 }}
      >
        <span className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-orange to-transparent" />
      </motion.div>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[110] origin-bottom bg-char"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1, transition: { duration: 0.5, ease: EASE } }}
      >
        <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange to-transparent" />
      </motion.div>
    </>
  );
}

function Fallback() {
  return <div className="min-h-[100svh] bg-paper" aria-busy="true" />;
}

function AppRoutes() {
  const location = useLocation();
  const { scrollTo } = useSmoothScroll();

  // Scroll to #hash targets after the page has entered
  useEffect(() => {
    if (!location.hash) return;
    const t = window.setTimeout(() => scrollTo(location.hash), 900);
    return () => window.clearTimeout(t);
  }, [location.pathname, location.hash, scrollTo]);

  return (
    <AnimatePresence mode="wait" onExitComplete={() => scrollTo(0, { immediate: true })}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Page><Home /></Page>} />
        <Route path="/about" element={<Page><Suspense fallback={<Fallback />}><About /></Suspense></Page>} />
        <Route path="/companies" element={<Page><Suspense fallback={<Fallback />}><Companies /></Suspense></Page>} />
        {/* The former Leadership page is now part of About */}
        <Route path="/leadership" element={<Navigate to="/about" replace />} />
        <Route path="/projects" element={<Page><Suspense fallback={<Fallback />}><Projects /></Suspense></Page>} />
        <Route path="/projects/:slug" element={<Page><Suspense fallback={<Fallback />}><ProjectDetail /></Suspense></Page>} />
        <Route path="/awards" element={<Page><Suspense fallback={<Fallback />}><Awards /></Suspense></Page>} />
        <Route path="/testimonials" element={<Page><Suspense fallback={<Fallback />}><Testimonials /></Suspense></Page>} />
        <Route path="/media" element={<Page><Suspense fallback={<Fallback />}><Media /></Suspense></Page>} />
        <Route path="/contact" element={<Page><Suspense fallback={<Fallback />}><Contact /></Suspense></Page>} />
        <Route path="*" element={<Page><Suspense fallback={<Fallback />}><NotFound /></Suspense></Page>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [intro, setIntro] = useState(() => {
    try {
      return sessionStorage.getItem('i5-intro') !== 'seen' && window.location.pathname === '/';
    } catch {
      return false;
    }
  });

  return (
    <SmoothScrollProvider>
      <OverlayProvider>
        <a href="#main" className="sr-only z-[200] bg-orange px-4 py-2 text-char focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <div className="grain" aria-hidden />
        <CustomCursor />
        <Navbar />
        <main id="main">
          <AppRoutes />
        </main>
        <Footer />
        <a
          href={waLink('Hello i5 team, I would like to know more about your projects.')}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with i5 on WhatsApp"
          className="fixed bottom-5 right-5 z-[70] flex h-14 w-14 items-center justify-center rounded-full bg-orange text-char shadow-[0_12px_40px_-8px_rgba(255,140,22,0.8)] transition hover:scale-105 hover:bg-orange-2 sm:bottom-8 sm:right-8"
        >
          <MessageCircle className="h-6 w-6" aria-hidden />
        </a>
        <AnimatePresence>
          {intro && (
            <Intro
              onDone={() => {
                try {
                  sessionStorage.setItem('i5-intro', 'seen');
                } catch {
                  /* private mode */
                }
                setIntro(false);
              }}
            />
          )}
        </AnimatePresence>
      </OverlayProvider>
    </SmoothScrollProvider>
  );
}
