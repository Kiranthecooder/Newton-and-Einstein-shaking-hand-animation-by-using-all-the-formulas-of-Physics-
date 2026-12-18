const DATA={C:[],M:[]},ALL=[];
{let set,level;for(const line of F.trim().split('\n')){
  if(line[0]==='#'){set=line[1];level=line.slice(3);continue}
  for(const t of line.split('|')){const d={t,level};DATA[set].push(d);ALL.push(d)}
}}

/* ---------- 1. draw the two scientists, one layer per moving part ---------- */
const W=1600,H=1000;
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
function layer(draw){
  const c=document.createElement('canvas');c.width=W;c.height=H;
  const g=c.getContext('2d',{willReadFrequently:true});g.lineCap=g.lineJoin='round';
  const ell=(x,y,rx,ry,col)=>{g.fillStyle=col;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()};
  const path=(d,col,w)=>{const p=new Path2D(d);if(w){g.strokeStyle=col;g.lineWidth=w;g.stroke(p)}else{g.fillStyle=col;g.fill(p)}};
  draw(ell,path,g);return g.getImageData(0,0,W,H).data;
}
function face(ell,path,cx,look,brow,browW){ // shared features, head turned a little towards the other
  const x=cx+look;
  for(const s of [-48,48]){
    ell(x+s,318,33,24,'#3b150e');ell(x+s,318,24,15,'#ffffff');ell(x+s+look*.4,319,13,14,'#120805');
    path(`M${x+s-32} 290 Q${x+s} 266 ${x+s+32} 290`,brow,browW);
  }
  path(`M${x-5} 320 Q${x-22} 372 ${x+look*.5} 382 Q${x+18} 386 ${x+22} 372`,'#6b2f20',11);
}
const bigHead=(g,cx)=>g.setTransform(1.2,0,0,1.2,cx*(1-1.2),495*(1-1.2));
const newton=layer((ell,path,g)=>{
  path('M200 1000 C205 640 280 500 400 495 C520 500 600 640 610 1000Z','#8c3b2e'); // coat
  path('M352 480 L448 480 L435 640 L400 690 L365 640Z','#f4efe2');                  // cravat
  for(const y of [540,580,620])path(`M370 ${y} Q400 ${y+22} 430 ${y}`,'#b9ae98',8);
  for(const y of [720,780,840,900,960]){ell(440,y,13,13,'#f2c14e')}
  path('M365 660 L385 1000 M300 560 L360 1000','#4e1d17',12);
  bigHead(g,400);
  for(let i=0;i<520;i++){ // long curled wig
    const side=i%2?1:-1,t=rnd(),x=400+side*(70+80*Math.sin(Math.min(1,t*1.3)*1.6)+rnd()*50-25),y=190+t*360;
    ell(x,y,27,25,['#d9d3c6','#b7ad9c','#efebe2','#9d9283'][i%4]);
  }
  ell(400,205,125,62,'#cfc8ba');
  path('M298 290 C300 195 360 180 400 180 C450 180 502 200 502 290 L494 380 C480 450 440 492 405 494 C365 492 320 450 308 380Z','#eab794');
  path('M305 245 Q360 160 415 205 Q450 170 500 250 Q490 170 400 160 Q315 165 305 245Z','#e3ded3');
  face(ell,path,400,14,'#7d6a58',9);
  path('M378 425 Q416 448 456 420','#8e2f2b',11);
});
const einstein=layer((ell,path,g)=>{
  path('M990 1000 C1000 640 1080 500 1200 495 C1320 500 1395 640 1400 1000Z','#3f5688'); // suit
  path('M1150 488 L1250 488 L1200 690Z','#e8edf8');
  path('M1190 500 L1212 500 L1222 640 L1200 670 L1182 640Z','#8b2d4a');
  path('M1145 495 L1195 720 L1255 495','#24345a',20);
  bigHead(g,1200);
  for(let i=0;i<520;i++){
    const a=Math.PI*(.74+rnd()*1.52),r=.55+rnd()*.45,x=1200+Math.cos(a)*170*r,y=290+Math.sin(a)*175*r;
    const col=['#ffffff','#dfe3ee','#b9bfd0','#eef0f8'][i%4];ell(x,y,21,18,col);
    path(`M${x} ${y} l${Math.cos(a+rnd()-.5)*(20+rnd()*45)} ${Math.sin(a+rnd()-.5)*(20+rnd()*45)}`,col,4+rnd()*5);
  }
  ell(1090,330,20,40,'#d99a7c');ell(1310,330,20,40,'#d99a7c');
  path('M1090 285 C1090 195 1150 165 1200 165 C1250 165 1310 195 1310 285 L1308 370 C1298 445 1250 490 1200 490 C1150 490 1102 445 1092 370Z','#e8b08e');
  for(const y of [215,243])path(`M1140 ${y+5} Q1190 ${y-10} 1240 ${y+5}`,'#8c5142',6);
  face(ell,path,1200,-14,'#ffffff',17);
  path('M1140 420 Q1186 480 1232 420Z','#4a0d14');path('M1150 424 Q1186 436 1222 424','#fff6e8',9);
  path('M1186 390 C1150 382 1125 400 1100 440 C1135 420 1160 420 1186 418 C1212 420 1237 420 1272 440 C1247 400 1222 382 1186 390Z','#f7f7fc');
});
const armN=layer((ell,path)=>{
  path('M525 585 L635 730 L745 692','#a64a38',92);path('M733 696 L757 688','#f4efe2',96);
  ell(792,688,48,42,'#eab794');path('M775 662 Q815 645 842 675','#eab794',24);
  path('M790 690 L830 700 M782 707 L815 721','#a86a50',7);
});
const armE=layer((ell,path)=>{
  path('M1075 585 L965 730 L858 694','#5270ab',92);path('M870 698 L846 690','#f4f6ff',94);
  ell(820,698,42,40,'#d69a78');path('M822 718 L782 722 M820 700 L780 704 M826 680 L788 682','#d69a78',17);
});
const apple=layer((ell,path)=>{
  ell(385,58,30,32,'#d9262e');ell(413,58,30,32,'#d9262e');ell(385,47,9,12,'#ff8b83');
  path('M399 30 Q400 8 412 4','#7a4a22',9);ell(428,12,20,10,'#5fae45');
});

