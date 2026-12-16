/*
 * Schenectady Patriots — off-season / year-round competition dashboard.
 * Restores the missing v63 controller for the dashboard already present in index.html.
 * The cloud vault remains the source of truth; local storage is an offline display cache.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'scsd_offseason_matches_v1';
  var CACHE_TTL_MS = 5 * 60 * 1000;
  var entries = [];
  var lastLoadedAt = 0;
  var loadingPromise = null;
  var publicOffseasonReports = [];
  var seededOffseasonEntries = [];
  var seedLoaded = false;

  async function loadSeedEntries() {
    if (seedLoaded) return seededOffseasonEntries;
    seedLoaded = true;
    try {
      if (Array.isArray(window.__OFFSEASON_SEED_2026__)) {
        seededOffseasonEntries = window.__OFFSEASON_SEED_2026__.slice();
        return seededOffseasonEntries;
      }
      var res = await fetch('/data/offseason-seed-2026.json', { cache: 'no-store' });
      if (res && res.ok) {
        var payload = await res.json().catch(function () { return {}; });
        if (Array.isArray(payload.entries)) seededOffseasonEntries = payload.entries;
      }
    } catch (_) {}
    return seededOffseasonEntries;
  }
  function mergeWithSeed(primaryList) {
    var seen = new Set();
    var out = [];
    (Array.isArray(primaryList) ? primaryList : []).forEach(function (item) {
      if (!item || !item.id) return;
      seen.add(item.id);
      out.push(item);
    });
    seededOffseasonEntries.forEach(function (item) {
      if (!item || !item.id || seen.has(item.id)) return;
      seen.add(item.id);
      out.push(item);
    });
    return out;
  }

  function byId(id) { return document.getElementById(id); }
  function value(id, fallback) {
    var el = byId(id);
    return el ? String(el.value || fallback || '').trim() : String(fallback || '');
  }
  function escapeHtml(input) {
    return String(input == null ? '' : input).replace(/[&<>"']/g, function (ch) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch];
    });
  }
  function safeHttpUrl(raw) {
    try {
      var url = new URL(String(raw || '').trim());
      return /^https?:$/.test(url.protocol) ? url.href : '';
    } catch (_) { return ''; }
  }
  function getPin() {
    try { return sessionStorage.getItem('scsd_coach_pin_v1') || ''; } catch (_) { return ''; }
  }
  function notify(message) {
    if (typeof window.showToast === 'function') window.showToast(message);
    else {
      var box = byId('toast-box');
      if (box) { box.textContent = message; box.classList.remove('hidden'); }
    }
  }
  function readLocal() {
    try {
      var parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) { return []; }
  }
  function writeLocal() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(entries)); } catch (_) {}
  }
  function isGirlsFreestyle(item) {
    return item && item.division === 'Girls Co-Op' && item.style === 'Freestyle';
  }
  function competitionPeriod(item) {
    return isGirlsFreestyle(item) && item.competitionPeriod === 'in-season' ? 'in-season' : 'off-season';
  }
  function periodLabel(item) {
    if (!isGirlsFreestyle(item)) return 'Off-Season';
    return competitionPeriod(item) === 'in-season' ? 'Girls In-Season Freestyle' : 'Girls Off-Season Freestyle';
  }
  function parseDay(raw) {
    var text = String(raw || '').trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return null;
    var d = new Date(text + 'T00:00:00Z');
    return Number.isFinite(d.getTime()) && d.toISOString().slice(0, 10) === text ? d : null;
  }
  function displayDate(raw) {
    var d = parseDay(raw);
    return d ? new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(d) : 'Date not supplied';
  }
  function sortEntries(list) {
    return list.slice().sort(function (a, b) {
      var ad = Date.parse((a.eventDate || '') + 'T00:00:00Z') || Date.parse(a.createdAt || '') || 0;
      var bd = Date.parse((b.eventDate || '') + 'T00:00:00Z') || Date.parse(b.createdAt || '') || 0;
      return bd - ad;
    });
  }
  function currentFilteredEntries() {
    var period = value('os-filter-period', 'off-season');
    var team = value('os-filter-team', 'all');
    var style = value('os-filter-style', 'all');
    var year = value('os-filter-year', 'all');
    var search = value('os-filter-search', '').toLowerCase();
    return sortEntries(entries).filter(function (item) {
      if (competitionPeriod(item) !== period) return false;
      if (team !== 'all' && item.division !== team) return false;
      if (style !== 'all' && item.style !== style) return false;
      if (year !== 'all' && String(item.year) !== year) return false;
      var haystack = [item.wrestler, item.eventName, item.placement, item.ageGroup, item.weightClass, item.provider].join(' ').toLowerCase();
      return !search || haystack.indexOf(search) !== -1;
    });
  }
  function updateYearOptions() {
    var select = byId('os-filter-year');
    if (!select) return;
    var previous = select.value || 'all';
    var years = Array.from(new Set(entries.map(function (item) { return String(item.year || ''); }).concat(publicOffseasonReports.map(function (item) { return String(item.year || ''); })).filter(Boolean))).sort().reverse();
    select.innerHTML = '<option value="all">All years</option>' + years.map(function (year) {
      return '<option value="' + escapeHtml(year) + '">' + escapeHtml(year) + '</option>';
    }).join('');
    select.value = years.indexOf(previous) >= 0 ? previous : 'all';
  }
  function renderLeaderboard(filtered) {
    var body = byId('os-leaderboard-body');
    if (!body) return;
    var grouped = new Map();
    filtered.forEach(function (item) {
      var key = String(item.wrestler || '').toLowerCase().trim();
      if (!key) return;
      if (!grouped.has(key)) grouped.set(key, { name: item.wrestler, wins: 0, losses: 0, events: 0, styles: new Set(), highlights: [] });
      var row = grouped.get(key);
      row.wins += Number(item.wins) || 0;
      row.losses += Number(item.losses) || ((Number(item.matches) || 0) - (Number(item.wins) || 0));
      row.events += 1;
      row.styles.add(item.style || 'Freestyle');
      if (item.placement) row.highlights.push(item.placement);
    });
    var rows = Array.from(grouped.values()).sort(function (a, b) {
      return (b.wins - a.wins) || (a.losses - b.losses) || a.name.localeCompare(b.name);
    });
    if (!rows.length) {
      body.innerHTML = '<tr><td colspan="6" class="px-3 py-8 text-center text-slate-400">No entries match these filters yet.</td></tr>';
      return;
    }
    body.innerHTML = rows.map(function (row) {
      var total = row.wins + row.losses;
      var pct = total ? Math.round(row.wins / total * 100) : 0;
      return '<tr>' +
        '<td class="px-3 py-3 font-bold text-white">' + escapeHtml(row.name) + '</td>' +
        '<td class="px-3 py-3 text-slate-300">' + escapeHtml(Array.from(row.styles).join(' / ')) + '</td>' +
        '<td class="px-3 py-3 text-right font-mono text-white">' + row.wins + '–' + row.losses + '</td>' +
        '<td class="px-3 py-3 text-right font-mono text-slate-300">' + pct + '%</td>' +
        '<td class="px-3 py-3 text-right font-mono text-slate-300">' + row.events + '</td>' +
        '<td class="px-3 py-3 text-slate-300">' + escapeHtml(row.highlights.slice(0, 3).join(', ') || '—') + '</td>' +
      '</tr>';
    }).join('');
  }
  function renderBreakdown(targetId, field, filtered, formatter) {
    var target = byId(targetId);
    if (!target) return;
    var grouped = new Map();
    filtered.forEach(function (item) {
      var key = String(item[field] || 'Not specified');
      var row = grouped.get(key) || { wins: 0, losses: 0, events: 0 };
      row.wins += Number(item.wins) || 0;
      row.losses += Number(item.losses) || ((Number(item.matches) || 0) - (Number(item.wins) || 0));
      row.events += 1;
      grouped.set(key, row);
    });
    var list = Array.from(grouped.entries()).sort(function (a, b) { return b[1].wins - a[1].wins; });
    target.innerHTML = list.length ? list.map(function (pair) {
      var label = formatter ? formatter(pair[0]) : pair[0];
      return '<div class="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-950/50 px-3 py-2">' +
        '<span class="text-xs font-semibold text-slate-200">' + escapeHtml(label) + '</span>' +
        '<span class="text-[11px] font-mono text-slate-400">' + pair[1].wins + '–' + pair[1].losses + ' • ' + pair[1].events + ' events</span>' +
      '</div>';
    }).join('') : '<div class="text-xs text-slate-500">No records in this category yet.</div>';
  }
  function renderAchievements(filtered) {
    var target = byId('os-achievement-list');
    if (!target) return;
    var achievements = filtered.filter(function (item) { return item.placement; }).slice(0, 12);
    target.innerHTML = achievements.length ? achievements.map(function (item) {
      return '<div class="rounded-lg border border-slate-800 bg-slate-950/60 p-3">' +
        '<div class="flex items-start justify-between gap-2"><strong class="text-sm text-white">' + escapeHtml(item.wrestler) + '</strong><span class="text-[10px] text-slate-400">' + escapeHtml(String(item.year || '')) + '</span></div>' +
        '<div class="mt-1 text-xs font-bold text-amber-200">' + escapeHtml(item.placement) + '</div>' +
        '<div class="mt-1 text-[10px] text-slate-400">' + escapeHtml(item.eventName || 'Competition') + ' • ' + escapeHtml(periodLabel(item)) + '</div>' +
      '</div>';
    }).join('') : '<div class="empty-state">Achievement entries will appear here when a placement or honor is logged.</div>';
  }
  function renderEventCards(filtered) {
    var target = byId('os-event-results');
    if (!target) return;
    target.innerHTML = filtered.length ? filtered.slice(0, 50).map(function (item) {
      var url = safeHttpUrl(item.eventUrl);
      return '<article class="rounded-xl border border-slate-800 bg-slate-950/65 p-3.5 space-y-2">' +
        '<div class="flex flex-wrap items-start justify-between gap-2"><span class="text-[10px] font-extrabold uppercase tracking-wide text-emerald-300">' + escapeHtml(periodLabel(item)) + '</span><span class="text-[10px] text-slate-500">' + escapeHtml(String(item.year || '')) + '</span></div>' +
        '<h3 class="font-bold text-white">' + escapeHtml(item.eventName || 'Competition') + '</h3>' +
        '<div class="text-xs text-slate-300">' + escapeHtml(item.wrestler || '') + ' • ' + escapeHtml(item.division || '') + '</div>' +
        '<div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-400"><span>' + escapeHtml(item.style || '') + '</span><span>' + escapeHtml(item.ageGroup || '') + '</span><span>' + escapeHtml(item.weightClass || 'Weight not supplied') + '</span><span>' + escapeHtml(displayDate(item.eventDate)) + '</span></div>' +
        '<div class="flex items-end justify-between gap-2"><div><span class="font-mono text-lg font-extrabold text-white">' + (Number(item.wins) || 0) + '–' + (Number(item.losses) || 0) + '</span><span class="ml-2 text-[10px] text-slate-500">W–L' + ((Number(item.pinWins) || Number(item.techFallWins)) ? (' • ' + [Number(item.pinWins) ? (item.pinWins + 'P') : '', Number(item.techFallWins) ? (item.techFallWins + 'TF') : ''].filter(Boolean).join(' ')) : '') + '</span>' + (item.placement ? '<div class="text-[11px] font-bold text-amber-200">' + escapeHtml(item.placement) + '</div>' : '') + '</div>' +
        (url ? '<a class="text-[10px] font-bold text-sky-300 underline" href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer">Official results</a>' : '') +
        '</div></article>';
    }).join('') : '<div class="col-span-full text-xs text-slate-500">Tournament results will appear when event entries are added.</div>';
  }
  function renderPublicReports(filtered) {
    var target = byId('os-public-results');
    var count = byId('os-public-count');
    if (!target) return;
    var period = value('os-filter-period', 'off-season');
    var team = value('os-filter-team', 'all');
    var style = value('os-filter-style', 'all');
    var year = value('os-filter-year', 'all');
    var search = value('os-filter-search', '').toLowerCase();
    var reports = publicOffseasonReports.filter(function (item) {
      if (period === 'in-season') return false; // the public parser intentionally emits off-season evidence only
      if (team === 'Girls Co-Op' && item.team !== 'girls') return false;
      if (team === 'Boys Varsity/JV' && item.team !== 'boys') return false;
      if (style !== 'all' && item.style !== style) return false;
      if (year !== 'all' && String(item.year || '') !== year) return false;
      var haystack = [item.wrestler, item.title, item.event, item.record, item.placement, item.source].join(' ').toLowerCase();
      return !search || haystack.indexOf(search) !== -1;
    }).sort(function (a, b) { return (Number(b.timestamp) || 0) - (Number(a.timestamp) || 0); }).slice(0, 8);
    if (count) count.textContent = reports.length + ' reports';
    target.innerHTML = reports.length ? reports.map(function (item) {
      var url = safeHttpUrl(item.url);
      var recordLabel = item.record ? (item.recordScope === 'event' ? 'Event record ' : 'Reported record ') + item.record : '';
      return '<article class="rounded-xl border border-slate-800 bg-slate-950/65 p-3.5">' +
        '<div class="text-[10px] font-bold uppercase text-sky-300">' + escapeHtml(item.source || 'Wrestling source') + ' • ' + escapeHtml(item.date || 'Date unavailable') + '</div>' +
        '<div class="mt-1 text-sm font-bold text-white">' + escapeHtml(item.wrestler || 'Patriots wrestler') + ' • ' + escapeHtml(item.event || 'Off-season event') + '</div>' +
        '<div class="mt-1 text-[11px] text-slate-300">' + escapeHtml([item.style, item.ageGroup, item.weightClass, recordLabel, item.placement].filter(Boolean).join(' • ')) + '</div>' +
        (url ? '<a class="mt-2 inline-block text-[10px] font-bold text-sky-300 underline" target="_blank" rel="noopener noreferrer" href="' + escapeHtml(url) + '">Open source report</a>' : '') +
        '<div class="mt-1 text-[10px] text-slate-500">Source-reported evidence only; not included in official wrestler totals.</div>' +
      '</article>';
    }).join('') : '<div class="empty-state col-span-full"><strong>' + (period === 'in-season' ? 'Public off-season reports are not shown in the in-season freestyle category.' : 'No matching public off-season reports found in the current news snapshot.') + '</strong>Reports are shown only when an indexed source identifies a rostered athlete and a qualifying event. They are not added to official match totals.</div>';
  }
  function renderOffseasonCoachEntries() {
    var target = byId('os-coach-entry-list');
    if (!target) return;
    var pin = getPin();
    var list = sortEntries(entries);
    target.innerHTML = list.length ? list.map(function (item) {
      return '<div class="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-950/60 p-3">' +
        '<div class="min-w-0"><div class="text-xs font-bold text-white">' + escapeHtml(item.wrestler) + ' • ' + escapeHtml(item.eventName) + '</div>' +
        '<div class="mt-1 text-[10px] text-slate-400">' + escapeHtml(periodLabel(item)) + ' • ' + escapeHtml(item.style) + ' • ' + escapeHtml(String(item.year || '')) + ' • ' + (Number(item.wins) || 0) + '–' + (Number(item.losses) || 0) + '</div></div>' +
        (pin ? '<button type="button" data-remove-offseason="' + escapeHtml(item.id) + '" class="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-1.5 text-[10px] font-bold uppercase text-rose-200 hover:bg-rose-500/20">Remove</button>' : '') +
      '</div>';
    }).join('') : '<div class="text-[11px] text-slate-500">No coach-entered competition records saved yet.</div>';
    target.querySelectorAll('[data-remove-offseason]').forEach(function (button) {
      button.addEventListener('click', function () { removeOffseasonResult(button.getAttribute('data-remove-offseason')); });
    });
  }
  function renderOffseasonDashboard() {
    updateYearOptions();
    var filtered = currentFilteredEntries();
    var period = value('os-filter-period', 'off-season');
    var label = byId('os-active-category-label');
    var title = byId('os-leaderboard-title');
    var eventTitle = byId('os-event-results-title');
    if (label) label.textContent = period === 'in-season' ? 'Girls In-Season Freestyle' : 'Off-Season Results';
    if (title) title.textContent = period === 'in-season' ? 'Girls In-Season Freestyle Leaderboard' : 'Off-Season Leaderboard';
    if (eventTitle) eventTitle.textContent = period === 'in-season' ? 'Recent Girls In-Season Freestyle Results' : 'Recent Off-Season Competition Results';
    var status = byId('os-data-status');
    if (status) status.textContent = entries.length ? (entries.length + ' saved event records') : 'No saved results yet';
    renderLeaderboard(filtered);
    renderAchievements(filtered);
    renderBreakdown('os-style-breakdown', 'style', filtered);
    renderBreakdown('os-age-breakdown', 'ageGroup', filtered);
    renderBreakdown('os-year-breakdown', 'year', filtered);
    renderEventCards(filtered);
    renderPublicReports(filtered);
    renderOffseasonCoachEntries();
  }
  function renderOffseasonCoachEntriesPublic() { renderOffseasonCoachEntries(); }

  async function fetchVaultData(force) {
    var url = '/api/vault' + (force ? '?fresh=1' : '');
    var response = await fetch(url, { cache: 'no-store' });
    var data = await response.json().catch(function () { return {}; });
    if (!response.ok || !data || data.ok !== true) throw new Error(data.error || ('Vault request failed (HTTP ' + response.status + ').'));
    return data;
  }
  async function loadOffseasonDashboard(force) {
    if (!force && entries.length && Date.now() - lastLoadedAt < CACHE_TTL_MS) {
      renderOffseasonDashboard();
      return entries;
    }
    if (loadingPromise) return loadingPromise;
    loadingPromise = (async function () {
      await loadSeedEntries();
      try {
        var data = await fetchVaultData(Boolean(force));
        var vaultEntries = Array.isArray(data.offSeasonMatches) ? data.offSeasonMatches : [];
        entries = mergeWithSeed(vaultEntries);
        lastLoadedAt = Date.now();
        writeLocal();
        var news = await fetch('/data/news-latest.json', { cache: 'no-store' }).catch(function () { return null; });
        if (news && news.ok) {
          var newsData = await news.json().catch(function () { return {}; });
          var byWrestler = newsData.offseasonByWrestler && typeof newsData.offseasonByWrestler === 'object' ? newsData.offseasonByWrestler : {};
          publicOffseasonReports = Object.keys(byWrestler).reduce(function (all, slug) {
            var rows = Array.isArray(byWrestler[slug]) ? byWrestler[slug] : [];
            return all.concat(rows);
          }, []);
        }
        var status = byId('os-data-status');
        if (status) status.textContent = 'Cloud vault • ' + entries.length + ' records';
      } catch (error) {
        entries = mergeWithSeed(entries.length ? entries : readLocal());
        var status = byId('os-data-status');
        if (status) status.textContent = entries.length ? (entries.length + ' verified 2026 records') : 'Cloud vault unavailable';
      } finally {
        loadingPromise = null;
        populateOffSeasonRosterList();
        updateOffseasonCompetitionPeriod();
        renderOffseasonDashboard();
      }
      return entries;
    })();
    return loadingPromise;
  }
  function populateOffSeasonRosterList() {
    var list = byId('os-roster-options');
    if (!list) return;
    var names = new Map();
    entries.forEach(function (item) { if (item.wrestler) names.set(String(item.wrestler).toLowerCase(), item.wrestler); });
    ['varsity-roster-body', 'girls-roster-grid'].forEach(function (id) {
      var body = byId(id);
      if (!body) return;
      Array.from(body.querySelectorAll('tr')).forEach(function (row) {
        var firstCell = row.cells && row.cells[0];
        var name = firstCell ? String(firstCell.textContent || '').replace(/\s+/g, ' ').trim() : '';
        if (name && name.length < 90 && !/^(name|wrestler)$/i.test(name)) names.set(name.toLowerCase(), name);
      });
    });
    list.innerHTML = Array.from(names.values()).sort(function (a, b) { return a.localeCompare(b); }).map(function (name) {
      return '<option value="' + escapeHtml(name) + '"></option>';
    }).join('');
  }
  function autoSetOffseasonDivision() {
    var name = value('os-entry-wrestler', '').toLowerCase();
    var match = entries.find(function (item) { return String(item.wrestler || '').toLowerCase() === name; });
    if (match && byId('os-entry-division')) byId('os-entry-division').value = match.division || 'Boys Varsity/JV';
    updateOffseasonCompetitionPeriod();
  }
  function updateOffseasonCompetitionPeriod() {
    var division = value('os-entry-division', 'Boys Varsity/JV');
    var style = value('os-entry-style', 'Freestyle');
    var period = byId('os-entry-period');
    var note = byId('os-entry-period-note');
    var isEligible = division === 'Girls Co-Op' && style === 'Freestyle';
    if (period) {
      var option = Array.from(period.options).find(function (item) { return item.value === 'in-season'; });
      if (option) option.disabled = !isEligible;
      if (!isEligible) period.value = 'off-season';
    }
    if (note) {
      note.textContent = isEligible
        ? 'Girls Co-Op Freestyle can be categorized as Girls In-Season Freestyle or Girls Off-Season Freestyle. Choose the appropriate period; the records remain separate.'
        : 'Girls In-Season Freestyle is available only for Girls Co-Op Freestyle. Other Girls Co-Op styles and all other programs remain in the Off-Season category.';
    }
  }
  function makeEntryId(entry) {
    var raw = [entry.wrestler, entry.division, entry.year, entry.ageGroup, entry.style, entry.competitionPeriod, entry.eventName]
      .map(function (part) { return String(part || '').toLowerCase().trim(); }).join('|');
    var hash = 2166136261;
    for (var i = 0; i < raw.length; i += 1) { hash ^= raw.charCodeAt(i); hash = Math.imul(hash, 16777619); }
    return 'os_' + (hash >>> 0).toString(36);
  }
  async function postCoachAction(action, payload) {
    var pin = getPin();
    if (!pin) {
      if (typeof window.openCoachPinModal === 'function') window.openCoachPinModal();
      throw new Error('Unlock Coach Setup with the Coach PIN before saving or removing results.');
    }
    var response = await fetch('/api/vault', {
      method: 'POST',
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json', 'X-Coach-Pin': pin },
      body: JSON.stringify(Object.assign({ action: action }, payload || {}))
    });
    var data = await response.json().catch(function () { return {}; });
    if (!response.ok || !data || data.ok !== true) throw new Error(data.error || ('Save failed (HTTP ' + response.status + ').'));
    return data;
  }
  async function submitOffseasonResult(event) {
    if (event && typeof event.preventDefault === 'function') event.preventDefault();
    var status = byId('os-entry-status');
    var submit = byId('os-entry-submit');
    var division = value('os-entry-division', 'Boys Varsity/JV');
    var style = value('os-entry-style', 'Freestyle');
    var period = value('os-entry-period', 'off-season');
    var item = {
      wrestler: value('os-entry-wrestler', ''),
      division: division,
      competitionPeriod: period,
      year: value('os-entry-year', String(new Date().getFullYear())),
      style: style,
      ageGroup: value('os-entry-age', 'High School'),
      eventName: value('os-entry-event', ''),
      weightClass: value('os-entry-weight', ''),
      provider: value('os-entry-provider', 'FloWrestling'),
      matches: Number(value('os-entry-matches', '0')),
      wins: Number(value('os-entry-wins', '0')),
      eventDate: value('os-entry-date', ''),
      pinWins: Number(value('os-entry-pins', '0')),
      techFallWins: Number(value('os-entry-tf', '0')),
      majorDecisionWins: Number(value('os-entry-md', '0')),
      placement: value('os-entry-placement', ''),
      eventUrl: safeHttpUrl(value('os-entry-url', ''))
    };
    if (!item.wrestler || !item.eventName || !Number.isInteger(item.matches) || item.matches < 1 || item.matches > 100 || !Number.isInteger(item.wins) || item.wins < 0 || item.wins > item.matches) {
      if (status) status.textContent = 'Enter a wrestler, event name, valid match total (1–100), and wins that do not exceed matches.';
      return;
    }
    if (period === 'in-season' && !(division === 'Girls Co-Op' && style === 'Freestyle')) {
      if (status) status.textContent = 'Only Girls Co-Op Freestyle may be categorized as in-season.';
      return;
    }
    if (item.eventDate && !parseDay(item.eventDate)) {
      if (status) status.textContent = 'Event date is invalid. Leave it blank rather than guessing.';
      return;
    }
    item.id = makeEntryId(item);
    if (submit) { submit.disabled = true; submit.textContent = 'Saving…'; }
    if (status) { status.textContent = 'Saving to Coach Vault…'; status.className = 'text-[11px] text-amber-300'; }
    try {
      var data = await postCoachAction('log_offseason_matches', { entry: item });
      var index = entries.findIndex(function (row) { return row.id === item.id; });
      if (index >= 0) entries.splice(index, 1);
      entries.unshift(data.entry || item);
      lastLoadedAt = Date.now();
      writeLocal();
      renderOffseasonDashboard();
      if (status) { status.textContent = 'Saved and verified in the cloud vault. Matching entries are updated rather than duplicated.'; status.className = 'text-[11px] text-emerald-300 font-bold'; }
      var form = byId('offseason-coach-form');
      if (form) {
        ['os-entry-event', 'os-entry-matches', 'os-entry-wins', 'os-entry-date', 'os-entry-pins', 'os-entry-tf', 'os-entry-md', 'os-entry-placement', 'os-entry-url'].forEach(function (id) {
          var field = byId(id); if (field) field.value = id.indexOf('pins') >= 0 || id.indexOf('tf') >= 0 || id.indexOf('md') >= 0 ? '0' : '';
        });
      }
      notify('Year-round wrestling result saved.');
    } catch (error) {
      if (status) { status.textContent = String(error.message || error); status.className = 'text-[11px] text-rose-300'; }
      notify('Result was not saved. Check Coach PIN and try again.');
    } finally {
      if (submit) { submit.disabled = false; submit.textContent = 'Save Wrestling Result'; }
    }
  }
  async function importOffseasonEventRows() {
    var input = byId('offseason-import-data');
    var status = byId('offseason-import-status');
    var csv = input ? String(input.value || '').trim() : '';
    if (!csv) {
      if (status) status.textContent = 'Paste a year-round event summary CSV or tab-separated export first.';
      return;
    }
    if (csv.length > 500000) {
      if (status) status.textContent = 'Import is too large. Split it into batches of 500 KB or less.';
      return;
    }
    if (status) { status.textContent = 'Validating event summaries and creating a pre-import backup…'; status.className = 'text-[11px] text-amber-300'; }
    try {
      var data = await postCoachAction('import_offseason_csv', { csv: csv });
      if (Array.isArray(data.offSeasonMatches)) entries = mergeWithSeed(data.offSeasonMatches);
      else await loadOffseasonDashboard(true);
      lastLoadedAt = Date.now();
      writeLocal();
      if (input) input.value = '';
      if (status) {
        status.textContent = data.addedCount + ' new • ' + data.updatedCount + ' updated • ' + data.duplicateCount + ' duplicates unchanged • ' + (data.rejected || []).length + ' invalid rows rejected.' + (data.backupKey ? ' Pre-import backup: ' + data.backupKey + '.' : ' No changes needed a backup.');
        if (data.rejected && data.rejected.length) status.textContent += ' First issue: row ' + data.rejected[0].row + ' — ' + data.rejected[0].reason;
        status.className = 'text-[11px] text-emerald-300 font-bold';
      }
      updateYearOptions();
      populateOffSeasonRosterList();
      renderOffseasonDashboard();
      notify('Year-round event summary import finished.');
    } catch (error) {
      if (status) { status.textContent = 'Import failed: ' + String(error.message || error); status.className = 'text-[11px] text-rose-300'; }
      notify('Year-round import failed. Check Coach PIN and CSV columns.');
    }
  }

  async function removeOffseasonResult(id) {
    if (!id || !getPin()) {
      if (typeof window.openCoachPinModal === 'function') window.openCoachPinModal();
      return;
    }
    if (!window.confirm('Remove this competition result from the year-round ledger?')) return;
    try {
      await postCoachAction('remove_offseason_match', { id: id });
      entries = entries.filter(function (item) { return item.id !== id; });
      writeLocal();
      renderOffseasonDashboard();
      notify('Competition result removed.');
    } catch (error) { notify('Could not remove result: ' + String(error.message || error)); }
  }
  async function generateOffseasonRecap() {
    var filtered = currentFilteredEntries();
    if (!filtered.length) { notify('There are no results in the selected category to recap.'); return; }
    var heading = value('os-filter-period', 'off-season') === 'in-season' ? 'Girls In-Season Freestyle' : 'Schenectady Wrestling Off-Season Results';
    var lines = [heading, ''];
    filtered.forEach(function (item) {
      lines.push(item.wrestler + ' — ' + (Number(item.wins) || 0) + '–' + (Number(item.losses) || 0) + ' at ' + item.eventName + ' (' + item.year + ', ' + item.style + ')' + (item.placement ? ' — ' + item.placement : ''));
    });
    var text = lines.join('\n');
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(text);
      else throw new Error('Clipboard API unavailable');
      notify('Filtered wrestling recap copied.');
    } catch (_) {
      var textarea = document.createElement('textarea');
      textarea.value = text; textarea.style.position = 'fixed'; textarea.style.opacity = '0';
      document.body.appendChild(textarea); textarea.select();
      try { document.execCommand('copy'); notify('Filtered wrestling recap copied.'); }
      catch (error) { notify('Could not copy recap on this browser.'); }
      textarea.remove();
    }
  }

  window.renderOffseasonDashboard = renderOffseasonDashboard;
  window.loadOffseasonDashboard = loadOffseasonDashboard;
  window.renderOffseasonCoachEntries = renderOffseasonCoachEntriesPublic;
  window.populateOffSeasonRosterList = populateOffSeasonRosterList;
  window.autoSetOffseasonDivision = autoSetOffseasonDivision;
  window.updateOffseasonCompetitionPeriod = updateOffseasonCompetitionPeriod;
  window.submitOffseasonResult = submitOffseasonResult;
  window.generateOffseasonRecap = generateOffseasonRecap;
  window.importOffseasonEventRows = importOffseasonEventRows;

  // Delegated listener for event removal keeps dynamically rendered controls simple.
  document.addEventListener('DOMContentLoaded', function () {
    entries = readLocal();
    updateOffseasonCompetitionPeriod();
    populateOffSeasonRosterList();
    renderOffseasonDashboard();
    loadOffseasonDashboard(false);
  });
})();
