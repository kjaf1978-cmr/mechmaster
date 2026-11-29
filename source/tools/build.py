import json, re, os, sys, shutil, html
ROOT = "/home/claude"
SRC = ROOT + "/src"
DIST = ROOT + "/dist"
VERSION = "1.16.0"

def inline(s):
    s = html.escape(s, quote=False)
    s = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", s)
    return s

def md(lines):
    out, i, para = [], 0, []
    def flush():
        if para: out.append("<p>" + inline(" ".join(para)) + "</p>"); para.clear()
    while i < len(lines):
        ln = lines[i].rstrip()
        if not ln.strip(): flush(); i += 1; continue
        if ln.startswith("## "): flush(); out.append("<h3>" + inline(ln[3:]) + "</h3>"); i += 1; continue
        if ln.startswith("### "): flush(); out.append("<h4>" + inline(ln[4:]) + "</h4>"); i += 1; continue
        if ln.startswith("|"):
            flush(); rows = []
            while i < len(lines) and lines[i].startswith("|"):
                r = [c.strip() for c in lines[i].strip().strip("|").split("|")]
                if not all(re.fullmatch(r"-+", c) for c in r): rows.append(r)
                i += 1
            t = "<div class='tw'><table class='stack'><thead><tr>" + "".join("<th>" + inline(c) + "</th>" for c in rows[0]) + "</tr></thead><tbody>"
            t += "".join("<tr>" + "".join("<td>" + inline(c) + "</td>" for c in r) + "</tr>" for r in rows[1:]) + "</tbody></table></div>"
            out.append(t); continue
        if re.match(r"^(- |\d+\. )", ln):
            flush(); ordered = bool(re.match(r"^\d+\. ", ln)); items = []
            while i < len(lines) and re.match(r"^(\s*- |\s*\d+\. )", lines[i]):
                items.append(re.sub(r"^\s*(- |\d+\. )", "", lines[i].rstrip())); i += 1
            tag = "ol" if ordered else "ul"
            out.append(f"<{tag}>" + "".join("<li>" + inline(x) + "</li>" for x in items) + f"</{tag}>"); continue
        para.append(ln.strip()); i += 1
    flush()
    return "".join(out)

def parse_lessons(path):
    txt = open(path, encoding="utf-8").read().splitlines()
    level, lessons, cur = None, [], None
    for ln in txt:
        if ln.startswith("%LEVEL"):
            p = [x.strip() for x in ln[6:].split("|")]
            level = {"id": p[0], "name": p[1], "desc": p[2]}
        elif ln.startswith("# "):
            p = [x.strip() for x in ln[2:].split("|")]
            cur = {"id": p[0], "cat": p[1], "title": p[2], "dg": [], "ph": [], "prac": "", "body": [], "q": []}
            lessons.append(cur)
        elif cur is None: continue
        elif ln.startswith("@diagram"): cur["dg"].append(ln.split(None, 1)[1].strip())
        elif ln.startswith("@photo"): cur["ph"].append(ln.split(None, 1)[1].strip())
        elif ln.startswith("@practical"): cur["prac"] = ln.split(None, 1)[1].strip()
        elif ln.startswith("?? "): cur["q"].append({"q": ln[3:].strip(), "o": [], "a": -1, "e": ""})
        elif cur["q"] and ln.startswith(("+ ", "- ")) and cur["q"][-1]["e"] == "" and (len(cur["q"][-1]["o"]) < 4):
            if ln.startswith("+ "): cur["q"][-1]["a"] = len(cur["q"][-1]["o"])
            cur["q"][-1]["o"].append(ln[2:].strip())
        elif cur["q"] and ln.startswith("= "): cur["q"][-1]["e"] = ln[2:].strip()
        else:
            if not cur["q"]: cur["body"].append(ln)
    for l in lessons:
        l["html"] = md(l.pop("body"))
        for k, q in enumerate(l["q"]):
            q["id"] = f"{l['id']}#{k}"
            assert q["a"] >= 0 and len(q["o"]) == 4, (l["id"], q["q"], q["o"])
    level["lessons"] = lessons
    return level