/* ---------- 2. lay formulas in rows; each letter takes the colour under it ---------- */
const ROW=8,FONT='bold 8px Consolas,"DejaVu Sans Mono",monospace',SS=4;
const measure=document.createElement('canvas').getContext('2d');measure.font=FONT;
const bags={};
function next(set){
  let b=bags[set];
  if(!b||!b.length){b=bags[set]=[...DATA[set]];for(let i=b.length-1;i>0;i--){const j=rnd()*(i+1)|0;[b[i],b[j]]=[b[j],b[i]]}}
  return b.pop();
}
const items=[];
function build(img,part,set,start){
  const px=(x,y)=>{const i=((y|0)*W+(x|0))*4;return x>=0&&x<W&&y>=0&&y<H&&img[i+3]>120?`rgb(${img[i]},${img[i+1]},${img[i+2]})`:null};
  const arm=part==='armN'||part==='armE';
  for(let y=ROW;y<H-3;y+=ROW){
    let x=rnd()*20;
    while(x<W){
      const f=next(set),chars=[];let cx=x;
      for(const ch of f.t+' '){const w=measure.measureText(ch).width;chars.push({ch,w,x:cx,col:px(cx+w/2,y)});cx+=w}
      const step=arm?7:99; // arms bend, so cut them into short pieces
      for(let i=0;i<chars.length;i+=step){
        const own=chars.slice(i,i+step).filter(c=>c.col&&c.ch!==' ');
        if(!own.length)continue;
        const from=own[0].x,wid=own.at(-1).x+own.at(-1).w-from;
        const sp=document.createElement('canvas');sp.width=Math.ceil(wid*SS);sp.height=(ROW+3)*SS;
        const k=sp.getContext('2d');k.scale(SS,SS);k.font=FONT;k.textBaseline='middle';
        for(const c of chars.slice(i,i+step))if(c.col){
          const q=c.x-from;
          if(arm){k.fillStyle='#05040a';k.fillRect(q,1.5,c.w+.3,ROW)}
          k.fillStyle=c.col;k.globalAlpha=y<500&&part!=='apple'?.72:.42;k.fillRect(q,1.5,c.w+.3,ROW);k.globalAlpha=1;if(y<500){k.save();k.shadowColor='#000';k.shadowBlur=3;k.fillText(c.ch,q,(ROW+3)/2);k.restore()}k.fillText(c.ch,q,(ROW+3)/2);
        }
        const mid=from+wid/2,a=rnd()*6.283,r=800+rnd()*600;
        items.push({f,sp,w:wid,part,start:start(mid,y),x:mid,y,sx:800+Math.cos(a)*r,sy:500+Math.sin(a)*r,swirl:(rnd()-.5)*400});
      }
      x=cx;
    }
  }
}
// seconds at which each part starts to arrive
build(newton,'newton','C',(x,y)=>.3+(y>500?rnd()*3:2.5+rnd()*3));
build(einstein,'einstein','M',(x,y)=>3.5+(y>500?rnd()*3:2.5+rnd()*3));
build(armN,'armN','C',()=>8.5+rnd()*2);
build(armE,'armE','M',()=>9+rnd()*2);
build(apple,'apple','C',()=>17+rnd());

