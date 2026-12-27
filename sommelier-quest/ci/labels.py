"""Downloads real wine label photos from Wikimedia Commons for the emulator scan test (CI only)."""
import json, os, sys, urllib.request, urllib.parse
out = sys.argv[1]
os.makedirs(out, exist_ok=True)
UA = {"User-Agent": "SommelierQuestCI/1.0 (automated test)"}
def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
seen, files = set(), []
for q in ["wine label bottle", "Bordeaux wine label", "Rioja wine bottle label", "Chianti bottle", "Riesling bottle label", "Champagne bottle label", "Barolo bottle", "Marlborough Sauvignon Blanc bottle", "Sula wine", "Malbec bottle Mendoza"]:
    api = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({
        "action": "query", "generator": "search", "gsrsearch": q + " filetype:bitmap", "gsrnamespace": 6, "gsrlimit": 6,
        "prop": "imageinfo", "iiprop": "url|mime", "iiurlwidth": 1600, "format": "json"})
    try:
        pages = json.loads(get(api)).get("query", {}).get("pages", {})
    except Exception as e:
        print("search failed", q, repr(e)); continue
    print(q, "->", len(pages), "results")
    for p in sorted(pages.values(), key=lambda p: p.get("index", 0)):
        ii = (p.get("imageinfo") or [{}])[0]
        if ii.get("mime") != "image/jpeg" or p["title"] in seen: continue
        seen.add(p["title"])
        try:
            data = get(ii.get("thumburl") or ii["url"])
        except Exception as e:
            print("download failed", p["title"], e); continue
        name = "label%02d.jpg" % len(files)
        open(os.path.join(out, name), "wb").write(data)
        files.append({"file": name, "title": p["title"], "query": q})
        break
json.dump(files, open(os.path.join(out, "labels.json"), "w"), indent=1)
print(len(files), "label photos")
