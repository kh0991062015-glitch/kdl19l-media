// ===== kdl19l flat motion-graphics library (flat shapes, soft shadow, gold accents) =====
const MG_TAN='#D8A877',MG_TAN2='#C4915F',MG_DOOR='#6B3F2A',MG_WIN='#F6D37A',MG_GOLD='#F2C14E';
function mgShadow(on){if(on){ctx.shadowColor='rgba(25,5,15,.38)';ctx.shadowBlur=26;ctx.shadowOffsetY=12;}else{ctx.shadowColor='transparent';ctx.shadowBlur=0;ctx.shadowOffsetY=0;}}
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function greyOf(t,g){return g==null?0:clamp((t-g)/.6);}
function mgLabel(text,x,y,a,size=40,col=MG_GOLD){if(a<=0)return;ctx.save();ctx.globalAlpha*=a;ctx.textAlign='center';ctx.direction='rtl';ctx.font=`700 ${size}px Kufi`;ctx.fillStyle=col;ctx.shadowColor='rgba(20,4,12,.6)';ctx.shadowBlur=10;ctx.fillText(text,x,y);ctx.restore();}
function drawHouse(x,y,w,h,lit,a){ctx.save();ctx.globalAlpha*=a;mgShadow(1);ctx.fillStyle=MG_TAN;ctx.fillRect(x-w/2,y-h,w,h);mgShadow(0);
  ctx.fillStyle=MG_TAN2;ctx.fillRect(x-w/2,y-h,w,h*.07);ctx.fillStyle='rgba(0,0,0,.08)';ctx.fillRect(x+w*.28,y-h,w*.22,h);
  const dw=w*.24,dh=h*.42;ctx.fillStyle=MG_DOOR;ctx.beginPath();ctx.moveTo(x-dw/2,y);ctx.lineTo(x-dw/2,y-dh+dw/2);ctx.arc(x,y-dh+dw/2,dw/2,Math.PI,0);ctx.lineTo(x+dw/2,y);ctx.fill();
  const ws=w*.14;ctx.fillStyle=lit>0?`rgba(246,211,122,${.35+.65*lit})`:'#5a3b2c';if(lit>0){ctx.shadowColor=`rgba(255,215,120,${lit})`;ctx.shadowBlur=30*lit;}
  ctx.fillRect(x+w*.18,y-h*.72,ws,ws);ctx.restore();}
function drawPalm(x,y,h,a){ctx.save();ctx.globalAlpha*=a*.55;ctx.strokeStyle='#2E1424';ctx.lineWidth=h*.035;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+h*.08,y-h*.5,x+h*.02,y-h);ctx.stroke();
  for(let i=0;i<7;i++){const an=-Math.PI/2+(i-3)*.42;ctx.lineWidth=h*.025;ctx.beginPath();ctx.moveTo(x+h*.02,y-h);ctx.quadraticCurveTo(x+h*.02+Math.cos(an)*h*.3,y-h+Math.sin(an)*h*.2-h*.05,x+h*.02+Math.cos(an)*h*.42,y-h+Math.sin(an)*h*.3+h*.12);ctx.stroke();}ctx.restore();}
function drawFlatSun(x,y,r,t,gr){ctx.save();ctx.filter=`grayscale(${gr}) brightness(${1-.45*gr})`;glow(x,y,r*3,'rgba(255,215,120,A)',.4*(1-gr));
  ctx.strokeStyle='#F7C948';ctx.lineWidth=r*.12;ctx.lineCap='round';for(let i=0;i<10;i++){const an=i/10*Math.PI*2+t*.3;ctx.beginPath();ctx.moveTo(x+Math.cos(an)*r*1.3,y+Math.sin(an)*r*1.3);ctx.lineTo(x+Math.cos(an)*r*1.6,y+Math.sin(an)*r*1.6);ctx.stroke();}
  ctx.fillStyle='#F7C948';ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.fillStyle='#FFE08A';ctx.beginPath();ctx.arc(x-r*.25,y-r*.25,r*.55,0,Math.PI*2);ctx.fill();ctx.restore();}
