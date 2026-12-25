(function(){
  var cfg=window.PATRIOTS_BACKEND_CONFIG||{};
  if(!cfg.turnstileSiteKey)return;
  window.patriotsTurnstileCallback=function(token){var input=document.getElementById('yr-turnstile-token');if(input)input.value=token||'';};
  window.patriotsTurnstileExpired=function(){var input=document.getElementById('yr-turnstile-token');if(input)input.value='';};
  var widget=document.getElementById('yr-turnstile-widget');if(!widget)return;
  var script=document.createElement('script');script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';script.async=true;script.defer=true;
  script.onload=function(){if(window.turnstile)window.turnstile.render(widget,{sitekey:cfg.turnstileSiteKey,callback:window.patriotsTurnstileCallback,'expired-callback':window.patriotsTurnstileExpired});};document.head.appendChild(script);
})();
