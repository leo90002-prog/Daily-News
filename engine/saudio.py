import numpy as np,soundfile as sf
SR=44100;D=19.5;N=int(SR*D);R=np.random.default_rng(5);o=np.zeros(N+SR);T=lambda d:np.arange(int(d*SR))/SR
def add(x,t,g=1):
    s=int(t*SR);e=min(o.size,s+x.size);o[s:e]+=x[:e-s]*g
def lp(x,f):
    k=np.exp(-2*np.pi*np.arange(int(SR/f*1.5))*f/SR);k/=k.sum();return np.fft.irfft(np.fft.rfft(x,x.size+k.size)*np.fft.rfft(k,x.size+k.size))[:x.size]
nz=lambda t:R.normal(size=t.size)
t=T(.4);kick=np.tanh(2.5*np.sin(2*np.pi*(48*t+9*(1-np.exp(-t*28))))*np.exp(-t*8))
t=T(.25);n=nz(t);clap=(n-lp(n,900))*np.exp(-t*17)*.6+np.sin(2*np.pi*190*t)*np.exp(-t*25)*.5
t=T(.06);n=nz(t);hat=(n-lp(n,5000))*np.exp(-t*70)
def bass(f,d):t=T(d);return np.tanh(3*np.sin(2*np.pi*f*t))*np.exp(-t*2.2)*np.minimum(1,(d-t)*60)
def bell(f):t=T(.3);x=np.sign(np.sin(2*np.pi*f*t))*.5+np.sign(np.sin(2*np.pi*f*1.482*t))*.35;return lp(x,5200)*np.exp(-t*13)
def tone(f,d):t=T(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*2.003*f*t))*np.sin(np.pi*t/d)**.5
A=220;st=lambda s:A*2**(s/12)
for b in range(4):add(kick,b,.45);add(kick,b+.22,.28)          # heartbeat intro
for s in(-12,-5,-2+0):add(tone(st(s),4),0,.07)
t=T(2);n=nz(t);add((n-lp(n,300+0))*(t/2)**3,2,.10);add(np.sin(2*np.pi*(150*t+140*t*t))*(t/2)**2,2,.10)
mel=[0,0,3,0,7,None,5,3,0,0,3,0,-2,None,-4,-2];bs=[0,0,-4,-2]
def beat(a,b):
    i=0;x=a
    while x<b-1e-6:
        e=round(x*4)
        if e%4==0 or e%16 in(7,10):add(kick,x,.8)
        if e%4==2:add(clap,x,.42)
        add(hat,x,.17);add(hat,x+.125,.09)
        m=mel[e%16]
        if m is not None:add(bell(st(m+12)),x,.2)
        if e%2==0:add(bass(st(bs[(e//8)%4]-24),.48),x,.34)
        x+=.25
beat(4,10);beat(12,16.75)
for s in(-12,-9,-5):add(tone(st(s),2.1),10,.09)                  # slow-motion breath
t=T(2);n=nz(t);add((n-lp(n,700))*(t/2)**3,10,.13);add(kick,10,.6);add(kick,11,.5);add(kick,11.5,.4)
# crowd
t=T(D);env=.05+.05*(t>4)+.10*np.clip((t-12)/1.5,0,1)+.22*np.clip((t-13.55)/.15,0,1)*np.exp(-np.clip(t-14.5,0,9)*.35);env*=1-.6*((t>10)&(t<12));env*=1-.75*(t>17)
n=nz(t);cr=lp(n,900);cr=(cr-lp(cr,250));cr/=cr.std();o[:N]+=cr*env*(1+.25*np.sin(2*np.pi*1.7*t))*.55
def hit(x,g):
    t=T(.5);add(np.sin(2*np.pi*(70*t-35*t*t))*np.exp(-t*9)+lp(nz(t),1500)*np.exp(-t*30)*2,x,g)
def wh(x,d,g):t=T(d);n=nz(t);add((lp(n,2500)-lp(n,350))*np.sin(np.pi*t/d)**2*3,x,g)
hit(4,.7);hit(12,1.0);hit(13.59,.7);hit(9.15,.4)
for x in(5.4,6.9,7.4,8.0,8.25,8.5,8.95):wh(x,.3,.22)
wh(12.4,.9,.35)
for a in(0,.22):t=T(.16 if a==0 else .5);add(np.sin(2*np.pi*2900*t+4*np.sin(2*np.pi*38*t))*np.minimum(1,t*80)*np.minimum(1,(t[-1]-t)*60),.35+a,.05)
hit(17,.9);hit(18,1.0);add(kick,17.5,.4)
for s in(-24,-23,-12):add(tone(st(s),2.4),17,.13)
x=np.tanh(o[:N]*.95);x[-int(.35*SR):]*=np.linspace(1,0,int(.35*SR));x*=.78/abs(x).max();sf.write('out/ziggy77_ep01.wav',np.column_stack([x,np.roll(x,int(.0004*SR))]),SR)
