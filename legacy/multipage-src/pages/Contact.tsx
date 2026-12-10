import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { contact, socials, waLink } from '../data/company';
import { divisions } from '../data/divisions';
import { projects } from '../data/projects';
import { useSeo } from '../hooks/useSeo';
import { EASE, Reveal, SectionHeading, SourceNote } from '../components/fx';
import { PageHero, Scene } from '../components/Blocks';

type Errors = Partial<Record<'name' | 'phone' | 'email', string>>;

/**
 * Enquiry form without a backend: on submit it opens WhatsApp (or the mail app) with the
 * message pre-filled, so nothing is stored by this website.
 */
function EnquiryForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<null | 'whatsapp' | 'email'>(null);

  const handle = (e: FormEvent<HTMLFormElement>, via: 'whatsapp' | 'email') => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const name = String(f.get('name') ?? '').trim();
    const phone = String(f.get('phone') ?? '').replace(/\s+/g, '');
    const email = String(f.get('email') ?? '').trim();
    const interest = String(f.get('interest') ?? '');
    const message = String(f.get('message') ?? '').trim();

    const next: Errors = {};
    if (name.length < 2) next.name = 'Please enter your name.';
    if (!/^(\+?91)?[6-9]\d{9}$/.test(phone)) next.phone = 'Please enter a valid 10-digit Indian mobile number.';
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Please enter a valid email address.';
    setErrors(next);
    if (Object.keys(next).length) {
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }

    const body = [`Name: ${name}`, `Phone: ${phone}`, email && `Email: ${email}`, interest && `Interested in: ${interest}`, message && `Message: ${message}`].filter(Boolean).join('\n');
    const url =
      via === 'whatsapp'
        ? waLink(`Hello i5 team, I have an enquiry.\n${body}`)
        : `mailto:${contact.email}?subject=${encodeURIComponent(`Website enquiry${interest ? `: ${interest}` : ''}`)}&body=${encodeURIComponent(body)}`;
    window.open(url, via === 'whatsapp' ? '_blank' : '_self', 'noopener');
    setSent(via);
  };

  const field = 'mt-2 w-full border-b border-char/25 bg-transparent py-3 text-[16px] text-char placeholder:text-char-3 focus:border-orange focus:outline-none';
  const label = 'text-[11px] font-semibold uppercase tracking-[0.24em] text-orange-ink';

  return (
    <form
      noValidate
      onSubmit={(e) => handle(e, ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value === 'email' ? 'email' : 'whatsapp')}
      className="hairline grid gap-7 p-7 sm:p-10"
      aria-describedby="form-note"
    >
      <div className="grid gap-7 sm:grid-cols-2">
        <label className="block">
          <span className={label}>Name *</span>
          <input name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? 'err-name' : undefined} className={field} placeholder="Your full name" />
          {errors.name && <span id="err-name" className="mt-2 block text-[13px] text-orange-ink">{errors.name}</span>}
        </label>
        <label className="block">
          <span className={label}>Mobile *</span>
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" required aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'err-phone' : undefined} className={field} placeholder="10-digit mobile number" />
          {errors.phone && <span id="err-phone" className="mt-2 block text-[13px] text-orange-ink">{errors.phone}</span>}
        </label>
      </div>
      <div className="grid gap-7 sm:grid-cols-2">
        <label className="block">
          <span className={label}>Email</span>
          <input name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'err-email' : undefined} className={field} placeholder="Optional" />
          {errors.email && <span id="err-email" className="mt-2 block text-[13px] text-orange-ink">{errors.email}</span>}
        </label>
        <label className="block">
          <span className={label}>Interested in</span>
          <select name="interest" className={`${field} [&>*]:bg-paper-2`} defaultValue="">
            <option value="">General enquiry</option>
            <optgroup label="Companies">
              {divisions.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name}
                </option>
              ))}
            </optgroup>
            <optgroup label="Projects">
              {projects
                .filter((p) => p.status !== 'completed')
                .map((p) => (
                  <option key={p.slug} value={p.name}>
                    {p.name}, {p.location}
                  </option>
                ))}
            </optgroup>
            <option value="Site visit">Book a site visit</option>
            <option value="NRI investment guidance">NRI guidance</option>
          </select>
        </label>
      </div>
      <label className="block">
        <span className={label}>Message</span>
        <textarea name="message" rows={4} className={`${field} resize-none`} placeholder="Tell us what you are looking for" />
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" value="whatsapp" className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-orange px-7 text-[13px] font-semibold uppercase tracking-[0.16em] text-char transition hover:bg-orange-2">
          <MessageCircle className="h-4 w-4" aria-hidden /> Send via WhatsApp
        </button>
        <button type="submit" value="email" className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-char/35 px-7 text-[13px] font-semibold uppercase tracking-[0.16em] text-char transition hover:border-orange hover:bg-orange/10">
          <Mail className="h-4 w-4" aria-hidden /> Send via email
        </button>
      </div>
      <p id="form-note" className="text-[12px] leading-relaxed text-char-3">
        This form opens WhatsApp or your email app with your message filled in. Nothing is stored on this website.
      </p>
      {sent && (
        <motion.p role="status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="text-[14px] text-orange-ink">
          {sent === 'whatsapp' ? 'WhatsApp opened in a new tab. Press send there to reach the i5 team.' : 'Your email app should now be open. Press send to reach the i5 team.'}
        </motion.p>
      )}
    </form>
  );
}

