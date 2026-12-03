// ===== kdl19l v2 motion: one hero character track, symbols near him, light wipes, masked stage =====
const outCubic=k=>1-Math.pow(1-clamp(k),3);
const MAIN=ctx,SCV=document.createElement('canvas');SCV.width=W;SCV.height=H;const SCX=SCV.getContext('2d');
function heroState(t){const P=CFG.hero.poses;let i=0;P.forEach((p,k)=>{if(t>=p.t)i=k;});const p=P[i],pv=P[i-1];
  // x: walk/glide from previous x to this x over p.move seconds (default .6)
  const x0=pv?(pv.x??CFG.hero.x??540):(p.x??CFG.hero.x??540),x1=p.x??CFG.hero.x??540;const mv=p.move||.6;const x=lerp(x0,x1,ioc((t-p.t)/mv));
  let name=p.n,sx=1,sy=1;const u=t-p.t;
  if(pv&&u<.4){ // anticipation (first .12s, old pose dips) then overshoot into new pose
    if(u<.12){name=pv.n;const k=u/.12;sy=1-.035*Math.sin(Math.PI*k*.5);sx=1+.015*Math.sin(Math.PI*k*.5);}
    else{const k=(u-.12)/.28;sy=1+.03*Math.sin(Math.PI*k)*(1-k*.5);sx=1-.01*Math.sin(Math.PI*k);}}
  const walking=pv&&p.walk&&u<mv;if(walking)name=p.walk;
  return{name,x,sx,sy,h:p.h||CFG.hero.h||1000,flip:p.flip};}
function drawHero(t){if(!CFG.hero)return;const s=heroState(t);const by=1810+1.5*Math.sin(2*Math.PI*t/3)-(CFG.hero.lift||0);
  chr(s.name,s.x,by,s.h,{sx:s.sx,sy:s.sy,flip:s.flip,rot:Math.sin(t*1.1)*.005});}
// ---- symbol drawings in the same flat, lit style ----
function drawClock(x,y,r,t,spin){ctx.save();mgShadow(1);ctx.fillStyle='#C98F5A';ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();mgShadow(0);ctx.fillStyle='#F6EAD6';ctx.beginPath();ctx.arc(x,y,r*.84,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#8A5A3B';for(let i=0;i<12;i++){const a=i/12*Math.PI*2;ctx.beginPath();ctx.arc(x+Math.cos(a)*r*.7,y+Math.sin(a)*r*.7,i%3?4:7,0,Math.PI*2);ctx.fill();}
  const hA=-Math.PI/2+spin*.9+.6,mA=-Math.PI/2+spin*10.8;ctx.strokeStyle='#4A2E22';ctx.lineCap='round';ctx.lineWidth=r*.07;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(hA)*r*.42,y+Math.sin(hA)*r*.42);ctx.stroke();
  ctx.lineWidth=r*.045;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(mA)*r*.62,y+Math.sin(mA)*r*.62);ctx.stroke();ctx.fillStyle=MG_GOLD;ctx.beginPath();ctx.arc(x,y,r*.07,0,Math.PI*2);ctx.fill();ctx.restore();}
function drawLock(x,y,s,closed){ctx.save();ctx.translate(x,y);ctx.scale(s,s);const up=(1-closed)*38;ctx.strokeStyle='#B9A07A';ctx.lineWidth=18;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-42,-10-up);ctx.lineTo(-42,-60-up);ctx.arc(0,-60-up,42,Math.PI,0);ctx.lineTo(42,-10-up*(closed<1?0:1));ctx.stroke();
  mgShadow(1);ctx.fillStyle=MG_GOLD;rr(-70,-20,140,120,22);ctx.fill();mgShadow(0);ctx.fillStyle='#E0A93A';rr(-70,50,140,50,18);ctx.fill();ctx.fillStyle='#6B3F2A';ctx.beginPath();ctx.arc(0,28,14,0,Math.PI*2);ctx.fill();ctx.fillRect(-6,30,12,30);ctx.restore();}
