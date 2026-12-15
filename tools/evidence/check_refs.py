import json,sys
from pathlib import Path
data=json.loads(Path(sys.argv[1] if len(sys.argv)>1 else 'evidence.json').read_text())
errors=[]
index={}
seen=set()
for source in data['sources']:
    key=source['id']
    if key in index: errors.append('duplicate source '+key)
    index[key]=[]
    if source.get('status')=='superseded': errors.append('superseded '+key)
    if not source.get('url'): errors.append('missing source link '+key)
for c in data['claims']:
    key=c['id']
    if key in seen: errors.append('duplicate claim '+key)
    seen.add(key)
    if not c.get('where') or not c.get('source') or not c.get('locator'): errors.append('missing evidence or usage '+key)
    if c.get('source') not in index: errors.append('unknown source '+key)
    else: index[c['source']].append(key+' — '+str(c.get('where')))
    if c.get('status')!='approved':print('Review pending:',key)
for k,v in index.items():
    print(k,'→',', '.join(v) or 'UNUSED')
    if not v:errors.append('unused source '+k)
print('Structural checks only. No clinical verification or web access.')
for e in errors: print('ERROR:',e)
sys.exit(bool(errors))
