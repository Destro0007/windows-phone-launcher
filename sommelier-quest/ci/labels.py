"""Downloads real wine label photos from Wikimedia Commons for the emulator scan test (CI only)."""
import json, os, sys, urllib.request, urllib.parse
out = sys.argv[1]
os.makedirs(out, exist_ok=True)
UA = {"User-Agent": "SommelierQuestCI/1.0 (automated test of a wine label scanner)"}
API = "https://commons.wikimedia.org/w/api.php?"
def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
def query(params):
    params.update({"action": "query", "format": "json", "prop": "imageinfo", "iiprop": "url|mime|size", "iiurlwidth": 1600})
    return json.loads(get(API + urllib.parse.urlencode(params))).get("query", {}).get("pages", {})
cands = []
for cat in ["Category:Wine labels", "Category:Wine labels of France", "Category:Wine labels of Italy", "Category:Wine labels of Spain", "Category:Wine labels of Germany", "Category:Wine bottles"]:
    try:
        pages = query({"generator": "categorymembers", "gcmtitle": cat, "gcmtype": "file", "gcmlimit": 40})
        print(cat, "->", len(pages)); cands += list(pages.values())
    except Exception as e:
        print("failed", cat, repr(e))
for q in ["wine label", "etiquette vin", "Rioja label", "Chianti label", "Riesling label", "Barolo label"]:
    try:
        pages = query({"generator": "search", "gsrsearch": q, "gsrnamespace": 6, "gsrlimit": 15})
        print(q, "->", len(pages)); cands += list(pages.values())
    except Exception as e:
        print("failed", q, repr(e))
seen, files = set(), []
for p in cands:
    ii = (p.get("imageinfo") or [{}])[0]
    if ii.get("mime") != "image/jpeg" or p["title"] in seen or ii.get("width", 0) < 500: continue
    seen.add(p["title"])
    if len(files) >= 10: break
    try:
        data = get(ii.get("thumburl") or ii["url"])
    except Exception as e:
        print("download failed", p["title"], repr(e)); continue
    name = "label%02d.jpg" % len(files)
    open(os.path.join(out, name), "wb").write(data)
    files.append({"file": name, "title": p["title"]})
json.dump(files, open(os.path.join(out, "labels.json"), "w"), indent=1)
print(len(files), "label photos")