/* ---------- 3. animation ---------- */
const cv=document.getElementById('c'),ctx=cv.getContext('2d'),tip=document.getElementById('tip');
let zoom=1,panX=0,panY=0,drag=null,mouse=null,t0=performance.now(),dpr=1;
const resize=()=>{dpr=Math.min(devicePixelRatio,2);cv.width=innerWidth*dpr;cv.height=innerHeight*dpr};
addEventListener('resize',resize);resize();
const dust=Array.from({length:260},()=>({x:rnd(),y:rnd(),v:.01+rnd()*.03,r:.5+rnd()*1.6,p:rnd()*6}));
const ramp=(T,a,b)=>{const u=Math.min(1,Math.max(0,(T-a)/(b-a)));return u*u*(3-2*u)};
function draw(T){
  ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.fillStyle='#05040a';ctx.fillRect(0,0,cv.width,cv.height);
  ctx.fillStyle='#ffd9a8';
  for(const d of dust){ctx.globalAlpha=.2+.3*Math.sin(T*1.5+d.p)**2;ctx.beginPath();ctx.arc((d.x+Math.sin(T*.2+d.p)*.02)*cv.width,(((d.y-T*d.v)%1+1)%1)*cv.height,d.r*dpr,0,7);ctx.fill()}
  const fit=Math.min(innerWidth/W,innerHeight/H)*.98,k=fit*zoom;
  const SX=x=>innerWidth/2+panX+(x-W/2)*k, SY=y=>innerHeight/2+panY+(y-H/2)*k;
  const reach=ramp(T,12,15);                                        // arms stretch out
  const shake=T>15.3?Math.sin((T-15.3)*8)*26*ramp(T,15.3,16):0;     // then they shake
  const nod=T>15.3?Math.sin((T-15.3)*8)*3:0;
  const wave=((T-19)%6)*700-300;
  let hit=null;
  for(const it of items){
    const u=Math.min(1,Math.max(0,(T-it.start)/2.4));if(!u)continue;
    const e=1-(1-u)**3,curl=Math.sin(u*Math.PI)*it.swirl;
    let tx=it.x,ty=it.y;
    if(it.part==='armN'||it.part==='armE'){
      const side=it.part==='armN'?1:-1;
      const w=Math.min(1,Math.max(0,(side>0?it.x-540:1060-it.x)/230)); // 0 shoulder, 1 hand
      tx-=side*w*110*(1-reach);ty+=w*190*(1-reach)+w*shake;
    } else if(it.part==='apple') ty-=Math.abs(Math.sin(Math.max(0,T-19.4)*6))*40*Math.exp(-Math.max(0,T-19.4)*1.6);
    else if(it.y<500) ty+=nod;
    const X=it.sx+(tx-it.sx)*e+curl,Y=it.sy+(ty-it.sy)*e-curl*.5;
    const dx=SX(X),dy=SY(Y),w=it.w*k,h=(ROW+3)*k;
    if(dx+w<0||dx-w>innerWidth||dy+h<0||dy-h>innerHeight)continue;
    ctx.globalAlpha=Math.min(1,u*3);
    ctx.drawImage(it.sp,(dx-w/2)*dpr,(dy-h/2)*dpr,w*dpr,h*dpr);
    const glow=Math.max(u<1?1-u*u:0,T>19?Math.max(0,1-Math.abs(it.x+it.y*.4-wave)/120)*.8:0);
    if(glow>.02){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=glow*.7;
      const b=1+glow*.25;ctx.drawImage(it.sp,(dx-w*b/2)*dpr,(dy-h*b/2)*dpr,w*b*dpr,h*b*dpr);ctx.globalCompositeOperation='source-over'}
    if(mouse&&!drag&&Math.abs(mouse.x-dx)<w/2&&Math.abs(mouse.y-dy)<ROW*k/2)hit=it;
  }
  const s=(T-15)/1.2; // spark when the hands meet
  if(s>0&&s<1){
    ctx.globalCompositeOperation='lighter';ctx.globalAlpha=1-s;ctx.strokeStyle='#ffe29a';ctx.lineWidth=4*dpr;ctx.lineCap='round';
    for(let i=0;i<14;i++){const a=i/14*6.283,c=Math.cos(a),n=Math.sin(a),r0=(60+s*120)*k,r1=r0+45*k*(1-s);
      ctx.beginPath();ctx.moveTo((SX(805)+c*r0)*dpr,(SY(690)+n*r0)*dpr);ctx.lineTo((SX(805)+c*r1)*dpr,(SY(690)+n*r1)*dpr);ctx.stroke()}
    ctx.globalCompositeOperation='source-over';
  }
  if(hit){
    tip.style.display='block';tip.textContent=hit.f.t;
    const l=document.createElement('small');l.textContent=hit.f.level;tip.append(l);
    tip.style.left=Math.max(4,Math.min(mouse.x+14,innerWidth-tip.offsetWidth-8))+'px';tip.style.top=(mouse.y+14)+'px';
  } else tip.style.display='none';
}
let paused=false;
(function loop(now){if(!paused)draw(((now||t0)-t0)/1000);requestAnimationFrame(loop)})();

