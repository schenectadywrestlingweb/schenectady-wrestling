/* Sends public forms to Netlify Forms. Never reports success unless Netlify accepted the post. */
(function () {
  var COACH = 'languishc@schenectadyschools.org';
  var LABELS = { 'youth-registration': 'Youth registration', pledge: 'Pledge', volunteer: 'Volunteer offer', alumni: 'Alumni check-in', 'gear-donation': 'Gear donation' };

  function details(data) {
    return Object.keys(data || {}).filter(function (k) {
      return !/^(id|showContactPublic|turnstileToken|website|createdAt|submittedAt)$/.test(k) && data[k] !== '' && data[k] != null;
    }).map(function (k) { return k + ': ' + (Array.isArray(data[k]) ? data[k].join(', ') : data[k]); }).join('\n');
  }

  function notice(name, text) {
    var box = document.getElementById('form-fallback');
    if (!box) {
      box = document.createElement('div');
      box.id = 'form-fallback';
      box.setAttribute('role', 'alert');
      document.body.appendChild(box);
    }
    box.innerHTML = '<strong>Not sent yet.</strong><span>Online sending did not work. Please email it to the coach.</span><div><a></a><button type="button">Close</button></div>';
    var a = box.querySelector('a');
    a.textContent = 'Email the coach';
    a.href = 'mailto:' + COACH + '?subject=' + encodeURIComponent(LABELS[name]) + '&body=' + encodeURIComponent(text);
    box.querySelector('button').onclick = function () { box.remove(); };
  }

  window.patriotsSendForm = async function (name, data) {
    var text = details(data);
    var blueprint = document.querySelector('form[name="' + name + '"][data-blueprint]');
    // Netlify strips data-netlify at deploy time when form detection is on. If it is still here, nothing would be received.
    if (blueprint && !blueprint.hasAttribute('data-netlify')) {
      try {
        var res = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({ 'form-name': name, name: data.name || data.athlete || data.donorName || '', contact: data.contact || data.donorContact || '', details: text }).toString()
        });
        if (res.ok) { var old = document.getElementById('form-fallback'); if (old) old.remove(); return true; }
      } catch (_) {}
    }
    notice(name, text);
    return false;
  };
})();
