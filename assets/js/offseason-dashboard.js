/* Schenectady Patriots — Year-Round Performance Center (v4.3)
 * Public-source reports are deliberately displayed separately from coach-entered totals.
 * Do not add article-reported season-to-date records to the event ledger aggregate.
 */
(function () {
  'use strict';

  const CACHE_KEY = 'scsd_offseason_public_v1';
  const VAULT_URL = '/api/vault?fresh=1';
  const NEWS_URL = '/data/news-latest.json';
  const VERIFIED_RESULTS_URL = '/data/offseason-verified-results.json';
  let entries = [];
  let reports = [];
  let verifiedResults = [];
  let verifiedSnapshot = null;
  let roster = [];
  let lastLoadAt = 0;
  let loading = false;
  let lastLoadError = '';

  const byId = (id) => document.getElementById(id);
  const safeText = (value) => String(value == null ? '' : value);
  const escapeHtml = (value) => safeText(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
  const normalizeKey = (value) => safeText(value).trim().toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const recordOf = (item) => {
    const matches = Number(item.matches) || 0;
    const wins = Number(item.wins) || 0;
    const losses = Number.isFinite(Number(item.losses)) ? Number(item.losses) : Math.max(0, matches - wins);
    return { matches, wins, losses };
  };
  const percent = (wins, losses) => (wins + losses) ? (wins / (wins + losses) * 100).toFixed(1) + '%' : '—';
  const isPlacement = (value) => Boolean(safeText(value).trim());
  const isChampion = (value) => /champion|1st(\s|\b)|first place|gold|tournament winner|national title/i.test(safeText(value));
  const isTopThree = (value) => /champion|1st|2nd|3rd|first place|second place|third place|runner.?up|gold|silver|bronze|top.?3/i.test(safeText(value));
  const getCompetitionPeriod = (item) => item && item.competitionPeriod === 'in-season' ? 'in-season' : 'off-season';
  const isGirlsFreestyle = (item) => Boolean(item && item.division === 'Girls Co-Op' && item.style === 'Freestyle');
  const competitionPeriodLabel = (item) => isGirlsFreestyle(item)
    ? (getCompetitionPeriod(item) === 'in-season' ? 'Girls In-Season Freestyle' : 'Girls Off-Season Freestyle')
    : 'Off-Season';
  const validHttpUrl = (value) => {
    try { const u = new URL(String(value)); return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : ''; }
    catch (_) { return ''; }
  };
  const toDisplayName = (name) => {
    const raw = safeText(name).trim();
    if (raw.includes(',')) {
      const parts = raw.split(',');
      return (parts.slice(1).join(',').trim() + ' ' + parts[0].trim()).trim();
    }
    return raw;
  };
  const getSelectedFilters = () => ({
    division: byId('os-filter-team')?.value || 'all',
    style: byId('os-filter-style')?.value || 'all',
    period: byId('os-filter-period')?.value || 'off-season',
    year: byId('os-filter-year')?.value || 'all',
    search: normalizeKey(byId('os-filter-search')?.value || '')
  });
  const filteredEntries = () => {
    const f = getSelectedFilters();
    return entries.filter((item) => {
      if (f.division !== 'all' && item.division !== f.division) return false;
      if (getCompetitionPeriod(item) !== f.period) return false;
      if (f.style !== 'all' && item.style !== f.style) return false;
      if (f.period === 'in-season' && !isGirlsFreestyle(item)) return false;
      if (f.year !== 'all' && String(item.year) !== f.year) return false;
      if (f.search) {
        const text = normalizeKey([item.wrestler, item.eventName, item.ageGroup, item.weightClass, item.placement].join(' '));
        if (!text.includes(f.search)) return false;
      }
      return true;
    });
  };

  function filteredVerifiedResults() {
    const f = getSelectedFilters();
    if (f.period !== 'off-season') return [];
    return verifiedResults.filter((item) => {
      if (item.competitionPeriod !== 'off-season') return false;
      if (f.division !== 'all' && item.division !== f.division) return false;
      if (f.style !== 'all' && item.style !== f.style) return false;
      if (f.year !== 'all' && String(item.year) !== f.year) return false;
      if (f.search) {
        const text = normalizeKey([item.wrestler, item.eventName, item.ageGroup, item.weightClass, item.resultSummary].join(' '));
        if (!text.includes(f.search)) return false;
      }
      return true;
    });
  }

  function cacheEntries(list) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), entries: list })); } catch (_) {}
  }
  function readCache() {
    try {
      const value = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
      return value && Array.isArray(value.entries) ? value.entries : [];
    } catch (_) { return []; }
  }

  function flattenPublicReports(news) {
    const map = news && news.offseasonByWrestler && typeof news.offseasonByWrestler === 'object' ? news.offseasonByWrestler : {};
    const out = [];
    Object.keys(map).forEach((slug) => {
      (Array.isArray(map[slug]) ? map[slug] : []).forEach((item) => {
        if (!item || typeof item !== 'object') return;
        const url = validHttpUrl(item.url);
        if (!url) return;
        out.push({ ...item, slug, url, wrestler: safeText(item.wrestler || item.matchedWrestler || slug.replace(/-/g, ' ')) });
      });
    });
    const seen = new Set();
    return out.filter((item) => {
      const key = item.url || normalizeKey(item.title);
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    }).sort((a, b) => (Number(b.timestamp) || Date.parse(b.date || '') || 0) - (Number(a.timestamp) || Date.parse(a.date || '') || 0));
  }

  function renderYearOptions() {
    const select = byId('os-filter-year');
    if (!select) return;
    const selected = select.value || 'all';
    const years = Array.from(new Set(entries.map((x) => String(x.year || '')).filter((x) => /^\d{4}$/.test(x)))).sort((a, b) => Number(b) - Number(a));
    select.innerHTML = '<option value="all">All years</option>' + years.map((year) => '<option value="' + year + '">' + year + '</option>').join('');
    if (years.includes(selected)) select.value = selected;
  }

  function renderStyleBreakdown(list) {
    const box = byId('os-style-breakdown');
    if (!box) return;
    const groups = new Map();
    list.forEach((item) => {
      const style = safeText(item.style || 'Unspecified') + (isGirlsFreestyle(item) ? (getCompetitionPeriod(item) === 'in-season' ? ' · Girls In-Season' : ' · Girls Off-Season') : ' · Off-Season');
      const current = groups.get(style) || { matches: 0, wins: 0, losses: 0, events: 0 };
      const r = recordOf(item);
      current.matches += r.matches; current.wins += r.wins; current.losses += r.losses; current.events += 1;
      groups.set(style, current);
    });
    if (!groups.size) {
      box.innerHTML = '<div class="rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-xs text-slate-400">Style totals will appear once event records are entered.</div>';
      return;
    }
    box.innerHTML = Array.from(groups.entries()).sort((a, b) => b[1].wins - a[1].wins).map(([style, stat]) =>
      '<div class="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/70 p-3">' +
      '<div><div class="font-bold text-white">' + escapeHtml(style) + '</div><div class="text-[10px] text-slate-500">' + stat.events + ' event entries • ' + stat.matches + ' matches</div></div>' +
      '<div class="text-right"><div class="font-display text-xl font-bold text-white">' + stat.wins + '–' + stat.losses + '</div><div class="text-[10px] text-emerald-300">' + percent(stat.wins, stat.losses) + '</div></div></div>'
    ).join('');
  }

  function renderAgeBreakdown(list) {
    const box = byId('os-age-breakdown');
    if (!box) return;
    const groups = new Map();
    list.forEach((item) => {
      const key = safeText(item.ageGroup || 'Not specified');
      const curr = groups.get(key) || { wins: 0, losses: 0, events: 0 };
      const r = recordOf(item); curr.wins += r.wins; curr.losses += r.losses; curr.events += 1;
      groups.set(key, curr);
    });
    if (!groups.size) {
      box.innerHTML = '<div class="rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-xs text-slate-400">Age-group totals will appear when age groups are logged.</div>';
      return;
    }
    box.innerHTML = Array.from(groups.entries()).sort((a, b) => (b[1].wins + b[1].losses) - (a[1].wins + a[1].losses)).map(([age, stat]) =>
      '<div class="flex items-center justify-between gap-2 border-b border-slate-800/70 py-2 last:border-0"><div><div class="text-xs font-bold text-slate-200">' + escapeHtml(age) + '</div><div class="text-[10px] text-slate-500">' + stat.events + ' event entries</div></div><div class="text-right text-xs font-bold text-white">' + stat.wins + '–' + stat.losses + '<div class="text-[10px] font-normal text-emerald-300">' + percent(stat.wins, stat.losses) + '</div></div></div>'
    ).join('');
  }

  function renderYearBreakdown(list) {
    const box = byId('os-year-breakdown');
    if (!box) return;
    const groups = new Map();
    list.forEach((item) => {
      const year = safeText(item.year || 'Year n/a');
      const curr = groups.get(year) || { wins: 0, losses: 0, events: 0, athletes: new Set() };
      const r = recordOf(item); curr.wins += r.wins; curr.losses += r.losses; curr.events += 1; curr.athletes.add(normalizeKey(item.wrestler));
      groups.set(year, curr);
    });
    if (!groups.size) {
      box.innerHTML = '<div class="rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-xs text-slate-400">Year-by-year totals will appear when results are logged.</div>';
      return;
    }
    box.innerHTML = Array.from(groups.entries()).sort((a, b) => String(b[0]).localeCompare(String(a[0]))).map(([year, stat]) =>
      '<div class="flex items-center justify-between gap-2 border-b border-slate-800/70 py-2 last:border-0"><div><div class="text-xs font-bold text-white">' + escapeHtml(year) + '</div><div class="text-[10px] text-slate-500">' + stat.events + ' entries • ' + stat.athletes.size + ' athletes</div></div><div class="text-right text-xs font-bold text-white">' + stat.wins + '–' + stat.losses + '<div class="text-[10px] font-normal text-emerald-300">' + percent(stat.wins, stat.losses) + '</div></div></div>'
    ).join('');
  }

  function renderLeaderboard(list) {
    const body = byId('os-leaderboard-body');
    if (!body) return;
    const groups = new Map();
    list.forEach((item) => {
      const period = getCompetitionPeriod(item);
      const key = [normalizeKey(item.wrestler), item.division, item.style, item.ageGroup, period].join('|');
      const group = groups.get(key) || { wrestler: item.wrestler, division: item.division, style: item.style, ageGroup: item.ageGroup, competitionPeriod: period, wins: 0, losses: 0, matches: 0, pinWins: 0, techFallWins: 0, majorDecisions: 0, events: new Set(), honors: [] };
      const r = recordOf(item);
      group.wins += r.wins; group.losses += r.losses; group.matches += r.matches;
      group.pinWins += Number(item.pinWins) || 0; group.techFallWins += Number(item.techFallWins) || 0; group.majorDecisions += Number(item.majorDecisionWins) || 0;
      group.events.add([item.eventName || 'Event', item.eventDate || item.year].join('|'));
      if (isPlacement(item.placement)) group.honors.push(item.placement);
      groups.set(key, group);
    });
    const rows = Array.from(groups.values()).sort((a, b) => b.wins - a.wins || (b.wins + b.losses) - (a.wins + a.losses) || a.wrestler.localeCompare(b.wrestler));
    if (!rows.length) {
      body.innerHTML = '<tr><td colspan="6" class="px-3 py-9 text-center text-slate-400">No coach-entered W–L rows match these filters yet. Publicly verified event results are listed separately below and are not treated as a complete record.</td></tr>';
      return;
    }
    body.innerHTML = rows.map((row) => {
      const highlights = Array.from(new Set(row.honors)).slice(0, 2).join(' • ') || '—';
      return '<tr class="hover:bg-slate-900/50"><td class="px-3 py-3"><div class="font-bold text-white">' + escapeHtml(row.wrestler) + '</div><div class="text-[10px] text-slate-500">' + escapeHtml(row.division) + ' • ' + escapeHtml(row.ageGroup || 'Age group not set') + ' • ' + escapeHtml(competitionPeriodLabel({ division: row.division, style: row.style, competitionPeriod: row.competitionPeriod })) + '</div><div class="text-[10px] text-slate-500">' + row.pinWins + ' pins • ' + row.techFallWins + ' TF • ' + row.majorDecisions + ' MD</div></td>' +
        '<td class="px-3 py-3 text-slate-300">' + escapeHtml(row.style) + '</td>' +
        '<td class="px-3 py-3 text-right font-bold tabular-nums text-white">' + row.wins + '–' + row.losses + '</td>' +
        '<td class="px-3 py-3 text-right tabular-nums text-emerald-300">' + percent(row.wins, row.losses) + '</td>' +
        '<td class="px-3 py-3 text-right tabular-nums text-slate-300">' + row.events.size + '</td>' +
        '<td class="px-3 py-3 text-[10px] text-amber-200">' + escapeHtml(highlights) + '</td></tr>';
    }).join('');
  }

  function renderAchievements(list, publicList) {
    const box = byId('os-achievement-list');
    if (!box) return;
    const cards = [];
    list.forEach((item) => {
      if (!isPlacement(item.placement)) return;
      cards.push({ name: item.wrestler, event: item.eventName, year: item.year, placement: item.placement, style: item.style, period: competitionPeriodLabel(item), source: item.eventUrl, kind: 'Coach-entered event result' });
    });
    publicList.forEach((item) => {
      if (!isPlacement(item.placement)) return;
      cards.push({ name: item.wrestler, event: item.event || item.title, year: item.year || '', placement: item.placement, style: item.style, source: item.url, kind: 'Public source report' });
    });
    cards.sort((a, b) => (Number(b.year) || 0) - (Number(a.year) || 0) || a.name.localeCompare(b.name));
    if (!cards.length) {
      box.innerHTML = '<div class="rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-xs text-slate-400">No placement or honor entries yet. Add a verified placing, medal, or All-American honor with the event result.</div>';
      return;
    }
    box.innerHTML = cards.slice(0, 24).map((card) =>
      '<div class="rounded-xl border border-amber-500/20 bg-slate-950/70 p-3"><div class="flex items-start justify-between gap-2"><div><div class="font-bold text-white">' + escapeHtml(card.name) + '</div><div class="text-[11px] text-slate-300">' + escapeHtml(card.placement) + '</div><div class="mt-1 text-[10px] text-slate-500">' + escapeHtml(card.event) + (card.year ? ' • ' + escapeHtml(card.year) : '') + (card.style ? ' • ' + escapeHtml(card.style) : '') + (card.period ? ' • ' + escapeHtml(card.period) : '') + '</div><div class="mt-1 text-[9px] uppercase tracking-wider text-slate-500">' + escapeHtml(card.kind) + '</div></div>' +
      (card.source ? '<a href="' + escapeHtml(card.source) + '" target="_blank" rel="noopener noreferrer" class="shrink-0 text-[10px] font-bold text-sky-300 hover:underline">Source ↗</a>' : '') + '</div></div>'
    ).join('');
  }

  function renderEventResults(list) {
    const box = byId('os-event-results');
    if (!box) return;
    const sorted = list.slice().sort((a, b) => String(b.eventDate || b.year || '').localeCompare(String(a.eventDate || a.year || '')) || String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    if (!sorted.length) {
      box.innerHTML = '<div class="col-span-full rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-xs text-slate-400">No coach-entered tournament ledger rows match these filters. Check the Verified Off-Season Results section for public event-source entries.</div>';
      return;
    }
    box.innerHTML = sorted.slice(0, 60).map((item) => {
      const r = recordOf(item); const url = validHttpUrl(item.eventUrl);
      return '<article class="rounded-xl border border-slate-800 bg-slate-950/70 p-4 space-y-2"><div class="flex items-start justify-between gap-2"><div><div class="font-bold text-white">' + escapeHtml(item.eventName) + '</div><div class="text-[10px] text-slate-500">' + escapeHtml(item.eventDate || item.year) + ' • ' + escapeHtml(item.division) + ' • ' + escapeHtml(competitionPeriodLabel(item)) + '</div></div><span class="rounded-lg bg-sky-500/10 px-2 py-1 text-[9px] font-bold uppercase text-sky-200">' + escapeHtml(item.style) + '</span></div><div class="flex flex-wrap items-baseline justify-between gap-2"><div class="font-display text-2xl font-bold text-white">' + r.wins + '–' + r.losses + '<span class="ml-2 text-[10px] font-normal text-slate-500">' + r.matches + ' matches</span></div><div class="text-right text-[10px] text-emerald-300">' + percent(r.wins, r.losses) + '</div></div><div class="flex flex-wrap gap-2 text-[10px] text-slate-400"><span>' + escapeHtml(item.wrestler) + '</span><span>• ' + escapeHtml(item.ageGroup || 'Age group n/a') + '</span>' + (item.weightClass ? '<span>• ' + escapeHtml(item.weightClass) + '</span>' : '') + '</div>' +
        '<div class="text-[10px] text-slate-500">Win details: ' + (Number(item.pinWins) || 0) + ' pins • ' + (Number(item.techFallWins) || 0) + ' tech falls • ' + (Number(item.majorDecisionWins) || 0) + ' major decisions</div>' +
        (item.placement ? '<div class="rounded-lg border border-amber-500/20 bg-amber-500/10 px-3 py-2 text-[11px] font-bold text-amber-200">Achievement: ' + escapeHtml(item.placement) + '</div>' : '') +
        (url ? '<a href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer" class="inline-block text-[10px] font-bold text-sky-300 hover:underline">Open event results ↗</a>' : '') + '</article>';
    }).join('');
  }

  function renderVerifiedPublicStats() {
    const panel = byId('os-public-stats');
    const f = getSelectedFilters();
    const compatible = f.period === 'off-season' &&
      (f.division === 'all' || f.division === 'Girls Co-Op') &&
      (f.style === 'all' || f.style === 'Freestyle') &&
      (f.year === 'all' || f.year === '2026');
    if (panel) panel.hidden = !compatible;
    const rows = filteredVerifiedResults();
    const totals = rows.reduce((acc, item) => {
      acc.wins += Number(item.documentedWins) || 0;
      acc.falls += Number(item.falls) || 0;
      acc.techFalls += Number(item.techFalls) || 0;
      acc.events.add(normalizeKey(item.eventName));
      acc.athletes.add(normalizeKey(item.wrestler));
      return acc;
    }, { wins: 0, falls: 0, techFalls: 0, events: new Set(), athletes: new Set() });
    const values = {
      'os-public-stat-wins': totals.wins.toLocaleString(),
      'os-public-stat-falls': totals.falls.toLocaleString(),
      'os-public-stat-tf': totals.techFalls.toLocaleString(),
      'os-public-stat-events': totals.events.size.toLocaleString()
    };
    Object.keys(values).forEach((id) => { const el = byId(id); if (el) el.textContent = values[id]; });
    const snapshotLabel = byId('os-public-snapshot-label');
    if (snapshotLabel) {
      const refreshed = verifiedSnapshot && verifiedSnapshot.retrievedAt ? new Date(verifiedSnapshot.retrievedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '';
      snapshotLabel.textContent = rows.length + ' verified event entries' + (refreshed ? ' • checked ' + refreshed : '');
    }
    const note = byId('os-public-stat-note');
    if (note) {
      if (rows.length) {
        note.textContent = totals.athletes.size + ' rostered athlete' + (totals.athletes.size === 1 ? '' : 's') + ' represented. These are publicly documented wins across ' + totals.events.size + ' events; they do not establish a complete season W–L record and are not mixed into coach-entered totals or girls’ in-season freestyle.';
      } else {
        note.textContent = 'No public source results match the current filters. These source records are kept separate from the coach-entered ledger and from girls’ in-season freestyle.';
      }
    }
  }

  function renderVerifiedResultCard(item) {
    const sourceUrl = validHttpUrl(item.sourceUrl);
    const secondaryUrl = validHttpUrl(item.secondarySourceUrl || item.eventInfoUrl);
    const methodBits = [];
    if (Number(item.falls)) methodBits.push(Number(item.falls) + ' falls');
    if (Number(item.techFalls)) methodBits.push(Number(item.techFalls) + ' technical fall' + (Number(item.techFalls) === 1 ? '' : 's'));
    const methods = methodBits.length ? '<div class="mt-2 text-[10px] font-bold text-emerald-200">Documented win methods: ' + methodBits.map(escapeHtml).join(' • ') + '</div>' : '';
    const links = (sourceUrl ? '<a href="' + escapeHtml(sourceUrl) + '" target="_blank" rel="noopener noreferrer" class="inline-block text-[10px] font-bold text-sky-300 hover:underline">Open source result ↗</a>' : '') +
      (secondaryUrl ? '<a href="' + escapeHtml(secondaryUrl) + '" target="_blank" rel="noopener noreferrer" class="ml-3 inline-block text-[10px] font-bold text-slate-300 hover:underline">' + (item.secondarySource ? escapeHtml(item.secondarySource) : 'Event details') + ' ↗</a>' : '');
    return '<article class="rounded-xl border border-sky-500/25 bg-slate-950/75 p-4 space-y-2">' +
      '<div class="flex flex-wrap items-center justify-between gap-2"><span class="text-[10px] font-bold uppercase tracking-wider text-sky-300">' + escapeHtml(item.source || 'Verified public source') + ' • ' + escapeHtml(item.dateLabel || item.date || item.year) + '</span><span class="rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-1 text-[9px] font-bold uppercase text-amber-200">Off-Season Freestyle</span></div>' +
      '<h3 class="font-bold text-white">' + escapeHtml(item.eventName) + '</h3>' +
      '<div class="text-[10px] text-slate-400">' + escapeHtml(item.wrestler) + ' • ' + escapeHtml(item.division) + ' • ' + escapeHtml(item.ageGroup || 'Age group n/a') + ' • ' + escapeHtml(item.weightClass || 'Weight n/a') + '</div>' +
      '<p class="text-xs leading-relaxed text-slate-200">' + escapeHtml(item.resultSummary) + '</p>' + methods +
      '<p class="text-[10px] leading-relaxed text-slate-500">' + escapeHtml(item.recordCaveat || 'Partial public result; not a complete event W–L record.') + '</p>' +
      '<div class="pt-1">' + links + '</div></article>';
  }

  function renderPublicReports() {
    const box = byId('os-public-results');
    const count = byId('os-public-count');
    if (!box) return;
    if (getSelectedFilters().period === 'in-season') {
      if (count) count.textContent = 'Off-season hidden';
      box.innerHTML = '<div class="empty-state col-span-full"><strong>Off-season source results are kept in their own category.</strong>These public freestyle results are not shown in the Girls In-Season Freestyle view and are never included in its record totals. Switch the competition category to Off-Season to review them.</div>';
      return;
    }
    const verified = filteredVerifiedResults().slice().sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    const reportHtml = reports.slice(0, 20).map((item) => {
      const recordLabel = item.record ? '<div class="mt-2 text-sm font-bold text-white">Reported record: ' + escapeHtml(item.record) + (item.recordScope === 'event' ? ' <span class="text-[10px] font-normal text-emerald-300">(event-specific)</span>' : ' <span class="text-[10px] font-normal text-amber-300">(reported, not added to totals)</span>') + '</div>' : '';
      const honorLabel = item.placement ? '<div class="mt-2 rounded-lg bg-amber-500/10 px-3 py-2 text-[11px] font-bold text-amber-200">' + escapeHtml(item.placement) + '</div>' : '';
      return '<article class="rounded-xl border border-slate-800 bg-slate-950/70 p-4"><div class="text-[10px] font-bold uppercase tracking-wider text-sky-300">' + escapeHtml(item.source || 'Public wrestling source') + ' • ' + escapeHtml(item.date || item.year || '') + '</div><h3 class="mt-1 font-bold text-white">' + escapeHtml(item.title || item.event || 'Off-season result report') + '</h3><div class="mt-1 text-[10px] text-slate-400">' + escapeHtml(item.wrestler) + (item.style ? ' • ' + escapeHtml(item.style) : '') + (item.ageGroup ? ' • ' + escapeHtml(item.ageGroup) : '') + '</div>' + recordLabel + honorLabel + '<a href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer" class="mt-3 inline-block text-[10px] font-bold text-sky-300 hover:underline">Open publisher report ↗</a></article>';
    });
    const cards = verified.map(renderVerifiedResultCard).concat(reportHtml);
    if (count) count.textContent = verified.length + ' verified events • ' + reports.length + ' reports';
    if (!cards.length) {
      box.innerHTML = '<div class="empty-state col-span-full"><strong>No public source results match these filters.</strong>The public snapshot contains only source-linked results that could be verified. Coaches can add complete event W–L records through Coach Setup.</div>';
      return;
    }
    box.innerHTML = cards.join('');
  }

  function renderCoachEntryList() {
    const box = byId('os-coach-entry-list');
    if (!box) return;
    const sorted = entries.slice().sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    if (!sorted.length) {
      box.innerHTML = '<div class="text-[11px] text-slate-500">No performance events have been entered yet.</div>';
      return;
    }
    box.innerHTML = sorted.slice(0, 40).map((item) => {
      const r = recordOf(item);
      return '<div class="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-950/70 p-2.5"><div class="min-w-0"><div class="text-[11px] font-bold text-white">' + escapeHtml(item.wrestler) + ' • ' + escapeHtml(item.eventName) + '</div><div class="text-[10px] text-slate-400">' + escapeHtml(item.year) + ' • ' + escapeHtml(item.style) + ' • ' + escapeHtml(competitionPeriodLabel(item)) + ' • ' + r.wins + '–' + r.losses + (item.placement ? ' • ' + escapeHtml(item.placement) : '') + '</div></div><button type="button" class="offseason-remove-entry rounded-lg border border-red-500/40 px-2.5 py-1.5 text-[10px] font-bold uppercase text-red-200 hover:bg-red-500/10" data-entry-id="' + escapeHtml(item.id) + '">Remove</button></div>';
    }).join('');
    box.querySelectorAll('.offseason-remove-entry').forEach((button) => button.addEventListener('click', () => removeOffseasonResult(button.dataset.entryId)));
  }

  function summarizeRecordRows(rows) {
    return rows.reduce((acc, item) => {
      const r = recordOf(item);
      acc.matches += r.matches; acc.wins += r.wins; acc.losses += r.losses;
      acc.events.add([normalizeKey(item.wrestler), item.year, item.eventDate, normalizeKey(item.eventName)].join('|'));
      if (isPlacement(item.placement)) acc.placements += 1;
      acc.athletes.add(normalizeKey(item.wrestler));
      return acc;
    }, { matches: 0, wins: 0, losses: 0, placements: 0, events: new Set(), athletes: new Set() });
  }

  function renderGirlsFreestyleSplitCards() {
    const girlsFs = entries.filter(isGirlsFreestyle);
    const inSeason = summarizeRecordRows(girlsFs.filter((item) => getCompetitionPeriod(item) === 'in-season'));
    const offSeason = summarizeRecordRows(girlsFs.filter((item) => getCompetitionPeriod(item) === 'off-season'));
    const publicOffSeason = verifiedResults.filter((item) => item.division === 'Girls Co-Op' && item.style === 'Freestyle' && item.competitionPeriod === 'off-season');
    const publicSummary = publicOffSeason.reduce((acc, item) => {
      acc.wins += Number(item.documentedWins) || 0;
      acc.events.add(normalizeKey(item.eventName));
      acc.athletes.add(normalizeKey(item.wrestler));
      return acc;
    }, { wins: 0, events: new Set(), athletes: new Set() });
    const paint = (prefix, stat, isOffSeason) => {
      const record = byId(prefix + '-record');
      const detail = byId(prefix + '-detail');
      if (record) record.textContent = stat.wins + '–' + stat.losses;
      if (detail) {
        let label = 'Coach ledger: ' + stat.matches + ' matches • ' + percent(stat.wins, stat.losses) + ' win rate • ' + stat.events.size + ' events • ' + stat.placements + ' placements • ' + stat.athletes.size + ' athletes';
        if (isOffSeason && publicSummary.wins) {
          label += ' • Public sources: ' + publicSummary.wins + ' documented wins across ' + publicSummary.events.size + ' events (' + publicSummary.athletes.size + ' athletes; not added to W–L)';
        }
        detail.textContent = label;
      }
    };
    paint('os-girls-inseason-fs', inSeason, false);
    paint('os-girls-offseason-fs', offSeason, true);
  }

  function renderDashboard() {
    const list = filteredEntries();
    const totals = list.reduce((acc, item) => {
      const r = recordOf(item); acc.matches += r.matches; acc.wins += r.wins; acc.losses += r.losses;
      acc.athletes.add(normalizeKey(item.wrestler) + '|' + item.division);
      acc.events.add([normalizeKey(item.wrestler), item.year, item.eventDate, item.style, item.ageGroup, normalizeKey(item.eventName)].join('|'));
      if (isPlacement(item.placement)) acc.honors += 1;
      if (isChampion(item.placement)) acc.championships += 1;
      if (isTopThree(item.placement)) acc.topThree += 1;
      acc.pins += Number(item.pinWins) || 0; acc.techFalls += Number(item.techFallWins) || 0;
      acc.majorDecisions += Number(item.majorDecisionWins) || 0;
      return acc;
    }, { matches: 0, wins: 0, losses: 0, honors: 0, championships: 0, topThree: 0, pins: 0, techFalls: 0, majorDecisions: 0, athletes: new Set(), events: new Set() });
    const values = {
      'os-stat-matches': totals.matches.toLocaleString(),
      'os-stat-record': totals.wins + '–' + totals.losses,
      'os-stat-winrate': percent(totals.wins, totals.losses),
      'os-stat-podiums': totals.honors.toLocaleString(),
      'os-stat-champions': totals.championships.toLocaleString(),
      'os-stat-top3': totals.topThree.toLocaleString(),
      'os-stat-athletes': totals.athletes.size.toLocaleString(),
      'os-stat-events': totals.events.size.toLocaleString(),
      'os-stat-pins': totals.pins.toLocaleString(),
      'os-stat-pinrate': totals.wins ? percent(totals.pins, Math.max(0, totals.wins - totals.pins)) : '—',
      'os-stat-tf': totals.techFalls.toLocaleString(),
      'os-stat-md': totals.majorDecisions.toLocaleString()
    };
    Object.keys(values).forEach((id) => { const el = byId(id); if (el) el.textContent = values[id]; });
    const isInSeasonFreestyle = getSelectedFilters().period === 'in-season';
    const categoryText = isInSeasonFreestyle ? 'Girls In-Season Freestyle' : 'Off-Season Results';
    const categoryLabel = byId('os-active-category-label');
    if (categoryLabel) categoryLabel.textContent = categoryText;
    const headerCategoryLabel = byId('os-active-category-header');
    if (headerCategoryLabel) headerCategoryLabel.textContent = categoryText;
    const leaderboardTitle = byId('os-leaderboard-title');
    if (leaderboardTitle) leaderboardTitle.textContent = isInSeasonFreestyle ? 'Girls In-Season Freestyle Leaderboard' : 'Off-Season Leaderboard';
    const eventTitle = byId('os-event-results-title');
    if (eventTitle) eventTitle.textContent = isInSeasonFreestyle ? 'Recent Girls In-Season Freestyle Results' : 'Recent Off-Season Competition Results';
    const recapLabel = byId('os-recap-button');
    if (recapLabel) recapLabel.textContent = isInSeasonFreestyle ? 'Copy girls in-season freestyle recap' : 'Copy off-season recap';
    renderGirlsFreestyleSplitCards();
    renderLeaderboard(list);
    renderAchievements(list, isInSeasonFreestyle ? [] : reports);
    renderStyleBreakdown(list);
    renderAgeBreakdown(list);
    renderYearBreakdown(list);
    renderEventResults(list);
    renderVerifiedPublicStats();
    renderPublicReports();
  }

  function updateCoachRosterOptions() {
    const list = byId('os-roster-options');
    if (!list) return;
    list.innerHTML = roster.map((person) => '<option value="' + escapeHtml(person.displayName) + '"></option>').join('');
  }

  async function populateOffSeasonRosterList() {
    const list = byId('os-roster-options');
    if (list && roster.length) { updateCoachRosterOptions(); return; }
    try {
      const response = await fetch('/data/wrestler-index.json', { cache: 'no-cache' });
      if (!response.ok) throw new Error('Roster index is unavailable');
      const payload = await response.json();
      roster = (Array.isArray(payload.wrestlers) ? payload.wrestlers : []).map((person) => ({
        sourceName: safeText(person.name),
        displayName: toDisplayName(person.name),
        division: person.division === 'girls' ? 'Girls Co-Op' : 'Boys Varsity/JV',
        slug: safeText(person.slug)
      })).filter((person) => person.displayName);
      updateCoachRosterOptions();
    } catch (_) { if (list) list.innerHTML = ''; }
  }

  function autoSetDivision() {
    const input = byId('os-entry-wrestler');
    const select = byId('os-entry-division');
    if (!input || !select) return;
    const key = normalizeKey(input.value);
    const found = roster.find((person) => normalizeKey(person.displayName) === key || normalizeKey(person.sourceName) === key);
    if (found) select.value = found.division;
    updateCompetitionPeriodControl();
  }

  function updateCompetitionPeriodControl() {
    const division = byId('os-entry-division');
    const style = byId('os-entry-style');
    const period = byId('os-entry-period');
    const note = byId('os-entry-period-note');
    if (!division || !style || !period) return;
    const girlsFreestyle = division.value === 'Girls Co-Op' && style.value === 'Freestyle';
    const inSeasonOption = Array.from(period.options).find((option) => option.value === 'in-season');
    if (inSeasonOption) inSeasonOption.disabled = !girlsFreestyle;
    if (!girlsFreestyle && period.value === 'in-season') period.value = 'off-season';
    if (note) note.textContent = girlsFreestyle
      ? 'Choose carefully: girls’ in-season freestyle and girls’ off-season freestyle are stored as separate records and never combined.'
      : 'In-season is available only for Girls Co-Op Freestyle. Other event-ledger entries remain in the off-season category; school-season folkstyle stays in the official season profiles.';
  }

  function deterministicEntryId(entry) {
    // Preserve v4.2 IDs for all Off-Season rows so re-entering an existing event
    // updates it instead of duplicating it. Only the new In-Season girls freestyle
    // category gets a distinct key namespace.
    const parts = [entry.wrestler, entry.division];
    if (entry.competitionPeriod === 'in-season') parts.push('girls-in-season-freestyle');
    parts.push(entry.year, entry.eventDate, entry.style, entry.ageGroup, entry.eventName);
    const key = parts.map(normalizeKey).join('|');
    let hash = 2166136261;
    for (let i = 0; i < key.length; i += 1) { hash ^= key.charCodeAt(i); hash = Math.imul(hash, 16777619); }
    return 'os_' + (hash >>> 0).toString(36);
  }

  async function submitOffseasonResult(event) {
    if (event && typeof event.preventDefault === 'function') event.preventDefault();
    const status = byId('os-entry-status');
    const submit = byId('os-entry-submit');
    const pin = (() => { try { return sessionStorage.getItem('scsd_coach_pin_v1') || ''; } catch (_) { return ''; } })();
    if (!pin) {
      if (status) status.textContent = 'Coach access is required. Unlock Coach Setup, then submit this result again.';
      if (typeof window.openCoachPinModal === 'function') window.openCoachPinModal();
      return;
    }
    const get = (id) => safeText(byId(id)?.value || '').trim();
    const matches = Number(get('os-entry-matches'));
    const wins = Number(get('os-entry-wins'));
    const year = Number(get('os-entry-year'));
    const pinWins = Number(get('os-entry-pins') || 0);
    const techFallWins = Number(get('os-entry-tf') || 0);
    const majorDecisionWins = Number(get('os-entry-md') || 0);
    const eventDate = get('os-entry-date');
    const competitionPeriod = get('os-entry-period') || 'off-season';
    const validCompetitionPeriod = competitionPeriod === 'off-season' || (competitionPeriod === 'in-season' && get('os-entry-division') === 'Girls Co-Op' && get('os-entry-style') === 'Freestyle');
    const winBreakdownValid = [pinWins, techFallWins, majorDecisionWins].every((n) => Number.isInteger(n) && n >= 0) && pinWins + techFallWins + majorDecisionWins <= wins;
    if (!get('os-entry-wrestler') || !get('os-entry-event') || !validCompetitionPeriod || !Number.isInteger(matches) || matches < 1 || matches > 100 || !Number.isInteger(wins) || wins < 0 || wins > matches || !Number.isInteger(year) || year < 1990 || year > new Date().getFullYear() + 1 || !winBreakdownValid) {
      if (status) status.textContent = 'Check the athlete, event, competition category, year, and W–L values. In-season results are permitted only for Girls Co-Op Freestyle. Win-type subtotals cannot exceed total wins.';
      return;
    }
    const entry = {
      wrestler: get('os-entry-wrestler'), division: get('os-entry-division'), competitionPeriod, year: String(year), eventDate, style: get('os-entry-style'),
      ageGroup: get('os-entry-age'), eventName: get('os-entry-event'), weightClass: get('os-entry-weight'),
      provider: get('os-entry-provider'), matches, wins, pinWins, techFallWins, majorDecisionWins, placement: get('os-entry-placement'), eventUrl: validHttpUrl(get('os-entry-url'))
    };
    entry.id = deterministicEntryId(entry);
    if (submit) { submit.disabled = true; submit.textContent = 'Saving…'; }
    if (status) status.textContent = 'Saving to the protected Cloud Vault…';
    try {
      const response = await fetch('/api/vault', {
        method: 'POST', cache: 'no-store',
        headers: { 'Content-Type': 'application/json', 'X-Coach-Pin': pin },
        body: JSON.stringify({ action: 'log_offseason_matches', entry })
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok || payload.ok !== true) throw new Error(payload.error || 'The server did not confirm the result was saved.');
      if (status) status.textContent = 'Saved to ' + competitionPeriodLabel(entry) + ': ' + entry.wrestler + ' • ' + wins + '–' + (matches - wins) + ' at ' + entry.eventName + '.';
      const form = byId('offseason-coach-form');
      if (form) {
        ['os-entry-event', 'os-entry-date', 'os-entry-matches', 'os-entry-wins', 'os-entry-pins', 'os-entry-tf', 'os-entry-md', 'os-entry-placement', 'os-entry-url'].forEach((id) => { const el = byId(id); if (el) el.value = (id === 'os-entry-pins' || id === 'os-entry-tf' || id === 'os-entry-md') ? '0' : ''; });
      }
      await loadDashboard(true);
      renderCoachEntryList();
    } catch (error) {
      if (status) status.textContent = 'Not saved: ' + safeText(error.message || error);
    } finally {
      if (submit) { submit.disabled = false; submit.textContent = 'Save Wrestling Result'; }
    }
  }

  async function removeOffseasonResult(id) {
    const pin = (() => { try { return sessionStorage.getItem('scsd_coach_pin_v1') || ''; } catch (_) { return ''; } })();
    if (!pin) { if (typeof window.openCoachPinModal === 'function') window.openCoachPinModal(); return; }
    if (!id || !window.confirm('Remove this off-season event record? The leaderboard totals will be recalculated.')) return;
    const status = byId('os-entry-status');
    try {
      const response = await fetch('/api/vault', {
        method: 'POST', cache: 'no-store', headers: { 'Content-Type': 'application/json', 'X-Coach-Pin': pin },
        body: JSON.stringify({ action: 'remove_offseason_match', id })
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok || payload.ok !== true) throw new Error(payload.error || 'The server did not confirm removal.');
      if (status) status.textContent = 'Event result removed. The matching category totals have been recalculated.';
      await loadDashboard(true);
      renderCoachEntryList();
    } catch (error) { if (status) status.textContent = 'Could not remove result: ' + safeText(error.message || error); }
  }

  async function loadDashboard(force) {
    if (loading) return;
    if (!force && lastLoadAt && Date.now() - lastLoadAt < 60 * 1000) { renderDashboard(); return; }
    loading = true;
    const status = byId('os-data-status');
    if (status) status.textContent = 'Refreshing records…';
    try {
      const [vaultResult, newsResult, verifiedResult] = await Promise.allSettled([
        fetch(VAULT_URL, { cache: 'no-store' }).then((res) => res.json().then((json) => ({ ok: res.ok && json.ok === true, json, status: res.status }))),
        fetch(NEWS_URL, { cache: 'no-cache' }).then((res) => { if (!res.ok) throw new Error('News feed unavailable'); return res.json(); }),
        fetch(VERIFIED_RESULTS_URL, { cache: 'no-cache' }).then((res) => { if (!res.ok) throw new Error('Verified off-season results snapshot unavailable'); return res.json(); })
      ]);
      if (vaultResult.status === 'fulfilled' && vaultResult.value.ok && Array.isArray(vaultResult.value.json.offSeasonMatches)) {
        entries = vaultResult.value.json.offSeasonMatches.map((item) => ({ ...item, competitionPeriod: getCompetitionPeriod(item) }));
        cacheEntries(entries);
        lastLoadError = '';
        if (status) status.textContent = 'Cloud ledger connected • ' + entries.length + ' event entries';
      } else {
        const cached = readCache();
        if (cached.length || entries.length === 0) entries = cached.map((item) => ({ ...item, competitionPeriod: getCompetitionPeriod(item) }));
        lastLoadError = vaultResult.status === 'fulfilled' ? safeText(vaultResult.value.json.error || 'Cloud ledger not connected') : 'Cloud ledger request failed';
        if (status) status.textContent = (cached.length ? 'Offline copy • ' + cached.length + ' entries' : 'Cloud ledger unavailable • Coach entries appear after Netlify Blobs is enabled');
      }
      if (newsResult.status === 'fulfilled') reports = flattenPublicReports(newsResult.value);
      if (verifiedResult.status === 'fulfilled' && verifiedResult.value && verifiedResult.value.ok === true && Array.isArray(verifiedResult.value.events)) {
        verifiedSnapshot = verifiedResult.value;
        verifiedResults = verifiedResult.value.events.filter((item) => item &&
          item.competitionPeriod === 'off-season' && item.style === 'Freestyle' && item.division === 'Girls Co-Op' &&
          Number.isInteger(Number(item.documentedWins)) && validHttpUrl(item.sourceUrl));
      } else {
        verifiedSnapshot = null;
        verifiedResults = [];
      }
      renderYearOptions();
      lastLoadAt = Date.now();
      renderDashboard();
      renderCoachEntryList();
      await populateOffSeasonRosterList();
    } catch (error) {
      lastLoadError = safeText(error.message || error);
      const cached = readCache(); if (cached.length) entries = cached.map((item) => ({ ...item, competitionPeriod: getCompetitionPeriod(item) }));
      if (status) status.textContent = cached.length ? 'Offline copy • ' + cached.length + ' entries' : 'Unable to load the off-season data feed';
      renderDashboard(); renderCoachEntryList();
    } finally { loading = false; }
  }

  async function generateRecap() {
    const list = filteredEntries();
    const totals = list.reduce((a, item) => { const r = recordOf(item); a.w += r.wins; a.l += r.losses; a.n += r.matches; a.athletes.add(item.wrestler); return a; }, { w: 0, l: 0, n: 0, athletes: new Set() });
    const f = getSelectedFilters();
    const text = [
      f.period === 'in-season' ? 'SCHENECTADY PATRIOTS — GIRLS IN-SEASON FREESTYLE RECAP' : 'SCHENECTADY PATRIOTS — OFF-SEASON WRESTLING RECAP',
      'Category: ' + (f.period === 'in-season' ? 'Girls In-Season Freestyle' : 'Off-Season') + ' • Filters: ' + [f.division, f.style, f.year].join(' • '),
      'Coach-entered record: ' + totals.w + '–' + totals.l + ' (' + totals.n + ' matches)',
      'Win rate: ' + percent(totals.w, totals.l),
      'Athletes with logged results: ' + totals.athletes.size,
      'Event entries: ' + list.length,
      'Placements / honors: ' + list.filter((x) => isPlacement(x.placement)).length,
      'Championship finishes: ' + list.filter((x) => isChampion(x.placement)).length,
      'Top-three finishes: ' + list.filter((x) => isTopThree(x.placement)).length,
      'Pins / tech falls / major decisions: ' + list.reduce((a, x) => a + (Number(x.pinWins) || 0), 0) + ' / ' + list.reduce((a, x) => a + (Number(x.techFallWins) || 0), 0) + ' / ' + list.reduce((a, x) => a + (Number(x.majorDecisionWins) || 0), 0),
      '', 'Publicly indexed report links are displayed separately and are not combined into the coach-entered record.'
    ].join('\n');
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(text);
      else { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }
      if (typeof window.showToast === 'function') window.showToast(f.period === 'in-season' ? 'Girls in-season freestyle recap copied.' : 'Off-season recap copied.');
    } catch (_) { if (typeof window.showToast === 'function') window.showToast('Could not copy the recap in this browser.'); }
  }

  function openCoachLog() {
    try { sessionStorage.setItem('scsd_coach_after_unlock_tab', '2'); } catch (_) {}
    if (typeof window.openCoachSetup === 'function') window.openCoachSetup();
    const pin = (() => { try { return sessionStorage.getItem('scsd_coach_pin_v1') || ''; } catch (_) { return ''; } })();
    if (pin && typeof window.switchCoachTab === 'function') {
      window.switchCoachTab(2);
      try { sessionStorage.removeItem('scsd_coach_after_unlock_tab'); } catch (_) {}
      renderCoachEntryList();
    }
  }

  window.loadOffseasonDashboard = (force) => loadDashboard(Boolean(force));
  window.renderOffseasonDashboard = renderDashboard;
  window.generateOffseasonRecap = generateRecap;
  window.openOffseasonCoachLog = openCoachLog;
  window.submitOffseasonResult = submitOffseasonResult;
  window.removeOffseasonResult = removeOffseasonResult;
  window.populateOffSeasonRosterList = populateOffSeasonRosterList;
  window.renderOffseasonCoachEntries = renderCoachEntryList;
  window.autoSetOffseasonDivision = autoSetDivision;
  window.updateOffseasonCompetitionPeriod = updateCompetitionPeriodControl;

  document.addEventListener('DOMContentLoaded', () => {
    populateOffSeasonRosterList();
    updateCompetitionPeriodControl();
    if (window.location.hash === '#offseason') loadDashboard(false);
    const entryBox = byId('os-coach-entry-list');
    if (entryBox) renderCoachEntryList();
  });
})();
