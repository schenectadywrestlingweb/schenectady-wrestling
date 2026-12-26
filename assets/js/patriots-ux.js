/* Navigation highlight, collapsible sections, and the photo gallery. */
(function () {
  var GROUPS = { scoreboard: 'scores', varsity: 'teams', girls: 'teams', coaches: 'teams', wrestler: 'teams', youth: 'youth', donate: 'support', supporters: 'support' };

  window.patriotsNavSync = function (tab, highlight) {
    var key = tab === 'home' ? 'home' : (GROUPS[highlight] || 'more');
    document.querySelectorAll('[data-nav]').forEach(function (b) { b.setAttribute('aria-current', b.dataset.nav === key ? 'page' : 'false'); });
    var sub = document.getElementById('team-subnav');
    if (!sub) return;
    sub.hidden = GROUPS[highlight] !== 'teams';
    sub.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-current', b.dataset.team === highlight ? 'page' : 'false'); });
  };

  var phone = window.matchMedia('(max-width: 767px)');
  var details = document.getElementById('new-here-details');
  if (details && phone.matches) details.open = false;
  var home = document.querySelector('[data-nav="home"][data-mtab]');
  if (home && !document.getElementById('tab-home').classList.contains('hidden')) home.setAttribute('aria-current', 'page');

  /* ---- Collapsible sections ---- */
  function toggleFor(card, button, open) {
    card.classList.toggle('pp-hidden', !open);
    button.setAttribute('aria-expanded', String(open));
  }
  function collapse(card) {
    if (!card || card.__ppButton) return;
    var titles = Array.prototype.map.call(card.querySelectorAll('h2'), function (h) { return h.textContent.replace(/\s+/g, ' ').replace(/\(\s+/g, '(').replace(/\s+\)/g, ')').trim(); });
    if (!titles.length) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'pp-toggle';
    b.textContent = titles.slice(0, 2).join(' · ') + (titles.length > 2 ? ' & more' : '');
    b.onclick = function () { toggleFor(card, b, card.classList.contains('pp-hidden')); };
    card.before(b);
    card.__ppButton = b;
    toggleFor(card, b, false);
  }
  // Search results and deep links scroll to elements; open whatever is hiding the target first.
  var scroll = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = function () {
    for (var el = this; el; el = el.parentElement) if (el.__ppButton) toggleFor(el, el.__ppButton, true);
    return scroll.apply(this, arguments);
  };

  function cards(tab) { var root = document.querySelector('#tab-' + tab + ' > div'); return root ? Array.prototype.slice.call(root.children) : []; }
  function collapseAllBut(tab, keep) {
    cards(tab).forEach(function (c, i) { if (i > 0 && !keep(c, i) && c.querySelector('h2') && !c.classList.contains('hidden')) collapse(c); });
  }
  collapseAllBut('scoreboard', function (c) { return c.id === 'season-calendar-panel' || c.id === 'scoreboard-feed'; });
  collapseAllBut('varsity', function (c, i) { return i === 1; });
  collapseAllBut('girls', function (c, i) { return i === 1; });
  collapseAllBut('youth', function (c) { return /Register Your Youth/.test(c.textContent) && /Practice Schedule/.test(c.textContent); });
  collapseAllBut('history', function (c, i) { return i === 1; });
  collapseAllBut('nutrition', function (c) { return c.tagName === 'ASIDE'; });
  collapseAllBut('strength', function (c) { return c.id === 'patriot-strength-lab'; });
  var homeBody = document.getElementById('home-body');
  if (homeBody) Array.prototype.slice.call(homeBody.children).forEach(function (c) {
    if (c.querySelector('h2') && !c.querySelector('#announcements-grid') && !/Schenectady Wrestling Program/.test(c.querySelector('h2').textContent)) collapse(c);
  });

  /* ---- Long lists: show the first few, then "Show all" ---- */
  function limit(id, max, label) {
    var list = document.getElementById(id);
    if (!list) return;
    var all = false;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'pp-toggle pp-more';
    list.after(b);
    function apply() {
      var items = Array.prototype.slice.call(list.children);
      items.forEach(function (el, i) { el.classList.toggle('pp-hidden', !all && i >= max); });
      b.hidden = items.length <= max;
      b.textContent = all ? 'Show fewer' : 'Show all ' + items.length + ' ' + label;
    }
    b.onclick = function () { all = !all; apply(); };
    new MutationObserver(apply).observe(list, { childList: true });
    apply();
  }
  limit('season-calendar-list', 4, 'events');
  limit('scoreboard-feed', 3, 'results');
  limit('announcements-grid', 2, 'announcements');

  /* ---- Photo gallery: reads data/gallery.json ---- */
  var grid = document.getElementById('media-gallery-grid');
  if (grid) fetch('/data/gallery.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (data) {
    var photos = (data && data.photos) || [];
    if (!photos.length) return;
    grid.querySelectorAll('.pp-empty').forEach(function (e) { e.remove(); });
    photos.forEach(function (p) {
      if (!p.file) return;
      var card = document.createElement('article');
      card.className = 'glass-card rounded-2xl overflow-hidden media-card';
      card.dataset.mediaCat = p.category || 'team';
      var img = document.createElement('img');
      img.src = '/photos/' + encodeURIComponent(p.file);
      img.alt = p.caption || 'Patriots wrestling photo';
      img.loading = 'lazy';
      img.className = 'aspect-video w-full object-cover';
      var text = document.createElement('p');
      text.className = 'p-4 text-sm text-slate-200';
      text.textContent = [p.date, p.caption].filter(Boolean).join(' • ');
      card.append(img, text);
      grid.append(card);
    });
  }).catch(function () {});
})();