function drawCrescent(x,y,r,a){if(a<=0)return;glow(x,y,r*3,'rgba(255,238,205,A)',.35*a);const oc=document.createElement('canvas');oc.width=oc.height=Math.ceil(2*r+4);const o=oc.getContext('2d');o.fillStyle='#FFF1D6';o.beginPath();o.arc(r+2,r+2,r,0,Math.PI*2);o.fill();o.globalCompositeOperation='destination-out';o.beginPath();o.arc(r+2+r*.45,r+2-r*.2,r*.92,0,Math.PI*2);o.fill();ctx.save();ctx.globalAlpha*=a;ctx.drawImage(oc,x-r-2,y-r-2);ctx.restore();}
function drawRose(x,y,s,droop){ctx.save();ctx.translate(x,y);ctx.rotate(droop*.9);ctx.strokeStyle='#5E8C4A';ctx.lineWidth=7*s;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(6*s,-60*s,0,-120*s);ctx.stroke();
  ctx.fillStyle='#6FA055';ctx.beginPath();ctx.ellipse(14*s,-55*s,16*s,7*s,-.6,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.ellipse(-13*s,-80*s,15*s,6*s,.6,0,Math.PI*2);ctx.fill();
  ctx.translate(0,-130*s);ctx.rotate(droop*1.2);ctx.fillStyle='#C8354B';ctx.beginPath();ctx.moveTo(-26*s,0);ctx.quadraticCurveTo(-30*s,-34*s,0,-38*s);ctx.quadraticCurveTo(30*s,-34*s,26*s,0);ctx.quadraticCurveTo(0,18*s,-26*s,0);ctx.fill();
  ctx.fillStyle='#E0566A';ctx.beginPath();ctx.moveTo(-14*s,-6*s);ctx.quadraticCurveTo(0,-34*s,14*s,-6*s);ctx.quadraticCurveTo(0,6*s,-14*s,-6*s);ctx.fill();ctx.restore();}
function drawGem(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);const P=[[-50,-20],[-28,-44],[28,-44],[50,-20],[0,44]];ctx.fillStyle='#5BC0EB';ctx.beginPath();P.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fill();
  ctx.fillStyle='#9FE3FF';ctx.beginPath();ctx.moveTo(-28,-44);ctx.lineTo(0,-20);ctx.lineTo(28,-44);ctx.closePath();ctx.fill();ctx.fillStyle='#3A9BD0';ctx.beginPath();ctx.moveTo(0,-20);ctx.lineTo(50,-20);ctx.lineTo(0,44);ctx.closePath();ctx.fill();
  ctx.fillStyle='#CFF3FF';ctx.beginPath();ctx.moveTo(-50,-20);ctx.lineTo(0,-20);ctx.lineTo(-28,-44);ctx.closePath();ctx.fill();ctx.restore();}
