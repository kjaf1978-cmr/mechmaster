import re
def parse(path):
    out={}; cur=None
    for raw in open(path,encoding='utf-8'):
        line=raw.rstrip('\n')
        if not line.strip(): continue
        if line.startswith('C '):
            i,n=line[2:].split('|',1); cur={'n':n.strip(),'t':[],'f':[],'b':{}}; out[i.strip()]=cur
        elif line.startswith(' t '): cur['t'].append(line[3:].strip())
        elif line.startswith(' f '): cur['f'].append(line[3:].strip())
        elif line.startswith(' n '):
            k,v=line[3:].split(':',1); cur['b'][k.strip()]=v.strip()
        else: raise SystemExit(f'{path}: bad line {line!r}')
    return out
