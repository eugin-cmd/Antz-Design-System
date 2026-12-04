import sys,re,glob
sys.path.insert(0,sys.argv[1])  # folder holding consolidate.py (tools/)
from consolidate import make
SCOPES=dict(a.split('=') for a in sys.argv[3].split(','))
ROOTNAME=sys.argv[2]
RENAME={tuple(k.split(':')):v for k,v in (a.split('=') for a in sys.argv[4].split(',') if a)}
KEEP=set(sys.argv[5].split(',')) if len(sys.argv)>5 and sys.argv[5] else set()
_,cmap=make(ROOTNAME,SCOPES,RENAME)
alt='|'.join(sorted(map(re.escape,SCOPES),key=len,reverse=True))
tok=re.compile(r'(?<![\w-])(\.?)('+alt+r')(__[a-z0-9-]+|--[a-z0-9{}-]+)?(?![\w-])')
def plain(m):
    dot,b,rest=m.group(1),m.group(2),m.group(3) or ''
    if b+rest in KEEP: return m.group(0)
    if not dot and not rest and '-' not in b: return m.group(0)  # a bare one-word name (figures) is also English or code
    if not rest: return f'{dot}{ROOTNAME}--{SCOPES[b]}'
    if rest.startswith('--'): return f'{dot}{ROOTNAME}{rest}'
    el=rest[2:]; base=el.split('--')[0]
    return f'{dot}{ROOTNAME}__{RENAME.get((b,base),base)}'+('--'+el.split('--',1)[1] if '--' in el else '')
def fix_classes(m):
    q,val=m.group(1),m.group(2)
    if not tok.search(val): return m.group(0)
    toks=val.split(' ')
    if any(t in KEEP for t in toks): toks=[t if t in KEEP else cmap(t) for t in toks]; return f'class={q}'+' '.join(toks)+q
    return f'class={q}'+cmap(val)+q
files=[f for p in sys.argv[6:] for f in sorted(glob.glob(p, recursive=True))]
changed=0
for f in files:
    t=open(f).read()
    t2=re.sub(r'class=(\\?")((?:(?!\1).)*?)\1',fix_classes,t)
    t2=tok.sub(plain,t2)
    if t2!=t: open(f,'w').write(t2); changed+=1
print('files changed',changed)
