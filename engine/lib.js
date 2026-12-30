import * as T from 'three';
import {RoundedBoxGeometry as RB} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export {T};
const mc={};export const mat=c=>mc[c]??=new T.MeshLambertMaterial({color:c});
const gc={};
export function box(w,h,d,c,x=0,y=0,z=0,p,r=0){const k=[w,h,d,r]+'';const g=gc[k]??=r?new RB(w,h,d,2,r):new T.BoxGeometry(w,h,d);
 const m=new T.Mesh(g,typeof c=='object'?c:mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p&&p.add(m);return m}
export const grp=(p,x=0,y=0,z=0)=>{const g=new T.Group;g.position.set(x,y,z);p&&p.add(g);return g};
export function sign(txt,w,h,bg,fg,x,y,z,p){const c=document.createElement('canvas');c.width=512;c.height=512*h/w;const q=c.getContext('2d');if(bg){q.fillStyle=bg;q.fillRect(0,0,512,c.height)}q.fillStyle=fg;q.textAlign='center';q.textBaseline='middle';let s=c.height*.7;do{q.font=`${s-=2}px P`}while(q.measureText(txt).width>470);q.fillText(txt,256,c.height*.54);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map:t,transparent:!bg}));m.position.set(x,y,z);p&&p.add(m);return m}
// faces
const fc={};
export function face(e){if(fc[e])return fc[e];const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d');q.lineCap='round';q.lineJoin='round';
 const [ex,op]=e.split('|');const I='#22202b';q.fillStyle=q.strokeStyle=I;q.lineWidth=11;
 const eye=(x,h=46,w=26)=>{q.fillStyle=I;q.beginPath();q.roundRect(x-w/2,108-h/2,w,h,13);q.fill();q.fillStyle='#fff';q.beginPath();q.arc(x+4,108-h/4,6,0,7);q.fill()};
 const ln=(...a)=>{q.beginPath();q.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)q.lineTo(a[i],a[i+1]);q.stroke()};
 const arc=(x,y,r,a,b)=>{q.beginPath();q.arc(x,y,r,a,b);q.stroke()};
 if(ex=='shock'){for(const x of[78,178]){q.fillStyle='#fff';q.beginPath();q.arc(x,104,33,0,7);q.fill();q.lineWidth=7;q.stroke();q.fillStyle=I;q.beginPath();q.arc(x,104,11,0,7);q.fill()}q.lineWidth=11}
 else if(ex=='sleep'||ex=='joy'){for(const x of[78,178])ex=='joy'?arc(x,118,20,Math.PI,0):arc(x,98,20,0,Math.PI)}
 else if(ex=='sly'){eye(78,22,30);eye(178,22,30);ln(54,90,102,90);ln(154,90,202,90)}
 else if(ex=='pain'){ln(58,88,96,108,58,128);ln(198,88,160,108,198,128)}
 else{eye(78);eye(178);if(ex=='sad'){ln(54,74,94,60);ln(202,74,162,60)}if(ex=='mad'){ln(54,58,98,74);ln(202,58,158,74)}}
 const M=(w,h)=>{q.fillStyle='#6b1f2a';q.beginPath();q.roundRect(128-w/2,180-h/2,w,h,Math.min(w,h)/2);q.fill();q.fillStyle='#ff8a8a';q.beginPath();q.ellipse(128,180+h*.28,w*.3,h*.18,0,0,7);q.fill()};
 if(ex=='shock'||ex=='pain')M(56,op=='1'?66:52);else if(op=='1')M(62,40);else if(op=='2')M(40,22);
 else if(ex=='sad'||ex=='mad')arc(128,204,26,Math.PI*1.15,Math.PI*1.85);else if(ex=='sly'){ln(100,180,140,184,164,168)}else if(ex=='sleep')arc(128,180,9,0,7);else arc(128,162,34,Math.PI*.15,Math.PI*.85);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return fc[e]=new T.MeshLambertMaterial({map:t,transparent:true})}
