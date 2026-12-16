import json
d=json.load(open('/tmp/mla/app.json'))
sys_items={}; order=[]
head=None; cur=None; last=None
def flush():
    global cur
    if cur and head: sys_items[head].append(' '.join(cur.split()))
    cur=None
for x in d:
    if (x['p'],x['c'])!=last:
        flush(); last=(x['p'],x['c'])
        if x['p']==41: head=None
    if x['f']!='Calibri' and x['f']!='Calibri-Bold': continue
    if x['s']!=12.0: continue
    if x['f']=='Calibri-Bold':
        flush(); head=x['t'].strip()
        if head not in sys_items: sys_items[head]=[]; order.append(head)
        continue
    if head is None: continue
    if x['g'] is not None and x['g']<8 and cur is not None: cur+=' '+x['t']
    else: flush(); cur=x['t']
flush()
# fix "/ " spacing preserved as-is
json.dump({'order':order,'items':sys_items},open('/tmp/mla/systems.json','w'),indent=1)
for h in order: print(len(sys_items[h]),h)
print(sum(len(v) for v in sys_items.values()), len({i for v in sys_items.values() for i in v}))
