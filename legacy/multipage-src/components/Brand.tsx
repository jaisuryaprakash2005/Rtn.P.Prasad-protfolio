import { site } from '../data/company';

/** The official i5 logo, unchanged, beside Rtn. P. Prasad's name. */
export default function Brand({ className = '', showName = true }: { className?: string; showName?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-3 leading-none ${className}`}>
      <img src={site.logo} alt="i5 Housing & Properties logo" referrerPolicy="no-referrer" width={86} height={58} className="h-[50px] w-auto md:h-[58px]" />
      {showName && (
        <span className="hidden border-l border-char/15 pl-3 sm:block">
          <span className="block font-display text-[1.35rem] font-semibold leading-none text-char">{site.name}</span>
          <span className="mt-1.5 block text-[9.5px] font-semibold uppercase tracking-[0.26em] text-char-3">Founder &amp; Chairman</span>
        </span>
      )}
    </span>
  );
}