function drawScroll(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);mgShadow(1);ctx.fillStyle='#F3E3C3';ctx.fillRect(-60,-80,120,160);mgShadow(0);ctx.fillStyle='#E2CBA0';ctx.beginPath();ctx.ellipse(0,-80,70,14,0,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.ellipse(0,80,70,14,0,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#C9AE7E';ctx.lineWidth=5;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-38,-40+i*26);ctx.lineTo(38,-40+i*26);ctx.stroke();}ctx.fillStyle='#B03A3A';ctx.beginPath();ctx.arc(0,62,16,0,Math.PI*2);ctx.fill();ctx.restore();}
function drawTray(x,y,w){ctx.save();mgShadow(1);ctx.fillStyle='#EFE2CB';ctx.beginPath();ctx.ellipse(x,y,w/2,w*.13,0,0,Math.PI*2);ctx.fill();mgShadow(0);ctx.strokeStyle='#D7B979';ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(x,y,w/2-16,w*.13-8,0,0,Math.PI*2);ctx.stroke();
  ctx.fillStyle='#E3D3B6';ctx.beginPath();ctx.ellipse(x,y,w/2-30,w*.13-16,0,0,Math.PI*2);ctx.fill();ctx.restore();}
function drawCard(x,y,w,h,label,a,gl){ctx.save();ctx.globalAlpha*=a;if(gl>0)glow(x,y,w*1.2,'rgba(242,193,78,A)',.45*gl);mgShadow(1);ctx.fillStyle='#3B1630';rr(x-w/2,y-h/2,w,h,22);ctx.fill();mgShadow(0);ctx.strokeStyle=MG_GOLD;ctx.lineWidth=4;rr(x-w/2+8,y-h/2+8,w-16,h-16,16);ctx.stroke();
  if(label)mgLabel(label,x,y+h/2-34,1,52);ctx.restore();}
function dashedArc(x0,y0,x1,y1,k,a){if(k<=0)return;ctx.save();ctx.globalAlpha*=a*.8;ctx.strokeStyle='#F7C9A8';ctx.lineWidth=4;ctx.setLineDash([12,12]);ctx.lineDashOffset=-performance.now()/50;const mx=(x0+x1)/2,my=Math.min(y0,y1)-160;ctx.beginPath();ctx.moveTo(x0,y0);const N=30;for(let i=1;i<=N*k;i++){const u=i/N;ctx.lineTo((1-u)*(1-u)*x0+2*(1-u)*u*mx+u*u*x1,(1-u)*(1-u)*y0+2*(1-u)*u*my+u*u*y1);}ctx.stroke();ctx.restore();}
Object.assign(FX,{
 house(t,f){const k=at(t,f.t,.5);if(k<=0)return;const cr=f.crumble!=null?clamp((t-f.crumble)/1.4):0;const lit=f.dark!=null?1-clamp((t-f.dark)/.5):1;
  ctx.save();ctx.translate(0,(1-eo(k))*60+cr*cr*40);ctx.globalAlpha*=1-cr;drawHouse(f.x,f.y,f.w||260,(f.h||230)*(1-cr*.45),f.unlit?0:lit,k);ctx.restore();
  if(cr>0&&cr<1)for(let i=0;i<14;i++){const u=(cr*1.3+i*.07)%1;ctx.fillStyle=`rgba(216,168,119,${.7*(1-u)})`;ctx.beginPath();ctx.arc(f.x-(f.w||260)/2+(i*37)%(f.w||260)+u*180,f.y-40-u*120*Math.sin(i),5,0,Math.PI*2);ctx.fill();}},
 palm(t,f){const k=at(t,f.t,.6)*(f.end!=null?1-at(t,f.end,.6):1);if(k>0)drawPalm(f.x,f.y,f.h||420,k);},
 flatsun(t,f){const k=at(t,f.t,.7);if(k<=0)return;const gr=greyOf(t,f.grey);const sk=f.sink!=null?eo((t-f.sink)/1.6):0;const a=k*(1-sk*.9)*(f.end!=null?1-at(t,f.end,.4):1);if(a<=0)return;ctx.save();ctx.globalAlpha*=a;drawFlatSun(f.x,f.y+sk*(f.dy||260),f.r||90,t,gr);ctx.restore();},
 cloudf(t,f){const k=at(t,f.t,.8);if(k<=0)return;const x=lerp(f.x0??f.x-400,f.x,eo(k)),y=f.y,s=f.s||1;ctx.save();ctx.globalAlpha*=.92*(f.end!=null?1-at(t,f.end,.5):1);mgShadow(1);ctx.fillStyle=f.col||'#E9DCE6';
  [[0,0,70],[-70,18,50],[70,18,54],[-30,-30,52],[36,-24,46]].forEach(c=>{ctx.beginPath();ctx.arc(x+c[0]*s,y+c[1]*s,c[2]*s,0,Math.PI*2);ctx.fill();});ctx.fillRect(x-115*s,y+10*s,230*s,58*s);ctx.restore();},
 tray(t,f){const k=at(t,f.t,.5);if(k<=0)return;ctx.save();ctx.globalAlpha*=k*(f.end!=null?1-at(t,f.end,.4):1);ctx.translate(0,(1-eo(k))*50);drawTray(f.x,f.y,f.w||460);
  for(const it of f.items||[]){const ik=at(t,it.t,.45);if(ik<=0)continue;const gr=greyOf(t,it.grey);ctx.save();ctx.filter=`grayscale(${gr}) brightness(${1-.35*gr})`;const s=(it.s||1)*outBack(ik);
   if(it.kind==='rose')drawRose(f.x+(it.dx||0),f.y+(it.dy||-10),s,gr*.6);
   if(it.kind==='gem'){if(gr<1)glow(f.x+(it.dx||0),f.y-70,160,'rgba(150,220,255,A)',.4*(1-gr));drawGem(f.x+(it.dx||0),f.y-70+(it.dy||0)+Math.sin(t*2)*6,s);}
   ctx.restore();}
  if(f.wisp!=null&&t>f.wisp){const u=t-f.wisp;for(let i=0;i<3;i++){const a=clamp(1-u/2.2)*clamp(u*3);ctx.strokeStyle=`rgba(255,240,230,${.6*a})`;ctx.lineWidth=5;ctx.beginPath();for(let j=0;j<=20;j++){const yy=f.y-60-j*9-u*40,xx=f.x-60+i*60+Math.sin(j*.5+t*3+i)*14;j?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy);}ctx.stroke();}}
  ctx.restore();},
 dial(t,f){const k=at(t,f.t,.6);if(k<=0)return;const cx=f.cx,cy=f.cy,r=f.r||380;ctx.save();ctx.globalAlpha*=k;ctx.strokeStyle='rgba(247,201,168,.55)';ctx.lineWidth=4;ctx.setLineDash([14,14]);ctx.beginPath();ctx.arc(cx,cy,r,Math.PI,0);ctx.stroke();ctx.setLineDash([]);
  ctx.strokeStyle='rgba(247,201,168,.7)';ctx.beginPath();ctx.moveTo(cx-r-60,cy);ctx.lineTo(cx+r+60,cy);ctx.stroke();ctx.restore();
  // angle: 0=left horizon, PI/2 top, PI=right horizon
  let sa=-1,ma=-1;const sp=f.spin!=null&&t>f.spin;
  if(sp){const ph=(t-f.spin)*2.6;sa=(ph%(2*Math.PI));ma=((ph+Math.PI)%(2*Math.PI));}
  else{if(t>=f.sunUp)sa=Math.PI/2*eo((t-f.sunUp)/.7);if(f.sunDown!=null&&t>=f.sunDown)sa=Math.PI/2+Math.PI/2*eo((t-f.sunDown)/.8);if(f.moonUp!=null&&t>=f.moonUp)ma=Math.PI/2*eo((t-f.moonUp)/.8);}
  ctx.save();ctx.beginPath();ctx.rect(0,0,W,cy+2);ctx.clip();
  if(sa>=0&&sa<=Math.PI)drawFlatSun(cx-Math.cos(sa)*r,cy-Math.sin(sa)*r,58,t,0);
  if(ma>=0&&ma<=Math.PI)drawCrescent(cx-Math.cos(ma)*r,cy-Math.sin(ma)*r,56,1);ctx.restore();
  if(f.label)mgLabel(f.label,cx,cy+60,at(t,f.labelT??f.t,.4)*(f.labelEnd!=null?1-at(t,f.labelEnd,.3):1),42);},
 card(t,f){const k=at(t,f.t,.5);if(k<=0)return;const gl=f.glow!=null?clamp((t-f.glow)/.5)*(0.75+.25*Math.sin(t*4)):0;ctx.save();ctx.translate(f.x,f.y);const s=outBack(k);ctx.scale(s,s);ctx.translate(-f.x,-f.y);
  drawCard(f.x,f.y,f.w||300,f.h||340,f.label,k*(f.end!=null?1-at(t,f.end,.4):1),gl);if(f.inner==='scroll'){const ik=at(t,f.innerT??f.t+.2,.5);if(ik>0){ctx.globalAlpha*=ik;drawScroll(f.x,f.y-40+(1-eo(ik))*-200,1.3);}}ctx.restore();},
 qmark(t,f){const k=at(t,f.t,.4);if(k<=0)return;ctx.save();ctx.globalAlpha*=k;ctx.textAlign='center';ctx.font=`700 ${f.size||150}px Amiri`;ctx.fillStyle=MG_GOLD;ctx.shadowColor='rgba(242,193,78,.8)';ctx.shadowBlur=30;ctx.translate(f.x,f.y+Math.sin(t*3)*10);ctx.scale(outBack(k),outBack(k));ctx.fillText(f.text||'؟',0,0);ctx.restore();},
 label(t,f){mgLabel(f.text,f.x,f.y,at(t,f.t,.4)*(f.end!=null?1-at(t,f.end,.3):1),f.size||42,f.col||MG_GOLD);},
 arc(t,f){dashedArc(f.x0,f.y0,f.x1,f.y1,clamp((t-f.t)/(f.d||.8)),f.end!=null?1-at(t,f.end,.3):1);},
});
// ===== hero symbol track (one symbol per sentence, centre stage, reacts on its word) =====
function drawFlame(x,y,s,t,heat){ctx.save();ctx.translate(x,y);ctx.scale(s,s);const f=Math.sin(t*13)*4,g=Math.cos(t*9)*3;glow(0,-60,220,'rgba(255,150,60,A)',.35+.35*heat);
  const L=(c,w,h,dx)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(dx-w,0);ctx.quadraticCurveTo(dx-w*1.1,-h*.55,dx+f*.3,-h-f);ctx.quadraticCurveTo(dx+w*1.1,-h*.55,dx+w,0);ctx.quadraticCurveTo(dx,w*.6,dx-w,0);ctx.fill();};
  L('#E8562A',70,190+heat*40,0);L('#F7913A',52,150+heat*30,g*.5);L('#FFD15C',32,100+heat*20,f*.3);ctx.restore();}
