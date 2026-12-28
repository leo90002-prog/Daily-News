import {T,box,grp,sign,actor,LOOK} from './lib.js';
const W=1080,H=1920,P=Math.PI,{sin,cos,abs,min,max,floor}=Math;
const cl=(x,a=0,b=1)=>min(b,max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
await document.fonts.load('80px P');await document.fonts.load('80px AN');
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
const sc=new T.Scene;sc.background=new T.Color('#070b1f');sc.fog=new T.Fog('#0b1230',55,150);
sc.add(new T.HemisphereLight('#a9c4ff','#2b5a35',1.15));
const sun=new T.DirectionalLight('#fff6e0',2.9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;{const c=sun.shadow.camera;c.left=c.bottom=-17;c.right=c.top=17;c.near=1;c.far=90}sc.add(sun,sun.target);
const rim=new T.DirectionalLight('#5f8dff',1.5);rim.position.set(-10,12,-30);sc.add(rim);
const cm=new T.PerspectiveCamera(40,W/H,.1,300);
const rnd=i=>{const x=sin(i*127.1+3.7)*43758.5453;return x-floor(x)};
// pitch
{const c=document.createElement('canvas');c.width=512;c.height=1024;const q=c.getContext('2d');for(let i=0;i<16;i++){q.fillStyle=i%2?'#2f9e4b':'#268a40';q.fillRect(0,i*64,512,64)}
q.strokeStyle='#f2fff2';q.lineWidth=3;const X=x=>256+x*512/56,Z=z=>512+z*1024/100;q.strokeRect(X(-24),Z(-40),X(24)-X(-24),Z(40)-Z(-40));q.beginPath();q.moveTo(X(-24),512);q.lineTo(X(24),512);q.stroke();q.beginPath();q.ellipse(256,512,70,78,0,0,7);q.stroke();for(const s of[-1,1]){const a=s<0?Z(-40):Z(24);q.strokeRect(X(-14),a,X(14)-X(-14),Z(16)-Z(0));const b=s<0?Z(-40):Z(34);q.strokeRect(X(-9),b,X(9)-X(-9),Z(6)-Z(0))}
const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=16;const m=new T.Mesh(new T.PlaneGeometry(56,100),new T.MeshLambertMaterial({map:t}));m.rotation.x=-P/2;m.receiveShadow=true;sc.add(m)}
// stands + crowd
const crowd=[0,1,2].map(()=>[]);const cc=['#ff7a3d','#ffb03d','#ffffff','#3fb89a','#7a5cff','#ff4f6d','#ffd23e'];
const row=(x,y,z,w,d,ry)=>{const b=box(w,1.6,d,'#27304f',x,y-.8,z,sc);b.rotation.y=ry;b.castShadow=false};
for(let r=0;r<11;r++){const y=2+r*1.5;for(const s of[-1,1]){row(s*(31+r*2),y,0,2.1,112,0);for(let i=0;i<56;i++)crowd[floor(rnd(r*97+i*3+s)*3)].push([s*(31+r*2),y,-55+i*2+rnd(i+r)*.5])
row(0,y,s*(54+r*2),64,2.1,0);for(let i=0;i<30;i++)crowd[floor(rnd(r*31+i*7+s*5)*3)].push([-29+i*2+rnd(i*r)*.5,y,s*(54+r*2)])}}
const CR=crowd.map((a,k)=>{const g=grp(sc),M=new T.Matrix4,b=new T.InstancedMesh(new T.BoxGeometry(1.1,1.3,.8),new T.MeshLambertMaterial(),a.length),h=new T.InstancedMesh(new T.BoxGeometry(.8,.8,.8),new T.MeshLambertMaterial(),a.length);a.forEach((p,i)=>{M.makeTranslation(p[0],p[1]+.65,p[2]);b.setMatrixAt(i,M);M.makeTranslation(p[0],p[1]+1.7,p[2]);h.setMatrixAt(i,M);b.setColorAt(i,new T.Color(cc[floor(rnd(i*5+k)*7)]));h.setColorAt(i,new T.Color(['#f2bd92','#9c6644','#dfa275','#6b4530'][floor(rnd(i*9+k)*4)]))});b.frustumCulled=h.frustumCulled=false;g.add(b,h);return g});
for(const s of[-1,1]){box(.4,1.5,96,'#16204a',s*28.5,.75,0,sc);box(56,1.5,.4,'#16204a',0,.75,s*51,sc);for(let i=0;i<5;i++){const a=sign(['IN THIS TOWN','GO COMETS','SLOW SOUP CO','TURTLE POWER','HOT DOGS'][i],15,1.3,['#ff7a3d','#7a5cff','#ffd23e','#1fae9c','#ff4f6d'][i],i==2?'#222':'#fff',s*28.25,.8,-38+i*19,sc);a.rotation.y=-s*P/2}}
for(let i=0;i<3;i++)sign(['GO COMETS','IN THIS TOWN','HOT DOGS'][i],15,1.3,['#7a5cff','#ff7a3d','#ff4f6d'][i],'#fff',-17+i*17,.8,-50.7,sc);
// floodlights
const gl=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d'),g=q.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(215,230,255,.45)');g.addColorStop(1,'rgba(150,180,255,0)');q.fillStyle=g;q.fillRect(0,0,128,128);return new T.CanvasTexture(c)})();
const glow=(x,y,z,s,p=sc,c='#fff',o=.9)=>{const m=new T.Sprite(new T.SpriteMaterial({map:gl,color:c,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:o,fog:false}));m.position.set(x,y,z);m.scale.setScalar(s);p.add(m);return m};
const wm=new T.MeshBasicMaterial({color:'#fff',fog:false});for(const x of[-30,-12,12,30])for(const z of[-80,80]){box(.8,34,.8,'#3a4568',x,17,z,sc);const g=grp(sc,x,35,z);box(8,4.4,.6,'#222b4a',0,0,0,g);for(let i=0;i<8;i++)box(1.4,1.5,.7,wm,(i%4-1.5)*1.85,floor(i/4)*2-1,0,g);glow(0,0,z<0?1:-1,26,g)}
const fl=[];for(let i=0;i<46;i++)fl.push(glow(0,0,0,2.2));
// scoreboard
const BD=grp(sc,0,27,-62);box(13.4,14,1,'#10162e',0,0,-.6,BD);sign("90+3'",6,2.2,'#10162e','#ffd23e',0,5,0,BD);sign('COMETS',10,2.5,'#10162e','#ff8a4d',0,2.2,0,BD);sign('TURTLES',10,2.5,'#10162e','#4fd6a0',0,-4.6,0,BD);const s1=sign('1 - 1',10,3.8,'#10162e','#fff',0,-1.2,0,BD),s2=sign('2 - 1',10,3.8,'#10162e','#ffd23e',0,-1.2,0,BD);
// goal
const G=grp(sc,0,0,-40);for(const s of[-1,1])box(.34,6.6,.34,'#fff',s*7,3.3,0,G);box(14.3,.34,.34,'#fff',0,6.6,0,G);
const nt=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d');q.strokeStyle='rgba(255,255,255,.95)';q.lineWidth=7;q.strokeRect(0,0,64,64);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t})();
const net=(w,h,x,y,z,ry,rx=0)=>{const g=new T.PlaneGeometry(w,h,28,14),t=nt.clone();t.repeat.set(w/.62,h/.62);t.needsUpdate=true;const m=new T.Mesh(g,new T.MeshBasicMaterial({map:t,transparent:true,side:2,depthWrite:false,opacity:.75}));m.position.set(x,y,z);m.rotation.set(rx,ry,0);G.add(m);return m};
const NB=net(14,6.6,0,3.3,-3.6,0);net(3.6,6.6,-7,3.3,-1.8,P/2);net(3.6,6.6,7,3.3,-1.8,P/2);net(14,3.6,0,6.6,-1.8,0,-P/2);const nb0=NB.geometry.attributes.position.array.slice();
const bulge=(k,x,y)=>{const a=NB.geometry.attributes.position;for(let i=0;i<a.count;i++){const X=nb0[i*3],Y=nb0[i*3+1],d=(X-x)**2+(Y+3.3-y)**2;a.setZ(i,-k*Math.exp(-d/4.5))}a.needsUpdate=true};
// players
LOOK.hero={shirt:'#ff6a2b',pants:'#1c2350',skin:'#d99a6c',hair:'#f4f0e6'};LOOK.mate={shirt:'#ff6a2b',pants:'#1c2350',skin:'#8a5a3c',hair:'#1d1614'};LOOK.mate2={shirt:'#ff6a2b',pants:'#1c2350',skin:'#f0c7a4',hair:'#a8542c',long:1};
LOOK.def={shirt:'#2fae7a',pants:'#f3f6ef',skin:'#f0b98d',hair:'#3d2b22',stache:1};LOOK.def2={shirt:'#2fae7a',pants:'#f3f6ef',skin:'#9c6644',hair:'#17120f'};LOOK.def3={shirt:'#2fae7a',pants:'#f3f6ef',skin:'#f4cdb0',hair:'#d9a441'};LOOK.gk={shirt:'#ffd23e',pants:'#23232e',skin:'#c98b5e',hair:'#2a1c16',cap:'#23232e'};
const AS=[];const pl=(k,n,sock,num='#fff')=>{const a=actor(k,sc,{shoes:k=='hero'?'#f7ff3c':'#20202a'});for(const l of[a.legL,a.legR]){box(.66,.2,.7,a.L.skin,0,-.42,0,l,.04);box(.67,.42,.71,sock,0,-.7,0,l,.06)}const s=sign(String(n),.95,.85,null,num,0,.72,-.415,a.body);s.rotation.y=P;const f=sign(String(n),.5,.45,null,num,.32,.95,.415,a.body);for(const q of[1,-1])box(.08,1.0,.5,'#ffffff',q*.72,.75,0,a.body);AS.push(a);return a};
const he=pl('hero',77,'#ff6a2b'),m1=pl('mate',8,'#ff6a2b'),m2=pl('mate2',14,'#ff6a2b'),d1=pl('def',4,'#2fae7a'),d2=pl('def2',5,'#2fae7a'),d3=pl('def3',3,'#2fae7a'),gk=pl('gk',1,'#ffd23e','#222');
{const nm=sign('ZIGGY',1.15,.3,null,'#fff',0,1.24,-.415,he.body);nm.rotation.y=P;box(1.64,.2,1.52,'#7a5cff',0,.34,-.01,he.skull,.05);for(let i=0;i<4;i++)box(.34,.62-.05*i,.34,'#ff6a2b',0,1.0,.45-i*.35,he.skull,.08)}
for(const h of[gk.armL,gk.armR])box(.62,.6,.7,'#ffffff',0,-1.12,.02,h,.14);
LOOK.fridge={shirt:'#eef3f7',pants:'#cfd8e2',skin:'#b9c4d0',hair:'#8b98a8'};const fr=pl('fridge',1,'#dfe6ee','#3a4664');
{const b=fr.body;box(.1,.75,.12,'#7c8798',.55,.55,.46,b,.03);for(const[c,x,y]of[['#ff4f6d',-.45,1.15],['#ffd23e',-.2,.95],['#4fc3f7',-.5,.75],['#7ddf64',-.15,1.25]])box(.17,.17,.06,c,x,y,.43,b,.02);for(const h of[fr.armL,fr.armR])box(.72,.66,.8,'#4fc3f7',0,-1.12,.02,h,.14)}
// ball
const B=grp(sc),bs=grp(B);{const m=new T.Mesh(new T.SphereGeometry(.52,32,24),new T.MeshLambertMaterial({color:'#fff'}));m.castShadow=true;bs.add(m);const v=new T.IcosahedronGeometry(1).attributes.position,seen=new Set;for(let i=0;i<v.count;i++){const p=new T.Vector3().fromBufferAttribute(v,i),k=p.toArray().map(x=>x.toFixed(2))+'';if(seen.has(k))continue;seen.add(k);const d=new T.Mesh(new T.CircleGeometry(.19,5),new T.MeshLambertMaterial({color:'#23263a'}));d.position.copy(p).multiplyScalar(.513);d.lookAt(p.clone().multiplyScalar(5));bs.add(d)}}
const tr=[];for(let i=0;i<22;i++)tr.push(glow(0,0,0,1,sc,i%2?'#ff8a2b':'#ffd45a',.6));
const trail=(on,dx,dy,dz)=>tr.forEach((s,i)=>{s.visible=on;if(on){const k=i/22;s.position.set(B.position.x-dx*k,B.position.y-dy*k,B.position.z-dz*k);s.scale.setScalar(2.1*(1-k)+.3);s.material.opacity=.65*(1-k)}});
const ball=(x,y,z,r=0)=>{B.visible=true;B.position.set(x,y,z);bs.rotation.set(r,r*.3,0)};
const cf=[];for(let i=0;i<150;i++)cf.push(box(.3,.02,.2,new T.MeshLambertMaterial({color:cc[i%7],side:2}),0,0,0,sc));
const gr=[];for(let i=0;i<26;i++)gr.push(box(.12,.26,.05,i%2?'#3fbf5c':'#1f7a38',0,0,0,sc));
const grass=(t,x,z,dir=1)=>gr.forEach((m,i)=>{m.visible=t>0&&t<.9;const a=rnd(i)*6.28,v=1.5+rnd(i+9)*3;m.position.set(x+cos(a)*v*t,max(.05,.1+(3+rnd(i+3)*4)*t-9*t*t),z+sin(a)*v*t+dir*t*3);m.rotation.set(t*9+i,i,t*7)});
let fx={};
const cam=(p,l,f=42,roll=0)=>{cm.position.set(...p);cm.fov=f;cm.up.set(sin(roll),cos(roll),0);cm.updateProjectionMatrix();cm.lookAt(...l);sun.target.position.set(l[0],max(0,l[1]-2),l[2]);sun.position.copy(sun.target.position).add(new T.Vector3(12,24,cm.position.z<l[2]?-16:16))};
const kneel=a=>{a.hip.position.y=.42;a.legL.rotation.x=a.legR.rotation.x=1.45;a.legL.rotation.z=.12;a.legR.rotation.z=-.12};
const bike=(t)=>{// hip path, impact at t=2
 const k=ss(0,1.7,t),y=mix(1.15,4.3,sin(cl(t/2.1)*P/2))-max(0,t-2)*1.2;he.hip.position.y=y;he.hip.rotation.x=-mix(0,1.75,k);he.legR.rotation.x=t<1.5?mix(.5,.9,k):mix(.9,-1.85,ss(1.5,2.0,t));he.legL.rotation.x=t<1.5?mix(0,-1.5,k):mix(-1.5,.35,ss(1.5,2.1,t));he.armL.rotation.set(-.3,0,mix(.3,1.7,k));he.armR.rotation.set(-.3,0,-mix(.3,1.7,k));he.head.rotation.x=.35*k;he.f(t>1.5?'mad':'ok',t>1.7?1:0)};
