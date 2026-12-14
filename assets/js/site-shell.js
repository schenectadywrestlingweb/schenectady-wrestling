(function () {
    // 1) Keep mobile quick-tab strip stable (no erratic scroll-hiding)
    document.body.classList.remove('qt-hidden');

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
