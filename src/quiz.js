// Generatory pytań. Pytanie: { kind:'choice'|'tf'|'pairs', title, prompt, foto, crop, opts:[{l,ok}], rasa, explain }.
// Aplikacja zawsze sama sprawdza odpowiedź; 1 dobra odpowiedź = 1 XP.
var QZ_TYPES = [
  { id: 'rasa', n: 'Jaka to rasa?', d: 'Zdjęcie kota – wybierz rasę.', ic: 'image' },
  { id: 'detal', n: 'Detektyw', d: 'Tylko fragment zdjęcia. Kto to?', ic: 'zoom' },
  { id: 'pary', n: 'Połącz w pary', d: 'Cztery zdjęcia, cztery nazwy.', ic: 'puzzle' },
  { id: 'cecha', n: 'Po czym poznać?', d: 'Opis wyglądu → rasa.', ic: 'eye' },
  { id: 'kraj', n: 'Skąd pochodzi?', d: 'Kraje i regiony pochodzenia ras.', ic: 'globe' },
  { id: 'wiedza', n: 'Wiedza o kotach', d: 'Zmysły, zachowanie, historia, zdrowie.', ic: 'book' },
  { id: 'pf', n: 'Prawda czy fałsz', d: 'Szybkie twierdzenia o kotach i rasach.', ic: 'check' },
  { id: 'mix', n: 'Mieszanka', d: 'Wszystkie typy pytań na zmianę.', ic: 'shuffle' }
];

function opts(right, wrong) { return shuffle([{ l: right, ok: true }].concat(wrong.map(function (l) { return { l: l, ok: false }; }))); }
// dystraktory: najpierw rasy podobne (ta sama grupa sierści), potem pozostałe
function others(r, pool, label, n, similar) {
  var seen = {}; seen[norm(label(r))] = 1;
  var a = shuffle(pool.filter(function (x) { return x !== r && (!similar || x.s === r.s); })).concat(shuffle(pool));
  var out = [];
  for (var i = 0; i < a.length && out.length < n; i++) {
    var l = label(a[i]); if (!l) continue;
    var k = norm(l); if (seen[k]) continue; seen[k] = 1; out.push(l);
  }
  return out;
}
function factLine(r) { return '<b>' + esc(r.n) + '</b> · ' + esc(r.kraj) + ' · ' + esc(sierscName(r.s).toLowerCase().replace(/e$/, 'a')); }
function nm(r) { return r.n; }

var GEN = {
  rasa: function () {
    var r = pick(FOTO);
    return { kind: 'choice', title: 'Jaka to rasa?', prompt: 'Jaka to rasa kota?', foto: pick(r.imgs), rasa: r,
      opts: opts(r.n, others(r, FOTO, nm, 3, Math.random() < .7)) };
  },
  detal: function () {
    var r = pick(FOTO);
    return { kind: 'choice', title: 'Detektyw', prompt: 'Widzisz tylko fragment. Jaka to rasa?', foto: pick(r.imgs), rasa: r,
      crop: { x: 35 + Math.random() * 30, y: 30 + Math.random() * 30, z: 2 + Math.random() * .6 },
      opts: opts(r.n, others(r, FOTO, nm, 3, true)) };
  },
  cecha: function () {
    var r = pick(RASY.filter(function (x) { return x.cechy && x.cechy.length; }));
    var c = shuffle(r.cechy).slice(0, 2);
    return { kind: 'choice', title: 'Po czym poznać?', prompt: 'Którą rasę opisano?<span class="def">' + c.map(esc).join('<br>') + '</span>', rasa: r,
      opts: opts(r.n, others(r, RASY, nm, 3, true)) };
  },
  kraj: function () {
    var r = pick(RASY.filter(function (x) { return x.kraj; }));
    if (Math.random() < .5) return { kind: 'choice', title: 'Skąd pochodzi?', prompt: 'Skąd pochodzi rasa <b>' + esc(r.n) + '</b>?', foto: r.imgs[0], rasa: r,
      opts: opts(r.kraj, others(r, RASY, function (x) { return x.kraj; }, 3)) };
    var pool = RASY.filter(function (x) { return x.kraj !== r.kraj; });
    return { kind: 'choice', title: 'Skąd pochodzi?', prompt: 'Która z tych ras pochodzi z kraju lub regionu: <b>' + esc(r.kraj) + '</b>?', rasa: r,
      opts: opts(r.n, others(r, pool, nm, 3)) };
  },
  wiedza: function () {
    var q = pick(PYTANIA);
    return { kind: 'choice', small: q.a.length > 40, title: 'Wiedza o kotach', prompt: esc(q.q), opts: opts(q.a, shuffle(q.z).slice(0, 3)), explain: esc(q.e), art: q.art };
  },
  pf: function () {
    if (Math.random() < .55) {
      var s = pick(PF);
      return { kind: 'tf', title: 'Prawda czy fałsz', prompt: esc(s.s), truth: s.v, explain: esc(s.e), art: s.art };
    }
    var r = pick(RASY.filter(function (x) { return x.kraj; })), truth = Math.random() < .5;
    var k = truth ? r.kraj : others(r, RASY, function (x) { return x.kraj; }, 1)[0];
    return { kind: 'tf', title: 'Prawda czy fałsz', prompt: 'Rasa <b>' + esc(r.n) + '</b> pochodzi z kraju lub regionu: <b>' + esc(k) + '</b>.', truth: truth, foto: r.imgs[0], rasa: r };
  },
  pary: function () {
    var items = [], kr = {};
    shuffle(FOTO).forEach(function (r) { if (items.length < 4) items.push(r); });
    return { kind: 'pairs', title: 'Połącz w pary', prompt: 'Dotknij zdjęcia, a potem nazwy rasy.', items: items };
  }
};

function makeQuestion(type) {
  var t = type === 'mix' ? pick(['rasa', 'rasa', 'rasa', 'detal', 'cecha', 'cecha', 'kraj', 'wiedza', 'wiedza', 'wiedza', 'pf', 'pf', 'pary']) : type;
  var q = GEN[t](); q.type = t; return q;
}