export default function Contact() {
  useSeo({
    title: 'Contact | Visit, Call or WhatsApp i5',
    description: 'Corporate office in Valasaravakkam and branch in West Tambaram, Chennai. Call 76670 05000 or 72001 41515, WhatsApp or email projects@i5housing.in.',
    path: '/contact',
  });
  const [office, setOffice] = useState(0);

  return (
    <>
      <PageHero kicker="Contact" title="We’re just a call away." intro="Book a site visit, ask about a project or talk to i5 Builders about your home. Reach us however you prefer." />

      <Scene>
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-10">
            <Reveal>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-orange-ink">Call</p>
              <div className="mt-3 space-y-1">
                {contact.phones.map((p) => (
                  <a key={p.href} href={p.href} className="flex items-center gap-3 font-display text-4xl font-semibold text-char transition hover:text-orange-ink">
                    <Phone className="h-6 w-6 text-orange-ink" aria-hidden /> {p.label}
                  </a>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-orange-ink">WhatsApp & email</p>
              <div className="mt-3 flex flex-col gap-2 text-lg">
                <a href={waLink('Hello i5 team, I have an enquiry.')} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 text-char hover:text-orange-ink">
                  <MessageCircle className="h-5 w-5 text-orange-ink" aria-hidden /> {contact.whatsapp.label}
                </a>
                <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-3 text-char hover:text-orange-ink">
                  <Mail className="h-5 w-5 text-orange-ink" aria-hidden /> {contact.email}
                </a>
              </div>
            </Reveal>
            {contact.offices.map((o, i) => (
              <Reveal key={o.name} delay={0.1 + i * 0.05}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-orange-ink">{o.name}</p>
                <address className="mt-3 not-italic leading-relaxed text-char-2">
                  {o.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
                <a href={o.directions} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-orange-ink hover:text-char">
                  <Navigation className="h-4 w-4" aria-hidden /> Get directions
                </a>
              </Reveal>
            ))}
            <Reveal>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-orange-ink">i5 Builders</p>
              <p className="mt-3 leading-relaxed text-char-2">
                <a href="tel:+919176667871" className="hover:text-orange-ink">91766 67871</a> ·{' '}
                <a href="tel:+919176663200" className="hover:text-orange-ink">91766 63200</a> ·{' '}
                <a href="mailto:director@i5builders.in" className="hover:text-orange-ink">director@i5builders.in</a>
              </p>
            </Reveal>
            <Reveal>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-orange-ink">Follow</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {socials.map((s) => (
                  <li key={s.name}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="inline-flex rounded-full border border-char/25 px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-char-2 hover:border-orange hover:text-orange-ink">
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
            <SourceNote href={contact.source} />
          </div>
          <div>
            <SectionHeading kicker="Enquiry" title="Send us a message." />
            <EnquiryForm />
          </div>
        </div>
      </Scene>

      <section className="bg-paper-2 pb-24">
        <div className="gutter">
          <div className="flex flex-wrap gap-2 py-8" role="tablist" aria-label="Office map">
            {contact.offices.map((o, i) => (
              <button
                key={o.name}
                type="button"
                role="tab"
                aria-selected={office === i}
                onClick={() => setOffice(i)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] transition ${office === i ? 'bg-orange text-char' : 'border border-char/25 text-char-2 hover:text-char'}`}
              >
                <MapPin className="h-4 w-4" aria-hidden /> {o.name}
              </button>
            ))}
          </div>
          <motion.div key={office} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, ease: EASE }} className="aspect-[16/9] w-full overflow-hidden border border-char/15 sm:aspect-[21/9]">
            <iframe
              title={`Map: i5 ${contact.offices[office].name}`}
              src={contact.offices[office].map}
              className="h-full w-full grayscale-[0.35] sepia-[0.2]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </motion.div>
        </div>
      </section>
    </>
  );
}
