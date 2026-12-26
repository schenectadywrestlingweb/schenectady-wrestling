(async function () {
  var cfg = window.PATRIOTS_BACKEND_CONFIG || {};
  var baseUrl = String(cfg.url || '').trim().replace(/\/+$/, '');
  var pubKey = String(cfg.publishableKey || '').trim();
  if (!baseUrl || !pubKey) {
    console.info('Patriots cloud gallery awaits Supabase configuration.');
    return;
  }
  var grid = document.getElementById('media-gallery-grid');
  if (!grid) return;
  try {
    var endpoint = baseUrl + '/rest/v1/photo_assets?select=id,caption,category,public_url,storage_bucket,storage_path,created_at&status=eq.approved&order=created_at.desc&limit=60';
    var res = await fetch(endpoint, {
      headers: {
        apikey: pubKey,
        Authorization: 'Bearer ' + pubKey,
        Accept: 'application/json'
      }
    });
    if (!res.ok) return;
    var data = await res.json();
    if (!Array.isArray(data) || !data.length) return;
    grid.replaceChildren();
    for (var i = 0; i < data.length; i++) {
      var photo = data[i];
      var url = photo.public_url || (photo.storage_bucket === 'patriots-gallery' && photo.storage_path
        ? (baseUrl + '/storage/v1/object/public/patriots-gallery/' + encodeURI(String(photo.storage_path).replace(/^\/+/, '')))
        : '');
      if (!url) continue;
      var article = document.createElement('article');
      article.className = 'glass-card rounded-2xl overflow-hidden border-t-4 border-t-violet-500 media-card';
      article.dataset.mediaCat = photo.category || 'team';
      var img = document.createElement('img');
      img.src = url;
      img.alt = photo.caption || 'Schenectady Patriots team photograph';
      img.loading = 'lazy';
      img.className = 'aspect-video w-full object-cover bg-slate-900';
      var body = document.createElement('div');
      body.className = 'p-4 space-y-1';
      var date = document.createElement('div');
      date.className = 'text-[10px] font-extrabold uppercase tracking-widest text-violet-300';
      date.textContent = photo.created_at ? new Date(photo.created_at).toLocaleDateString() : 'Team photo';
      var title = document.createElement('h3');
      title.className = 'font-display text-lg font-bold uppercase text-white';
      title.textContent = photo.caption || 'Patriots Wrestling';
      body.append(date, title);
      article.append(img, body);
      grid.append(article);
    }
    if (!grid.children.length) {
      grid.innerHTML = '<p class="text-sm text-slate-400">No approved photos have been published yet.</p>';
    }
  } catch (err) {
    console.warn('Patriots cloud gallery load skipped:', err && err.message ? err.message : err);
  }
})();
