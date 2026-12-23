/* Kukon looks: backgrounds, effects and covers. Applied while the album keeps its original base colour;
   picking a new background colour in Edit CD switches back to your own settings. */
(()=>{
const F='Patrick Hand';
const t=(wave,title,outline,width,progress,extra)=>({waveColour:wave,titleColour:title,outlineColour:outline,outlineWidth:width,progressColour:progress,titleFont:F,waveStyle:'flow',...extra});
const vid=(src,top,progress)=>({video:src,top,bg:'#000',dark:true,theme:t('#ffffff','#ffffff','#000000',4,progress||'#ffffff')});
const L={
 'kukon-ogrody-mixtape':{cover:'kukon-cover-ogrody-1.jpg',album:'#f4f1ea',dark:false,bg:'#f4f1ea',fx:'drips',theme:t('#111111','#7a1218','#f4f1ea',6,'#7a1218'),
   tracks:{'Wirtualny Diler':vid('kukon-diler.mp4','#062b04'),'Zima 2019':vid('kukon-zima.mp4','#000000')}},
 'kukon-ogrody-mixtape-2':{cover:'kukon-cover-ogrody-2.jpg',album:'#000000',dark:true,video:'kukon-redroom.mp4',top:'#3a0710',bg:'#000',theme:t('#ffffff','#ffffff','#000000',4,'#a8284c',{scratch:2.2}),
   tracks:{'Sheraton Kopenhaga':vid('kukon-sheraton.mp4','#1d0505','#a8284c')}},
 'kukon-ogrody-mixtape-3':{cover:'kukon-cover-ogrody-3.jpg',album:'#d91200',dark:true,bg:'#d91200',theme:t('#ffffff','#ffffff','#111111',6,'#111111')},
 'kukon-pauza':{cover:'kukon-cover-pauza.jpg',album:'#1f332f',dark:true,image:'kukon-cover-pauza.jpg',top:'#14201e',bg:'#000',fx:'smoke',theme:t('#efe8d4','#efe8d4','#14201e',3,'#efe8d4',{waveWidth:1}),
   tracks:{'BASEBALL':vid('kukon-baseball.mp4','#000000')}},
 'kukon-organic-human':{cover:'kukon-cover-organic.jpg',album:'#1c242e',dark:true,bg:'linear-gradient(#3b4754,#1c242e 55%,#000)',fx:'spot',theme:t('#c9d1da','#eef2f6','#1c242e',0,'#c9d1da',{titleFont:'Pinyon Script',waveWidth:.9})},
 'kukon-rough-n-gentle':{cover:'kukon-cover-rough.jpg',album:'#9e2f1c',dark:true,bg:'#9e2f1c',theme:t('#ffffff','#ffffff','#5c170c',5,'#3d8a4a')}
};
for(const a of window.KUKON_ALBUMS||[]){const l=L[a.id];if(l){a.cover=l.cover;l.base=a.colour}}
const lookFor=a=>{const l=a&&L[a.id];return l&&(a.theme?.bgColour||'').toLowerCase()===(l.base||'').toLowerCase()?l:null};

const css=document.createElement('style');css.textContent=`
.player-screen>#kbg{position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none;display:none}
#kband{position:absolute;left:0;right:0;margin:0 auto;max-width:760px}
#kband video,#kband img{display:block;width:100%;height:100%;object-fit:cover;-webkit-mask-image:linear-gradient(transparent,#000 18%,#000 72%,transparent);mask-image:linear-gradient(transparent,#000 18%,#000 72%,transparent)}
#kfx,#ksmoke{position:absolute;inset:0;width:100%;height:100%}
#kspot{position:absolute;inset:0;background:radial-gradient(60% 45% at 50% 38%,#dce6f240,transparent 70%);animation:kbreathe 7s ease-in-out infinite;display:none}
@keyframes kbreathe{0%,100%{opacity:.35}50%{opacity:1}}
.album-screen.k-dark,.album-screen.k-dark .back,.album-screen.k-dark .track-row{color:#fff}
.album-screen.k-dark .track-row{border-top-color:#fff3}
.album-screen.k-dark .primary{color:#111}
.album-screen.k-light,.album-screen.k-light .back,.album-screen.k-light .track-row,.album-screen.k-light .album-title{color:#111}
.album-screen.k-light .primary{background:#7a1218;color:#fff}
.player-screen.k-dark .player-back,.player-screen.k-dark .player-note{color:#fff;text-shadow:0 1px 4px #000a}
.player-screen.k-dark .control{color:#111}
.player-screen.k-light .player-back,.player-screen.k-light .player-note{color:#111}
.player-screen.k-light .control{background:#111;color:#fff}`;
document.head.append(css);

let root,band,video,img,smoke,fx,spot,key='',album=null,clock=0,puffs=[],drips=[],last=-1;
function build(){
 const p=document.getElementById('playerScreen');root=document.createElement('div');root.id='kbg';
 root.innerHTML='<div id="kspot"></div><div id="kband"><video muted loop playsinline preload="auto"></video><img alt=""><canvas id="ksmoke"></canvas></div><canvas id="kfx"></canvas>';
 p.prepend(root);[spot,band,fx]=root.children;[video,img,smoke]=band.children;video.muted=true;
}
function size(c){const d=devicePixelRatio||1,w=c.clientWidth,h=c.clientHeight;if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);return [x,w,h]}

window.KukonLooks={
 screens(a){
  const l=lookFor(a),s=document.getElementById('albumScreen'),p=document.getElementById('playerScreen');
  if(!root)build();
  for(const e of [s,p])e.classList.remove('k-dark','k-light');
  key='';last=-1;root.style.display=l?'block':'none';
  if(!l){video.pause();return}
  s.style.background=l.album;s.classList.add(l.dark?'k-dark':'k-light');
 },
 pause(){video&&video.pause()},
 frame(a,i,playing,dt){
  const l=lookFor(a);if(!l||!root)return null;
  const track=a.tracks[i]?.name,v=l.tracks?.[track]||l,p=document.getElementById('playerScreen'),dark=v.dark??l.dark;
  const k=a.id+'|'+i;
  if(k!==key){
   key=k;puffs=[];
   p.style.background=v.bg;p.style.color=v.theme.titleColour;p.classList.toggle('k-dark',dark);p.classList.toggle('k-light',!dark);
   document.getElementById('progressFill').style.background=v.theme.progressColour;
   document.getElementById('progress').style.background=v.theme.progressColour+'55';
   const media=v.video||v.image;band.style.display=media?'block':'none';
   video.style.display=v.video?'block':'none';img.style.display=v.image?'block':'none';
   if(v.video){if(video.getAttribute('src')!==v.video){video.src=v.video;video.load()}}else video.pause();
   if(v.image)img.src=v.image;
   root.style.background=media?`linear-gradient(${v.top} 35%,#000 70%)`:'';
   spot.style.display=v.fx==='spot'?'block':'none';
   if(v.fx==='drips'&&last!==i){drips=Array.from({length:9},()=>({x:.08+Math.random()*.84,len:0,max:.05+Math.random()*.16,w:2+Math.random()*4,age:0}))}else if(v.fx!=='drips')drips=[];
   last=i;
  }
  if(v.video){if(playing&&video.paused)video.play().catch(()=>{});if(!playing&&!video.paused)video.pause()}
  spot.style.animationPlayState=playing?'running':'paused';
  if(v.video||v.image){
   const stage=document.getElementById('stage'),w=Math.min(p.clientWidth,760),ratio=v.image?1:(video.videoWidth?video.videoHeight/video.videoWidth:.66);
   const h=w*ratio;band.style.height=h+'px';band.style.top=(stage.offsetTop+stage.clientHeight*.46-h*.5)+'px';
  }
  if(playing)clock+=dt;
  if(v.fx==='smoke'){
   const [x,w,h]=size(smoke),ox=w*.395,oy=h*.61;
   if(playing&&dt){puffs.push({age:0,seed:Math.random()*.6})}
   x.strokeStyle='#e9eee9';x.lineCap='round';
   for(const q of puffs)if(playing)q.age+=dt;
   puffs=puffs.filter(q=>q.age<4);
   const at=q=>[ox+Math.sin(q.age*2.3-clock*1.4)*w*.03*q.age+q.age*q.age*w*.004,oy-q.age*h*.13];
   for(let n=1;n<puffs.length;n++){const a1=at(puffs[n-1]),a2=at(puffs[n]),age=puffs[n].age;x.globalAlpha=.5*(1-age/4);x.lineWidth=1+age*2.5;x.beginPath();x.moveTo(...a1);x.lineTo(...a2);x.stroke()}
   x.globalAlpha=1;
  }else size(smoke);
  const [x,w,h]=size(fx);
  if(drips.length){
   x.strokeStyle=x.fillStyle='#8c141b';x.lineCap='round';
   for(const d of drips){if(playing){d.age+=dt;d.len=Math.min(d.max,d.len+dt*.07)}x.globalAlpha=Math.max(0,Math.min(1,6-d.age));x.lineWidth=d.w;x.beginPath();x.moveTo(d.x*w,-5);x.lineTo(d.x*w,d.len*h);x.stroke();x.beginPath();x.arc(d.x*w,d.len*h,d.w*.8,0,7);x.fill()}
   x.globalAlpha=1;drips=drips.filter(d=>d.age<6);
  }
  return v.theme;
 }
};
})();
