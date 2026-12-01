# Pobiera z polskiej Wikipedii artykuły o rasach kotów (tekst + zdjęcie główne) do narzedzia/wiki.json.
# Teksty służą jako źródło przy pisaniu danych aplikacji (src/data/*.js).
import json, os, sys, time, urllib.request, urllib.parse
sys.stdout.reconfigure(encoding='utf-8')
D = os.path.dirname(os.path.abspath(__file__))
UA = {'User-Agent': 'KotyEduApp/1.0 (educational, non-commercial)'}

def api(**p):
    p.update(format='json', formatversion=2)
    u = 'https://pl.wikipedia.org/w/api.php?' + urllib.parse.urlencode(p)
    for i in range(8):
        try:
            return json.load(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60))
        except Exception as e:
            print('retry', e); time.sleep(10 + 10 * i)

def members(cat):
    r = api(action='query', list='categorymembers', cmtitle=cat, cmlimit=500)
    return [m['title'] for m in r['query']['categorymembers']]

titles, cats = [], ['Kategoria:Rasy kotów']
seen = set()
while cats:
    c = cats.pop(0)
    if c in seen: continue
    seen.add(c)
    for t in members(c):
        if t.startswith('Kategoria:'): cats.append(t)
        elif t not in titles: titles.append(t)
extra = sys.argv[1:]
titles += [t for t in extra if t not in titles]
out = {}
for i in range(0, len(titles), 20):
    chunk = titles[i:i + 20]
    r = api(action='query', titles='|'.join(chunk), prop='extracts|pageimages|info', explaintext=1, piprop='original|name', inprop='url', redirects=1)
    for p in r['query']['pages']:
        if 'missing' in p: print('BRAK', p['title']); continue
        out[p['title']] = {'text': p.get('extract', ''), 'img': p.get('pageimage'), 'url': p.get('fullurl')}
    time.sleep(1)
# pełny tekst – API zwraca go tylko dla jednego artykułu na zapytanie
for t in out:
    r = api(action='query', titles=t, prop='extracts', explaintext=1)
    out[t]['text'] = r['query']['pages'][0].get('extract', '')
    time.sleep(1.5)
json.dump(out, open(os.path.join(D, 'wiki.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
for t, v in out.items(): print(len(v['text']), v['img'], t)
