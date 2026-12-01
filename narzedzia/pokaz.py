# Wypisuje teksty artykułów z wiki.json (bez pustych sekcji i bibliografii) – do czytania przy pisaniu danych.
# python narzedzia/pokaz.py "Tytuł 1" "Tytuł 2" ...   (bez argumentów: wszystkie rasy z rasy.json)
import json, os, re, sys
sys.stdout.reconfigure(encoding='utf-8')
D = os.path.dirname(os.path.abspath(__file__))
W = json.load(open(os.path.join(D, 'wiki.json'), encoding='utf-8'))
R = json.load(open(os.path.join(D, 'rasy.json'), encoding='utf-8'))
ts = sys.argv[1:] or list(R.values())
for t in ts:
    x = W.get(t, {}).get('text', '')
    x = re.split(r'\n==+ ?(Przypisy|Bibliografia|Linki zewnętrzne|Zobacz też) ?==+', x)[0]
    x = re.sub(r'\n==+ ?[^=\n]+ ?==+\n(?=\s*\n==|\s*$)', '\n', x)
    x = re.sub(r'\n{2,}', '\n', x).strip()
    print('#####', t, '\n' + x + '\n')
