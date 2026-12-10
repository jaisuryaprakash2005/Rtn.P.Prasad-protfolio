import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { SmoothScrollProvider, useSmoothScroll } from './hooks/smoothScroll';
import { OverlayProvider } from './components/Overlays';
import Loader from './components/Loader';
import Nav from './components/Nav';
import PullCord from './components/PullCord';
import { setRouteTheme } from './lib/theme';
import Cursor from './components/Cursor';
import AutoScroll from './components/AutoScroll';
import Hero from './components/sections/Hero';
import ErrorBoundary from './components/ErrorBoundary';
import { contact, site, waLink } from './data/company';
import { irContact, irSeo } from './data/investors';
import { useRoute, whenElement, type Route } from './lib/router';
import { applySeo, type Seo } from './lib/seo';

// Everything below the fold is its own chunk.
const Below = lazy(() => import('./components/sections/Below'));
// The Investor Relations page is its own chunk too, loaded only when visited.
const InvestorRelations = lazy(() => import('./components/investors/InvestorRelations'));

const SEO: Record<Route, Seo> = {
  home: {
    title: 'Rtn. P. Prasad | Founder & Chairman, i5 Group of Companies',
    description:
      'The official portfolio of Rtn. P. Prasad, founder of the i5 Group of Companies: i5 Housing & Properties, i5 Builders and the flagship i5 Global City, building across Chennai and Tamil Nadu since 2010.',
    url: `${site.url}/`,
    ogTitle: 'Rtn. P. Prasad | Think High. Achieve High.',
    ogDescription: 'Founder & Chairman of the i5 Group of Companies: i5 Housing & Properties, i5 Builders and the flagship i5 Global City.',
    ogType: 'profile',
    image: `${site.url}/media/trailblazers-2026.webp`,
  },
  investors: {
    title: irSeo.title,
    description: irSeo.description,
    url: `${site.url}${irSeo.path}`,
    ogType: 'website',
    image: `${site.url}${irSeo.image}`,
  },
};

/** Applies per-route SEO, the investor colour scope, and scrolls on route changes. */
function RouteEffects({ route }: { route: Route }) {
  const { scrollTo } = useSmoothScroll();
  const first = useRef(true);

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('route-investors', route === 'investors');
    setRouteTheme(route === 'investors');
    applySeo(SEO[route]);
  }, [route]);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (first.current) {
      first.current = false;
      // deep link such as /investors/#ir-enquiry: wait for the lazily loaded section
      return hash ? whenElement(hash, (el) => window.setTimeout(() => scrollTo(el, { offset: -20 }), 400)) : undefined;
    }
    if (hash) return whenElement(hash, (el) => window.setTimeout(() => scrollTo(el, { offset: -20 }), 150));
    scrollTo(0, { immediate: true });
  }, [route, scrollTo]);

  // navigate() to a section of the page already showing
  useEffect(() => {
    const onNav = (e: Event) => {
      const { hash, sameRoute } = (e as CustomEvent<{ hash: string; sameRoute: boolean }>).detail;
      if (sameRoute) hash ? whenElement(hash.slice(1), (el) => scrollTo(el, { offset: -20 })) : scrollTo(0);
    };
    window.addEventListener('i5:navigate', onNav);
    return () => window.removeEventListener('i5:navigate', onNav);
  }, [scrollTo]);

  return null;
}

function InvestorFallback() {
  return (
    <section className="gutter grid min-h-[80svh] place-items-center pt-32 text-center">
      <div className="max-w-xl">
        <h1 className="text-4xl font-semibold">Investor Relations</h1>
        <p className="mt-4 text-muted">
          This page could not be displayed. Please reach the Investor Relations team on{' '}
          <a className="text-accent-text underline" href={irContact.phone.href}>
            {irContact.phone.label}
          </a>{' '}
          or{' '}
          <a className="text-accent-text underline" href={`mailto:${irContact.email}`}>
            {irContact.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
}

export default function App() {
  const [ready, setReady] = useState(false);
  const done = useCallback(() => setReady(true), []);
  const route = useRoute();
  const investors = route === 'investors';

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <OverlayProvider>
          <RouteEffects route={route} />
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <Loader onDone={done} />
          {!investors && <PullCord />}
          <Nav ready={ready} route={route} />
          <Cursor />
          {!investors && <AutoScroll ready={ready} />}
          <main id="main">
            {investors ? (
              <ErrorBoundary name="investor-relations" fallback={<InvestorFallback />}>
                <Suspense fallback={<div className="min-h-[100svh]" />}>
                  <motion.div key="investors" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
                    <InvestorRelations ready={ready} />
                  </motion.div>
                </Suspense>
              </ErrorBoundary>
            ) : (
              <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
                <Hero ready={ready} />
                <Suspense fallback={<div className="min-h-[100svh]" />}>
                  <Below />
                </Suspense>
              </motion.div>
            )}
          </main>
          <motion.a
            href={investors ? waLink(irContact.whatsappText) : waLink('Hello, I would like to know more about i5 projects.')}
            target="_blank"
            rel="noreferrer"
            aria-label={investors ? `Chat with i5 Investor Relations on WhatsApp (${contact.whatsapp.label})` : 'Chat with i5 on WhatsApp'}
            initial={{ scale: 0, opacity: 0 }}
            animate={ready ? { scale: 1, opacity: 1 } : {}}
            transition={{ type: 'spring', stiffness: 200, damping: 16, delay: 2 }}
            className="fixed right-4 bottom-4 z-[70] grid h-12 w-12 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_12px_40px_-8px_rgba(37,211,102,0.7)] transition-transform hover:scale-110 sm:right-8 sm:bottom-8 sm:h-14 sm:w-14"
          >
            <MessageCircle className="h-6 w-6" aria-hidden="true" />
          </motion.a>
          <div className="grain" aria-hidden="true" />
        </OverlayProvider>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
