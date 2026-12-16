import json,re
d=json.load(open('/tmp/mla/az.json'))
def parse(p0,p1):
    out=[];cur=None;on=False;last=None
    def flush():
        nonlocal cur
        if cur: out.append(' '.join(cur.split()))
        cur=None
    for x in d:
        if not (p0<=x['p']<=p1): continue
        if (x['p'],x['c'])!=last: flush(); last=(x['p'],x['c']); on=False
        if x['f']=='Calibri-Bold' and x['s']==12.0 and x['t'].startswith('A-Z'): on=True; continue
        if not on: continue
        if x['f']=='Calibri-Bold': flush(); continue
        if x['f']!='Calibri' or x['s']!=12.0: flush(); continue
        if x['g'] is not None and x['g']<8 and cur: cur+=' '+x['t']
        else: flush(); cur=x['t']
    flush(); return out
pres=parse(23,28); cond=parse(29,40)
json.dump({'presentations':pres,'conditions':cond},open('/tmp/mla/az_parsed.json','w'),indent=1)
print(len(pres),len(cond))
s=json.load(open('/tmp/mla/systems.json'))
app={i for v in s['items'].values() for i in v}
print('in A-Z not appendix:',sorted(set(cond)-app)); print('in appendix not A-Z:',sorted(app-set(cond)))
