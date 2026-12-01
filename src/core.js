// Rdzeń: indeksy danych, stan (localStorage), pomocnicze.
var IMG_BASE = typeof IMG_BASE_OVERRIDE !== 'undefined' ? IMG_BASE_OVERRIDE : 'img/';
var GOAL = 30;
var SIERSC = [
  { id: 'all', n: 'Wszystkie' },
  { id: 'krotka', n: 'Krótkowłose' },
  { id: 'pol', n: 'Półdługowłose' },
  { id: 'dluga', n: 'Długowłose' },
  { id: 'inna', n: 'Bezwłose i kręcone' }
];

// --- indeksy ---
var RASA = {};
RASY.forEach(function (r, i) {
  r.i = i; RASA[r.id] = r;
  r.imgs = [r.id + '-1', r.id + '-2', r.id + '-3'].filter(function (k) { return LIC[k]; });
});
RASY.sort(function (a, b) { return a.n.replace(/^Kot /, '').localeCompare(b.n.replace(/^Kot /, ''), 'pl'); });
var FOTO = RASY.filter(function (r) { return r.imgs.length; });
var ART = {}; WIEDZA.forEach(function (a, i) { a.i = i; ART[a.id] = a; });

// --- stan ---
var S = (function () {
  var d = { xp: {}, ok: {}, fav: [], read: {}, theme: 'light', best: 0 };
  try { var s = JSON.parse(localStorage.getItem('koty_v1')); if (s) for (var k in s) d[k] = s[k]; } catch (e) {}
  return d;
})();
function save() { try { localStorage.setItem('koty_v1', JSON.stringify(S)); } catch (e) {} }
function dayKey(d) { return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
function today() { return dayKey(new Date()); }
function xpToday() { return S.xp[today()] || 0; }
function xpTotal() { var s = 0; for (var k in S.xp) s += S.xp[k]; return s; }
function addXP(n) { S.xp[today()] = xpToday() + n; save(); }
function streak() {
  var n = 0, d = new Date();
  if (!S.xp[today()]) d.setDate(d.getDate() - 1);
  while (S.xp[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
// rasa „rozpoznana”, gdy ostatnio odpowiedź była dobra
function mark(id, good) { if (!id) return; S.ok[id] = good ? Math.min(3, (S.ok[id] || 0) + 1) : 0; save(); }
function known(id) { return (S.ok[id] || 0) > 0; }
function knownCount() { return RASY.filter(function (r) { return known(r.id); }).length; }
function isFav(id) { return S.fav.indexOf(id) >= 0; }
function toggleFav(id) { var i = S.fav.indexOf(id); if (i >= 0) S.fav.splice(i, 1); else S.fav.push(id); save(); }

// --- pomocnicze ---
function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l'); }
function src(k) { return IMG_BASE + k + '.jpg'; }
function img(k, cls, extra) { return k ? '<img class="' + (cls || '') + '" src="' + src(k) + '" alt="" loading="lazy"' + (extra || '') + '>' : '<div class="noimg ' + (cls || '') + '">' + ic('cat') + '</div>'; }
function credit(k) {
  var m = LIC[k]; if (!m) return '';
  return 'Fot. ' + esc(m.au || 'Wikimedia Commons') + ' · ' + esc(m.lic) + ' · <a href="https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(m.f.replace(/ /g, '_')) + '" target="_blank" rel="noopener">Wikimedia Commons</a>';
}
function wikiLink(t, label) {
  return '<a class="src" href="https://pl.wikipedia.org/wiki/' + encodeURIComponent(t.replace(/ /g, '_')) + '" target="_blank" rel="noopener">' + ic('book') + (label || 'Wikipedia: ' + esc(t)) + '</a>';
}
function sierscName(id) { for (var i = 0; i < SIERSC.length; i++) if (SIERSC[i].id === id) return SIERSC[i].n; return ''; }
function shortName(r) { return r.n; }
function toast(t) {
  var el = document.createElement('div'); el.className = 'toast'; el.textContent = t; document.body.appendChild(el);
  setTimeout(function () { el.classList.add('on'); }, 10);
  setTimeout(function () { el.classList.remove('on'); setTimeout(function () { el.remove(); }, 300); }, 1800);
}
