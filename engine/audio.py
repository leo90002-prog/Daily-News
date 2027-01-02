import json,re,sys,numpy as np,soundfile as sf,sherpa_onnx as so
from script import V
M='kokoro-multi-lang-v1_0/';SR=24000
tts=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(kokoro=so.OfflineTtsKokoroModelConfig(model=M+'model.onnx',voices=M+'voices.bin',tokens=M+'tokens.txt',data_dir=M+'espeak-ng-data',lexicon=M+'lexicon-us-en.txt',lang='en-us'),num_threads=2)))
R=np.random.default_rng(3)
def T(d):return np.arange(int(d*SR))/SR
def lp(x,k):
    return np.convolve(x,np.hanning(k)/np.hanning(k).sum(),'same')
def sfx(n):
    if n=='whoosh':t=T(.7);x=lp(R.normal(size=t.size),9)*np.sin(np.pi*t/.7)**2*1.1;return x*.7+.18*np.sin(2*np.pi*(200*t+500*t*t))*np.sin(np.pi*t/.7)
    if n=='pop':t=T(.13);return np.sin(2*np.pi*(380*t+2600*t*t))*np.exp(-t*28)*.8
    if n=='boing':t=T(.5);return np.sin(2*np.pi*(170*t+160*t*t)+3*np.sin(2*np.pi*14*t))*np.exp(-t*6)*.6
    if n=='thud':t=T(.4);return np.sin(2*np.pi*(95*t-60*t*t))*np.exp(-t*12)+lp(R.normal(size=t.size),30)*np.exp(-t*20)
    if n in('twinkle','bell'):
        o=np.zeros(int(.95*SR));f=[1047,1319,1568,2093] if n=='twinkle' else [1319,1047,1175,784]
        for i,a in enumerate(f):
            t=T(.5);s=int(i*.11*SR);o[s:s+t.size]+=np.sin(2*np.pi*a*t)*np.exp(-t*9)*.3
        return o
    if n=='ice':t=T(.6);return sum(np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,k in((2300,11),(3170,14),(4400,18)))*.22+R.normal(size=t.size)*np.exp(-t*45)*.4
    if n in('rain','sizzle'):t=T(1.8);x=R.normal(size=t.size);x=x-lp(x,7) if n=='sizzle' else lp(x,5);return x*np.sin(np.pi*t/1.8)*(.12 if n=='sizzle' else .3)
    if n=='thunder':t=T(1.8);return lp(R.normal(size=t.size),60)*np.exp(-t*2.2)*4+R.normal(size=t.size)*np.exp(-t*25)*.5
    if n=='splash':t=T(.7);x=R.normal(size=t.size);return (lp(x,7)*2.2+.25*np.sin(2*np.pi*(500*t+300*np.sin(9*t))))*np.exp(-t*6)*np.minimum(1,t*40)*.7
    if n=='crunch':t=T(.45);x=R.normal(size=t.size);return lp(x,3)*(np.sin(2*np.pi*13*t)**6+.15)*np.exp(-t*5)*1.1
    if n=='quack':t=T(.28);f=420-250*t;return np.tanh(3*np.sin(2*np.pi*f*t))*(.6+.4*np.sin(2*np.pi*60*t))*np.exp(-t*9)*np.minimum(1,t*60)*.45
    if n=='tuba':t=T(.75);f=58+10*np.exp(-t*9);return np.tanh(2.2*sum(np.sin(2*np.pi*np.cumsum(f)/SR*k)/k**.8 for k in range(1,8)))*np.minimum(1,t*30)*np.exp(-np.maximum(0,t-.4)*9)*.9
    if n=='drum':t=T(.25);return R.normal(size=t.size)*np.exp(-t*22)*.5+np.sin(2*np.pi*(190*t-120*t*t))*np.exp(-t*16)*.8
    if n=='ding':t=T(1.3);return sum(np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,k in((3136,3.5),(5010,5),(7900,8)))*.3
    if n=='honk':t=T(.34);f=330+130*np.minimum(1,t*9)-160*t;ph=2*np.pi*np.cumsum(f)/SR;return np.tanh(2.5*(np.sin(ph)+.6*np.sin(2*ph+.4)+.4*np.sin(3*ph)))*np.sin(np.pi*t/.34)**.5*.45
    if n=='knock':
        o=np.zeros(int(.8*SR))
        for i in range(3):
            t=T(.15);s=int(i*.2*SR);o[s:s+t.size]+=np.sin(2*np.pi*(210*t-200*t*t))*np.exp(-t*35)*1.3
        return o
    if n=='cluck':t=T(.25);return np.sign(np.sin(2*np.pi*(700*t+900*t*t)))*np.exp(-t*14)*.12
