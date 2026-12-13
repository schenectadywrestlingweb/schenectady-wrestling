(function () {
    var state = { status: null, latest: null };
    function inSeason(d) { var m = d.getMonth() + 1, day = d.getDate(); return (m === 11 && day >= 15) || m === 12 || m === 1 || m === 2 || (m === 3 && day <= 10); }
    function fmt(d) { try { return d.toLocaleDateString([], { month: 'short', day: 'numeric' }); } catch (e) { return ''; } }
    var TONES = {
      ok:   ['border-emerald-500/30', 'bg-emerald-500/10', 'text-emerald-300'],
      warn: ['border-amber-500/40', 'bg-amber-500/10', 'text-amber-300'],
      idle: ['border-slate-700', 'bg-slate-900', 'text-slate-300']
    };
    var ALL = [].concat(TONES.ok, TONES.warn, TONES.idle);
    function paint(el, text, tone, title) {
      if (!el) return;
      ALL.forEach(function (c) { el.classList.remove(c); });
      TONES[tone].forEach(function (c) { el.classList.add(c); });
      el.textContent = text;
      if (title) el.title = title; else el.removeAttribute('title');
    }
    window.__renderCnyFreshness = function () {
      var st = state.status || {}, lt = state.latest || {};
      var stamp = st.verifiedAt || st.lastSuccess || lt.syncedAt;
      var when = stamp ? new Date(stamp) : null;
      var ageH = when && !isNaN(when) ? (Date.now() - when.getTime()) / 36e5 : null;
      var text, tone, title = '';
      if (!inSeason(new Date())) {
        text = 'Off-season • results post when the season starts'; tone = 'idle';
      } else if (ageH === null) {
        text = 'Seasonal results sync is scheduled'; tone = 'idle';
      } else if (ageH <= 30 && st.ok !== false) {
        text = 'Results verified ' + (ageH < 1 ? 'just now' : ageH < 20 ? 'today' : 'yesterday') + ' • ' + fmt(when); tone = 'ok';
      } else {
        text = 'Results as of ' + fmt(when) + ' • update pending'; tone = 'warn';
        title = st.message || 'The latest results from CNY Wrestling have not been pulled in yet.';
      }
      paint(document.getElementById('live-sync-status'), text, tone, title);
      paint(document.getElementById('sb-sync-meta'), text, tone, title);
      window.__scsdCnyStatus = { status: st, ageHours: ageH };
    };
    function load() {
      var bust = '?t=' + Math.floor(Date.now() / 3e5);
      Promise.all([
        fetch('/data/cny-status.json' + bust, { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }),
        fetch('/data/cny-latest.json' + bust, { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
      ]).then(function (res) { state.status = res[0]; state.latest = res[1]; window.__renderCnyFreshness(); });
    }
    if (location.protocol === 'https:' || location.protocol === 'http:') load(); else window.__renderCnyFreshness();
    document.addEventListener('visibilitychange', function () { if (!document.hidden) load(); });
  })();
