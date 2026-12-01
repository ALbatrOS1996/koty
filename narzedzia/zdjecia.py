# Pobiera zdjęcia ras: główne zdjęcie artykułu z pl.wikipedii (-1) i z en.wikipedii (-2, gdy inne),
# tylko pliki z Wikimedia Commons (wolne licencje). Dodatkowe pliki: narzedzia/dodatkowe.json {klucz: "File:..."}.
# Wynik: img/<klucz>.jpg oraz src/data/licencje.js (LIC = {klucz: {f, au, lic, r}}).
import json, os, sys, time, io, re, urllib.request, urllib.parse
from PIL import Image
sys.stdout.reconfigure(encoding='utf-8')
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
UA = {'User-Agent': 'KotyEduApp/1.0 (educational, non-commercial)'}
IMG = os.path.join(D, 'docs', 'img'); os.makedirs(IMG, exist_ok=True)

def get(url, js=True):
    for i in range(8):
        try:
            r = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=90).read()
            return json.loads(r) if js else r
        except Exception as e:
            print('  retry', e); time.sleep(10 + 10 * i)

def api(host, **p):
    p.update(format='json', formatversion=2)
    return get('https://' + host + '/w/api.php?' + urllib.parse.urlencode(p))

RASY = json.load(open(os.path.join(D, 'narzedzia', 'rasy.json'), encoding='utf-8'))
EXTRA = {}
ep = os.path.join(D, 'narzedzia', 'dodatkowe.json')
if os.path.exists(ep): EXTRA = json.load(open(ep, encoding='utf-8'))
licp = os.path.join(D, 'src', 'data', 'licencje.js')
LIC = {}
if os.path.exists(licp):
    LIC = json.loads(open(licp, encoding='utf-8').read().split('=', 1)[1].rstrip().rstrip(';'))

files = {}  # klucz -> nazwa pliku
todo = [(k, t) for k, t in RASY.items() if not (k + '-1' in LIC and k + '-2' in LIC)]
if todo:
    # hurtem: zdjęcia z pl.wiki + odnośniki do en.wiki (max 50 tytułów na zapytanie)
    pages, red, en = {}, {}, {}
    for i in range(0, len(todo), 50):
        r = api('pl.wikipedia.org', action='query', titles='|'.join(t for k, t in todo[i:i + 50]), prop='pageimages|langlinks', piprop='name', lllang='en', lllimit='max', pilimit=50, redirects=1)
        red.update({x['from']: x['to'] for x in r['query'].get('redirects', []) + r['query'].get('normalized', [])})
        pages.update({p['title']: p for p in r['query']['pages']})
        time.sleep(3)
    for k, t in todo:
        p = pages.get(red.get(t, t), {})
        if p.get('pageimage'): files[k + '-1'] = 'File:' + p['pageimage']
        if p.get('langlinks'): en[k] = p['langlinks'][0]['title']
    ek = list(en)
    for i in range(0, len(ek), 50):
        r2 = api('en.wikipedia.org', action='query', titles='|'.join(en[k] for k in ek[i:i + 50]), prop='pageimages', piprop='name', pilimit=50, redirects=1)
        red2 = {x['from']: x['to'] for x in r2['query'].get('redirects', []) + r2['query'].get('normalized', [])}
        pages2 = {p['title']: p for p in r2['query']['pages']}
        for k in ek[i:i + 50]:
            b = pages2.get(red2.get(en[k], en[k]), {}).get('pageimage')
            if b and 'File:' + b != files.get(k + '-1'): files[k + '-2'] = 'File:' + b
        time.sleep(3)
# duplikaty zdjęć innych ras – pomijamy
for k in ['jawajski-2', 'brytyjski-dl-2']: files.pop(k, None)
files = {k: v for k, v in files.items() if k not in LIC}
print('plików do pobrania:', len(files), flush=True)
files.update({k: v for k, v in EXTRA.items() if k not in LIC})

keys = list(files)
for i in range(0, len(keys), 40):
    ch = keys[i:i + 40]
    r = api('commons.wikimedia.org', action='query', titles='|'.join(files[k] for k in ch), prop='imageinfo', iiprop='url|extmetadata', iiurlwidth=960)
    norm = {n['from']: n['to'] for n in r['query'].get('normalized', [])}
    info = {p['title']: p for p in r['query']['pages']}
    for k in ch:
        p = info.get(norm.get(files[k], files[k]))
        if not p or 'imageinfo' not in p: print('BRAK na Commons', k, files[k]); continue
        ii = p['imageinfo'][0]; m = ii.get('extmetadata', {})
        raw = get(ii.get('thumburl') or ii['url'], js=False)
        if not raw: print('POMINIETE', k, flush=True); continue
        try:
            im = Image.open(io.BytesIO(raw)).convert('RGB')
        except Exception as e:
            print('zły plik', k, e); continue
        im.thumbnail((1100, 1100))
        im.save(os.path.join(IMG, k + '.jpg'), quality=82)
        au = re.sub('<[^>]+>', '', m.get('Artist', {}).get('value', '')).strip()[:80]
        LIC[k] = {'f': p['title'][5:], 'au': au, 'lic': m.get('LicenseShortName', {}).get('value', ''), 'r': round(im.width / im.height, 3)}
        print('OK', k, LIC[k]['lic'], flush=True)
        time.sleep(2.5)
    open(licp, 'w', encoding='utf-8').write('// Zdjęcia z Wikimedia Commons – autor i licencja (generuje narzedzia/zdjecia.py)\nvar LIC = ' + json.dumps(LIC, ensure_ascii=False, sort_keys=True) + ';\n')
print('razem', len(LIC))
