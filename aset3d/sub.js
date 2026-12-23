/* shared nav, footer and snow for the Dogge feature pages */
(function () {
  const D = window.DOGGE || {};
  const here = location.pathname.split('/').pop() || 'index.html';
  const L = [['catch.html', 'Catch the Dogge'], ['tracker.html', 'Flight tracker'], ['nice.html', 'Naughty or Nice']];
  const x = '<svg viewBox="0 0 24 24" fill="#fff"><path d="M18.9 2H22l-7.6 8.7L23 22h-6.8l-5.3-6.9L4.8 22H1.7l8.1-9.3L1 2h6.9l4.8 6.4L18.9 2Zm-1.2 18h1.9L6.4 3.9H4.4L17.7 20Z"/></svg>';
  const nav = document.createElement('nav');
  nav.innerHTML = '<a class="brand" href="./"><img src="aset/paw.svg" alt="">Dogge</a>' +
    '<div class="links">' + L.map(([h, t]) => `<a href="${h}"${h === here ? ' class="on"' : ''}>${t}</a>`).join('') + '</div>' +
    `<div class="right"><a class="xl" href="${D.X}" target="_blank" rel="noopener" aria-label="Dogge on X">${x}</a>` +
    `<a class="xl" href="${D.TG || 'https://t.me/DoggMasCoin'}" target="_blank" rel="noopener" aria-label="Dogge on Telegram"><svg viewBox="0 0 24 24" fill="#fff"><path d="M21.9 4.3 18.7 19.5c-.2 1.1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.3-5 9.2-8.3c.4-.4-.1-.6-.6-.2L6.1 13.2l-4.9-1.5c-1.1-.3-1.1-1.1.2-1.6l19.1-7.4c.9-.3 1.7.2 1.4 1.6Z"/></svg></a>` +
    '<a class="pill gold sm buy" href="./#token" aria-disabled="true">Buy</a></div>';
  document.body.prepend(nav);
  const f = document.createElement('footer');
  f.innerHTML = '<div class="wrap"><p>Dogge\'s Christmas is a meme coin made for fun. It is not affiliated with Dogecoin, SpaceX, NORAD or any company. Nothing here is investment advice: meme coins have no promised value and you can lose everything you put in. Dogge never asks you to connect a wallet, sign anything or share a seed phrase.</p>' +
    `<div class="fl"><a href="./">Home</a>${L.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}<a href="${D.X}" target="_blank" rel="noopener">@DoggMasCoin on X</a><a href="${D.TG || 'https://t.me/DoggMasCoin'}" target="_blank" rel="noopener">Telegram</a></div></div>`;
  document.body.append(f);
  if (D.BUY_URL) document.querySelectorAll('.buy').forEach(b => { b.href = D.BUY_URL; b.target = '_blank'; b.rel = 'noopener'; b.removeAttribute('aria-disabled') });

  // light snowfall
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('canvas'); c.className = 'snow'; document.body.prepend(c);
  const g = c.getContext('2d'); let W, H, F = [];
  const fit = () => { W = c.width = innerWidth; H = c.height = innerHeight; F = Array.from({ length: Math.min(90, W / 14) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2 + .6, v: Math.random() * .5 + .25 })) };
  fit(); addEventListener('resize', fit);
  (function tick() { g.clearRect(0, 0, W, H); g.fillStyle = '#ffffffaa'; for (const p of F) { p.y += p.v; p.x += Math.sin(p.y / 40) * .3; if (p.y > H) { p.y = -4; p.x = Math.random() * W } g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill() } requestAnimationFrame(tick) })();
})();

/* share helper: opens the X composer with text the visitor can edit */
window.shareX = function (text) {
  open('https://x.com/intent/post?text=' + encodeURIComponent(text), '_blank', 'noopener');
};