// moon + cloud symbol: cloud slides over moon at 'cover'
function drawCloud2(cx,cy,s){ctx.save();mgShadow(1);ctx.fillStyle='#EDE2EA';ctx.beginPath();ctx.moveTo(cx-190*s,cy+50*s);ctx.lineTo(cx+190*s,cy+50*s);ctx.arc(cx+150*s,cy+10*s,40*s,Math.PI/2,-Math.PI/2,true);
  ctx.arc(cx+55*s,cy-20*s,82*s,-.2,-Math.PI+.4,true);ctx.arc(cx-70*s,cy-5*s,62*s,-.3,-Math.PI+.2,true);ctx.arc(cx-150*s,cy+12*s,38*s,-Math.PI/2,Math.PI/2,true);ctx.closePath();ctx.fill();mgShadow(0);
  ctx.fillStyle='rgba(255,255,255,.45)';ctx.beginPath();ctx.ellipse(cx+40*s,cy-60*s,46*s,22*s,-.2,0,Math.PI*2);ctx.fill();ctx.fillStyle='rgba(120,90,120,.18)';ctx.fillRect(cx-170*s,cy+38*s,340*s,12*s);ctx.restore();}
function symMoonCloud(t,sy,x,y,s){drawCrescent(x,y,110*s,1);const cv=sy.cover!=null?ioc((t-sy.cover)/.9):0;if(cv>0)drawCloud2(lerp(x-480,x+5,cv),y+18,1.15*s);}
function drawSym2(t,sy,a){const k0=clamp((t-sy.t)/.35);let x=sy.x,y=sy.y,s=(sy.s||1)*(.6+.4*outBackS(k0));const u=t-(sy.t);
  y+=Math.sin(t*1.6+x)*6;s*=1+.02*Math.sin(t*2.1);let dark=0,rot=(1-eo(k0))*.05;
  for(const r of (sy.react||[])){const q=t-r.t;if(q<0)continue;
    if(r.type==='pulse'){s*=1+.12*Math.exp(-q*3)*Math.abs(Math.cos(q*9));}
    if(r.type==='glow'){glow(x,y,330*s,'rgba(255,215,150,A)',a*.5*clamp(q/.4));}
    if(r.type==='shake'){rot+=Math.sin(q*40)*.06*Math.exp(-q*2.5);}
    if(r.type==='off'){dark=Math.max(dark,ioc(q/1.0));}
    if(r.type==='wilt'){dark=Math.max(dark,ioc(q/1.0)*.7);sy._droop=ioc(q/1)*.7;}
    if(r.type==='crack'){sy._crack=eo(q/.35);dark=Math.max(dark,sy._crack*.5);}
    if(r.type==='fly'){x+=ioc(q/1.4)*300;y-=ioc(q/1.4)*420;rot+=q*1.5;a*=1-clamp((q-.6)/.8);}
    if(r.type==='crumble'){y+=eo(q/1.2)*60;a*=1-eo(q/1.3);dark=Math.max(dark,eo(q/.6)*.4);}
    if(r.type==='close'){sy._closed=ioc(q/.45);}
    if(r.type==='spin'){sy._spin=(sy._spin0||0)+q*2.2;}
  }
  if(a<=0)return;ctx.save();ctx.globalAlpha=a;if(dark>0)ctx.filter=`brightness(${1-.55*dark}) saturate(${1-.5*dark})`;
  ctx.translate(x,y);ctx.rotate(rot);ctx.translate(-x,-y);const K=sy.kind;
  if(K!=='moonCloud')glow(x,y,260*s,'rgba(255,225,200,A)',.25*(1-dark));
  if(K==='moonCloud')symMoonCloud(t,sy,x,y,s);
  else if(K==='sun'){ctx.save();ctx.globalAlpha*=1-dark*.6;drawFlatSun(x,y,95*s,t,0);ctx.restore();}
  else if(K==='rose')drawRose(x,y+150*s,1.9*s,sy._droop||0);
  else if(K==='gem'){glow(x,y,200*s,'rgba(150,220,255,A)',.4*(1-dark));const c=sy._crack||0;if(c>0){for(const sd of[-1,1]){ctx.save();ctx.beginPath();if(sd<0){ctx.rect(x-300,y-300,300+5,600);}else{ctx.rect(x+5,y-300,300,600);}ctx.clip();ctx.translate(sd*c*30,c*22);ctx.rotate(sd*c*.1);drawGem(x,y,2.4*s);ctx.restore();}}else drawGem(x,y,2.4*s);}
  else if(K==='clock')drawClock(x,y,130*s,t,sy._spin||0);
  else if(K==='houses'){[-240,0,240].forEach((dx,i)=>{const kk=outCubic((t-sy.t-i*.08)/.5);ctx.save();ctx.beginPath();ctx.rect(x+dx*s-200,0,400,y+120*s+2);ctx.clip();drawHouse(x+dx*s,y+120*s+(1-kk)*260*s,(i==1?250:220)*s,(i==1?230:200)*s,1,1);ctx.restore();});}
  else if(K==='lock'){drawLock(x,y,s,sy._closed||0);if((sy._closed||0)>=1)glow(x,y,240,'rgba(255,215,140,A)',.5*(.8+.2*Math.sin(t*5)));}
  else if(K==='feather')drawFeather(x,y,1.5*s);
  else if(K==='scroll')drawScroll(x,y,1.6*s);
  ctx.restore();}
