import { AnimatePresence, motion } from 'framer-motion';
import { irSections } from '../../data/investors';
import { useSmoothScroll } from '../../hooks/smoothScroll';
import { useActiveSection } from '../../lib/useActiveSection';

/** Labels for the sections the header leaves unnamed. */
const EXTRA: Record<string, string> = { 'ir-areas': 'Interests', 'ir-enquiry': 'Enquiry' };
const ITEMS = irSections.filter((s) => s.id !== 'ir-top').map((s, i) => ({ id: s.id, label: s.nav || EXTRA[s.id] || '', index: String(i + 1).padStart(2, '0') }));
const IDS = irSections.map((s) => s.id);

/**
 * A slim index on the right edge of wide screens: where you are on the page, and a way to jump to
 * any section. It appears once the hero has scrolled away.
 */
export default function SectionRail() {
  const active = useActiveSection(IDS, 'ir-top');
  const { scrollTo } = useSmoothScroll();
  const current = ITEMS.findIndex((it) => it.id === active);

  return (
    <AnimatePresence>
      {active !== 'ir-top' && (
        <motion.nav
          aria-label="Page sections"
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 16 }}
          transition={{ duration: 0.5 }}
          className="fixed top-1/2 right-5 z-[80] hidden -translate-y-1/2 xl:block"
        >
          <ol className="flex flex-col items-end gap-2.5">
            {ITEMS.map((it, i) => {
              const on = i === current;
              return (
                <li key={it.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(`#${it.id}`, { offset: -20 })}
                    aria-current={on ? 'true' : undefined}
                    aria-label={`${it.index} ${it.label}`}
                    className="group flex h-5 items-center gap-2.5"
                  >
                    <span className="pointer-events-none translate-x-2 rounded-full border border-line bg-white/95 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] whitespace-nowrap text-fg uppercase opacity-0 shadow-[0_10px_30px_-15px_rgba(81,65,59,0.5)] backdrop-blur transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
                      <span className="mr-1.5 font-display text-[#8c6452] italic">{it.index}</span>
                      {it.label}
                    </span>
                    <span
                      className={`h-[2px] rounded-full transition-all duration-500 ${on ? 'w-9 bg-[linear-gradient(90deg,#c9a08c,#8c6452)]' : i < current ? 'w-4 bg-[#c9a08c]' : 'w-3 bg-[#e2d3ca] group-hover:w-6 group-hover:bg-[#8c6452]'}`}
                    />
                  </button>
                </li>
              );
            })}
          </ol>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