function drawFeather(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(-.5);ctx.fillStyle='#F4E7DA';ctx.beginPath();ctx.moveTo(0,110);ctx.quadraticCurveTo(-60,10,-8,-120);ctx.quadraticCurveTo(50,-20,0,110);ctx.fill();
  ctx.strokeStyle='#C9A98F';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(0,140);ctx.quadraticCurveTo(4,0,-8,-120);ctx.stroke();ctx.lineWidth=3;for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(2,80-i*32);ctx.lineTo(-30,60-i*32);ctx.stroke();ctx.beginPath();ctx.moveTo(2,80-i*32);ctx.lineTo(26,64-i*32);ctx.stroke();}ctx.restore();}
function drawSymKind(k,t,s,sy,heat){
  if(k==='house'){drawHouse(0,120*s,300*s,260*s,sy.lit??1,1);}
  else if(k==='sun')drawFlatSun(0,0,95*s,t,0);
  else if(k==='moon')drawCrescent(0,0,100*s,1);
  else if(k==='rose')drawRose(0,140*s,1.9*s,sy.droop||0);
  else if(k==='gem'){glow(0,0,200*s,'rgba(150,220,255,A)',.45);drawGem(0,0,2.4*s);}
  else if(k==='scroll')drawScroll(0,0,1.6*s);
  else if(k==='fire')drawFlame(0,110*s,1.3*s,t,heat);
  else if(k==='feather')drawFeather(0,0,1.5*s);
  else if(k==='houses'){[-230,0,230].forEach((dx,i)=>drawHouse(dx*s,110*s,(i==1?240:210)*s,(i==1?220:190)*s,sy.lit??1,1));}
  else if(k==='qmark'){ctx.textAlign='center';ctx.font=`700 ${300*s}px Amiri`;ctx.fillStyle=MG_GOLD;ctx.shadowColor='rgba(242,193,78,.8)';ctx.shadowBlur=40;ctx.fillText('؟',0,100*s);}
  else if(ICON[k]){const im=ICON[k],S=340*s;ctx.drawImage(im,-S/2,-S/2,S,S);} }
