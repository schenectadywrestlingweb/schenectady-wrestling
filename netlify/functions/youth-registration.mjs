const json = (statusCode, body) => ({ statusCode, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, body: JSON.stringify(body) });
const clean = (v, max = 180) => String(v ?? '').trim().replace(/[<>]/g, '').slice(0, max);

export async function handler(event) {
  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' } };
  if (event.httpMethod !== 'POST') return json(405, { error: 'Method not allowed' });
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return json(503, { error: 'Registration service is not configured yet. Please use the coach email option.' });
  let input;
  try { input = JSON.parse(event.body || '{}'); } catch { return json(400, { error: 'Invalid request.' }); }
  if (input.website) return json(200, { ok: true }); // honeypot
  if (process.env.TURNSTILE_SECRET_KEY) {
    if (!input.turnstileToken) return json(400, { error: 'Please complete the anti-spam check.' });
    const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY, response: input.turnstileToken, remoteip: event.headers['x-nf-client-connection-ip'] || '' }) });
    const verdict = await verify.json().catch(() => ({}));
    if (!verdict.success) return json(400, { error: 'Anti-spam verification failed. Please try again.' });
  }
  const row = {
    athlete_name: clean(input.athlete, 100), grade: clean(input.grade, 4), school: clean(input.school, 100),
    experience: clean(input.exp, 120), guardian_name: clean(input.parent, 120), guardian_contact: clean(input.contact, 180),
    emergency_contact: clean(input.emergency, 180), participation_acknowledged: input.acknowledged === true,
    photo_permission: ['yes','no'].includes(input.photoPermission) ? input.photoPermission : 'not_selected',
    status: 'pending', season_label: '2026-27'
  };
  if (!row.athlete_name || !['1st','2nd','3rd','4th','5th','6th'].includes(row.grade) || !row.school || !row.guardian_name || !row.guardian_contact || !row.emergency_contact || !row.participation_acknowledged) return json(400, { error: 'Please complete all required fields and acknowledge the participation statement.' });
  const response = await fetch(`${url}/rest/v1/youth_registrations`, { method: 'POST', headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(row) });
  if (!response.ok) return json(502, { error: 'We could not save the registration. Please try again or contact the coach.' });
  const email = row.guardian_contact.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)?.[0];
  if (process.env.RESEND_API_KEY && process.env.COACH_NOTIFICATION_EMAIL) {
    const from = process.env.RESEND_FROM_EMAIL || 'Schenectady Patriots <onboarding@resend.dev>';
    const text = `A new youth registration was received.\nAthlete: ${row.athlete_name}\nGrade: ${row.grade}\nSchool: ${row.school}\nGuardian: ${row.guardian_name}\nContact: ${row.guardian_contact}\nStatus: Pending coach review.`;
    const sends = [{ to: [process.env.COACH_NOTIFICATION_EMAIL], subject: 'New Schenectady Youth Wrestling Registration', text }];
    if (email) sends.push({ to: [email], subject: 'We received your Schenectady Youth Wrestling registration', text: `Thank you, ${row.guardian_name}. We received the registration for ${row.athlete_name}. It is pending coach review. This is not a confirmation of acceptance.` });
    await Promise.all(sends.map(message => fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ from, ...message }) }).catch(() => null)));
  }
  return json(201, { ok: true, message: 'Registration received and is pending coach review.' });
}
