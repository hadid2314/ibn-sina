import pdfplumber,sys,json
f=sys.argv[1]; a,b=int(sys.argv[2]),int(sys.argv[3])
out=[]
with pdfplumber.open(f) as pdf:
    for i in range(a,b):
        pg=pdf.pages[i]; W=pg.width
        for col,(x0,x1) in enumerate(((0,W/2),(W/2,W))):
            c=pg.crop((x0,60,x1,pg.height-50))
            prev=None
            for ln in c.extract_text_lines(return_chars=True):
                font=ln['chars'][0]['fontname'].split('+')[-1]; size=round(ln['chars'][0]['size'],1)
                gap=None if prev is None else round(ln['top']-prev,1)
                prev=ln['bottom']
                out.append(dict(p=i+1,c=col,t=ln['text'],f=font,s=size,g=gap))
json.dump(out,open(sys.argv[4],'w'))