export const LOOK={
 me:{shirt:'#1fae9c',pants:'#4a3f6b',skin:'#f2bd92',hair:'#4a2f26',beanie:'#ff5d5d'},
 baker:{shirt:'#ffffff',pants:'#7c8595',skin:'#e8a97a',hair:'#8a4b2a',chef:1,apron:'#f4c95d'},
 mayor:{shirt:'#2d2f4e',pants:'#2d2f4e',skin:'#f4c7a1',hair:'#c9c9d3',top:1,sash:'#e63e5c'},
 granny:{shirt:'#a05bc4',pants:'#6c4a8a',skin:'#f4cdb0',hair:'#e6e6ee',bun:1,glasses:1},
 dad:{shirt:'#3f9b57',pants:'#6b5a49',skin:'#dfa275',hair:'#2d2320',stache:1},
 friend:{shirt:'#e8507a',pants:'#45507a',skin:'#9c6644',hair:'#231a18'},
 teacher:{shirt:'#2e9bd6',pants:'#374151',skin:'#c98b5e',hair:'#6a2c1c',long:1,glasses:1},
 driver:{shirt:'#5aa7e8',pants:'#263252',skin:'#f0b98d',hair:'#3d2b22',cap:'#263252'},
 cop:{shirt:'#2f4fa3',pants:'#1f2d5c',skin:'#b87a50',hair:'#231a18',cap:'#1f2d5c'},
 robber:{shirt:'#f0f0f0',pants:'#2a2a33',skin:'#f0b98d',hair:'#222',cap:'#2a2a33',stripes:1},
 mail:{shirt:'#4f79c9',pants:'#33405f',skin:'#8a5a3c',hair:'#1d1614',cap:'#c94f4f'},
 sales:{shirt:'#f2c230',pants:'#5b4636',skin:'#f0b98d',hair:'#a8642c',stache:1,tie:'#d63a3a'},
 neigh:{shirt:'#f59ab5',pants:'#4d7a78',skin:'#f0c7a4',hair:'#d9a441',long:1}};
