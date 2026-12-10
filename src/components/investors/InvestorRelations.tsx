import { useEffect } from 'react';
import InvestorHero from './InvestorHero';
import BusinessVerticals from './BusinessVerticals';
import WhyI5 from './WhyI5';
import InvestorCategories from './InvestorCategories';
import NRICorner from './NRICorner';
import InvestmentAreas from './InvestmentAreas';
import ChairmanVision from './ChairmanVision';
import CorporateRoadmap from './CorporateRoadmap';
import InvestorEnquiryForm from './InvestorEnquiryForm';
import CorporateGovernance from './CorporateGovernance';
import InvestorContact from './InvestorContact';
import SectionRail from './SectionRail';
import ErrorBoundary from '../ErrorBoundary';
import { irContact } from '../../data/investors';
import { EnquiryProvider } from './shared';

function FormFallback() {
  return (
    <section id="ir-enquiry" className="gutter py-24 text-center">
      <h2 className="text-3xl font-semibold">Investor enquiry</h2>
      <p className="mt-3 text-muted">
        The form could not be shown. Please call{' '}
        <a href={irContact.phone.href} className="font-semibold text-accent-text underline">
          {irContact.phone.label}
        </a>{' '}
        or email{' '}
        <a href={`mailto:${irContact.email}`} className="font-semibold text-accent-text underline">
          {irContact.email}
        </a>
        .
      </p>
    </section>
  );
}

/** /investors/ : Investor Relations for i5 Groups. Content lives in src/data/investors.ts. */
/** Feeds the pointer position to any `.ir-spot` panel under it, for the light that follows the cursor. */
function useSpotlight() {
  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const el = (e.target as Element | null)?.closest?.('.ir-spot') as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', move, { passive: true });
    return () => document.removeEventListener('pointermove', move);
  }, []);
}

export default function InvestorRelations({ ready }: { ready: boolean }) {
  useSpotlight();
  return (
    <EnquiryProvider>
      <SectionRail />
      <InvestorHero ready={ready} />
      <BusinessVerticals />
      <WhyI5 />
      <InvestorCategories />
      <NRICorner />
      <InvestmentAreas />
      <ChairmanVision />
      <CorporateRoadmap />
      <ErrorBoundary name="investor-enquiry-form" fallback={<FormFallback />}>
        <InvestorEnquiryForm />
      </ErrorBoundary>
      <CorporateGovernance />
      <InvestorContact />
    </EnquiryProvider>
  );
}
