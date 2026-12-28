import re,json,subprocess,numpy as np,soundfile as sf
SR=44100
src=open('soccer2.js').read()
eps=[(m[0],[float(x) for x in m[1].split(',')],float(m[2]),'sad:1' in m[3]) for m in re.findall(r"id:'(ziggy77_\w+)'.*?hits:\[([\d.,]+)\],cheer:([\d.]+)(.{0,8})",src)]
R=np.random.default_rng(5);T=lambda d:np.arange(int(d*SR))/SR
nz=lambda t:R.normal(size=t.size)
def lp(x,f):
    k=np.exp(-2*np.pi*np.arange(int(SR/f*1.5))*f/SR);k/=k.sum();return np.fft.irfft(np.fft.rfft(x,x.size+k.size)*np.fft.rfft(k,x.size+k.size))[:x.size]
t=T(.4);KICK=np.tanh(2.5*np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*28))))*np.exp(-t*8))
t=T(.25);n=nz(t);CLAP=(n-lp(n,900))*np.exp(-t*17)*.6+np.sin(2*np.pi*190*t)*np.exp(-t*25)*.5
t=T(.06);n=nz(t);HAT=(n-lp(n,5000))*np.exp(-t*70)
def bass(f,d):t=T(d);return np.tanh(3*np.sin(2*np.pi*f*t))*np.exp(-t*2.2)*np.minimum(1,(d-t)*60)
def bell(f):t=T(.3);x=np.sign(np.sin(2*np.pi*f*t))*.5+np.sign(np.sin(2*np.pi*f*1.482*t))*.35;return lp(x,5200)*np.exp(-t*13)
def pluck(f):t=T(.35);return (np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)+.25*np.sin(6*np.pi*f*t))*np.exp(-t*9)*.9
def tone(f,d):t=T(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*2.003*f*t))*np.sin(np.pi*t/d)**.5
_=None
MEL=[[0,_,0,3,5,_,3,0,-2,_,0,_,3,2,0,-2],[0,7,_,5,3,_,5,_,0,7,_,8,7,5,3,_],[0,0,_,0,3,_,2,_,0,0,_,-2,-4,_,-2,_],[7,_,5,_,3,3,_,0,7,_,8,_,7,5,_,3],[0,_,3,_,7,_,3,_,-4,_,0,_,3,_,2,_],[12,_,7,_,8,_,7,3,12,_,10,_,8,7,_,5],[0,3,0,_,5,3,_,0,0,3,0,_,-2,_,-5,_],[0,_,_,0,7,_,8,7,3,_,_,3,5,3,2,_],[0,3,7,_,8,7,_,3,0,3,7,_,10,8,7,_],[0,5,_,3,0,_,5,7,8,_,7,_,5,3,_,0]]
BS=[[0,0,-4,-2],[0,-2,-4,-5],[0,0,3,-2],[0,-4,-2,0],[0,-5,-4,-2],[0,3,-4,-2],[0,0,-2,-5],[0,-4,3,-2],[0,-4,-5,-2],[0,-2,0,3]]
for i,(id,hits,cheer,sad) in enumerate(eps):
    D=19 if id.endswith('ep10') else 18.5;N=int(SR*D);o=np.zeros(N+SR)
    def add(x,t,g=1):
        s=int(t*SR)
        if s>=o.size:return
        e=min(o.size,s+x.size);o[s:e]+=x[:e-s]*g
    root=[220,196,233.1,207.7,174.6,246.9,185,220,196,261.6][i];st=lambda s:root*2**(s/12)
    voice=pluck if i%3==1 else bell;m=MEL[i];bs=BS[i]
    for b in range(4):add(KICK,b,.45);add(KICK,b+.22,.28)
    for s in(-12,-5,0):add(tone(st(s),4),0,.06)
    t=T(2);n=nz(t);add((n-lp(n,300))*(t/2)**3,2,.10);add(np.sin(2*np.pi*(150*t+140*t*t))*(t/2)**2,2,.09)
    def beat(a,b,soft=1):
        x=a
        while x<b-1e-6:
            e=round(x*4)
            if e%4==0 or e%16 in[(7,10),(6,),(3,11),(10,14)][i%4]:add(KICK,x,.78*soft)
            if e%4==2:add(CLAP,x,.4*soft)
            add(HAT,x,.16);add(HAT,x+.125,.09)
            if m[e%16] is not None:add(voice(st(m[e%16]+12)),x,.2)
            if e%2==0:add(bass(st(bs[(e//8)%4]-24),.48),x,.33*soft)
            x+=.25
    beat(4,10,.7 if id.endswith('ep06') else 1);beat(12,16.25 if D<19 else 17)
    for s in(-12,-9,-5):add(tone(st(s),2.1),10,.08)
    t=T(2);n=nz(t);add((n-lp(n,700))*(t/2)**3,10,.12);add(KICK,10,.6);add(KICK,11,.5);add(KICK,11.5,.4)
    if D<19:
        for s in(-24,-23,-12):add(tone(st(s),2.2),16.5,.12)
        add(KICK,16.5,.7);add(KICK,17.3,.8)
    else:
        for s in(-12,-8,-5,0):add(tone(st(s),2.6),16.5,.07)
    t=T(D);env=.05+.05*(t>4)
    if cheer<50:env=env+(.10 if sad else .24)*np.clip((t-cheer)/.15,0,1)*np.exp(-np.clip(t-cheer-1.2,0,9)*.35)
    env=env*(1-.6*((t>10)&(t<12)))*(1-.7*((t>16.5)&(D<19)))
    n=nz(t);c=lp(n,900);c-=lp(c,250);c/=c.std();o[:N]+=c*env*(1+.25*np.sin(2*np.pi*1.7*t))*.55
    if sad and cheer<50:                                  # sad horn for the own goal
        for k,s in enumerate((3,2,1,0)):
            d=.32 if k<3 else .9;t=T(d);f=st(s-5)*(1+.01*np.sin(2*np.pi*6*t));x=lp(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)),1400)*np.minimum(1,t*40)*np.minimum(1,(d-t)*20);add(x,15.35+k*.3,.16)
    if id.endswith('ep06') or id.endswith('ep07'):
        t=T(16.5);n=nz(t);w=(lp(n,2600)-lp(n,500))*(.5 if '06' in id else .35+.25*np.sin(2*np.pi*.4*t));add(w,0,.12)
    for h in hits:
        t=T(.5);g=.8 if h==12 else .5;add(np.sin(2*np.pi*(70*t-35*t*t))*np.exp(-t*9)+lp(nz(t),1500)*np.exp(-t*30)*2,h,g)
        t=T(.3);n=nz(t);add((lp(n,2500)-lp(n,350))*np.sin(np.pi*t/.3)**2*3,max(0,h-.25),.14)
    for a in(0,.22):t=T(.16 if a==0 else .5);add(np.sin(2*np.pi*2900*t+4*np.sin(2*np.pi*38*t))*np.minimum(1,t*80)*np.minimum(1,(t[-1]-t)*60),.35+a,.04)
    x=np.tanh(o[:N]*.95);x[-int(.35*SR):]*=np.linspace(1,0,int(.35*SR));x*=.78/abs(x).max();sf.write(f'out/{id}.wav',np.column_stack([x,np.roll(x,18)]),SR);print(id,D,len(hits),cheer,sad)