function drawSymbols(t){const L=CFG.symbols;if(!L||!L.length)return;let i=-1;L.forEach((s,k)=>{if(t>=s.t)i=k;});if(i<0)return;const sy=L[i],nx=L[i+1];
  const inK=clamp((t-sy.t)/.22),outK=nx?clamp((t-(nx.t-.12))/.12):0;let a=eo(inK)*(1-outK)*(sy.end!=null?1-clamp((t-sy.end)/.3):1)*(1-(typeof BIGA!=='undefined'?BIGA:0));if(a<=0)return;
  let x=sy.x??CFG.symX??600,y=sy.y??CFG.symY??1020,s=(sy.s||1)*lerp(.6,1,outBack(inK)),rot=(1-eo(inK))*((i%2?1:-1)*.06)+(i%2?1:-1)*.02,grey=0,heat=0,crack=0;const dt=t-sy.t;
  s*=1+.025*Math.sin(t*2.2);y+=Math.sin(t*1.7)*8;  // idle breathing: never static
  for(const r of (sy.react||[])){const u=t-r.t;if(u<0)continue;const R=r.type;
   if(R==='pulse'){s*=1+.14*Math.exp(-u*3)*Math.abs(Math.cos(u*9));const rk=clamp(u/.9);ctx.save();ctx.globalAlpha=a*(1-rk)*.7;ctx.strokeStyle=MG_GOLD;ctx.lineWidth=6;ctx.beginPath();ctx.arc(x,y,150+rk*260,0,Math.PI*2);ctx.stroke();ctx.restore();}
   if(R==='glow'){glow(x,y,420,'rgba(255,215,140,A)',a*.55*clamp(u/.4)*(.8+.2*Math.sin(t*5)));}
   if(R==='shake'){rot+=Math.sin(u*40)*.07*Math.exp(-u*2.5);x+=Math.sin(u*55)*8*Math.exp(-u*2.5);}
   if(R==='ignite'){heat=clamp(u/.4);glow(x,y,380,'rgba(255,140,60,A)',a*.5*heat);for(let p=0;p<16;p++){const q=((u*.8+p/16)%1);ctx.fillStyle=`rgba(255,${150+p*5},80,${a*(1-q)*.9})`;ctx.beginPath();ctx.arc(x-120+(p*53)%240+Math.sin(q*6+p)*20,y+60-q*360,6*(1-q)+2,0,Math.PI*2);ctx.fill();}}
   if(R==='fade'){grey=Math.max(grey,eo(u/.7));a*=1-.6*eo(u/.7);if(sy.kind==='rose')sy.droop=eo(u/.8)*.7;}
   if(R==='dark'){sy.lit=1-clamp(u/.4);}
   if(R==='slide'){y+=eo(u/1)*260;a*=1-eo(u/1);}
   if(R==='crack'){crack=eo(u/.35);grey=Math.max(grey,crack*.7);}
   if(R==='move'){x+=(r.dx||0)*eo(u/(r.d||1));y+=(r.dy||0)*eo(u/(r.d||1));}
   if(R==='crumble'){y+=eo(u/1.2)*80;a*=1-eo(u/1.3);grey=Math.max(grey,eo(u/.6)*.5);}
  }
  if(sy.kind!=='rose'&&sy.react&&!sy.react.some(r=>r.type==='fade'))sy.droop=0;
  if(sy.react&&sy.react.some(r=>r.type==='dark')&&t<sy.react.find(r=>r.type==='dark').t)sy.lit=1;
  glow(x,y,300*s,'rgba(255,225,200,A)',.22*a);
  const halves=crack>0?[[-1],[1]]:[[0]];
  for(const [side] of halves){ctx.save();ctx.globalAlpha=a;ctx.translate(x+side*crack*40,y+Math.abs(side)*crack*30);ctx.rotate(rot+side*crack*.12);
   if(crack>0){ctx.beginPath();if(side<0){ctx.moveTo(-400,-400);ctx.lineTo(20,-400);ctx.lineTo(-25,-80);ctx.lineTo(25,40);ctx.lineTo(-15,400);ctx.lineTo(-400,400);}else{ctx.moveTo(400,-400);ctx.lineTo(20,-400);ctx.lineTo(-25,-80);ctx.lineTo(25,40);ctx.lineTo(-15,400);ctx.lineTo(400,400);}ctx.closePath();ctx.clip();}
   ctx.scale(s,s);if(grey>0)ctx.filter=`grayscale(${grey}) brightness(${1-.35*grey})`;mgShadow(1);drawSymKind(sy.kind,t,1,sy,heat);ctx.restore();}
  if(sy.label)mgLabel(sy.label,x,y+(sy.labelDy||230),a*clamp((t-(sy.labelT??sy.t))/.3),50);}
