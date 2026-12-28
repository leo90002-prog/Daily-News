const {chromium}=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');const {spawn}=require('child_process');const fs=require('fs');
const [,,mode,vs]=process.argv;
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
for(const v of vs.split(',')){const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',v,e.message.slice(0,300)));p.on('console',m=>m.type()=='error'&&console.log('C',v,m.text().slice(0,200)));
await p.goto('http://127.0.0.1:8140/soccer.html?v='+v);await p.waitForFunction('window.ready',null,{timeout:60000});const N=await p.evaluate('N'),id=await p.evaluate('D.id');
if(mode=='still'){const ts=await p.evaluate('D.lines.flatMap(l=>[l.t0+l.sd*.3,l.t0+l.sd*.82])');const t0=Date.now();for(let i=0;i<ts.length;i++){const u=await p.evaluate(n=>jpg(n),Math.round(ts[i]*30));fs.writeFileSync(`v/${id}_${String(i).padStart(2,'0')}.jpg`,Buffer.from(u.slice(23),'base64'))}console.log(id,N,'ms/frame',(Date.now()-t0)/ts.length)}
else{const o=`v/${id}.tmp.mp4`;const f=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-i',`out/${id}.wav`,'-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','20','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','160k','-movflags','+faststart','-shortest',o],{stdio:['pipe','inherit','inherit']});
for(let n=0;n<N;n+=6){const a=await p.evaluate(([n,e])=>{const r=[];for(;n<e;n++)r.push(jpg(n));return r},[n,Math.min(N,n+6)]);for(const u of a)if(!f.stdin.write(Buffer.from(u.slice(23),'base64')))await new Promise(r=>f.stdin.once('drain',r))}
f.stdin.end();const c=await new Promise(r=>f.on('close',r));if(!c)fs.renameSync(o,`out/${id}.mp4`);console.log(id,'done',c)}
await p.close()}await b.close()})();
