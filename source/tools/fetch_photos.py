import json, time, sys, os, urllib.request, urllib.parse, re, html
UA = "EduTrainingAppBuilder/1.0 (educational offline app; python-urllib)"
OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)
Q = {
 "tools-socket-set": "socket wrench set ratchet",
 "car-cutaway": "car cutaway drivetrain",
 "piston-crank": "piston connecting rod crankshaft",
 "cylinder-head": "cylinder head valves camshaft",
 "oil-filter": "oil filter car",
 "radiator": "car radiator",
 "turbocharger": "turbocharger cutaway",
 "fuel-filter": "diesel fuel filter water separator",
 "serpentine-belt": "serpentine belt engine",
 "disc-brake": "disc brake caliper car",
 "abs-sensor": "ABS wheel speed sensor",
 "leaf-spring": "leaf spring suspension truck",
 "tyre-sidewall": "tire sidewall markings",
 "multimeter": "digital multimeter",
 "car-battery": "car battery 12V",
 "alternator": "car alternator",
 "clutch-kit": "clutch disc pressure plate",
 "cv-boot": "CV joint boot",
 "transfer-case": "transfer case 4WD",
 "injector": "fuel injector",
 "spark-plugs": "spark plugs",
 "injection-pump": "diesel injection pump",
 "common-rail": "common rail diesel injection",
 "compression-tester": "compression tester engine",
 "obd-port": "OBD-II connector",
 "ac-compressor": "air conditioning compressor car",
 "body-repair": "car body repair dent",
 "spray-painting": "car spray painting booth",
 "truck-air-brake": "air brake chamber truck",
 "cat-excavator": "Caterpillar 320 excavator",
 "dipstick": "engine oil dipstick",
 "tyre-change": "changing a tire jack",
 "river-crossing": "Land Cruiser river crossing",
 "toyota-hilux": "Toyota Hilux Africa",
 "toyota-engine-1kd": "Toyota 1KD-FTV engine",
 "mitsubishi-l200": "Mitsubishi L200",
 "mitsubishi-pajero": "Mitsubishi Pajero",
 "fuso-canter": "Mitsubishi Fuso Canter",
 "land-cruiser-70": "Toyota Land Cruiser 70",
 "torque-wrench": "torque wrench",
}
import subprocess
def get(url):
    for attempt in range(8):
        r = subprocess.run(["curl", "-sS", "-f", "-L", "-m", "40", "--cacert", "/root/.ccr/ca-bundle.crt", "-A", UA, url], capture_output=True)
        if r.returncode == 0 and r.stdout and not r.stdout.startswith(b"You are making too many"):
            return r.stdout
        print("retry", attempt, r.returncode, r.stderr[:120], flush=True)
        time.sleep(45 + attempt * 15)
    return None
meta = {}
mp = os.path.join(OUT, "photos.json")
if os.path.exists(mp):
    meta = json.load(open(mp))
for pid, q in Q.items():
    if pid in meta: continue
    api = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({
        "action": "query", "format": "json", "generator": "search", "gsrnamespace": 6,
        "gsrsearch": q + " filetype:bitmap", "gsrlimit": 8, "prop": "imageinfo",
        "iiprop": "url|extmetadata|mime|size", "iiurlwidth": 900})
    raw = get(api)
    time.sleep(12)
    if not raw: print("FAIL search", pid); continue
    try: data = json.loads(raw)
    except Exception: print("bad json", pid, raw[:100]); time.sleep(30); continue
    pages = sorted((data.get("query") or {}).get("pages", {}).values(), key=lambda p: p.get("index", 99))
    done = False
    for p in pages:
        ii = (p.get("imageinfo") or [{}])[0]
        if ii.get("mime") not in ("image/jpeg", "image/png"): continue
        em = ii.get("extmetadata", {})
        lic = em.get("LicenseShortName", {}).get("value", "")
        if not re.search(r"CC|Public domain|GFDL|PD", lic, re.I): continue
        if ii.get("width", 0) < 500: continue
        thumb = ii.get("thumburl")
        img = get(thumb)
        time.sleep(8)
        if not img: continue
        ext = ".jpg" if "jpeg" in ii["mime"] else ".png"
        fn = pid + ext
        open(os.path.join(OUT, fn), "wb").write(img)
        artist = re.sub("<[^>]+>", "", html.unescape(em.get("Artist", {}).get("value", "unknown"))).strip()
        desc = re.sub("<[^>]+>", "", html.unescape(em.get("ImageDescription", {}).get("value", ""))).strip()[:200]
        meta[pid] = {"file": fn, "title": p["title"], "artist": artist[:120], "license": lic,
                     "source": ii.get("descriptionurl"), "desc": desc}
        print("OK", pid, p["title"], lic, flush=True)
        done = True
        break
    if not done: print("NONE", pid, flush=True)
    json.dump(meta, open(mp, "w"), indent=1)
print("finished", len(meta))
