// Widoki: start, atlas ras, karta rasy, zgadywanie, quizy, czytelnia.
var V = {};
function topbar(title, back) {
  return '<header class="top">' + (back ? '<a class="sq" href="' + back + '" aria-label="Wstecz">' + ic('back') + '</a>' : '<a class="brand" href="#/">' + ic('cat') + 'Koty</a>') +
    (title ? '<h1 style="flex:1;font-size:22px">' + title + '</h1>' : '<span style="flex:1"></span>') +
    '<button class="sq" id="theme" aria-label="Motyw">' + ic(S.theme === 'dark' ? 'sun' : 'moon') + '</button></header>';
}

// ---------- START ----------
V.start = function () {
  var hero = RASA['maine-coon'] || FOTO[0], hk = hero.imgs[0];
  var f = pick(CIEKAWOSTKI);
  var pct = Math.min(100, Math.round(100 * xpToday() / GOAL));
  return topbar() +
    '<section class="hero">' + img(hk) + '<span class="cap">' + esc(hero.n) + '</span><div class="in"><h2>Poznaj koty i ich rasy</h2>' +
    '<p>' + RASY.length + ' ras ze zdjęciami i opisami, zgadywanie, quizy i czytelnia – wszystko na podstawie polskiej Wikipedii.</p>' +
    '<a class="btn primary" href="#/zgadnij">' + ic('paw') + 'Zgadnij rasę</a></div></section>' +
    '<div class="stats"><div class="stat"><b>' + xpToday() + '/' + GOAL + '</b><span>XP dzisiaj</span><div class="bar"><i style="width:' + pct + '%"></i></div></div>' +
    '<div class="stat"><b>' + knownCount() + '/' + RASY.length + '</b><span>rozpoznane rasy</span><div class="bar"><i style="width:' + Math.round(100 * knownCount() / RASY.length) + '%"></i></div></div>' +
    '<div class="stat"><b>' + streak() + '</b><span>' + (streak() === 1 ? 'dzień' : 'dni') + ' z rzędu</span></div></div>' +
    '<div class="tiles">' +
    tile('#/rasy', 'grid', 'Atlas ras', 'Zdjęcia, pochodzenie, wygląd, charakter i ciekawostki.') +
    tile('#/zgadnij', 'paw', 'Zgadnij rasę', 'Zdjęcie kota i cztery odpowiedzi. Ciekawostka po odgadnięciu.') +
    tile('#/quizy', 'quiz', 'Quizy', QZ_TYPES.length + ' rodzajów pytań: rasy, kraje, wiedza, prawda/fałsz.') +
    tile('#/czytaj', 'book', 'Czytelnia', WIEDZA.length + ' artykułów o kotach do poczytania.') + '</div>' +
    '<div class="fact">' + ic('star') + '<div><b>Czy wiesz, że…</b> ' + esc(f.t) + (f.art && ART[f.art] ? ' <a class="src" href="#/czytaj/' + f.art + '">Czytaj więcej</a>' : '') + '</div></div>' +
    '<div class="sec-h"><h2>Rasy do poznania</h2><a href="#/rasy">Wszystkie →</a></div>' +
    '<div class="grid">' + shuffle(FOTO).slice(0, 4).map(bcard).join('') + '</div>' +
    '<p class="foot">Teksty: na podstawie artykułów polskiej Wikipedii (CC BY-SA 4.0). Zdjęcia: Wikimedia Commons – autorzy i licencje przy każdym zdjęciu.</p>';
};
function tile(h, i, t, d) { return '<a class="tile" href="' + h + '">' + ic(i) + '<h3>' + t + '</h3><p>' + d + '</p></a>'; }
function bcard(r) {
  return '<a class="bcard" href="#/rasa/' + r.id + '"><div class="ph">' + img(r.imgs[0]) + (known(r.id) ? '<span class="badge" title="Rozpoznana">' + ic('check') + '</span>' : '') + '</div>' +
    '<div class="tx"><h3>' + esc(r.n) + '</h3><div class="k">' + esc(r.kraj) + '</div></div></a>';
}