/* ---------- controls ---------- */
document.getElementById('hint').textContent='Scroll: zoom · Drag: move · Hover: read a formula · R: replay';
cv.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId)};
cv.onpointerup=cv.onpointercancel=()=>drag=null;
cv.onpointerleave=()=>mouse=null;
cv.onpointermove=e=>{mouse={x:e.clientX,y:e.clientY};if(drag){panX+=e.clientX-drag.x;panY+=e.clientY-drag.y;drag={x:e.clientX,y:e.clientY}}};
cv.onwheel=e=>{e.preventDefault();
  const z=Math.max(.6,Math.min(9,zoom*Math.exp(-e.deltaY*.0015))),r=z/zoom,mx=e.clientX-innerWidth/2,my=e.clientY-innerHeight/2;
  panX=mx-(mx-panX)*r;panY=my-(my-panY)*r;zoom=z;if(z<=1){panX*=.7;panY*=.7}};
const list=document.getElementById('list'),q=document.getElementById('q'),box=document.getElementById('items');
function show(){box.textContent='';let last='';const s=q.value.toLowerCase();
  for(const d of ALL){if(!(d.t+' '+d.level).toLowerCase().includes(s))continue;
    if(d.level!==last){const h=document.createElement('h3');h.textContent=last=d.level;box.append(h)}
    const r=document.createElement('div');r.textContent=d.t;box.append(r)}}
q.oninput=show;show();
document.getElementById('btn').onclick=()=>list.style.display=list.style.display==='block'?'none':'block';
const replay=()=>{t0=performance.now();panX=panY=0;zoom=1};
document.getElementById('again').onclick=replay;
addEventListener('keydown',e=>{if(e.target!==q&&e.key.toLowerCase()==='r')replay()});