def parse_diag(path):
    cats, syms, causes, cur, ccat = [], [], [], None, None
    for ln in open(path, encoding="utf-8").read().splitlines():
        if not ln.strip() or ln.startswith("#"): continue
        if ln.startswith("CAT "):
            p = [x.strip() for x in ln[4:].split("|")]; ccat = p[0]
            cats.append({"id": p[0], "name": p[1], "fr": p[2]})
        elif ln.startswith("S "):
            p = [x.strip() for x in ln[2:].split("|")]
            syms.append({"id": p[0], "cat": ccat, "t": p[1], "k": p[2]})
        elif ln.startswith("C "):
            p = [x.strip() for x in ln[2:].split("|")]
            cur = {"id": p[0], "n": p[1], "pr": int(p[2]), "u": int(p[3]), "who": p[4], "l": p[5], "s": {}, "c": {}, "t": [], "f": [], "b": {}}
            causes.append(cur)
        elif ln.startswith(" sym "):
            for part in ln[5:].split(","):
                k, w = part.split(); cur["s"][k] = int(w)
        elif ln.startswith(" cond "):
            for part in ln[6:].split(","):
                k, w = part.split(); cur["c"][k] = int(w)
        elif ln.startswith(" test "): cur["t"].append(ln[6:].strip())
        elif ln.startswith(" fix "): cur["f"].append(ln[5:].strip())
        elif ln.startswith(" note "):
            b, t = ln[6:].split(":", 1); cur["b"][b.strip()] = t.strip()
    sids = {s["id"] for s in syms}
    for c in causes:
        for k in c["s"]: assert k in sids, (c["id"], k)
    used = {k for c in causes for k in c["s"]}
    unused = sids - used
    if unused: print("WARNING symptoms without causes:", unused)
    return {"cats": cats, "syms": syms, "causes": causes}

def lesson_sections(l, suffix=""):
    out = []
    parts = re.split(r"<h3>(.*?)</h3>", l["html"])
    heads = [l["title"]] + parts[1::2]; bodies = [parts[0]] + parts[2::2]
    for k, (hh, bb) in enumerate(zip(heads, bodies)):
        txt = re.sub(r"<[^>]+>", " ", bb); txt = html.unescape(re.sub(r"\s+", " ", txt)).strip()
        if txt: out.append({"id": f"{l['id']}~{k}{suffix}", "l": l["id"], "h": html.unescape(re.sub(r"<[^>]+>", "", hh)), "t": txt[:1500]})
    return out

LANGS = {"fr": 1, "de": 2}

def parse_obdsys(path):
    out = {"S": {}, "T": {}, "F": {}, "N": {}}
    for ln in open(path, encoding="utf-8"):
        if not ln.strip() or ln.startswith("#"): continue
        k, rest = ln[0], ln[2:]
        p = [x.strip() for x in rest.split("|")]
        key = p[0]
        out[k][key] = p[1:] if k in "ST" else p[1]
        if k in "ST": assert len(p) == 3, ("obdsys needs 3 fields", ln)
    return out

