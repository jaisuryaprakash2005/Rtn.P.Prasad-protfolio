import type { EnquiryInput, EnquiryResponse, FieldErrors } from './enquiry';

export const ENQUIRY_ENDPOINT = '/api/investor-enquiry';

export type SubmitResult = { ok: true; reference: string } | { ok: false; message: string; fieldErrors?: FieldErrors; retryable: boolean; duplicate?: boolean };

/**
 * Sends the enquiry. Resolves to success only when the server confirms delivery,
 * so the page never shows a success message for an enquiry that was not received.
 */
export async function submitEnquiry(payload: EnquiryInput, timeoutMs = 20000): Promise<SubmitResult> {
  const ctrl = new AbortController();
  const timer = window.setTimeout(() => ctrl.abort(), timeoutMs);
  let res: Response;
  try {
    res = await fetch(ENQUIRY_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: ctrl.signal,
      credentials: 'same-origin',
    });
  } catch (e) {
    const aborted = (e as Error).name === 'AbortError';
    return {
      ok: false,
      retryable: true,
      message: aborted ? 'The connection took too long. Please check your internet connection and try again.' : 'We could not reach our servers. Please check your internet connection and try again.',
    };
  } finally {
    window.clearTimeout(timer);
  }

  let data: EnquiryResponse | null = null;
  try {
    data = (await res.json()) as EnquiryResponse;
  } catch {
    data = null;
  }

  if (res.ok && data?.ok) return { ok: true, reference: data.reference };
  if (data && !data.ok) {
    return { ok: false, message: data.message, fieldErrors: data.fieldErrors, retryable: !['not_configured', 'invalid', 'duplicate'].includes(data.code), duplicate: data.code === 'duplicate' };
  }
  // no JSON: the enquiry service is not deployed at this address
  return { ok: false, retryable: false, message: 'Online enquiries are not available right now. Please call or email our team directly.' };
}

/** Email addresses this browser has already sent an enquiry from, with the reference each received. */
const SENT_KEY = 'i5-ir-sent';

function readSent(): Record<string, string> {
  try {
    const v = JSON.parse(window.localStorage.getItem(SENT_KEY) ?? '{}');
    return v && typeof v === 'object' ? v : {};
  } catch {
    return {};
  }
}

/** The reference of an earlier enquiry from this address, or '' if there was none ('-' when unknown). */
export const sentBefore = (email: string) => readSent()[email.trim().toLowerCase()] ?? '';

/** Remembers a delivered enquiry, so the same address is not sent twice. Failed sends are never recorded. */
export function rememberSent(email: string, reference: string) {
  try {
    window.localStorage.setItem(SENT_KEY, JSON.stringify({ ...readSent(), [email.trim().toLowerCase()]: reference }));
  } catch {
    // storage unavailable (private mode): the server still refuses a repeat within 24 hours
  }
}