export function actor(k,p,o={}){const L={...LOOK[k],...o},g=grp(p),A={g,L};
 const R=.12;A.hip=grp(g,0,1.15,0);
 A.legL=grp(A.hip,.36,0,0);A.legR=grp(A.hip,-.36,0,0);
 for(const l of[A.legL,A.legR]){box(.62,1.0,.66,L.pants,0,-.48,0,l,R);A['s'+(l==A.legL?'L':'R')]=box(.68,.32,.92,L.shoes??'#33303a',0,-.99,.1,l,R)}
 A.body=grp(A.hip);box(1.42,1.45,.8,L.shirt,0,.7,0,A.body,.16);
 if(L.apron)box(1.1,1.2,.1,L.apron,0,.55,.4,A.body);
 if(L.sash){const s=box(.3,1.75,.08,L.sash,0,.7,.41,A.body);s.rotation.z=.6}
 if(L.stripes)for(let i=0;i<3;i++)box(1.46,.18,.84,'#2a2a33',0,.3+i*.42,0,A.body);
 if(L.tie)box(.22,.9,.08,L.tie,0,.85,.42,A.body);
 if(k=='me'){box(.9,.42,.12,'#17907f',0,.38,.38,A.body,.05);box(1.0,.3,.5,'#17907f',0,1.4,-.25,A.body,.1)}
 for(const s of[1,-1]){const a=grp(A.body,s*.95,1.28,0);box(.46,1.05,.56,L.shirt,0,-.42,0,a,R);box(.42,.4,.5,L.skin,0,-1.08,0,a,R);A[s>0?'armL':'armR']=a;A[s>0?'handL':'handR']=grp(a,0,-1.2,.1)}
 A.head=grp(A.body,0,1.45,0);const h=grp(A.head,0,.72,0);A.skull=h;box(1.5,1.4,1.36,L.skin,0,0,0,h,.2);
 A.face=new T.Mesh(new T.PlaneGeometry(1.28,1.28),face('ok|0'));A.face.position.set(0,-.02,.695);h.add(A.face);
 if(L.beanie){box(1.6,.62,1.48,L.beanie,0,.56,-.02,h,.2);box(1.66,.26,1.54,'#2b3a67',0,.32,-.02,h,.08);box(.4,.36,.4,'#fff2d8',0,1.0,0,h,.12);box(1.54,.5,.5,L.hair,0,-.05,-.5,h,.1)}
 else if(!L.bald){box(1.6,.42,1.48,L.hair,0,.62,-.03,h,.14);box(1.6,1.0,.5,L.hair,0,.2,-.5,h,.12)}
 if(L.long){box(.3,1.5,.9,L.hair,.78,-.1,-.2,h,.1);box(.3,1.5,.9,L.hair,-.78,-.1,-.2,h,.1);box(1.6,1.6,.35,L.hair,0,-.15,-.62,h,.1)}
 if(L.bun)box(.75,.7,.75,L.hair,0,1.08,-.2,h,.2);
 if(L.chef){box(1.5,.35,1.4,'#fff',0,.85,0,h,.08);box(1.75,.75,1.65,'#fff',0,1.3,0,h,.28)}
 if(L.top){box(1.95,.14,1.85,'#22222c',0,.82,0,h,.05);box(1.3,1.1,1.25,'#22222c',0,1.4,0,h,.06);box(1.34,.24,1.29,'#e63e5c',0,1.0,0,h,.04)}
 if(L.cap){box(1.64,.44,1.52,L.cap,0,.72,0,h,.14);box(1.3,.12,.6,L.cap,0,.55,.88,h,.04)}
 if(L.stache)box(.72,.18,.14,L.hair,0,-.2,.72,h,.05);
 if(L.glasses)for(const s of[1,-1]){for(const[w,H,x,y]of[[.46,.05,0,.21],[.46,.05,0,-.21],[.05,.46,.21,0],[.05,.46,-.21,0]])box(w,H,.06,'#3b2a4a',s*.27+x,.08+y,.74,h)}
 A.ex='ok';A.op=0;
 A.f=(e,op=0)=>{A.face.material=face(e+'|'+op)};
 A.reset=()=>{g.position.set(0,0,0);g.rotation.set(0,0,0);g.scale.setScalar(1);g.visible=true;A.hip.position.y=1.15;for(const q of[A.hip,A.body,A.head,A.armL,A.armR,A.legL,A.legR])q.rotation.set(0,0,0);A.head.scale.setScalar(1);A.armL.rotation.z=.1;A.armR.rotation.z=-.1;A.f('ok')};
 A.at=(x,y,z,ry=0,s=1)=>{g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(s);return A};
 A.idle=(t,o=0)=>{A.body.rotation.z=Math.sin(t*3+o)*.03;A.head.rotation.z=Math.sin(t*2.4+o)*.05;A.armL.rotation.x=Math.sin(t*3+o)*.12;A.armR.rotation.x=-Math.sin(t*3+o)*.12;return A};
 A.walk=(t,s=7,a=.7)=>{const q=Math.sin(t*s)*a;A.legL.rotation.x=q;A.legR.rotation.x=-q;A.armL.rotation.x=-q;A.armR.rotation.x=q;A.hip.position.y=1.15+Math.abs(Math.cos(t*s))*.1*a;return A};
 A.run=t=>{A.walk(t,15,1.15);A.body.rotation.x=.22;A.armL.rotation.x-=.6;A.armR.rotation.x-=.6;return A};
 A.talk=(t,on=1,e='ok')=>{A.f(e,on?[0,1,2,1][Math.floor(t*11)%4]:0);A.armR.rotation.x=-.9+Math.sin(t*6)*.3;A.armR.rotation.z=-.3;A.head.rotation.x=Math.sin(t*8)*.05;A.head.rotation.z=Math.sin(t*3)*.06;return A};
 A.up=(w=0)=>{A.armL.rotation.set(-2.9+w,0,.3);A.armR.rotation.set(-2.9-w,0,-.3);return A};
 A.fold=()=>{A.armL.rotation.set(-1.25,0,-.75);A.armR.rotation.set(-1.15,0,.75);return A};
 A.sit=()=>{A.legL.rotation.x=A.legR.rotation.x=-1.5;return A};
 A.hold=()=>{A.armR.rotation.set(-1.35,0,.25);return A};
 A.dance=(t,n=0)=>{const b=t*8;A.hip.position.y=1.15+Math.abs(Math.sin(b))*.22;A.hip.rotation.z=Math.sin(b)*.14;A.legL.rotation.z=Math.max(0,Math.sin(b))*.5;A.legR.rotation.z=-Math.max(0,-Math.sin(b))*.5;
  if(n%3==0){A.armL.rotation.set(-1.5+Math.sin(b)*1.3,0,.5);A.armR.rotation.set(-1.5-Math.sin(b)*1.3,0,-.5)}else if(n%3==1){A.armL.rotation.set(0,0,1.6+Math.sin(b)*.7);A.armR.rotation.set(0,0,-1.6+Math.sin(b)*.7)}else{A.up(Math.sin(b)*.4);g.rotation.y+=Math.sin(b/2)*.7}
  A.head.rotation.z=-Math.sin(b)*.2;A.f('joy',1);return A};
 return A}
