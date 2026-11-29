"""Patient Wikimedia Commons fetcher: 1 API call per topic, up to 3 candidate thumbnails each.
Stops after a time budget so it can run in foreground chunks; resumable (state in cand/state.json)."""
import json, time, sys, os, re, html, subprocess, urllib.parse
sys.path.insert(0, os.path.dirname(__file__))
from photo_topics import TOPICS
UA = "MechMasterEdu/1.1 (offline vocational training app build)"
OUT = "/home/claude/cand"; os.makedirs(OUT, exist_ok=True)
SP = OUT + "/state.json"
state = json.load(open(SP)) if os.path.exists(SP) else {}
budget = float(sys.argv[1]) if len(sys.argv) > 1 else 500
t0 = time.time()
def curl(url, dest=None):
    for a in range(5):
        if time.time() - t0 > budget: return None
        args = ["curl", "-s", "-L", "-m", "40", "-A", UA, "-w", "%{http_code}", url]
        if dest: args[1:1] = ["-o", dest]
        r = subprocess.run(args, capture_output=True)
        out = r.stdout
        code = out[-3:].decode(errors="ignore") if out else "000"
        body = out[:-3]
        if code == "200":
            return True if dest else body
        print("  http", code, "wait", flush=True)
        time.sleep(20 + a * 20)
    return None
for t in TOPICS:
    if time.time() - t0 > budget: break
    if t["id"] in state: continue
    api = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({
        "action": "query", "format": "json", "generator": "search", "gsrnamespace": 6,
        "gsrsearch": t["q"] + " filetype:bitmap", "gsrlimit": 10, "prop": "imageinfo",
        "iiprop": "url|extmetadata|mime|size", "iiurlwidth": 960})
    body = curl(api)
    if body is None: print("skip (no api)", t["id"], flush=True); continue
    try: data = json.loads(body)
    except Exception: print("bad json", t["id"], flush=True); time.sleep(30); continue
    pages = sorted((data.get("query") or {}).get("pages", {}).values(), key=lambda p: p.get("index", 99))
    cands = []
    for p in pages:
        ii = (p.get("imageinfo") or [{}])[0]
        if ii.get("mime") not in ("image/jpeg", "image/png"): continue
        em = ii.get("extmetadata", {})
        lic = em.get("LicenseShortName", {}).get("value", "")
        if not re.search(r"CC0|CC BY|CC-BY|Public domain|PD", lic, re.I): continue
        if re.search(r"NC|ND", lic): continue
        if ii.get("width", 0) < 600: continue
        artist = re.sub("<[^>]+>", "", html.unescape(em.get("Artist", {}).get("value", "unknown"))).strip()[:120]
        cands.append({"title": p["title"], "thumb": ii.get("thumburl"), "license": lic, "artist": artist, "source": ii.get("descriptionurl")})
        if len(cands) >= 3: break
    got = []
    for i, c in enumerate(cands):
        fn = f"{t['id']}__{i}.jpg"
        time.sleep(4)
        if curl(c["thumb"], OUT + "/" + fn): c["file"] = fn; got.append(c)
    state[t["id"]] = got
    json.dump(state, open(SP, "w"), indent=1)
    print("OK", t["id"], len(got), [g["title"][5:50] for g in got], flush=True)
    time.sleep(8)
done = sum(1 for t in TOPICS if t["id"] in state)
print(f"progress {done}/{len(TOPICS)} elapsed {int(time.time()-t0)}s", flush=True)
