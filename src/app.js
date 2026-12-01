// Router i start aplikacji.
var NAV = [['#/', 'home', 'Start'], ['#/rasy', 'grid', 'Rasy'], ['#/zgadnij', 'paw', 'Zgadnij'], ['#/quizy', 'quiz', 'Quizy'], ['#/czytaj', 'book', 'Czytelnia']];
function route() {
  var p = location.hash.replace(/^#\/?/, '').split('/');
  var name = p[0] || 'start', arg = p[1] ? decodeURIComponent(p[1]) : null;
  if (!V[name]) name = 'start';
  document.documentElement.dataset.theme = S.theme;
  $('#app').innerHTML = V[name](arg);
  if (V[name].after) V[name].after(arg);
  var sect = { start: '#/', rasy: '#/rasy', rasa: '#/rasy', zgadnij: '#/zgadnij', quizy: '#/quizy', quiz: '#/quizy', czytaj: '#/czytaj' }[name];
  $('#nav').innerHTML = NAV.map(function (n) { return '<a href="' + n[0] + '"' + (n[0] === sect ? ' class="on"' : '') + '>' + ic(n[1]) + n[2] + '</a>'; }).join('');
  var t = $('#theme'); if (t) t.onclick = function () { S.theme = S.theme === 'dark' ? 'light' : 'dark'; save(); route(); };
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
route();
