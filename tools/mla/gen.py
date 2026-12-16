import json,re,sys,os
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.abspath(HERE+'/../..')
sys.path.insert(0,__import__('os').path.dirname(__file__))
from pmap import P
S=json.load(open(HERE+'/systems.json'))
az=json.load(open(HERE+'/az_parsed.json'))
items=S['items']
# merge wrapped heading
items['Peripheral nervous system and neuromuscular junction']=items.pop('neuromuscular junction')
items.pop('Peripheral nervous system and')
systems=[
("blood","Blood and lymph","Blood and lymph","blood","Red cells, white cells, platelets, clotting and the lymph nodes and spleen."),
("skin","Skin and soft tissue","Skin","skin","The skin, hair, nails and the soft tissue beneath."),
("eye","Eye","Eye","eye","The eye, the lids and the visual pathway."),
("endocrine","Endocrine and metabolic","Endocrine and metabolic","gland","Hormones and the body's chemistry: glands, glucose, salts and bone minerals."),
("heart","Heart and vasculature","Heart and vessels","heart","The heart, its valves and rhythm, the arteries and the veins."),
("lungs","Lungs, pleura and airways","Lungs and airways","lungs","The airways, the lungs and the pleura around them."),
("gi","Gastrointestinal tract","Gastrointestinal tract","stomach","From the oesophagus to the anus."),
("liver","Liver, pancreas, biliary system","Liver, pancreas and bile ducts","liver","The liver, the gallbladder and bile ducts, and the pancreas."),
("genetic","Genetic and congenital","Genetic and congenital","dna","Conditions present from conception or birth."),
("gynae","Gynaecological tract","Gynaecology","uterus","The uterus, ovaries, cervix, vagina and vulva."),
("pregnancy","Pregnancy and the puerperium","Pregnancy","pregnancy","Pregnancy, birth and the weeks after."),
("male","Male genitourinary tract","Male genitourinary","male","The prostate, testes, scrotum and penis."),
("brain","Brain and spinal cord","Brain and spinal cord","brain","The central nervous system."),
("nerves","Peripheral nervous system and neuromuscular junction","Nerves and muscles","nerve","Nerves outside the brain and cord, and where nerve meets muscle."),
("mental","Mental health","Mental health","mind","Mood, thought, behaviour and substance use."),
("ent","Ear, nose and throat","Ear, nose and throat","ear","The ears, nose, sinuses, mouth, throat and neck."),
("child","Child health","Child health","child","Conditions met mainly in babies, children and young people."),
("infection","Infections","Infections","microbe","Infections that are taught as their own subject."),
("breast","Breast","Breast","breast","The breast."),
("kidney","Kidneys and urinary tract","Kidneys and urinary tract","kidney","The kidneys, ureters, bladder and urethra."),
("msk","Musculoskeletal","Bones, joints and muscles","bone","Bones, joints, muscles, tendons and the spine."),
("drugs","Drugs and drug effects","Drugs and their effects","pill","Medicines and substances: harms, overdose and interactions."),
("multi","Multi-system diseases","Multi-system","body","Illness that involves several systems at once."),
("other","Other knowledge","Other knowledge","book","Topics that cut across every system."),
]
assert {s[1] for s in systems}==set(items), set(items)^{s[1] for s in systems}
# canonical (A-Z) spellings
canon=az['conditions']
norm=lambda x:re.sub(r'[^a-z0-9]','',x.lower().replace('paenia','penia').replace('coele','cele'))
cmap={norm(c):c for c in canon}
gastro=open(ROOT+'/src/content/gastro/catalogue.ts').read()
gslug={}
for m in re.finditer(r'(c|p)\(\{ slug: "([^"]+)", title: "([^"]+)"',gastro):
    gslug[(m.group(1),m.group(3).replace('/ ','/'))]=m.group(2)
def slugify(t):
    t=re.sub(r'\s*\(including[^)]*\)?','',t); t=t.replace('/',' ').replace("'",'')
    t=re.sub(r'[éè]','e',t)
    return re.sub(r'[^a-z0-9]+','-',t.lower()).strip('-')
used=set(gslug.values()); conds=[]
for slug,label,*_ in systems:
    for raw in items[label]:
        t=cmap.get(norm(raw))
        assert t, raw
        s=gslug.get(('c',t.replace('/ ','/'))) or slugify(t)
        if s in used and ('c',t.replace('/ ','/')) not in gslug: s=s+'-'+slug
        used.add(s); conds.append(dict(slug=s,title=t,system=slug,appendixWording=None if raw==t else raw,gastro=('c',t.replace('/ ','/')) in gslug))
assert len(conds)==len(canon)==len({c['slug'] for c in conds})
csl={c['slug'] for c in conds}
pres=[]
for t in az['presentations']:
    s=gslug.get(('p',t.replace('/ ','/'))) or slugify(t)
    if s in csl: s+='-presentation'
    assert s not in {p['slug'] for p in pres}, s
    pres.append(dict(slug=s,title=t,systems=P[t].split(),gastro=('p',t.replace('/ ','/')) in gslug))
print(len(conds),len(pres), sum(c['gastro'] for c in conds), sum(p['gastro'] for p in pres))
L=[]
L.append('// Generated from the GMC MLA content map, September 2026 update (PDF supplied by the editor, read 2026-12-16).')
L.append('// Do not edit by hand: regenerate from the PDF. Conditions: Appendix A, by body system, in its order, with the')
L.append('// Domain 6 A-Z spelling where the two differ. Presentations: Domain 5 A-Z. Their systems are OUR grouping.')
L.append('import type { MlaCondition, MlaPresentation, MlaSystem } from "./types";\n')
L.append('export const contentMapEdition = { title: "MLA content map", issuer: "General Medical Council", version: "September 2026 update", read: "2026-12-16" };\n')
L.append('export const systems: MlaSystem[] = [')
for s,l,sh,ic,b in systems: L.append('  '+json.dumps(dict(slug=s,label=l,short=sh,icon=ic,blurb=b),ensure_ascii=False)+',')
L.append('];\n')
L.append('export const conditions: MlaCondition[] = [')
for c in conds:
    d={k:v for k,v in c.items() if v not in (None,False)}
    L.append('  '+json.dumps(d,ensure_ascii=False)+',')
L.append('];\n')
L.append('export const presentations: MlaPresentation[] = [')
for p in pres:
    d={k:v for k,v in p.items() if v not in (None,False)}
    L.append('  '+json.dumps(d,ensure_ascii=False)+',')
L.append('];')
open(ROOT+'/src/content/mla/contentMap.ts','w').write('\n'.join(L)+'\n')