def build_lang(code, data, allless):
    """Build window.APPLANG for one language; every part is checked against the English data so nothing silently mismatches."""
    I = f"{SRC}/i18n"
    col = LANGS[code]
    exact, rx = {}, []
    for ln in open(f"{I}/ui.txt", encoding="utf-8"):
        ln = ln.rstrip("\n")
        if not ln.strip() or ln.startswith("#"): continue
        p = [x.strip() for x in ln.split("||")]
        assert len(p) == 3, ("ui.txt needs 3 columns", ln)
        if p[0].startswith("~"): rx.append([p[0][1:], p[col]]); re.compile(p[0][1:])
        else: exact[p[0]] = p[col]
    cats, syms = {}, {}
    for ln in open(f"{I}/{code}/syms.txt", encoding="utf-8"):
        if not ln.strip() or ln.startswith("#"): continue
        if ln.startswith("CAT "):
            k, v = ln[4:].split("|", 1); cats[k.strip()] = v.strip()
        else:
            k, v = ln.split("|", 1); syms[k.strip()] = v.strip()
    en_s = {s["id"] for s in data["diag"]["syms"]}; en_c = {c["id"] for c in data["diag"]["cats"]}
    assert set(syms) == en_s, (code, "symptoms differ", en_s ^ set(syms))
    assert set(cats) == en_c, (code, "categories differ", en_c ^ set(cats))
    sys.path.insert(0, ROOT + "/tools")
    from i18n_causes import parse
    causes = parse(f"{I}/{code}/causes.txt")
    for c in data["diag"]["causes"]:
        q = causes.get(c["id"]); assert q, (code, "missing cause", c["id"])
        assert len(q["t"]) == len(c["t"]) and len(q["f"]) == len(c["f"]) and set(q["b"]) == set(c["b"]), (code, "cause mismatch", c["id"])
    assert set(causes) == {c["id"] for c in data["diag"]["causes"]}
    import fixes as _fx
    tfx = _fx.parse(f"{I}/{code}/fixes.txt")
    for c in data["diag"]["causes"]:
        if "x" not in c: continue
        q = tfx.get(c["id"]); assert q, (code, "missing procedure", c["id"])
        for k in c["x"]: assert len(q[k]) == len(c["x"][k]), (code, "procedure mismatch", c["id"], k, len(c["x"][k]), len(q[k]))
        causes[c["id"]]["x"] = q
    assert set(tfx) <= {c["id"] for c in data["diag"]["causes"] if "x" in c}, (code, "extra procedures", set(tfx))
    levels, lessons = {}, {}
    for ln in open(f"{I}/{code}/titles.txt", encoding="utf-8"):
        if not ln.strip(): continue
        if ln.startswith("%"):
            p = [x.strip() for x in ln[1:].split("|")]; levels[p[0]] = [p[1], p[2]]
        else:
            p = [x.strip() for x in ln.split("|")]; lessons[p[0]] = {"cat": p[1], "title": p[2]}
    alllv = data["levels"] + [data["driver"]] + [b["level"] for b in data["brands"]]
    assert set(levels) == {L["id"] for L in alllv}, (code, "level ids differ")
    assert set(lessons) == {l["id"] for l in allless}, (code, "lesson ids differ", {l["id"] for l in allless} ^ set(lessons))
    en_by_id = {l["id"]: l for l in allless}
    sections = []
    # full lesson translations: any i18n/<code>/<FILE>.txt that uses the lesson format
    for fn in sorted(os.listdir(f"{I}/{code}")):
        if fn in ("causes.txt", "syms.txt", "titles.txt", "synonyms.txt", "obd.txt", "fixes.txt", "models.txt", "diagrams.txt", "obdsys.txt") or not fn.endswith(".txt"): continue
        lv = parse_lessons(f"{I}/{code}/{fn}")
        for l in lv["lessons"]:
            e = en_by_id[l["id"]]
            assert len(l["q"]) == len(e["q"]), (code, l["id"], "question count", len(l["q"]), len(e["q"]))
            for a, b in zip(l["q"], e["q"]):
                assert a["a"] == b["a"], (code, l["id"], "correct answer position differs", a["q"])
            assert bool(l["prac"]) == bool(e["prac"]), (code, l["id"], "practical")
            lessons[l["id"]].update({"html": l["html"], "prac": l["prac"], "q": [{"q": q["q"], "o": q["o"], "e": q["e"]} for q in l["q"]]})
            sections += lesson_sections(dict(l, title=lessons[l["id"]]["title"]), "~" + code)
        levels[lv["id"]] = [lv["name"], lv["desc"]]
    syn = []
    sp = f"{I}/{code}/synonyms.txt"
    if os.path.exists(sp):
        for ln in open(sp, encoding="utf-8"):
            if ln.strip() and not ln.startswith("#"):
                c, v = ln.split("|", 1); c = c.strip()
                assert re.fullmatch(r"[a-z0-9_ ]+", c), (code, "bad canonical", c)
                syn.append([c, [x.strip() for x in v.split(",") if x.strip()]])
    obd = {}
    op = f"{I}/{code}/obd.txt"
    if os.path.exists(op):
        for ln in open(op, encoding="utf-8"):
            if ln.strip():
                c, d, x = ln.rstrip("\n").split("|"); obd[c] = [d, x]
        assert set(obd) == {o["c"] for o in data["obd"]}, (code, "obd codes differ", set(obd) ^ {o["c"] for o in data["obd"]})
    mdl = {}; rules = []
    for ln in open(f"{I}/{code}/models.txt", encoding="utf-8"):
        if not ln.strip() or ln.startswith("#"): continue
        if ln.startswith("~"):
            pat, rep = [x.strip() for x in ln[1:].rstrip("\n").split("||")]; re.compile(pat); rules.append([pat, rep]); continue
        en, tr = [x.strip() for x in ln.rstrip("\n").split("||")]
        assert en not in mdl and tr, (code, "models.txt duplicate/empty", en); mdl[en] = tr
    need = {s for bb in data["brands"] for s in [bb["note"]] + [m["drive"] for m in bb["models"]] + [i for m in bb["models"] for i in m["issues"]]}
    assert need <= set(mdl), (code, "models.txt missing", sorted(need - set(mdl))[:10])
    assert set(mdl) <= need, (code, "models.txt unused", sorted(set(mdl) - need)[:10])
    dgd = {}
    for ln in open(f"{I}/{code}/diagrams.txt", encoding="utf-8"):
        if ln.strip() and not ln.startswith("#"):
            en, tr = [x.strip() for x in ln.rstrip("\n").split("||")]; dgd[en] = tr
    import subprocess
    r = subprocess.run(["node", ROOT + "/tools/dgcheck.js", code], capture_output=True, text=True)
    assert r.returncode == 0, (code, "diagram labels", r.stdout[-800:])
    osys = parse_obdsys(f"{I}/{code}/obdsys.txt")
    for k in "STFN": assert set(osys[k]) == set(data["obdsys"][k]), (code, "obdsys keys differ", k, set(osys[k]) ^ set(data["obdsys"][k]))
    pack = {"osys": osys, "code": code, "dg": dgd, "models": mdl, "mrules": rules, "ui": {"exact": exact, "rx": rx}, "cats": cats, "syms": syms, "causes": causes, "levels": levels, "lessons": lessons, "obd": obd, "syn": syn, "sections": sections}
    with open(f"{DIST}/lang.{code}.js", "w", encoding="utf-8") as f:
        f.write("window.APPLANG=" + json.dumps(pack, ensure_ascii=False, separators=(",", ":")) + ";")
    full = sum(1 for v in lessons.values() if "html" in v)
    print(f"lang {code}: ui={len(exact)}+{len(rx)} rx, syms={len(syms)}, causes={len(causes)}, titles={len(lessons)}, full lessons={full}, syn={len(syn)}, size={os.path.getsize(DIST + '/lang.' + code + '.js')}")

