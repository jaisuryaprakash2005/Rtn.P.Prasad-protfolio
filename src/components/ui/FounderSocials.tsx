import { motion } from 'framer-motion';
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { founderSocials } from '../../data/company';
import { EASE } from './motion';

const ICONS = { LinkedIn: Linkedin, Instagram, Facebook, YouTube: Youtube } as const;

/** Rtn. P. Prasad's personal profiles as round icon buttons that pop in one after another. */
export default function FounderSocials({ show = true, delay = 0, className = '', size = 17, labels = false }: { show?: boolean; delay?: number; className?: string; size?: number; labels?: boolean }) {
  return (
    <ul className={`flex flex-wrap items-center gap-2.5 ${className}`} aria-label="Rtn. P. Prasad on social media">
      {founderSocials.map((s, i) => {
        const Icon = ICONS[s.name];
        return (
          <motion.li
            key={s.name}
            initial={{ opacity: 0, y: 14, scale: 0.6 }}
            animate={show ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: delay + i * 0.08, ease: EASE }}
          >
            {labels ? (
              <a href={s.href} target="_blank" rel="noreferrer" className="social-pill group inline-flex items-center gap-2.5 rounded-full border border-line py-1.5 pr-4 pl-1.5 text-sm transition-colors duration-500 hover:border-accent" aria-label={`${s.name}: ${s.handle}`}>
                <span className="social-btn social-in-pill">
                  <Icon size={size - 3} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span className="leading-tight">
                  <span className="block font-medium">{s.name}</span>
                  <span className="block text-[11px] text-muted">{s.handle}</span>
                </span>
              </a>
            ) : (
              <a href={s.href} target="_blank" rel="noreferrer" className="social-btn" aria-label={`${s.name}: ${s.handle}`} title={`${s.name} · ${s.handle}`}>
                <Icon size={size} strokeWidth={1.7} aria-hidden="true" />
              </a>
            )}
          </motion.li>
        );
      })}
    </ul>
  );
}
