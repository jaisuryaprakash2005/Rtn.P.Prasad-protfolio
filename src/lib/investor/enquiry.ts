/**
 * The investor enquiry: options, payload shape and validation.
 * Shared by the form (src/components/investors/InvestorEnquiryForm.tsx) and the server
 * (server/investorEnquiry.ts), so both apply exactly the same rules.
 * Keep this file free of browser-only or Node-only APIs.
 */

export const INVESTOR_CATEGORIES = [
  { value: 'indian', label: 'Indian Investor' },
  { value: 'nri', label: 'NRI Investor' },
  { value: 'institutional', label: 'Institutional Investor' },
  { value: 'strategic', label: 'Strategic Business Partner' },
] as const;

export const INTEREST_AREAS = [
  { value: 'residential', label: 'Residential Property' },
  { value: 'commercial', label: 'Commercial Property' },
  { value: 'plots', label: 'Residential Plots' },
  { value: 'corporate', label: 'Corporate Investment Enquiry' },
  { value: 'joint-venture', label: 'Joint Venture' },
  { value: 'partnership', label: 'Strategic Partnership' },
] as const;

export const BUDGETS = [
  { value: '10l-25l', label: '₹10 Lakhs – ₹25 Lakhs' },
  { value: '25l-50l', label: '₹25 Lakhs – ₹50 Lakhs' },
  { value: '50l-1cr', label: '₹50 Lakhs – ₹1 Crore' },
  { value: '1cr-5cr', label: '₹1 Crore – ₹5 Crores' },
  { value: '5cr-plus', label: 'Above ₹5 Crores' },
  { value: 'discuss', label: 'Prefer to Discuss' },
] as const;

/**
 * Dialling codes offered in the form, with the national number length each accepts.
 * Codes not listed fall back to the general E.164 limits (6 to 14 digits).
 */
export const DIAL_CODES = [
  { code: '+91', label: 'India', min: 10, max: 10 },
  { code: '+1', label: 'USA / Canada', min: 10, max: 10 },
  { code: '+971', label: 'UAE', min: 8, max: 9 },
  { code: '+65', label: 'Singapore', min: 8, max: 8 },
  { code: '+44', label: 'United Kingdom', min: 9, max: 10 },
  { code: '+61', label: 'Australia', min: 9, max: 9 },
  { code: '+966', label: 'Saudi Arabia', min: 8, max: 9 },
  { code: '+974', label: 'Qatar', min: 7, max: 8 },
  { code: '+965', label: 'Kuwait', min: 7, max: 8 },
  { code: '+968', label: 'Oman', min: 7, max: 8 },
  { code: '+973', label: 'Bahrain', min: 8, max: 8 },
  { code: '+60', label: 'Malaysia', min: 8, max: 10 },
  { code: '+64', label: 'New Zealand', min: 8, max: 10 },
  { code: '+49', label: 'Germany', min: 7, max: 12 },
  { code: '+353', label: 'Ireland', min: 7, max: 9 },
  { code: '+33', label: 'France', min: 9, max: 9 },
  { code: '+31', label: 'Netherlands', min: 9, max: 9 },
  { code: '+852', label: 'Hong Kong', min: 8, max: 8 },
  { code: '+81', label: 'Japan', min: 9, max: 10 },
  { code: '+27', label: 'South Africa', min: 9, max: 9 },
  { code: '+94', label: 'Sri Lanka', min: 9, max: 9 },
  { code: '+977', label: 'Nepal', min: 8, max: 10 },
] as const;

