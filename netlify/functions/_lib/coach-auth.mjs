import { createHash, timingSafeEqual } from 'node:crypto';

/** Coach PINs belong in Netlify environment variables only. */
export function getConfiguredCoachPin() {
  return String(process.env.COACH_PIN || '').trim();
}

export function coachPinIsConfigured() {
  return getConfiguredCoachPin().length >= 12;
}

export function isValidCoachPin(providedPin) {
  const configured = getConfiguredCoachPin();
  const provided = String(providedPin || '').trim();
  if (configured.length < 12 || !provided) return false;

  // Compare fixed-length digests so string length does not short-circuit the comparison.
  const expectedDigest = createHash('sha256').update(configured, 'utf8').digest();
  const providedDigest = createHash('sha256').update(provided, 'utf8').digest();
  return timingSafeEqual(expectedDigest, providedDigest);
}
