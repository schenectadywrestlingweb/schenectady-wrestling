/**
 * Build the small, public CNY roster/schedule snapshot consumed by the static
 * news workflow. We intentionally omit bout rows and fetch diagnostics here;
 * the full result payload remains in Netlify Blobs.
 */
export function createCnyStaticSnapshot(payload, now = Date.now()) {
  if (!payload || payload.ok !== true || payload.source === 'cny-cache-fallback') return null;

  const syncedAtMs = Date.parse(payload.syncedAt || '');
  if (!Number.isFinite(syncedAtMs) || syncedAtMs <= 0 || syncedAtMs > now + 5 * 60 * 1000) return null;
  if (now - syncedAtMs > 36 * 60 * 60 * 1000) return null;

  const boys = payload.boys;
  const girls = payload.girls;
  if (payload.sources?.boys?.ok !== true || payload.sources?.girls?.ok !== true) return null;
  if (!Array.isArray(boys?.roster) || !boys.roster.length || !Array.isArray(girls?.roster) || !girls.roster.length) return null;

  const cleanRoster = (roster) => roster.slice(0, 250).filter((entry) => entry && typeof entry === 'object' && String(entry.name || '').trim()).map((entry) => ({
    name: String(entry.name).trim().slice(0, 100),
    grade: Number.isFinite(Number(entry.grade)) ? Number(entry.grade) : null,
    weight: String(entry.weight || '').slice(0, 20),
    record: String(entry.record || '').slice(0, 30),
    cnyUrl: /^https:\/\/www\.cnywrestling\.com\//i.test(String(entry.cnyUrl || '')) ? String(entry.cnyUrl).slice(0, 500) : ''
  }));

  const cleanSchedule = (schedule) => (Array.isArray(schedule) ? schedule : []).slice(0, 500).filter((entry) => entry && typeof entry === 'object').map((entry) => ({
    date: String(entry.date || '').slice(0, 30),
    time: String(entry.time || '').slice(0, 20),
    opponent: String(entry.opponent || '').slice(0, 120),
    venue: String(entry.venue || '').slice(0, 60),
    type: String(entry.type || '').slice(0, 30),
    tag: String(entry.tag || '').slice(0, 60),
    status: String(entry.status || '').slice(0, 30),
    result: String(entry.result || '').slice(0, 40),
    teamScore: String(entry.teamScore || '').slice(0, 12),
    oppScore: String(entry.oppScore || '').slice(0, 12),
    boxScoreUrl: /^https:\/\/www\.cnywrestling\.com\//i.test(String(entry.boxScoreUrl || '')) ? String(entry.boxScoreUrl).slice(0, 500) : ''
  }));

  const boysRoster = cleanRoster(boys.roster);
  const girlsRoster = cleanRoster(girls.roster);
  if (!boysRoster.length || !girlsRoster.length) return null;

  return {
    schemaVersion: 1,
    syncedAt: new Date(syncedAtMs).toISOString(),
    source: 'cny-public-pages',
    teamPagesComplete: true,
    dualResultsPartial: Boolean(payload.degraded),
    scheduleCoverage: payload.scheduleCoverage || {},
    boys: {
      teamRecord: String(boys.teamRecord || '').slice(0, 30),
      roster: boysRoster,
      schedule: cleanSchedule(boys.schedule)
    },
    girls: {
      teamRecord: String(girls.teamRecord || '').slice(0, 30),
      roster: girlsRoster,
      schedule: cleanSchedule(girls.schedule)
    }
  };
}