function drawSkyFlat(t,sy,a){ctx.save();ctx.globalAlpha*=a;const pf=(i,d)=>DP(t,sy.t,i,d);ctx.translate(sy.x,sy.y+Math.sin(t*1.4)*4);SH.crescent(t,sy,pf,sy.s||1);ctx.restore();if(sy.cover!=null&&t>=sy.cover){const cv=ioc((t-sy.cover)/1.0);ctx.save();ctx.globalAlpha*=a;ctx.translate(lerp(sy.x-520,sy.x+10,cv),sy.y+20);SH.cloud(t,sy,(i,d)=>DP(t,sy.cover-.2,i,d),(sy.s||1)*1.05);ctx.restore();}}
function drawSymbols2(t,layer){const L=CFG.symbols||[];let i=-1;L.forEach((s,k)=>{if(t>=s.t)i=k;});if(i<0)return;const sy=L[i],nx=L[i+1];if(!!sy.behind!==(layer==='back'))return;
  const outK=nx?clamp((t-nx.t+.1)/.1):0;let a=clamp((t-sy.t)/.12)*(1-outK)*(sy.end!=null?1-clamp((t-sy.end)/.3):1)*(1-BIGA);(sy.kind==='moonCloudFlat'?drawSkyFlat:sy.flat?drawSym3:drawSym2)(t,sy,a);}
function sceneIdx(t){const S=CFG.scenes;let i=0;S.forEach((s,k)=>{if(t>=s.t)i=k;});return i;}
function drawSet(sc,t,back){for(const f of (sc.fx||[]))if(!!f.back===back)FX[f.type](t,f,sc);}
function drawSceneChars(sc,t){drawChars(sc,t);}
function drawFrame2(t){MAIN.setTransform(1,0,0,1,0,0);MAIN.filter='none';MAIN.globalAlpha=1;ctx=MAIN;bg(t);
  ctx=SCX;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);ctx.globalAlpha=1;ctx.filter='none';
  const S=CFG.scenes,i=sceneIdx(t);const C=camAt(t);ctx.save();ctx.translate(C.fx+C.sx,C.fy+C.sy);ctx.scale(C.z,C.z);ctx.translate(-C.fx,-C.fy);
  const wd=CFG.wipe||.45,wu=i>0?clamp((t-S[i].t)/wd):1,bx=W*(1-ios(wu))+(wu<1?0:-9999);
  const layer=(fn)=>{if(wu<1){ctx.save();ctx.beginPath();ctx.rect(-300,-300,bx+300,H+600);ctx.clip();fn(S[i-1]);ctx.restore();ctx.save();ctx.beginPath();ctx.rect(bx,-300,W+600,H+600);ctx.clip();fn(S[i]);ctx.restore();}else fn(S[i]);};
  BIGA=bigA(t);
  layer(sc=>drawSet(sc,t,true));drawSymbols2(t,'back');
  drawHero(t);layer(sc=>drawSceneChars(sc,t));
  layer(sc=>drawSet(sc,t,false));drawSymbols2(t,'front');
  if(wu<1){const g=ctx.createLinearGradient(bx-170,0,bx+170,0);g.addColorStop(0,'rgba(255,236,214,0)');g.addColorStop(.3,'rgba(255,236,214,.9)');g.addColorStop(.7,'rgba(255,236,214,.9)');g.addColorStop(1,'rgba(255,236,214,0)');ctx.fillStyle=g;ctx.fillRect(bx-170,-300,340,H+600);}
  ctx.restore();drawBig(t);
  // mask the stage under the caption band with a 30px soft edge
  const top=CFG.maskY||500;ctx.save();ctx.globalCompositeOperation='destination-out';const mg=ctx.createLinearGradient(0,top-90,0,top);mg.addColorStop(0,'rgba(0,0,0,1)');mg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle='#000';ctx.fillRect(0,0,W,top-90);ctx.fillStyle=mg;ctx.fillRect(0,top-90,W,90);ctx.restore();
  ctx=MAIN;ctx.drawImage(SCV,0,0);verses(t);footer(t);}