def music(d,seed):
    bpm=[112,120,126,108,124,116,118,104,114,122][seed];b=60/bpm;o=np.zeros(int(d*SR)+SR)
    root=[0,2,-3,5,4,-1,3,-2,1,-4][seed];ch=[[0,4,7],[9,12,16],[5,9,12],[7,11,14]]
    n=int(d/(b/2))+1;pat=[0,2,1,2,0,1,2,1]
    for i in range(n):
        c=ch[(i//8)%4];s=int(i*b/2*SR)
        def add(x,g):
            e=min(o.size,s+x.size);o[s:e]+=x[:e-s]*g
        t=T(.32);f=523.25/2*2**((c[(pat[i%8]+seed)%3]+root)/12)
        add((np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)+.15*np.sin(8*np.pi*f*t))*np.exp(-t*11),.16)
        if i%4==0:t=T(.4);f=523.25/8*2**((c[0]+root)/12);add(np.sin(2*np.pi*f*t)*np.exp(-t*5),.3)
        if i%4==2:t=T(.09);add(R.normal(size=t.size)*np.exp(-t*55),.10)
        if i%2:t=T(.03);add(R.normal(size=t.size)*np.exp(-t*150),.05)
    return o[:int(d*SR)]
out=[]
for vi,(id,sky,L) in enumerate(V):
    pos=0;parts=[];lines=[]
    for li,(who,say,cap,fx,*op) in enumerate(L):
        op=op[0] if op else {}
        a=np.array(tts.generate(say,sid=18,speed=1.0).samples)
        ix=np.where(abs(a)>.012)[0];a=a[max(0,ix[0]-300):ix[-1]+1200]
        last=li==len(L)-1;hold=2.0 if last else op.get('hold',.42)
        sd=a.size/SR;d=round((sd+hold)*30)/30
        ws=(cap or say).split();wt=[len(re.sub(r'\W','',w))+1.6+(3.2 if w[-1] in '.!?' else 1.8 if w[-1]==',' else 0) for w in ws]
        wt[-1]-=3.0 if ws[-1][-1] in '.!?' else 0;c=np.cumsum([0]+wt)/sum(wt)*sd
        lines.append(dict(t0=pos,d=d,sd=sd,words=[[w.strip('.,').upper(),float(c[i]),float(c[i+1]),w[-1] in '.!?,'] for i,w in enumerate(ws)]))
        if 'echo' in op:
            b=a.copy();k=int(op['echo']*a.size);b[:k]=0;b[k:k+400]*=np.linspace(0,1,min(400,b[k:k+400].size));a=np.concatenate([a,np.zeros(int(.65*SR))])
            for dl,g in((.17,.5),(.34,.3),(.5,.16)):q=int(dl*SR);a[q:q+b.size]+=b*g
        parts.append((pos,a,sd,fx));pos=round((pos+d)*30)/30
    mix=music(pos,vi)*.34;m=np.ones(mix.size);mix[-int(.4*SR):]*=np.linspace(1,0,int(.4*SR))
    for p,a,sd,fx in parts:
        s=int(p*SR);a=a/abs(a).max()*.85;e=min(mix.size,s+a.size);mix[s:e]+=a[:e-s]
        for n,f in fx:
            x=sfx(n);s2=int((p+f*sd)*SR);e=min(mix.size,s2+x.size);mix[s2:e]+=x[:e-s2]*.4
    mix=np.tanh(mix*1.05)*.92;sf.write(f'out/{id}.wav',mix,SR)
    out.append(dict(id=id,sky=sky,dur=pos,lines=lines));print(id,pos)
json.dump(out,open('timing.json','w'))
print(sum(o['dur'] for o in out))