/** Countries of residence, each with the dialling code the form suggests when it is picked. */
export const COUNTRIES = [
  { name: 'India', dial: '+91' },
  { name: 'United States', dial: '+1' },
  { name: 'United Arab Emirates', dial: '+971' },
  { name: 'Singapore', dial: '+65' },
  { name: 'United Kingdom', dial: '+44' },
  { name: 'Canada', dial: '+1' },
  { name: 'Australia', dial: '+61' },
  { name: 'Saudi Arabia', dial: '+966' },
  { name: 'Qatar', dial: '+974' },
  { name: 'Kuwait', dial: '+965' },
  { name: 'Oman', dial: '+968' },
  { name: 'Bahrain', dial: '+973' },
  { name: 'Malaysia', dial: '+60' },
  { name: 'New Zealand', dial: '+64' },
  { name: 'Germany', dial: '+49' },
  { name: 'Ireland', dial: '+353' },
  { name: 'France', dial: '+33' },
  { name: 'Netherlands', dial: '+31' },
  { name: 'Hong Kong', dial: '+852' },
  { name: 'Japan', dial: '+81' },
  { name: 'South Africa', dial: '+27' },
  { name: 'Other', dial: '' },
] as const;

export type InvestorCategory = (typeof INVESTOR_CATEGORIES)[number]['value'];
export type InterestArea = (typeof INTEREST_AREAS)[number]['value'];
export type Budget = (typeof BUDGETS)[number]['value'];

export const MESSAGE_MAX = 2000;
/** A person needs at least this long to fill the form; faster submissions are treated as automated. */
export const MIN_FILL_MS = 3000;

/** What the form sends to POST /api/investor-enquiry. */
export type EnquiryInput = {
  fullName: string;
  email: string;
  countryCode: string;
  phone: string;
  category: InvestorCategory | '';
  country: string;
  interests: InterestArea[];
  budget: Budget | '';
  message: string;
  consent: boolean;
  /** Honeypot: hidden from people, so it must stay empty. */
  website: string;
  /** Milliseconds between the form appearing and being sent. */
  elapsedMs: number;
  /** Cloudflare Turnstile token, when Turnstile is configured. */
  turnstileToken?: string;
};

/** The cleaned enquiry the server delivers. */
export type Enquiry = {
  fullName: string;
  email: string;
  phone: string;
  category: InvestorCategory;
  categoryLabel: string;
  country: string;
  interests: { value: InterestArea; label: string }[];
  budget: { value: Budget; label: string } | null;
  message: string;
  consent: true;
};

export type FieldName = 'fullName' | 'email' | 'countryCode' | 'phone' | 'category' | 'country' | 'interests' | 'budget' | 'message' | 'consent';
export type FieldErrors = Partial<Record<FieldName, string>>;

export const emptyEnquiry = (): Omit<EnquiryInput, 'elapsedMs'> => ({
  fullName: '',
  email: '',
  countryCode: '+91',
  phone: '',
  category: '',
  country: '',
  interests: [],
  budget: '',
  message: '',
  consent: false,
  website: '',
});

const str = (v: unknown, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M} .'’-]*$/u;
const EMAIL_RE = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

export const digitsOnly = (v: string) => v.replace(/[\s\-().]/g, '');