// props
export function phone(A){const g=grp(A.handR,0,-.05,.15);box(.42,.12,.7,'#23232e',0,0,0,g,.03);box(.34,.02,.6,new T.MeshBasicMaterial({color:'#8fe3ff'}),0,.07,0,g);g.rotation.x=1.0;return g}
export function cat(p,c='#f0913a'){const g=grp(p);box(.7,.6,1.3,c,0,.75,0,g,.12);const h=grp(g,0,1.25,.7);box(.85,.7,.7,c,0,0,0,h,.12);for(const s of[1,-1]){box(.22,.28,.14,c,s*.28,.44,0,h);box(.1,.18,.04,'#222',s*.2,.05,.36,h);for(const z of[.45,-.45])box(.2,.5,.2,'#fff3e2',s*.22,.25,z,g,.04)}box(.14,.1,.06,'#e86a7a',0,-.1,.36,h);box(.42,.2,.05,'#fff3e2',0,-.2,.345,h);const t=grp(g,0,1,-.6);box(.16,.95,.16,c,0,.4,0,t,.05);g.tail=t;g.head=h;return g}
export function bird(p,duck){const g=grp(p),c=duck?'#ffd23e':'#ffffff',o='#f58a1f';box(1.3,1.2,1.7,c,0,1.25,0,g,.25);const h=grp(g,0,2.35,.55);box(.9,1.1,.85,c,0,0,0,h,.2);
 for(const s of[1,-1]){box(.14,.24,.05,'#222',s*.24,.16,.43,h);box(.16,.75,1.0,duck?'#f3b91c':'#e9e9ee',s*.7,1.3,-.1,g,.06);box(.14,.6,.14,o,s*.3,.35,0,g);box(.4,.1,.55,o,s*.3,.05,.12,g)}
 g.beak=box(duck?.7:.34,.16,duck?.5:.36,o,0,-.1,.62,h,.04);g.beak2=box(duck?.6:.26,.1,duck?.42:.28,'#d96f10',0,-.24,.56,h,.03);
 if(!duck){box(.16,.4,.6,'#e5344a',0,.7,0,h,.05);box(.2,.3,.1,'#e5344a',0,-.45,.42,h,.04);box(.5,.6,.4,c,0,1.75,-.9,g,.1)}else box(.4,.3,.4,c,0,1.7,-.95,g,.1);
 g.head=h;return g}
export function topHat(h,y){box(1.3,.1,1.2,'#22222c',0,y,0,h);box(.85,.75,.8,'#22222c',0,y+.4,0,h);box(.88,.16,.83,'#e63e5c',0,y+.14,0,h)}
export function shades(h,y,z,w=1){for(const s of[1,-1])box(.46*w,.3*w,.08,'#15151c',s*.27*w,y,z,h,.03);box(.9*w,.07,.07,'#15151c',0,y+.1*w,z,h)}
export function car(p,c,old){const g=grp(p);box(3,1,6,c,0,1.05,0,g,.2);box(2.6,1,3,c,0,1.95,-.4,g,.2);box(2.62,.62,2.5,'#bfe6f5',0,1.98,-.4,g);box(2.2,.62,3.04,'#bfe6f5',0,1.98,-.4,g);g.w=[];for(const x of[1.45,-1.45])for(const z of[1.9,-1.9]){const w=new T.Mesh(new T.CylinderGeometry(.62,.62,.4,20),mat('#25252d'));w.rotation.z=Math.PI/2;w.position.set(x,.62,z);w.castShadow=true;g.add(w);g.w.push(w)}
 for(const s of[1,-1])box(.5,.35,.1,'#fff6c9',s*1.0,1.15,3.0,g);box(1.9,.2,.1,'#ddd',0,.75,3.02,g);
 if(old){box(.9,.5,.06,'#9a5a2c',.6,1.35,3.01,g);box(.06,.7,1.4,'#9a5a2c',1.5,1.1,.6,g);box(1.2,.06,1.0,'#9a5a2c',-.5,1.57,2,g)}return g}
