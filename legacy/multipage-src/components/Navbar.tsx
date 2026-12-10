import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Phone } from 'lucide-react';
import { nav } from '../data/nav';
import { contact } from '../data/company';
import { EASE } from './fx';
import Brand from './Brand';
import { useScrollLock } from '../hooks/smoothScroll';

/** Hide-on-scroll navbar with a shared underline and clip-path mobile menu (from Portfolio_series-main). */
export default function Navbar() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 40);
    setHidden(y > 420 && y > prev && !open);
  });

  useScrollLock(open);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isActive = (to: string) => (to === '/' ? pathname === '/' : pathname.startsWith(to));

  return (
    <motion.header className="fixed inset-x-0 top-0 z-[60]" animate={{ y: hidden ? '-100%' : '0%' }} transition={{ duration: 0.45, ease: EASE }}>
      <div
        className={`gutter flex h-[68px] items-center justify-between gap-6 transition-[background,backdrop-filter,border-color] duration-500 md:h-20 ${
          solid || open ? 'border-b border-char/10 bg-paper/90 shadow-[0_8px_30px_-18px_rgba(29,26,29,0.35)] backdrop-blur-xl' : 'border-b border-transparent bg-gradient-to-b from-paper/90 to-transparent'
        }`}
      >
        <Link to="/" aria-label="Rtn. P. Prasad, home">
          <Brand />
        </Link>

        <nav className="hidden items-center gap-7 xl:flex" aria-label="Main">
          {nav.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={`relative py-1 text-[12.5px] font-medium uppercase tracking-[0.14em] transition ${isActive(l.to) ? 'text-char' : 'text-char-2 hover:text-char'}`}
            >
              {l.label}
              {isActive(l.to) && <motion.span layoutId="nav-underline" className="absolute -bottom-1 left-0 right-0 h-px bg-orange-2" />}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={contact.phones[0].href}
            className="hidden items-center gap-2 rounded-full border border-char/25 px-4 py-2 text-[12px] font-semibold tracking-[0.12em] text-orange-ink transition hover:border-orange hover:bg-orange/10 sm:flex"
          >
            <Phone aria-hidden className="h-3.5 w-3.5" />
            {contact.phones[0].label}
          </a>
          <button
            type="button"
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 xl:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <motion.span className="block h-[1.5px] w-6 bg-char" animate={{ rotate: open ? 45 : 0, y: open ? 3.5 : 0 }} />
            <motion.span className="block h-[1.5px] w-6 bg-char" animate={{ rotate: open ? -45 : 0, y: open ? -3.5 : 0 }} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Main"
            className="gutter h-[calc(100svh-68px)] overflow-y-auto border-b border-char/10 bg-paper/97 pb-10 pt-4 backdrop-blur-xl md:h-[calc(100svh-80px)] xl:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            {nav.map((l, i) => (
              <motion.div key={l.to} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.06 * i + 0.1, ease: EASE }}>
                <Link
                  to={l.to}
                  className={`flex items-baseline gap-4 border-b border-char/10 py-4 font-display text-4xl font-semibold ${isActive(l.to) ? 'text-orange-ink' : 'text-char'}`}
                >
                  <span className="font-sans text-[11px] tracking-[0.3em] text-char-3">0{i + 1}</span>
                  {l.label}
                </Link>
              </motion.div>
            ))}
            <div className="mt-8 flex flex-wrap gap-3 text-sm text-char-2">
              {contact.phones.map((p) => (
                <a key={p.href} href={p.href} className="rounded-full border border-char/25 px-4 py-2">
                  {p.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