const S=[
[0,2,t=>{he.at(0,0,5-t*1.5,P).walk(t,4.2,.45);d1.at(-6,0,-14);d2.at(5,0,-17);d3.at(-1,0,-21);gk.at(0,0,-39);for(const a of[d1,d2,d3,gk]){a.idle(t);a.armL.rotation.z=.5;a.armR.rotation.z=-.5}ball(0,.52,-4);cam([1.1-t*.25,1.0+t*.25,12.6-t*1.9],[0,3.4,-2],46);fx.sat=.35}],
[2,3,t=>{cam([0,17+t*.6,-28-t*4],[0,25,-62],44,.04-.05*t);fx.sat=.5}],
[3,4,t=>{he.at(0,0,0);he.f(t<.5?'sleep':'mad');cam([.12,3.75,7.2-t*.5-(t>.5?.8:0)],[0,3.3,0],36);fx.sat=t<.5?.35:1;fx.text=t>.5?'ONE CHANCE':''}],
[4,5.5,t=>{const z=14-13*t;he.at(sin(t*4)*.4,0,z,P).run(t);he.f('mad');ball(.35+sin(t*4)*.4,.52,z-1.6-abs(sin(t*8))*.9,-t*16);d1.at(-2.3,0,z+4.2+t,P).run(t+.1);d3.at(2.6,0,z+6+t,P).run(t+.3);d1.f('pain',1);d3.f('shock');grass((t*2)%.9,.3,z+.6);cam([1.4-t,1.5,z-8.6+t],[.1,2.6,z],46,.07*sin(t*3));fx.lines=.5;fx.echo=.3}],
[5.5,7,t=>{const k=t/1.5,z=mix(-1,-13,k),x=2.6*sin(ss(.15,.85,k)*P);he.at(x,0,z,P-ss(.22,.72,k)*P*2).run(t);he.f('mad');const a=ss(.22,.72,k)*P*2;ball(x+sin(a)*1.2,.52,z-cos(a)*1.4,-t*12);const f=ss(.42,.7,k);d1.at(mix(.2,-1.6,f),0,mix(-8.4,-5.5,f),.1).run(t);d1.body.rotation.x=.2;d1.f(f>.1?'shock':'mad',1);if(f>0){d1.g.rotation.z=f*1.5;d1.g.position.y=.6*f}grass(t-.62,1.8,-7);cam([mix(6.2,4.6,k),mix(4,2.6,k),mix(4,-2,k)],[mix(.6,1.2,k),2.3,mix(-4,-9.5,k)],50,-.06);fx.echo=.3}],
[7,8,t=>{d2.at(0,0,-16,0);d2.legL.rotation.z=.42;d2.legR.rotation.z=-.42;d2.hip.position.y=1.05;d2.armL.rotation.z=1;d2.armR.rotation.z=-1;d2.head.rotation.x=.5;d2.f('shock');if(t>.55){d2.head.rotation.x=.9;d2.body.rotation.x=.5}const zb=mix(-10.5,-21.2,ss(0,1,t)*.6+t*.4);ball(0,.52,zb,-t*16);he.at(mix(0,2.7,ss(.25,.8,t)),0,mix(-8,-17.4,t),P).run(t);he.f('sly');cam([.35,.85,-22.4],[0,1.9,-14],48);fx.lines=.35}],
[8,9,t=>{[d1,d2,d3].forEach((a,i)=>{const s=i*.25,f=ss(s,s+.22,t),x=[-1.9,1.9,0][i],z=[-21,-22,-23.4][i];a.at(x,f*.55,z,P+[.4,-.4,0][i]);a.g.rotation.z=[1,-1,1][i]*f*1.5;a.up(sin(t*20)*.3);a.f(f>.5?'pain':'shock',1);a.legL.rotation.x=f*.8;a.legR.rotation.x=-f*.6});he.at(mix(-1,1,t),0,-19+t*-1-6,P).run(t*.7);ball(mix(-1,1,t),.52,-27-t,-t*9);grass(t-.25,0,-22);cam([0,2.4+t*.4,-11.8-t],[0,1.7,-22],46,.05*sin(t*12));fx.shake=.12*(1-(t*4)%1)}],
[9,10,t=>{he.at(0,0,-26,0);he.legR.rotation.x=-1.3*sin(cl(t*2.4)*P);he.head.rotation.x=-.55*ss(.2,.6,t);he.armL.rotation.z=.9;he.armR.rotation.z=-.9;he.f(t>.4?'shock':'mad');ball(.2,1.2+7.4*ss(.12,1.1,t),-25.1,-t*9);cam([1.7,.7,-19.4],[.1,3.2+t*2.2,-26],52,-.08);fx.echo=.2}],
[10,12.5,t=>{he.at(0,0,-26,0);bike(t);const hit=t>=2;if(!hit)ball(0,mix(8.6,5.75,t/2),mix(-25.1,-25.7,t/2),-t*2);else ball(.4*(t-2)*2,5.75-(t-2)*1.1,-25.7-(t-2)*24,-t*20);trail(hit,.5,-.6,-4.5*cl((t-2)*5));gk.at(0,0,-39).idle(t);gk.armL.rotation.z=1.2;gk.armR.rotation.z=-1.2;d1.at(-8.5,0,-32.5,.9);d2.at(7,0,-35,-.6);d1.f('shock');d2.f('shock');d1.up();d2.up();const a=mix(1.75,.8,ss(0,2.5,t)),r=mix(12,10.6,ss(0,2,t));cam([sin(a)*r,mix(1.6,3.4,t/2.5),-26+cos(a)*r],[0,mix(3.6,4.5,ss(0,1.6,t)),-26.3],46,mix(-.14,.06,t/2.5));fx.flash=hit?1-(t-2)/.22:0;fx.shake=hit?.35*max(0,1-(t-2)*3):0;fx.lines=hit?.8:0;fx.ca=hit?max(0,1-(t-2)*3):0}],
[12.5,13.25,t=>{const z=mix(-31,-36.5,t/.75);ball(1.6+t*1.2,5.1-t*.3,z,-t*26);trail(true,-.6,.5,-6.5);he.at(0,0,-26,0);bike(2.4);cam([B.position.x+.4,B.position.y-.5,z-3.7],[B.position.x-.35,B.position.y-.1,z],56,.18*sin(t*8));fx.lines=1;fx.shake=.05}],
[13.25,14.25,t=>{const k=cl(t/.34),hit=t>.34;ball(mix(2.4,4.7,k),mix(4.9,4.9,k)-(hit?ss(0,.6,t-.34)*4.2:0),mix(-35,-42.9,k)+(hit?.6*ss(0,.4,t-.34):0),-t*14);trail(!hit,1.6,0,-6);const b=hit?1.9*Math.exp(-(t-.34)*3.2)*cos((t-.34)*9)+.25:0;bulge(b,4.7,4.9);gk.at(mix(0,2.6,ss(0,.42,t)),mix(0,1.6,sin(cl(t/.7)*P)),-39.2);gk.g.rotation.z=-ss(0,.4,t)*1.25;gk.up();gk.f('shock',1);d1.at(-3,0,-34,P);d2.at(6.5,0,-33,P);d1.up();cam([-.6,2.4,-22.6-t*.8],[2.9,3.4,-40],48,.05);fx.flash=hit?.85-(t-.34)/.2:0;fx.shake=hit?.4*max(0,1-(t-.34)*2.6):0;fx.ca=hit?max(0,1-(t-.34)*3):0;fx.cheer=1}],
[14.25,17,t=>{const z=mix(-30,-20.5,1-(1-cl(t/1.3))**2.4);he.at(0,0,z);kneel(he);he.body.rotation.x=-.25;he.armL.rotation.set(-.3,0,2.1+sin(t*9)*.08);he.armR.rotation.set(-.3,0,-2.1-sin(t*9)*.08);he.f('joy',1);m1.at(-2.1,abs(sin(t*7))*.9,z-4).up(sin(t*9)*.3);m2.at(2.2,abs(sin(t*7+1))*.9,z-5).up(sin(t*9)*.3);m1.f('joy',1);m2.f('joy',1);gk.at(5,0,-38.5,-.4);kneel(gk);gk.head.rotation.x=.6;gk.f('sad');grass((t*1.4)%.9*(t<1.2),0,z+.8);bulge(.25,4.7,4.9);ball(4.6,.52,-42.4);cf.forEach((m,i)=>{m.visible=true;const u=t*(1.6+rnd(i)*1.4);m.position.set((rnd(i+50)-.5)*13+sin(t*2+i)*.6,13-(rnd(i+20)*12+u*2.0)%13,z-6+rnd(i+70)*11);m.rotation.set(t*5+i,t*3,i)});cam([sin(t*.7)*1.3,1.9,z+mix(8.8,7.4,ss(0,2.7,t))],[0,3.35,z-1],50,0);fx.cheer=1;fx.goal=t;BD.visible=false}],
[17,19.5,t=>{fr.at(0,0,-39.6,0,1.62).idle(t*.5);fr.armL.rotation.set(-.2,0,1.25+sin(t*2)*.05);fr.armR.rotation.set(-.2,0,-1.25-sin(t*2)*.05);fr.f(t<1?'sleep':'mad');ball(0,.52,-30.5);cam([.4,1.0+t*.15,-22.5-t*1.3],[0,3.9,-40],46,.03);fx.sat=t<1?.3:.75;fx.dark=t<1?.45:.12;fx.next=t;BD.visible=false}]
];
window.D={id:'ziggy77_ep01',lines:S.map(s=>({t0:s[0],sd:s[1]-s[0],d:s[1]-s[0]}))};window.N=19.5*30;
const out=document.createElement('canvas');out.width=W;out.height=H;const q=out.getContext('2d');document.body.append(out);
const vg=q.createRadialGradient(W/2,H*.48,H*.3,W/2,H*.48,H*.68);vg.addColorStop(0,'rgba(0,0,10,0)');vg.addColorStop(1,'rgba(0,0,14,.62)');
const txt=(s,y,z,f,k,rot=0)=>{q.save();q.translate(W/2,y);q.rotate(rot);q.scale(k,k);q.font=`${z}px AN`;q.textAlign='center';q.textBaseline='middle';q.lineJoin='round';q.lineWidth=z*.12;q.strokeStyle='#0b0d1c';q.strokeText(s,0,0);q.fillStyle=f;q.fillText(s,0,0);q.restore()};
let last=-9;
window.frame=n=>{const t=n/30+1e-4,s=S.find(s=>t<s[1])??S.at(-1),lt=t-s[0];fx={sat:1};AS.forEach(a=>{a.reset();a.g.visible=false;const at=a.at;a.at=(...v)=>{a.g.visible=true;return at(...v)}});B.visible=false;trail(false);cf.forEach(m=>m.visible=false);gr.forEach(m=>m.visible=false);bulge(0,0,0);s1.visible=t<13.6;s2.visible=!s1.visible;BD.visible=true;
 s[2](lt);const ch=fx.cheer?1:.25;CR.forEach((g,i)=>g.position.y=abs(sin(t*(fx.cheer?9:4)+i*1.1))*.9*ch);
 fl.forEach((m,i)=>{const h=floor(t*9)+i*13;m.visible=rnd(h)<(fx.cheer?.6:.25);const a=crowd[i%3][floor(rnd(h+1)*crowd[i%3].length)];m.position.set(a[0],a[1]+2,a[2]);m.position.x-=Math.sign(a[0])*(abs(a[0])>30?1:0)});
 if(fx.shake){cm.position.x+=(rnd(n)-.5)*fx.shake*2;cm.position.y+=(rnd(n+99)-.5)*fx.shake*2}
 R.render(sc,cm);
 const drop=t>=4&&t<10||t>=12,bt=(t*2)%1,z=1+(drop?.055*Math.exp(-bt*7):0),dw=W*z,dh=H*z;
 q.globalAlpha=fx.echo&&last==n-1?1-fx.echo:1;q.filter=fx.sat<1?`saturate(${fx.sat}) contrast(1.12)`:'none';q.drawImage(R.domElement,(W-dw)/2,(H-dh)/2,dw,dh);q.filter='none';q.globalAlpha=1;last=n;
 if(fx.ca>.05){q.globalCompositeOperation='lighten';q.globalAlpha=.5*fx.ca;q.drawImage(R.domElement,-22*fx.ca,0,W,H);q.drawImage(R.domElement,22*fx.ca,0,W,H);q.globalAlpha=1;q.globalCompositeOperation='source-over'}
 if(fx.lines){q.fillStyle=`rgba(255,255,255,${.34*fx.lines})`;for(let i=0;i<34;i++){const a=rnd(i+floor(n/2)*37)*6.283,r=560+rnd(i*3+n)*330,w=.008+rnd(i+n*7)*.012,c=[W/2,H*.47];q.beginPath();q.moveTo(c[0]+cos(a)*r*.8,c[1]+sin(a)*r*1.25);q.lineTo(c[0]+cos(a-w)*2000,c[1]+sin(a-w)*2000);q.lineTo(c[0]+cos(a+w)*2000,c[1]+sin(a+w)*2000);q.fill()}}
 q.fillStyle=vg;q.fillRect(0,0,W,H);
 if(fx.dark){q.fillStyle=`rgba(0,0,12,${fx.dark})`;q.fillRect(0,0,W,H)}
 if(t>.25&&t<2){const k=1+.5*Math.exp(-(t-.25)*12);txt('ZIGGY 77',300,210,'#ff8a3d',k);txt('EPISODE 1: THE 93RD MINUTE',470,76,'#ffffff',k)}
 if(fx.next>1){const k=1+.5*Math.exp(-(fx.next-1)*12);txt('NEXT: THE FRIDGE',1540,140,'#8fe3ff',k)}
 if(fx.text)txt(fx.text,1500,190,'#ffffff',1+.5*Math.exp(-(lt-.5)*14));
 if(fx.goal!=null){const g=fx.goal,k=1+1.6*Math.exp(-g*11)+.05*Math.exp(-bt*6);txt('GOOOAL!',430,310,floor(t*4)%2?'#ffd23e':'#ffffff',k,-.05);if(g>.75)txt("90+3'  ZIGGY 77",1500,104,'#ffffff',1+.5*Math.exp(-(g-.75)*14))}
 const f=max(fx.flash||0,t>=4&&t<4.2?1-(t-4)/.2:0,t>=14.25&&t<14.37?.7:0);if(f>0){q.fillStyle=`rgba(255,255,255,${min(1,f)})`;q.fillRect(0,0,W,H)}
 const b=t<.4?1-t/.4:t>19.2?(t-19.2)/.3:t>16.85&&t<17?.8:(abs(t-2)<.05||abs(t-3)<.05)?.7:0;if(b>0){q.fillStyle=`rgba(0,0,0,${b})`;q.fillRect(0,0,W,H)}};
window.jpg=n=>{frame(n);return out.toDataURL('image/jpeg',.92)};window.ready=1;
