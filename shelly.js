/* Shelly · https://github.com/AlexMasmej/shelly · No dependencies */
(() => {
  'use strict';
  const script = document.currentScript;
  if (!script || !script.src) return;

  // One fixed visit for the whole site. A page refresh never resets the clock.
  const day = 86_400_000;
  const start = Date.parse(script.dataset.start);
  const end = start + day;
  if (!Number.isFinite(start) || Date.now() >= end) return;

  const id = 'shelly-guest-crab';
  let timer;
  let guest;

  function visit() {
    clearTimeout(timer);
    const now = Date.now();
    if (now >= end) {
      guest?.remove();
      document.removeEventListener('visibilitychange', visit);
      window.removeEventListener('pageshow', visit);
      return;
    }
    if (now < start) {
      guest?.remove();
      timer = setTimeout(visit, Math.min(start - now, day));
      return;
    }
    timer = setTimeout(visit, end - now);
    if (document.getElementById(id)) return;
    guest = makeGuest();
    document.body.append(guest);
  }

  function makeGuest() {
    const host = document.createElement('div');
    host.id = id;
    const edge = script.dataset.side === 'left' ? 'left' : 'right';
    Object.assign(host.style, {
      all: 'initial', display: 'block', position: 'fixed', zIndex: '1000',
      width: 'clamp(72px, 12vw, 116px)', aspectRatio: '1',
      bottom: 'calc(12px + env(safe-area-inset-bottom, 0px))',
      [edge]: 'calc(12px + env(safe-area-inset-' + edge + ', 0px))'
    });
    const root = host.attachShadow({ mode: 'open' });
    const link = document.createElement('a');
    link.href = 'https://github.com/AlexMasmej/shelly';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.title = 'Adopt Shelly for 24 hours (opens GitHub in a new tab)';
    Object.assign(link.style, { display: 'block', position: 'relative', borderRadius: '12%' });
    const crab = new Image(256, 256);
    crab.alt = 'Shelly, the internet hermit crab. Learn how to adopt her on GitHub.';
    crab.src = new URL('shelly-256.png', script.src).href;
    Object.assign(crab.style, { width: '100%', height: 'auto', display: 'block' });
    link.append(crab);
    root.append(link);

    // Keep the golden spiral unless a local favicon actually loads.
    const icons = Array.from(document.querySelectorAll('link[rel~="icon" i][href]'))
      .filter(el => !el.media || matchMedia(el.media).matches).reverse();
    const candidates = [script.dataset.icon, ...icons.map(el => el.href)];
    if (location.protocol !== 'file:') candidates.push('/favicon.ico');
    for (const candidate of candidates) {
      if (!candidate) continue;
      let url;
      try { url = new URL(candidate, document.baseURI); } catch { continue; }
      if (!(/^https?:$/.test(url.protocol) && url.origin === location.origin) &&
          !/^data:image\//i.test(url.href)) continue;
      const badge = new Image();
      badge.alt = '';
      badge.referrerPolicy = 'no-referrer';
      Object.assign(badge.style, {
        position: 'absolute', left: '69.53%', top: '50.78%',
        width: '37.5%', height: '37.5%', objectFit: 'contain',
        transform: 'translate(-50%, -50%)',
        boxSizing: 'border-box', padding: '6%', borderRadius: '50%', boxShadow: '0 0 0 2px #111035',
        backgroundColor: '#fffcf6'
      });
      badge.onload = () => link.append(badge);
      badge.src = url.href;
      break;
    }
    return host;
  }

  function ready() {
    if (document.getElementById(id)) return;
    document.addEventListener('visibilitychange', visit);
    window.addEventListener('pageshow', visit);
    visit();
  }
  if (document.body) ready();
  else document.addEventListener('DOMContentLoaded', ready, { once: true });
})();