Object.assign(FX,{
 dust(t,f){const k=at(t,f.t,.8)*(f.off!=null?1-at(t,f.off,.6):1);if(k<=0)return;for(let i=0;i<30;i++){const ph=(t*.05+i*.173)%1,x=(i*149+Math.sin(t*.7+i)*40)%W,y=1800-ph*1300;ctx.fillStyle=`rgba(255,214,150,${.55*k*Math.sin(ph*Math.PI)})`;ctx.beginPath();ctx.arc(x,y,2.5+(i%3),0,Math.PI*2);ctx.fill();}},
 tint(t,f){const k=at(t,f.t,.6)*(f.off!=null?1-at(t,f.off,.6):1);if(k>0){ctx.save();ctx.globalCompositeOperation='soft-light';ctx.fillStyle=f.col||'rgba(255,170,90,1)';ctx.globalAlpha=(f.a??.5)*k;ctx.fillRect(-400,-400,W+800,H+800);ctx.restore();}},
 sky(t,f){const k=at(t,f.t,.8)*(f.off!=null?1-at(t,f.off,.6):1);if(k<=0)return;const C={night:['#120716','rgba(18,7,22,0)'],dawn:['#F6B26B','rgba(246,178,107,0)'],dusk:['#3A1B3F','rgba(58,27,63,0)']}[f.kind||'night'];
  const g=ctx.createLinearGradient(0,0,0,1300);g.addColorStop(0,C[0]);g.addColorStop(1,C[1]);ctx.save();ctx.globalAlpha=(f.a??.75)*k;ctx.fillStyle=g;ctx.fillRect(-400,-400,W+800,1700);ctx.restore();
  if(f.kind==='night')for(let i=0;i<30;i++){const tw=.5+.5*Math.sin(t*2+i);ctx.fillStyle=`rgba(255,245,230,${k*tw*.8})`;ctx.beginPath();ctx.arc((i*233)%W,560+(i*157)%520,2.4,0,Math.PI*2);ctx.fill();}},
 rays(t,f){const u=t-f.t;const D=f.hold||1.6;if(u<0||u>D)return;const a=Math.min(f.max??.45,.45)/.55*Math.min(clamp(u/.4),clamp((D-u)/.5));ctx.save();ctx.translate(f.x??540,f.y??1000);ctx.rotate(u*.3);for(let i=0;i<18;i++){ctx.rotate(Math.PI*2/18);const g=ctx.createLinearGradient(0,0,0,-900);g.addColorStop(0,`rgba(255,230,170,${.55*a})`);g.addColorStop(1,'rgba(255,230,170,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-18,0);ctx.lineTo(-70,-900);ctx.lineTo(70,-900);ctx.lineTo(18,0);ctx.fill();}ctx.restore();},
 cards(t,f){(f.items||[]).forEach((it,i)=>{const k=at(t,it.t,.35);if(k<=0)return;const n=f.items.length,w=f.w||200,gap=24,x=540+((n-1)/2-i)*(w+gap),y=f.y||1150;ctx.save();ctx.translate(x,y);const s=outBack(k);ctx.scale(s,s);
  drawCard(0,0,w,w*1.25,it.label,k*(f.end!=null?1-at(t,f.end,.3):1),t-it.t<.8?1-(t-it.t)/.8:0);if(it.icon&&ICON[it.icon]){const S=w*.6;ctx.drawImage(ICON[it.icon],-S/2,-S*.75,S,S);}ctx.restore();});},
 dot(t,f){const k=at(t,f.t,.4);if(k<=0)return;const u=f.walk!=null?eo((t-f.walk)/(f.d||1.5)):0;const x=lerp(f.x0,f.x1??f.x0,u),y=lerp(f.y0,f.y1??f.y0,u);
  if(f.walk!=null&&t>f.walk){ctx.save();ctx.strokeStyle='rgba(255,225,170,.75)';ctx.lineWidth=5;ctx.shadowColor='#FFE2A8';ctx.shadowBlur=18;ctx.beginPath();ctx.moveTo(f.x0,f.y0);ctx.lineTo(x,y);ctx.stroke();ctx.restore();}
  glow(x,y,90,'rgba(255,230,170,A)',.8*k);ctx.fillStyle='#FFF3D6';ctx.beginPath();ctx.arc(x,y,16*k,0,Math.PI*2);ctx.fill();if(f.name)mgLabel(f.name,x,y+70,k,42);},
 dots(t,f){(f.items||[]).forEach((d,i)=>{const k=at(t,d.t??f.t+i*.15,.3);if(k<=0)return;const x=(f.x0??240)+i*(f.gap??100),y=f.y??1200;glow(x,y,70,'rgba(255,230,170,A)',.7*k);ctx.fillStyle='#FFF3D6';ctx.beginPath();ctx.arc(x,y,13*k,0,Math.PI*2);ctx.fill();});},
});