def main():
    levels = [parse_lessons(f"{SRC}/content/{n}.txt") for n in ["L0", "L1", "L2", "L3", "L4", "L5"]]
    driver = parse_lessons(f"{SRC}/content/D.txt")
    brandfiles = {"toyota": "T", "mitsubishi": "M", "mercedes": "MB", "honda": "HO", "volkswagen": "VW", "hyundai": "HY", "bmw": "BM", "nissan": "NI", "man": "MAN", "caterpillar": "CAT", "peugeot": "PG", "renaulttrucks": "RT", "suzuki": "SZ", "kia": "KI", "isuzu": "IS", "mazda": "MZ", "ford": "FD", "sinotruk": "ST", "shacman": "SX", "chinese": "CN"}
    models = json.load(open(f"{SRC}/content/models.json")); models.update(json.load(open(f"{SRC}/content/models2.json"))); models.update(json.load(open(f"{SRC}/content/models3.json"))); models.update(json.load(open(f"{SRC}/content/models4.json")))
    brands = []
    for bid, fn in brandfiles.items():
        lv = parse_lessons(f"{SRC}/content/{fn}.txt")
        m = models[bid]
        brands.append({"id": bid, "name": m["name"], "note": m["note"], "models": m["models"], "level": lv})
    diag = parse_diag(f"{SRC}/content/diag.txt")
    sys.path.insert(0, ROOT + "/tools")
    import fixes as _fx
    FX = _fx.parse(f"{SRC}/content/fixes.txt")
    cids = {c["id"] for c in diag["causes"]}
    assert set(FX) <= cids, ("fixes for unknown causes", set(FX) - cids)
    for c in diag["causes"]:
        if c["id"] in FX: c["x"] = FX[c["id"]]
    assert set(FX) == cids, ("causes without a repair procedure", sorted(cids - set(FX)))
    print(f"procedures: {len(FX)}/{len(cids)} causes")
    obd = [dict(zip(["c", "d", "x", "k", "s", "t"], l.split("|"))) for l in open(f"{SRC}/content/obd.txt", encoding="utf-8").read().splitlines() if l.strip()]
    for o in obd:
        o["k"] = o.get("k", "").split()
        for k in o["k"]: assert k in {c["id"] for c in diag["causes"]}, ("obd links unknown cause", o["c"], k)
    obdsys = parse_obdsys(f"{SRC}/content/obdsys.txt")
    for o in obd:
        assert o.get("s") in obdsys["S"] and o.get("t") in obdsys["T"], ("obd code without system/type explanation", o["c"])
    assert len({o["c"] for o in obd}) == len(obd), "duplicate obd code"
    photos = {}
    pj = ROOT + "/photos/photos.json"
    if os.path.exists(pj):
        photos = json.load(open(pj))
    # drop photo refs that we don't have
    allless = [l for lv in levels for l in lv["lessons"]] + driver["lessons"] + [l for b in brands for l in b["level"]["lessons"]]
    for l in allless:
        l["ph"] = [p for p in l["ph"] if p in photos]
    lessons_n = len(allless); q_n = sum(len(l["q"]) for l in allless)
    sys.path.insert(0, ROOT + "/tools")
    from photo_topics import TOPICS, LABELS
    ptopics = {t["id"]: {"q": t["q"], "n": LABELS[t["id"]], "l": t["lessons"].split(",")} for t in TOPICS}
    for t in TOPICS:
        for lid in t["lessons"].split(","):
            assert lid in {l["id"] for l in allless}, ("unknown lesson in photo topic", t["id"], lid)
    # lesson sections for search
    sections = []
    for l in allless:
        parts = re.split(r"<h3>(.*?)</h3>", l["html"])
        heads = [l["title"]] + parts[1::2]; bodies = [parts[0]] + parts[2::2]
        for k, (hh, bb) in enumerate(zip(heads, bodies)):
            txt = re.sub(r"<[^>]+>", " ", bb); txt = html.unescape(re.sub(r"\s+", " ", txt)).strip()
            if txt: sections.append({"id": f"{l['id']}~{k}", "l": l["id"], "h": html.unescape(re.sub(r"<[^>]+>", "", hh)), "t": txt[:1500]})
    syn = []
    for ln in open(f"{SRC}/content/synonyms.txt", encoding="utf-8"):
        if ln.strip() and not ln.startswith("#"):
            c, v = ln.split("|", 1); syn.append([c.strip(), [x.strip() for x in v.split(",") if x.strip()]])
    stats = json.load(open(f"{SRC}/content/stats.json", encoding="utf-8"))
    catids = {c["id"] for c in diag["cats"]}
    for k in stats["classes"]:
        assert set(stats["sys"][k]["w"]) == catids, ("stats.json: system weights must cover every category", k, catids ^ set(stats["sys"][k]["w"]))
    for k in list(stats["cause"]["m"]) + list(stats["cause_src"]):
        assert k in cids, ("stats.json: unknown cause", k)
    for grp in [stats["age"]["m"], stats["season"]["rain"], stats["season"]["dry"]] + list(stats["road"]["m"].values()):
        for k in grp: assert k in catids, ("stats.json: unknown category", k)
    for grp in ("fuel", "gear"):
        for k, v in stats["fit"][grp].items():
            assert k in cids, ("stats.json fit: unknown cause", k)
            for x in v: assert x in stats["fit"][grp + "s"], ("stats.json fit: unknown value", k, x)
    for k in stats["fit"]["noElectric"]: assert k in cids, ("stats.json fit: unknown cause", k)
    bids = {b["id"] for b in brands}
    assert set(stats["brands"]["share"]) == bids, ("stats.json: brand shares must cover every brand", bids ^ set(stats["brands"]["share"]))
    for b in brands:
        assert b["id"] in stats["models"], ("stats.json: no model ranking", b["id"])
        for pfx in stats["models"][b["id"]]:
            assert any(m["name"].lower().startswith(pfx.lower()) for m in b["models"]), ("stats.json: model prefix matches nothing", b["id"], pfx)
    srcs = set(stats["sources"])
    def _srcs(o):
        if isinstance(o, dict):
            for kk, vv in o.items():
                if kk == "src": assert vv in srcs, ("stats.json: unknown source", vv)
                else: _srcs(vv)
        elif isinstance(o, list):
            for vv in o: _srcs(vv)
    _srcs({k: v for k, v in stats.items() if k != "sources"})
    for vv in stats["cause_src"].values(): assert vv in srcs
    links = json.load(open(f"{SRC}/content/links.json", encoding="utf-8"))
    for g in links["groups"]:
        assert set(g["n"]) == {"en", "fr", "de"}, ("links group needs en/fr/de", g["id"])
        for it in g["items"]:
            assert it["u"].startswith("https://"), ("links: https only", it["n"])
            assert set(it["d"]) == {"en", "fr", "de"}, ("links item needs en/fr/de", it["n"])
            for b in it["b"]: assert b == "all" or b in bids, ("links: unknown brand", it["n"], b)
    data = {"v": VERSION, "links": links, "stats": stats, "ptopics": ptopics, "sections": sections, "syn": syn, "levels": levels, "driver": driver, "brands": brands, "diag": diag, "obd": obd, "obdsys": obdsys,
            "photos": {k: {kk: v[kk] for kk in ("file", "artist", "license", "source", "title")} for k, v in photos.items()}}
    if os.path.exists(DIST): shutil.rmtree(DIST)
    os.makedirs(DIST + "/img")
    for k, v in photos.items():
        shutil.copy(ROOT + "/photos/" + v["file"], DIST + "/img/" + v["file"])
    with open(DIST + "/data.js", "w", encoding="utf-8") as f:
        f.write("window.APPDATA=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";")
    shutil.copy(SRC + "/diagrams.js", DIST + "/diagrams.js"); shutil.copy(SRC + "/diagrams2.js", DIST + "/diagrams2.js"); shutil.copy(SRC + "/diagrams3.js", DIST + "/diagrams3.js"); shutil.copy(SRC + "/search.js", DIST + "/search.js"); shutil.copy(SRC + "/stats.js", DIST + "/stats.js")
    json.dump(stats, open(DIST + "/stats.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    app = open(SRC + "/app.html", encoding="utf-8").read().replace("{{VERSION}}", VERSION)
    open(DIST + "/index.html", "w", encoding="utf-8").write(app)
    for extra in ["sw.js", "manifest.webmanifest", "icon-192.png", "icon-512.png"]:
        if os.path.exists(SRC + "/" + extra): shutil.copy(SRC + "/" + extra, DIST + "/" + extra)
    for code in LANGS: build_lang(code, data, allless)
    sw = DIST + "/sw.js"
    if os.path.exists(sw):
        files = ["./", "index.html", "data.js", "diagrams.js", "diagrams2.js", "diagrams3.js", "search.js", "stats.js", "stats.json", "manifest.webmanifest", "icon-192.png", "icon-512.png"] + [f"lang.{c}.js" for c in LANGS] + ["img/" + v["file"] for v in photos.values()]
        s = open(sw).read().replace("__FILES__", json.dumps(files)).replace("__VER__", VERSION)
        open(sw, "w").write(s)
    print(f"levels={len(levels)} brands={len(brands)} lessons={lessons_n} questions={q_n} symptoms={len(diag['syms'])} causes={len(diag['causes'])} obd={len(obd)} photos={len(photos)}")
    print("data.js size", os.path.getsize(DIST + "/data.js"))

main()