export function truck(p){const g=car(p,'#ffb3cf');box(3.3,3.0,4.6,'#fff7ee',0,2.6,-1.4,g,.15);box(3.34,.5,4.64,'#ff7fb0',0,1.6,-1.4,g);sign('ICE CREAM',3,.8,'#ff5c9a','#fff',0,3.2,-3.72,g).rotation.y=Math.PI;const c=new T.Mesh(new T.ConeGeometry(.6,1.5,12),mat('#e2a45a'));c.rotation.x=Math.PI;c.position.set(0,4.9,-1.4);g.add(c);for(const[r,y,k]of[[.75,5.8,'#ffd0e4'],[.55,6.5,'#fff']]){const s=new T.Mesh(new T.SphereGeometry(r,16,12),mat(k));s.position.set(0,y,-1.4);g.add(s)}return g}
export function cloud(p,s=1){const g=grp(p),c='#6f7892';for(const[w,h,d,x,y]of[[2.4,.9,1.5,0,0],[1.3,1,1.3,-.5,.5],[1.1,.8,1.2,.6,.4],[.9,.6,1.1,1.2,-.05],[.9,.6,1.1,-1.3,-.1]])box(w,h,d,c,x,y,0,g,.2);const m=new T.InstancedMesh(new T.BoxGeometry(.05,.5,.05),new T.MeshBasicMaterial({color:'#9fdcff'}),60);m.frustumCulled=false;g.add(m);g.scale.setScalar(s);const M=new T.Matrix4;g.rain=(t,H=5)=>{for(let i=0;i<60;i++){const x=((i*.6180339)%1-.5)*2.6,z=((i*.4142135)%1-.5)*1.4,y=((i*.7320508+t*2.2)%1);M.makeTranslation(x,-.4-y*H,z);m.setMatrixAt(i,M)}m.instanceMatrix.needsUpdate=true};g.rain(0);return g}
export const iceMat=new T.MeshPhongMaterial({color:'#a8e6ff',transparent:true,opacity:.5,shininess:120,specular:'#ffffff'});
export function ice(p,w=2.7,h=4.8,d=2.2){const g=grp(p);box(w,h,d,iceMat,0,h/2,0,g,.18).castShadow=false;box(w+.3,.3,d+.3,'#f4fbff',0,h,0,g,.12);for(let i=0;i<5;i++)box(.14,.5+.3*(i%2),.14,'#e2f6ff',-w/2+.3+i*(w-.6)/4,h-.4,d/2+.06,g);return g}
export function busStop(p,x,z){const g=grp(p,x,0,z);box(.16,5,.16,'#777f8f',0,2.5,0,g);sign('BUS',1.3,.9,'#2563c9','#fff',0,4.6,.1,g);return g}
export function podium(p){const g=grp(p);box(1.9,1.9,1.1,'#8a5a34',0,.95,0,g,.06);box(2.2,.2,1.4,'#6e4526',0,1.95,0,g,.05);sign('MAYOR',1.5,.55,'#f7d774','#4b2d14',0,1.1,.57,g);box(.08,.6,.08,'#222',.3,2.3,.1,g);box(.2,.26,.2,'#222',.3,2.65,.15,g,.05);return g}
// town
export function town(root,sky){const snow=sky=='snow',G=[];const add=(w,h,d,c,x,y,z)=>{const g=new T.BoxGeometry(w,h,d);paint(g,c,x,y,z)};
 const paint=(g,c,x,y,z)=>{g=g.index?g.toNonIndexed():g;g.deleteAttribute('uv');g.translate(x,y,z);const q=new T.Color(c),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([q.r,q.g,q.b],i*3);g.setAttribute('color',new T.BufferAttribute(a,3));G.push(g)};
 const grass=snow?'#eef5fb':'#7cc35a',road=snow?'#aab4c2':'#5d6270',walk=snow?'#dfe8f0':'#c9c4ba';
 add(140,1,170,grass,0,-.56,-30);add(9,1,130,road,0,-.5,-20);for(const s of[1,-1])add(2.6,1.12,130,walk,s*5.8,-.45,-20);
 for(let z=30;z>-80;z-=5)add(.3,.04,2.2,'#f4e7a8',0,.01,z);
 const cs=['#f4a259','#6fb7d6','#f2d16b','#e87c86','#9ccf9a','#b79be0','#f0b5c8','#79c7bd'],rs=['#8d4a3c','#4a5a7a','#7a4a63','#5b6b4c'];let i=0;
 for(let z=16;z>-62;z-=13)for(const s of[1,-1]){const c=cs[i%8],h=6+(i*7%3)*1.4,x=s*13.5;i++;add(8,h,9,c,x,h/2,z);
  const sh=new T.Shape([new T.Vector2(-5.3,0),new T.Vector2(5.3,0),new T.Vector2(0,3.6)]);const g=new T.ExtrudeGeometry(sh,{depth:9,bevelEnabled:false});g.translate(0,0,-4.5);g.rotateY(Math.PI/2);paint(g,snow?'#fbfdff':rs[i%4],x,h,z);
  const fx=x-s*4.02;add(.2,3,1.7,'#7b4a2e',fx,1.6,z);add(.1,.2,.2,'#ffd966',fx-s*.12,1.6,z+.5);for(const[y,dz]of[[2.4,2.9],[2.4,-2.9],[h-1.4,2.4],[h-1.4,-2.4]]){add(.14,1.7,1.7,'#fff',fx,y,z+dz);add(.18,1.3,1.3,sky=='sunset'?'#ffd98a':'#a9def2',fx-s*.03,y,z+dz)}
  add(2.6,.25,2.8,'#d8d0c2',x-s*5,.12,z);
  const tz=z-6.5,tx=s*8.6;add(.7,2.4,.7,'#7a5236',tx,1.2,tz);add(2.8,2.2,2.8,snow?'#dcebf2':'#4fa350',tx,3.3,tz);add(1.9,1.5,1.9,snow?'#f6fbff':'#66bb5c',tx,5,tz);
  if(i%4<2){const lx=s*4.9,lz=z-3;add(.2,6,.2,'#3d4456',lx,3,lz);add(.8,.2,.4,'#3d4456',lx-s*.3,6,lz);add(.5,.3,.4,'#fff3bf',lx-s*.5,5.8,lz)}}
 // hall
 const z=-68;add(24,9,8,'#f3ead8',0,4.5,z);add(26,1,10,'#d9ccb2',0,9.4,z);for(let k=-4;k<=4;k++)if(k)add(1,8,1,'#fff',k*2.4,4,z+4.6);add(5,7,5,'#f3ead8',0,13,z);add(6,.7,6,'#4a5a7a',0,16.7,z);add(4,2.6,4,'#4a5a7a',0,18,z);add(2.6,2.6,.2,'#fff',0,14,z+2.6);add(.2,1,.1,'#222',0,14.4,z+2.75);add(.8,.2,.1,'#222',.3,14,z+2.75);add(2.6,4,.3,'#7b4a2e',0,2,z+4.1);
 for(let k=0;k<9;k++){const x=((k*37)%90)-45,y=24+(k*13)%16,w=6+k%4*2;add(w,2,3,'#ffffff',x,y,-85);add(w*.6,2,3,'#ffffff',x+1,y+1.4,-85)}
 const m=new T.Mesh(mergeGeometries(G),new T.MeshLambertMaterial({vertexColors:true}));m.castShadow=m.receiveShadow=true;root.add(m);return m}
export function room(p,c='#8fb8de',nw){const g=grp(p);box(14,.4,14,'#c08a58',0,-.2,0,g);for(let i=-3;i<4;i++)box(.05,.01,14,'#a87443',i*1.6,.01,0,g);box(14,12,.4,c,0,6,-5,g);box(.4,12,14,c,-5,6,0,g);box(.4,12,14,c,5,6,0,g);box(14,.5,.2,'#fff',0,.25,-4.75,g);if(nw)return g;
 box(2.8,2.8,.2,'#fff',1.6,6.4,-4.8,g);box(2.4,2.4,.24,new T.MeshBasicMaterial({color:'#bfeaff'}),1.6,6.4,-4.78,g);box(.12,2.4,.3,'#fff',1.6,6.4,-4.77,g);box(2.4,.12,.3,'#fff',1.6,6.4,-4.77,g);return g}
export function bed(p){const g=grp(p);box(3.2,.8,5.6,'#8a5a34',0,.5,0,g,.08);box(3,.5,5.4,'#fff',0,1.05,0,g,.12);box(3.2,2.4,.3,'#6e4526',0,1.4,-2.8,g,.08);box(2,.4,1,'#fff7e0',0,1.5,-2,g,.14);return g}
