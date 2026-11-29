# Repair procedures: one block per cause.
# C <cause id>
#  ! safety   k you need (tools/parts)   p step   v check the repair   x prevent it
KEYS = {"!": "s", "k": "k", "p": "p", "v": "v", "x": "x"}
def parse(path):
    out, cur = {}, None
    try: lines = open(path, encoding="utf-8").read().splitlines()
    except FileNotFoundError: return out
    for n, line in enumerate(lines, 1):
        if not line.strip() or line.startswith("#"): continue
        if line.startswith("C "):
            cid = line[2:].strip(); assert cid not in out, (path, "duplicate", cid)
            cur = out[cid] = {v: [] for v in KEYS.values()}; continue
        tag, _, txt = line.strip().partition(" ")
        assert cur is not None and tag in KEYS and txt.strip(), f"{path}:{n}: bad line {line!r}"
        cur[KEYS[tag]].append(txt.strip())
    for cid, f in out.items(): assert f["p"] and f["v"], (path, cid, "needs steps and a check")
    return out