// ---------- ATLAS ----------
var atlasF = { s: 'all', q: '' };
V.rasy = function () {
  return topbar('Atlas ras') +
    '<p class="lead">Wszystkie rasy opisane w polskiej Wikipedii. Wybierz kota, by zobaczyć jego kartę.</p>' +
    '<div class="searchrow"><label class="search">' + ic('search') + '<input id="q" type="search" placeholder="Szukaj rasy lub kraju…" value="' + esc(atlasF.q) + '"></label></div>' +
    '<div class="pills">' + SIERSC.map(function (s) { return '<button class="pill' + (atlasF.s === s.id ? ' on' : '') + '" data-s="' + s.id + '">' + s.n + '</button>'; }).join('') +
    '<button class="pill' + (atlasF.s === 'fav' ? ' on' : '') + '" data-s="fav">♥ Ulubione</button></div>' +
    '<div class="count" id="cnt"></div><div class="grid" id="list"></div>';
};
V.rasy.after = function () {
  function draw() {
    var q = norm(atlasF.q);
    var l = RASY.filter(function (r) {
      if (atlasF.s === 'fav') { if (!isFav(r.id)) return false; } else if (atlasF.s !== 'all' && r.s !== atlasF.s) return false;
      return !q || norm(r.n + ' ' + r.en + ' ' + r.kraj).indexOf(q) >= 0;
    });
    $('#list').innerHTML = l.map(bcard).join('') || '<p class="muted">Brak ras dla tych ustawień.</p>';
    $('#cnt').textContent = l.length + ' ' + (l.length === 1 ? 'rasa' : l.length % 10 >= 2 && l.length % 10 <= 4 && (l.length % 100 < 10 || l.length % 100 > 20) ? 'rasy' : 'ras');
  }
  $('#q').oninput = function () { atlasF.q = this.value; draw(); };
  $$('.pill').forEach(function (b) { b.onclick = function () { atlasF.s = b.dataset.s; $$('.pill').forEach(function (x) { x.classList.toggle('on', x === b); }); draw(); }; });
  draw();
};

