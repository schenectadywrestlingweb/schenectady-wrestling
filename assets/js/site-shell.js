(function () {
    // 1) Hide the quick-tab strip when scrolling down, show on scroll up (phones only)
    var lastY = window.scrollY, ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY, d = y - lastY;
        if (window.innerWidth < 1024) {
          if (y > 160 && d > 6) document.body.classList.add('qt-hidden');
          else if (d < -6 || y < 80) document.body.classList.remove('qt-hidden');
        }
        lastY = y; ticking = false;
      });
    }, { passive: true });

    // 2) Goal bar at $0 reads as a launch, not a failure
    function kickoff() {
      var raised = document.getElementById('campaign-raised'), pct = document.getElementById('campaign-pct');
      if (!raised || !pct) return;
      var zero = /^\$?0$/.test(raised.textContent.replace(/[,\s]/g, ''));
      var note = document.getElementById('campaign-kickoff');
      if (zero) {
        pct.textContent = 'Kickoff';
        if (!note) {
          note = document.createElement('p');
          note.id = 'campaign-kickoff';
          note.className = 'text-xs text-amber-200';
          note.textContent = 'Be the first Patriot to put us on the board — every gift, big or small, starts the climb.';
          (document.getElementById('campaign-goal-card') || pct.closest('.glass-card')).appendChild(note);
        }
      } else if (note) { note.remove(); }
    }
    var goalCard = document.getElementById('campaign-raised');
    if (goalCard && window.MutationObserver) new MutationObserver(kickoff).observe(goalCard, { childList: true, characterData: true, subtree: true });
    kickoff();
  })();
/* pw-desktop-drawer-sync */
window.addEventListener('resize', function () { if (window.innerWidth >= 768 && typeof window.toggleMobileMenu === 'function') window.toggleMobileMenu(false); });
