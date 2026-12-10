import type { EnquiryInput, EnquiryResponse, FieldErrors } from './enquiry';

export const ENQUIRY_ENDPOINT = '/api/investor-enquiry';

export type SubmitResult = { ok: true; reference: string } | { ok: false; message: string; fieldErrors?: FieldErrors; retryable: boolean };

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
    return { ok: false, message: data.message, fieldErrors: data.fieldErrors, retryable: data.code !== 'not_configured' && data.code !== 'invalid' };
  }
  // no JSON: the enquiry service is not deployed at this address
  return { ok: false, retryable: false, message: 'Online enquiries are not available right now. Please call or email our team directly.' };
}
