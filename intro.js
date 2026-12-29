(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var style = document.createElement('style');
  style.textContent = `
.bd-splash{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;cursor:pointer}
.bd-bg{position:absolute;inset:0;transition:opacity .8s;
  background:radial-gradient(circle at 18% 22%,rgba(244,81,30,.38),transparent 45%),
    radial-gradient(circle at 82% 78%,rgba(255,180,60,.34),transparent 45%),rgba(255,255,255,.28);
  -webkit-backdrop-filter:blur(24px) saturate(180%);backdrop-filter:blur(24px) saturate(180%)}
.bd-bg::after{content:"";position:absolute;left:50%;top:50%;width:min(94vw,900px);aspect-ratio:2.8;
  transform:translate(-50%,-50%);border-radius:clamp(24px,5vw,48px);border:1px solid rgba(255,255,255,.8);
  background:linear-gradient(135deg,rgba(255,255,255,.65),rgba(255,255,255,.25) 50%,rgba(255,255,255,.45));
  box-shadow:0 30px 80px rgba(31,26,23,.18),inset 0 1px 0 #fff}
.bd-splash .bd-logo{position:relative;width:min(84vw,760px);height:auto;transform-origin:0 0}
.bd-hero{position:absolute;inset:0;z-index:5;display:grid;place-items:center;border-radius:inherit;
  background:#1F1A17;transition:opacity .8s}
.bd-hero .bd-logo{width:80%;max-width:420px;height:auto}
.bd-hide{opacity:0;pointer-events:none}
.bd-logo text{font-family:'DM Sans',sans-serif;font-weight:700}
.bd-name{fill:#fff}
.bd-splash .bd-name{fill:#1F1A17;transition:fill .7s .2s}
.bd-splash .bd-bg.bd-hide ~ .bd-logo .bd-name{fill:#fff}
.bd-logo *{transform-box:fill-box;transform-origin:center}
.bd-play .bd-tile{animation:bd-pop .8s cubic-bezier(.3,1.6,.5,1) both}
.bd-play .bd-b{animation:bd-run .7s .6s ease-out both}
.bd-play .bd-line{animation:bd-run .5s .9s ease-out both}
.bd-play .bd-name{animation:bd-run .7s 1.3s ease-out both}
.bd-play .bd-bite{animation:bd-chomp .2s ease-out both}
@keyframes bd-pop{from{transform:scale(0) rotate(-25deg)}}
@keyframes bd-run{from{opacity:0;transform:translateX(-28px)}}
@keyframes bd-chomp{from{transform:scale(0)}}`;
  document.head.appendChild(style);

  var n = 0;
  function logo() {
    var id = 'bd-mask' + n++;
    return '<svg class="bd-logo bd-play" viewBox="-4 -6 252 76" role="img" aria-label="BiteDash">' +
      '<mask id="' + id + '"><rect width="64" height="64" fill="#fff"/>' +
      '<circle class="bd-bite" style="animation-delay:2.1s" cx="64" cy="4" r="9"/>' +
      '<circle class="bd-bite" style="animation-delay:2.4s" cx="54" cy="-1" r="7"/>' +
      '<circle class="bd-bite" style="animation-delay:2.7s" cx="65" cy="15" r="6"/></mask>' +
      '<g class="bd-tile"><rect width="64" height="64" rx="16" fill="#F4511E" mask="url(#' + id + ')"/></g>' +
      '<path class="bd-line" d="M11 24h12M7 32h16M13 40h10" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>' +
      '<text class="bd-b" x="27" y="49" font-size="48" fill="#fff">B</text>' +
      '<text class="bd-name" x="78" y="45" font-size="38">Bite<tspan fill="#F4511E">Dash</tspan></text></svg>';
  }

  var splash = document.createElement('div');
  splash.className = 'bd-splash';
  splash.innerHTML = '<div class="bd-bg"></div>' + logo();
  document.body.appendChild(splash);
  document.documentElement.style.overflow = 'hidden';

  var hero, done = false;
  var ready = new Promise(function (r) { document.addEventListener('DOMContentLoaded', r); });

  ready.then(function () {
    var art = document.querySelector('.hero-art');
    if (!art) return;
    var old = art.querySelector('.hero-intro');
    if (old) old.style.display = 'none';
    if (getComputedStyle(art).position === 'static') art.style.position = 'relative';
    hero = document.createElement('div');
    hero.className = 'bd-hero';
    art.appendChild(hero);

    var counter = document.getElementById('slideCounter');
    if (!counter) return;
    var busy = false, last = counter.textContent.trim(), changed = Date.now();
    function atEnd() {
      var p = counter.textContent.split('/');
      return +p[0] === +p[1];
    }
    function replay() {
      hero.innerHTML = logo();
      hero.classList.remove('bd-hide');
      setTimeout(function () {
        if (atEnd()) return replay();
        hero.classList.add('bd-hide');
        busy = false;
      }, 4000);
    }
    new MutationObserver(function () {
      var text = counter.textContent.trim();
      if (text === last) return;
      var gap = Math.min(Math.max(Date.now() - changed, 1000), 8000);
      last = text;
      changed = Date.now();
      if (!atEnd() || busy || !hero.classList.contains('bd-hide')) return;
      busy = true;
      setTimeout(replay, gap);
    }).observe(counter, { childList: true, characterData: true, subtree: true });
  });

  function transfer() {
    if (done) return;
    done = true;
    var big = splash.querySelector('.bd-logo'), small, target;
    if (hero) {
      hero.innerHTML = logo();
      small = hero.firstChild;
      small.classList.remove('bd-play');
      var r = small.getBoundingClientRect();
      if (r.width && r.top < innerHeight && r.bottom > 0) {
        target = r;
        small.style.visibility = 'hidden';
      }
    }
    splash.querySelector('.bd-bg').classList.add('bd-hide');
    var from = big.getBoundingClientRect();
    var end = target
      ? { transform: 'translate(' + (target.left - from.left) + 'px,' + (target.top - from.top) + 'px) scale(' + target.width / from.width + ')' }
      : { opacity: 0 };
    big.animate([{ transform: 'none', opacity: 1 }, end],
      { duration: 1000, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' }).onfinish = function () {
      document.documentElement.style.overflow = '';
      splash.remove();
      if (!hero) return;
      if (target) small.style.visibility = '';
      else small.classList.add('bd-play');
      setTimeout(function () { hero.classList.add('bd-hide'); }, 4000);
    };
  }

  var timer = setTimeout(function () { ready.then(transfer); }, 5000);
  splash.addEventListener('click', function () { clearTimeout(timer); ready.then(transfer); });
})();