export function validateField(name: FieldName, input: Partial<EnquiryInput>): string | undefined {
  switch (name) {
    case 'fullName': {
      const v = str(input.fullName, 200);
      if (!v) return 'Please enter your full name.';
      if (v.length < 2) return 'Please enter your full name.';
      if (v.length > 80) return 'Please keep your name under 80 characters.';
      if (!NAME_RE.test(v)) return 'Please use letters, spaces, dots, apostrophes or hyphens only.';
      return;
    }
    case 'email': {
      const v = str(input.email, 300);
      if (!v) return 'Please enter your email address.';
      if (v.length > 254 || !EMAIL_RE.test(v) || v.includes('..')) return 'Please enter a valid email address, like name@example.com.';
      return;
    }
    case 'countryCode': {
      if (!DIAL_CODES.some((d) => d.code === input.countryCode)) return 'Please choose a country code.';
      return;
    }
    case 'phone': {
      const raw = str(input.phone, 40);
      if (!raw) return 'Please enter your contact number.';
      const d = digitsOnly(raw);
      if (!/^\d+$/.test(d)) return 'Please use digits only for the contact number.';
      const code = DIAL_CODES.find((c) => c.code === input.countryCode);
      if (code?.code === '+91' && !/^[6-9]\d{9}$/.test(d)) return 'Indian mobile numbers have 10 digits and start with 6, 7, 8 or 9.';
      const min = code?.min ?? 6;
      const max = code?.max ?? 14;
      if (d.length < min || d.length > max) {
        return min === max ? `Numbers for ${code?.label ?? 'this code'} have ${min} digits (without the country code).` : `Please enter ${min} to ${max} digits, without the country code.`;
      }
      if ((input.countryCode ?? '').length - 1 + d.length > 15) return 'This number is too long for an international number.';
      return;
    }
    case 'category': {
      if (!INVESTOR_CATEGORIES.some((c) => c.value === input.category)) return 'Please choose the category that describes you.';
      return;
    }
    case 'country': {
      const v = str(input.country, 80);
      if (v && !COUNTRIES.some((c) => c.name === v)) return 'Please choose a country from the list.';
      return;
    }
    case 'interests': {
      const list = Array.isArray(input.interests) ? input.interests : [];
      if (list.length > INTEREST_AREAS.length || list.some((i) => !INTEREST_AREAS.some((a) => a.value === i))) return 'Please choose from the listed areas.';
      return;
    }
    case 'budget': {
      if (input.budget && !BUDGETS.some((b) => b.value === input.budget)) return 'Please choose a budget range from the list.';
      return;
    }
    case 'message': {
      const v = typeof input.message === 'string' ? input.message : '';
      if (v.length > MESSAGE_MAX) return `Please keep your message under ${MESSAGE_MAX.toLocaleString('en-IN')} characters.`;
      return;
    }
    case 'consent': {
      if (input.consent !== true) return 'Please confirm you agree to be contacted about your enquiry.';
      return;
    }
  }
}

export const FIELD_ORDER: FieldName[] = ['fullName', 'email', 'countryCode', 'phone', 'category', 'country', 'interests', 'budget', 'message', 'consent'];

export function validateAll(input: Partial<EnquiryInput>): FieldErrors {
  const errors: FieldErrors = {};
  for (const f of FIELD_ORDER) {
    const e = validateField(f, input);
    if (e) errors[f] = e;
  }
  return errors;
}

/** Validates untrusted input and returns the cleaned enquiry. */
export function parseEnquiry(raw: unknown): { ok: true; enquiry: Enquiry } | { ok: false; errors: FieldErrors } {
  const input = (raw && typeof raw === 'object' ? raw : {}) as Partial<EnquiryInput>;
  const errors = validateAll(input);
  if (Object.keys(errors).length) return { ok: false, errors };
  const category = INVESTOR_CATEGORIES.find((c) => c.value === input.category)!;
  const interests = INTEREST_AREAS.filter((a) => (input.interests ?? []).includes(a.value)).map((a) => ({ value: a.value, label: a.label }));
  const budget = BUDGETS.find((b) => b.value === input.budget);
  // strip control characters other than line breaks and tabs from the free-text message
  const message = (input.message ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
  return {
    ok: true,
    enquiry: {
      fullName: str(input.fullName, 80).replace(/\s+/g, ' '),
      email: str(input.email, 254).toLowerCase(),
      phone: `${input.countryCode} ${digitsOnly(str(input.phone, 40))}`,
      category: category.value,
      categoryLabel: category.label,
      country: str(input.country, 80),
      interests,
      budget: budget ? { value: budget.value, label: budget.label } : null,
      message,
      consent: true,
    },
  };
}

/** What POST /api/investor-enquiry answers. */
export type EnquiryResponse =
  | { ok: true; reference: string }
  | { ok: false; code: 'invalid' | 'spam' | 'verification' | 'not_configured' | 'delivery_failed' | 'rate_limited' | 'bad_request' | 'duplicate'; message: string; fieldErrors?: FieldErrors };