// ---------- KARTA RASY ----------
V.rasa = function (id) {
  var r = RASA[id]; if (!r) return V.rasy();
  var list = RASY, i = list.indexOf(r), prev = list[(i - 1 + list.length) % list.length], next = list[(i + 1) % list.length];
  return topbar('', '#/rasy') +
    '<div class="breed"><div class="gal"><div class="main">' + img(r.imgs[0], '', ' id="mainimg"') + '</div>' +
    (r.imgs.length > 1 ? '<div class="thumbs">' + r.imgs.map(function (k, n) { return '<button data-k="' + k + '"' + (n ? '' : ' class="on"') + '>' + img(k) + '</button>'; }).join('') + '</div>' : '') +
    '<div class="credit" id="credit">' + credit(r.imgs[0]) + '</div></div>' +
    '<div><h1>' + esc(r.n) + '</h1><div class="en">' + esc(r.en) + (r.fife ? ' · kod FIFe: ' + esc(r.fife) : '') + '</div>' +
    '<dl class="facts"><div><dt>Pochodzenie</dt><dd>' + esc(r.kraj) + '</dd></div><div><dt>Sierść</dt><dd>' + esc(sierscName(r.s)) + '</dd></div>' +
    (r.waga ? '<div><dt>Masa ciała</dt><dd>' + esc(r.waga) + '</dd></div>' : '') + (r.od ? '<div><dt>Początki rasy</dt><dd>' + esc(r.od) + '</dd></div>' : '') + '</dl>' +
    '<div class="box"><p>' + esc(r.opis) + '</p></div>' +
    (r.cechy && r.cechy.length ? '<div class="box"><h3>' + ic('eye') + 'Po czym ją poznać</h3><ul>' + r.cechy.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div>' : '') +
    (r.char ? '<div class="box"><h3>' + ic('heart') + 'Charakter</h3><p>' + esc(r.char) + '</p></div>' : '') +
    (r.ciek && r.ciek.length ? '<div class="box idea"><h3>' + ic('star') + 'Ciekawostki</h3><ul>' + r.ciek.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div>' : '') +
    '<p>' + wikiLink(r.wiki, 'Źródło: Wikipedia – ' + esc(r.wiki)) + '</p>' +
    '<div class="nav2"><button class="btn" id="fav">' + ic('heart') + (isFav(r.id) ? 'W ulubionych' : 'Do ulubionych') + '</button><a class="btn primary" href="#/zgadnij">' + ic('paw') + 'Ćwicz rozpoznawanie</a></div>' +
    '<div class="nav2"><a class="btn" href="#/rasa/' + prev.id + '">' + ic('back') + esc(prev.n) + '</a><a class="btn" href="#/rasa/' + next.id + '">' + esc(next.n) + ic('next') + '</a></div>' +
    '</div></div>';
};
V.rasa.after = function (id) {
  $$('.thumbs button').forEach(function (b) {
    b.onclick = function () { $('#mainimg').src = src(b.dataset.k); $('#credit').innerHTML = credit(b.dataset.k); $$('.thumbs button').forEach(function (x) { x.classList.toggle('on', x === b); }); };
  });
  $('#fav').onclick = function () { toggleFav(id); this.innerHTML = ic('heart') + (isFav(id) ? 'W ulubionych' : 'Do ulubionych'); };
};

// ---------- PYTANIE (wspólne dla zgadywania i quizów) ----------
function questionHTML(q) {
  var h = '<div class="qtitle">' + esc(q.title) + '</div><div class="qprompt">' + q.prompt + '</div>';
  if (q.foto) h += '<div class="qimg' + (q.crop ? ' crop' : '') + '">' + img(q.foto, '', q.crop ? ' style="transform-origin:' + q.crop.x + '% ' + q.crop.y + '%;transform:scale(' + q.crop.z + ')"' : '') + '</div>';
  if (q.kind === 'choice') h += '<div class="opts' + (q.opts.every(function (o) { return o.l.length < 28; }) ? ' g2' : '') + (q.small ? ' small' : '') + '">' + q.opts.map(function (o, i) { return '<button class="opt" data-i="' + i + '"><span class="l">' + 'ABCD'[i] + '</span>' + esc(o.l) + '</button>'; }).join('') + '</div>';
  if (q.kind === 'tf') h += '<div class="tf"><button class="opt" data-v="1">Prawda</button><button class="opt" data-v="0">Fałsz</button></div>';
  if (q.kind === 'pairs') {
    var names = shuffle(q.items);
    h += '<div class="pairs"><div class="col">' + q.items.map(function (r, i) { return '<button class="ph" data-p="' + r.id + '">' + img(r.imgs[0]) + '</button>'; }).join('') + '</div>' +
      '<div class="col">' + names.map(function (r) { return '<button class="nm" data-n="' + r.id + '">' + esc(r.n) + '</button>'; }).join('') + '</div></div>';
  }
  return h + '<div id="rev"></div>';
}
// po odpowiedzi: werdykt + karta rasy z ciekawostką
function revealHTML(q, good) {
  var r = q.rasa, h = '<div class="reveal ' + (good ? 'good' : 'bad') + '"><div class="verdict">' + ic(good ? 'check' : 'x') + (good ? pick(['Brawo!', 'Dobrze!', 'Świetnie!', 'Tak jest!']) : 'Niestety nie') + '</div>';
  if (r) {
    h += '<div style="margin-top:6px">' + factLine(r) + '</div>';
    var c = r.ciek && r.ciek.length ? pick(r.ciek) : null;
    if (c) h += '<div class="ciek"><b>Ciekawostka:</b> ' + esc(c) + '</div>';
    h += '<div class="more"><a href="#/rasa/' + r.id + '">Karta rasy →</a></div>';
  }
  if (q.explain) h += '<div style="margin-top:8px">' + q.explain + '</div>';
  if (q.art && ART[q.art]) h += '<div class="more"><a href="#/czytaj/' + q.art + '">Czytaj: ' + esc(ART[q.art].t) + ' →</a></div>';
  if (q.foto) h += '<div class="credit">' + credit(q.foto) + '</div>';
  return h + '</div>';
}
// obsługa odpowiedzi; done(good) wywoływane raz
function bindQuestion(q, done) {
  var answered = false;
  function finish(good) {
    if (answered) return; answered = true;
    if (good) addXP(1);
    if (q.rasa) mark(q.rasa.id, good);
    var im = $('.qimg img'); if (im && q.crop) im.style.transform = 'none';
    $('#rev').innerHTML = revealHTML(q, good);
    done(good);
  }
  if (q.kind === 'choice') $$('.opt').forEach(function (b) {
    b.onclick = function () {
      var o = q.opts[+b.dataset.i];
      $$('.opt').forEach(function (x) { x.disabled = true; if (q.opts[+x.dataset.i].ok) x.classList.add('ok'); });
      if (!o.ok) b.classList.add('bad');
      finish(o.ok);
    };
  });
  if (q.kind === 'tf') $$('.opt').forEach(function (b) {
    b.onclick = function () {
      var v = b.dataset.v === '1', good = v === q.truth;
      $$('.opt').forEach(function (x) { x.disabled = true; if ((x.dataset.v === '1') === q.truth) x.classList.add('ok'); });
      if (!good) b.classList.add('bad');
      finish(good);
    };
  });
  if (q.kind === 'pairs') {
    var sel = null, errors = 0, left = q.items.length;
    $$('.pairs .ph').forEach(function (b) { b.onclick = function () { $$('.pairs .ph').forEach(function (x) { x.classList.remove('sel'); }); b.classList.add('sel'); sel = b.dataset.p; }; });
    $$('.pairs .nm').forEach(function (b) {
      b.onclick = function () {
        if (!sel) { toast('Najpierw dotknij zdjęcia'); return; }
        var ph = $('.pairs .ph[data-p="' + sel + '"]');
        if (b.dataset.n === sel) { ph.classList.remove('sel'); ph.classList.add('done'); b.classList.add('done'); mark(sel, true); sel = null; if (--left === 0) finish(errors === 0); }
        else { errors++; b.classList.add('err'); setTimeout(function () { b.classList.remove('err'); }, 400); }
      };
    });
    q.explain = 'Pary: ' + q.items.map(function (r) { return '<a href="#/rasa/' + r.id + '">' + esc(r.n) + '</a>'; }).join(', ') + '.';
  }
  var ci = $('.qimg.crop'); if (ci) ci.onclick = function () { var im = $('img', ci); im.style.transform = im.style.transform === 'none' ? 'scale(' + q.crop.z + ')' : 'none'; };
}

// ---------- ZGADNIJ (bez końca, z serią) ----------
var guess = { run: 0 };
V.zgadnij = function () {
  return topbar('Zgadnij rasę') + '<div class="qwrap"><div class="qhead"><div class="streakbox">' + ic('flame') + 'Seria: <span id="run">' + guess.run + '</span></div><span style="flex:1"></span><span class="n">Rekord: <span id="best">' + (S.best || 0) + '</span></span></div><div id="q"></div></div>';
};
V.zgadnij.after = function () {
  function one() {
    var q = makeQuestion('rasa');
    $('#q').innerHTML = questionHTML(q);
    bindQuestion(q, function (good) {
      guess.run = good ? guess.run + 1 : 0;
      if (guess.run > (S.best || 0)) { S.best = guess.run; save(); }
      $('#run').textContent = guess.run; $('#best').textContent = S.best || 0;
      $('#rev').insertAdjacentHTML('beforeend', '<button class="btn primary wide next" id="nx">Następny kot ' + ic('next') + '</button>');
      $('#nx').onclick = function () { one(); window.scrollTo(0, 0); };
      $('#nx').focus({ preventScroll: true });
    });
  }
  one();
};

// ---------- QUIZY ----------
V.quizy = function () {
  return topbar('Quizy') + '<p class="lead">Rundy po 10 pytań. Aplikacja sama sprawdza odpowiedzi – za każdą dobrą dostajesz 1 XP.</p>' +
    '<div class="tiles">' + QZ_TYPES.map(function (t) { return tile('#/quiz/' + t.id, t.ic, t.n, t.d); }).join('') + '</div>';
};
var round = null;
V.quiz = function (type) {
  var t = QZ_TYPES.filter(function (x) { return x.id === type; })[0]; if (!t) return V.quizy();
  return topbar(t.n, '#/quizy') + '<div class="qwrap"><div class="qhead"><div class="bar"><i id="pr" style="width:0"></i></div><span class="n" id="qn"></span></div><div id="q"></div></div>';
};
V.quiz.after = function (type) {
  round = { type: type, i: 0, n: 10, good: 0 };
  function one() {
    if (round.i >= round.n) return end();
    var q = makeQuestion(type);
    $('#qn').textContent = (round.i + 1) + '/' + round.n; $('#pr').style.width = (100 * round.i / round.n) + '%';
    $('#q').innerHTML = questionHTML(q);
    bindQuestion(q, function (good) {
      if (good) round.good++;
      round.i++;
      $('#pr').style.width = (100 * round.i / round.n) + '%';
      $('#rev').insertAdjacentHTML('beforeend', '<button class="btn primary wide next" id="nx">' + (round.i >= round.n ? 'Wynik' : 'Dalej') + ic('next') + '</button>');
      $('#nx').onclick = function () { one(); window.scrollTo(0, 0); };
    });
  }
  function end() {
    var p = round.good / round.n;
    $('#q').innerHTML = '<div class="result"><div class="big">' + round.good + '/' + round.n + '</div><h2 style="margin-top:10px">' +
      (p === 1 ? 'Komplet! Prawdziwy felinolog.' : p >= .7 ? 'Bardzo dobrze!' : p >= .4 ? 'Nieźle – jeszcze jedna runda?' : 'Na początek wystarczy. Zajrzyj do atlasu i czytelni.') + '</h2>' +
      '<p>Dzisiaj: ' + xpToday() + ' XP (cel: ' + GOAL + ')</p><div class="btns"><button class="btn primary" id="again">' + ic('shuffle') + 'Jeszcze raz</button><a class="btn" href="#/quizy">Inne quizy</a></div></div>';
    $('#again').onclick = function () { V.quiz.after(type); };
  }
  one();
};

// ---------- CZYTELNIA ----------
V.czytaj = function (id) {
  if (id && ART[id]) return article(ART[id]);
  return topbar('Czytelnia') + '<p class="lead">Wiedza o kotach do spokojnego czytania – opracowana na podstawie artykułów polskiej Wikipedii.</p>' +
    '<div class="arts">' + WIEDZA.map(function (a) {
      return '<a class="acard" href="#/czytaj/' + a.id + '"><div class="ph">' + img(a.img) + (S.read[a.id] ? '<span class="rd">Przeczytane</span>' : '') + '</div><div class="tx"><h3>' + esc(a.t) + '</h3><p>' + esc(a.lead) + '</p></div></a>';
    }).join('') + '</div>';
};
function article(a) {
  var i = WIEDZA.indexOf(a), next = WIEDZA[(i + 1) % WIEDZA.length];
  return topbar('', '#/czytaj') + '<article class="article">' + (a.img ? '<div class="cover">' + img(a.img) + '</div><div class="credit">' + credit(a.img) + '</div>' : '') +
    '<h1>' + esc(a.t) + '</h1><p class="lead">' + esc(a.lead) + '</p>' +
    a.sek.map(function (s) {
      return '<h2>' + esc(s.h) + '</h2>' + (s.p || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
        (s.li ? '<ul>' + s.li.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>' : '') +
        (s.tip ? '<div class="tip"><b>Warto wiedzieć:</b> ' + esc(s.tip) + '</div>' : '');
    }).join('') +
    '<div class="sources"><h3>Źródła</h3>' + a.wiki.map(function (t) { return wikiLink(t); }).join('') + '</div>' +
    '<div class="nav2 done"><button class="btn ' + (S.read[a.id] ? '' : 'primary') + '" id="rd">' + ic('check') + (S.read[a.id] ? 'Przeczytane' : 'Oznacz jako przeczytane') + '</button>' +
    '<a class="btn" href="#/czytaj/' + next.id + '">' + esc(next.t) + ic('next') + '</a></div></article>';
}
V.czytaj.after = function (id) {
  var b = $('#rd'); if (!b) return;
  b.onclick = function () { S.read[id] = !S.read[id]; save(); b.className = 'btn ' + (S.read[id] ? '' : 'primary'); b.innerHTML = ic('check') + (S.read[id] ? 'Przeczytane' : 'Oznacz jako przeczytane'); };
};
