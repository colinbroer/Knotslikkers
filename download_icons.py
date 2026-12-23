"""Downloads the item icons listed in items.js into the icons/ folder.

Run it once on your own computer:   python3 download_icons.py
Run it again whenever you add new items to items.js (it skips icons you already have).
Needs Python 3 only (no extra packages).
"""
import re, os, time, urllib.request, urllib.parse

HEADERS = {"User-Agent": "Knotslikkers-GIM-tracker/1.0 (personal hobby project, small one-off download)"}
BASE = "https://oldschool.runescape.wiki/images/"

# If an icon is not found, add a line here: "Name in items.js": "Exact wiki file name without .png"
ALIASES = {
    # "Eye of Ayak": "Eye of Ayak (uncharged)",
}
SUFFIXES = ["", " (uncharged)", " (inactive)", " (u)", " (f)"]

def slug(name):
    return re.sub(r"[^a-z0-9]+", "-", name.lower())

def fetch(wiki_name):
    url = BASE + urllib.parse.quote(wiki_name.replace(" ", "_"), safe="()'_!,-") + ".png"
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=20) as r:
        return r.read()

text = open("items.js", encoding="utf-8").read()
names = re.findall(r'\["([^"\]]+)"\s*,\s*\d+', text)
os.makedirs("icons", exist_ok=True)
missing = []
for n in dict.fromkeys(names):
    path = os.path.join("icons", slug(n) + ".png")
    if os.path.exists(path):
        continue
    base = ALIASES.get(n, n)
    # Wiki file names are case sensitive after the first letter, so also try "Scythe of Vitur" style capitals.
    small = {"of", "the", "and", "to", "in"}
    titled = " ".join(w if (i and w.lower() in small) else w[:1].upper() + w[1:] for i, w in enumerate(base.split(" ")))
    data = None
    for cand in dict.fromkeys([base, titled]):
        for suf in SUFFIXES:
            try:
                data = fetch(cand + suf)
                break
            except Exception:
                continue
        if data:
            break
    if data:
        open(path, "wb").write(data)
        print("ok     ", n)
    else:
        missing.append(n)
        print("MISSING", n)
    time.sleep(0.4)  # be polite to the wiki

print("\nDone.", len(missing), "icon(s) not found.")
if missing:
    print("Add them to ALIASES at the top of this file, or leave them: the site shows the name as text instead.")
