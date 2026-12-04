// ===== kdl19l / athar flat symbol family: flat fill + one 4px dark outline, round caps, draw-on strokes =====
const LN='#2E1027',CR='#F6E7D2',GD='#F2C14E',CARDF='#FFF4E3',LW=4;
const spring=k=>{k=Math.max(0,k);return 1-Math.exp(-6*k)*Math.cos(10*k);};
const DP=(t,t0,i=0,d=.3,st=.07)=>clamp((t-t0-i*st)/d);
function lerpCol(a,b,u){const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const A=p(a),B=p(b);return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*u)).join(',')})`;}
function DS(path,len,p,fill,lw=LW,col=LN){if(p<=0)return;ctx.save();ctx.lineCap='round';ctx.lineJoin='round';path();
  if(fill&&p>.4){ctx.save();ctx.globalAlpha*=clamp((p-.4)/.45);ctx.fillStyle=fill;ctx.fill('evenodd');ctx.restore();}
  ctx.setLineDash([len*p+.01,len*2+10]);ctx.lineWidth=lw;ctx.strokeStyle=col;ctx.stroke();ctx.restore();}
function halo(x,y,r,a){if(a>0)glow(x,y,r,'rgba(255,228,170,A)',Math.min(.45,a));}
// --- shapes (local coords, ~300px box at s=1) ---
const SH={
 crescent(t,sy,p,s){const r=105*s,ox=r*.5,oy=-r*.28,r2=r*.88;
  // intersection of circle(0,0,r) and circle(ox,oy,r2)
  const d=Math.hypot(ox,oy),aa=(r*r-r2*r+d*d)/(2*d),hh=Math.sqrt(Math.max(0,r*r-aa*aa)),mx=aa*ox/d,my=aa*oy/d;
  const P1=[mx+hh*oy/d,my-hh*ox/d],P2=[mx-hh*oy/d,my+hh*ox/d];
  const a1=Math.atan2(P1[1],P1[0]),a2=Math.atan2(P2[1],P2[0]),b1=Math.atan2(P1[1]-oy,P1[0]-ox),b2=Math.atan2(P2[1]-oy,P2[0]-ox);
  DS(()=>{ctx.beginPath();ctx.arc(0,0,r,a1,a2,true);ctx.arc(ox,oy,r2,b2,b1,false);ctx.closePath();},r*6,p(0,.45),CR);},
 cloud(t,sy,p,s,x){const c=s;DS(()=>{ctx.beginPath();ctx.moveTo(-170*c,50*c);ctx.lineTo(170*c,50*c);ctx.arc(140*c,14*c,36*c,Math.PI/2,-Math.PI/2,true);ctx.arc(50*c,-18*c,74*c,-.15,-Math.PI+.45,true);ctx.arc(-62*c,-4*c,56*c,-.35,-Math.PI+.25,true);ctx.arc(-136*c,14*c,36*c,-Math.PI/2,Math.PI/2,true);ctx.closePath();},1100*c,p(0,.5),CR);},
 sun(t,sy,p,s){const r=78*s,off=sy.off!=null?t-sy.off:-1;const dk=off>0?ioc(off/1.0):0;
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2+t*.15;let q=p(i+1,.22);if(off>0)q*=1-clamp((off-i*.09)/.25);DS(()=>{ctx.beginPath();ctx.moveTo(Math.cos(a)*r*1.3,Math.sin(a)*r*1.3);ctx.lineTo(Math.cos(a)*r*1.7,Math.sin(a)*r*1.7);},r*.4,q,null,LW+3);}
  DS(()=>{ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);},r*6.3,p(0,.35),lerpCol(GD,'#6E4A3C',dk));},
 rose(t,sy,p,s){const dr=sy.droop!=null?ioc((t-sy.droop)/.8):0,lf=sy.droop!=null?t-sy.droop:-1;ctx.save();ctx.scale(s,s);
  DS(()=>{ctx.beginPath();ctx.moveTo(0,130);ctx.quadraticCurveTo(10,40,0,-40);},180,p(0,.3));
  [[-1,60],[1,20]].forEach(([d,yy],i)=>{let tx=0,ty=0,rr=0,a=1;if(lf>0){const q=clamp((lf-.15-i*.15)/1.1);tx=d*40*q;ty=q*q*220;rr=d*q*2;a=1-q;}if(a<=0)return;ctx.save();ctx.globalAlpha*=a;ctx.translate(d*4+tx,yy+ty);ctx.rotate(-d*.6+rr);DS(()=>{ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(d*32,-26,d*62,0);ctx.quadraticCurveTo(d*32,22,0,0);ctx.closePath();},160,p(1+i,.3),CR);ctx.restore();});
  ctx.translate(0,-40);ctx.rotate(dr*1.25);ctx.translate(0,dr*6);
  DS(()=>{ctx.beginPath();ctx.moveTo(-46,0);ctx.quadraticCurveTo(-56,-70,-20,-92);ctx.lineTo(0,-70);ctx.lineTo(20,-92);ctx.quadraticCurveTo(56,-70,46,0);ctx.quadraticCurveTo(0,30,-46,0);ctx.closePath();},420,p(3,.35),lerpCol(GD,'#9C7A55',dr*.6));
  DS(()=>{ctx.beginPath();ctx.moveTo(-18,-14);ctx.quadraticCurveTo(0,-50,18,-14);},70,p(4,.2));ctx.restore();},
 ring(t,sy,p,s){ctx.save();ctx.scale(s,s);const un=sy.undo!=null?clamp((t-sy.undo)/.6):0;const q=(i,d)=>p(i,d)*(1-un);ctx.globalAlpha*=1-un*.3;
  DS(()=>{ctx.beginPath();ctx.arc(0,30,78,0,Math.PI*2);ctx.moveTo(60,30);ctx.arc(0,30,60,0,Math.PI*2,true);},900,q(0,.4),GD);
  DS(()=>{ctx.beginPath();ctx.arc(0,-60,40,0,Math.PI*2);},260,q(1,.3),CR);
  [[-70,-100,-55,-85],[70,-100,55,-85],[0,-122,0,-108]].forEach((l,i)=>DS(()=>{ctx.beginPath();ctx.moveTo(l[0],l[1]);ctx.lineTo(l[2],l[3]);},25,q(2+i,.15)));ctx.restore();},
 clock(t,sy,p,s){const r=110*s,sp=sy.spin!=null&&t>sy.spin?(t-sy.spin)*2.4:0;DS(()=>{ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);},r*6.3,p(0,.35),CR);
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2;DS(()=>{ctx.beginPath();ctx.moveTo(Math.cos(a)*r*.78,Math.sin(a)*r*.78);ctx.lineTo(Math.cos(a)*r*(i%3?.86:.68),Math.sin(a)*r*(i%3?.86:.68));},r*.2,p(1+i*.3,.15));}
  const hA=-Math.PI/2+.7+sp*.9,mA=-Math.PI/2+sp*10;DS(()=>{ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(hA)*r*.42,Math.sin(hA)*r*.42);},r*.5,p(6,.2),null,LW+3);
  DS(()=>{ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(mA)*r*.66,Math.sin(mA)*r*.66);},r*.7,p(7,.2),null,LW+1);DS(()=>{ctx.beginPath();ctx.arc(0,0,9,0,Math.PI*2);},60,p(8,.15),GD);},
 houses(t,sy,p,s){const col=sy.fall!=null?t-sy.fall:-1;[[-230,200,170],[0,240,210],[230,200,170]].forEach(([dx,w,h],i)=>{const up=outCubic((t-sy.t-i*.12)/.55);let sink=0,rot=0,a=1;if(col>0){const q=clamp((col-i*.15)/1.1);sink=q*q*h*1.1;rot=(i-1||.6)*q*.18;a=1-clamp((col-i*.15-.6)/.6);}if(a<=0)return;
  ctx.save();ctx.beginPath();ctx.rect(dx*s-w*s,-400,w*2*s,400+2);ctx.clip();ctx.globalAlpha*=a;ctx.translate(dx*s,(1-up)*(h+20)*s+sink*s);ctx.rotate(rot);ctx.scale(s,s);
  DS(()=>{ctx.beginPath();ctx.rect(-w/2,-h,w,h);},2*(w+h),1,CR);DS(()=>{ctx.beginPath();ctx.moveTo(-w*.13,0);ctx.lineTo(-w*.13,-h*.36);ctx.arc(0,-h*.36,w*.13,Math.PI,0);ctx.lineTo(w*.13,0);},h*1.2,1,LN);
  DS(()=>{ctx.beginPath();ctx.rect(w*.18,-h*.78,w*.16,w*.16);},w*.7,1,GD);if(col>0){const cq=clamp(col/.3);DS(()=>{ctx.beginPath();ctx.moveTo(-w*.3,-h);ctx.lineTo(-w*.1,-h*.7);ctx.lineTo(-w*.25,-h*.45);ctx.lineTo(0,-h*.2);},h*1.1,cq);}ctx.restore();});},
 lock(t,sy,p,s){ctx.save();ctx.scale(s,s);let cl=sy.close!=null?spring((t-sy.close)/.6):0;if(sy.open!=null&&t>sy.open)cl*=1-ioc((t-sy.open)/.5);const up=(1-cl)*46;
  ctx.save();ctx.translate(0,-up);const sh=()=>{ctx.beginPath();ctx.moveTo(-40,-20);ctx.lineTo(-40,-62);ctx.arc(0,-62,40,Math.PI,0);ctx.lineTo(40,-20);};DS(sh,340,p(0,.35),null,22,LN);DS(sh,340,p(0,.35),null,14,CR);ctx.restore();
  DS(()=>{rr(-66,-24,132,112,18);},480,p(1,.35),GD);DS(()=>{ctx.beginPath();ctx.arc(0,22,13,0,Math.PI*2);ctx.moveTo(0,30);ctx.lineTo(0,56);},110,p(2,.25),LN);ctx.restore();},
 feather(t,sy,p,s){ctx.save();ctx.scale(s,s);ctx.rotate(-.45);DS(()=>{ctx.beginPath();ctx.moveTo(0,120);ctx.quadraticCurveTo(-62,10,-6,-125);ctx.quadraticCurveTo(56,-10,0,120);ctx.closePath();},560,p(0,.4),CR);
  DS(()=>{ctx.beginPath();ctx.moveTo(0,150);ctx.quadraticCurveTo(4,0,-6,-120);},280,p(1,.3));for(let i=0;i<4;i++)DS(()=>{ctx.beginPath();ctx.moveTo(2,60-i*40);ctx.lineTo(-24,40-i*40);},34,p(2+i,.12));ctx.restore();},
 qmark(t,sy,p,s){ctx.save();ctx.scale(s,s);const q=()=>{ctx.beginPath();ctx.moveTo(-42,-50);ctx.quadraticCurveTo(-42,-100,0,-100);ctx.quadraticCurveTo(46,-100,46,-58);ctx.quadraticCurveTo(46,-26,8,-10);ctx.lineTo(4,24);};DS(q,330,p(0,.4),null,26,LN);DS(q,330,p(0,.4),null,16,GD);
  DS(()=>{ctx.beginPath();ctx.arc(4,64,14,0,Math.PI*2);},90,p(1,.2),GD);ctx.restore();},
};
function drawCardBox(w,h,k,tail){const s=outBackS(k,1.6);ctx.save();ctx.scale(s,s);DS(()=>rr(-w/2,-h/2,w,h,18),2*(w+h),1,CARDF);
  if(tail){[[-w*.3,h/2+30,16],[-w*.42,h/2+64,11]].forEach(c=>DS(()=>{ctx.beginPath();ctx.arc(c[0],c[1],c[2],0,Math.PI*2);},80,1,CARDF));}ctx.restore();}
// symbol entry: {t,kind,x,y,s,card?:{w,h,tail},halo?:[t0,t1],enterFrom?,move?...}
function drawSym3(t,sy,a){if(a<=0)return;const k=clamp((t-sy.t)/.35);let x=sy.x,y=sy.y,rot=0,al=a;
  if(sy.fly!=null&&t>sy.fly){const q=t-sy.fly;x+=ioc(q/1.6)*260+Math.sin(q*3)*20;y-=ioc(q/1.6)*360;rot+=q*.9;al*=1-clamp((q-.5)/1.0);}
  if(sy.sway)rot+=Math.sin(t*1.8)*.05;
  y+=Math.sin(t*1.5+x*.01)*4;
  if(al<=0)return;
  if(sy.halo&&t>=sy.halo[0]&&t<=(sy.halo[1]??1e9))halo(x,y,(sy.card?sy.card.w:280)*1.15,.45*clamp((t-sy.halo[0])/.3));
  ctx.save();ctx.globalAlpha*=al;ctx.translate(x,y);ctx.rotate(rot);
  if(sy.card){drawCardBox(sy.card.w||290,sy.card.h||290,k,sy.card.tail);}
  // content may swap inside the same card: sy.items=[{t,kind,s,...}]
  const items=(sy.kind==='cardRow'||!sy.items)?[sy]:sy.items;let cur=null;for(const it of items){if(t>=it.t)cur=it;}if(!cur){ctx.restore();return;}
  const sc=(cur.s||1)*(sy.card?((sy.card.w||290)*.85/300):1)*(sy.card||cur.kind==='houses'?1:.6+.4*outBackS(clamp((t-cur.t)/.35)));
  const pf=(i,d)=>DP(t,cur.t,i,d);ctx.save();if(sy.card)ctx.scale(outBackS(clamp((t-cur.t)/.3),1.6),outBackS(clamp((t-cur.t)/.3),1.6));SH[cur.kind](t,cur,pf,sc,x);ctx.restore();ctx.restore();}
// ---- more shapes in the same family ----
const RN=(t,v)=>v!=null&&t>=v; // reached
Object.assign(SH,{
 drop(t,sy,p,s){const f=sy.fall!=null&&t>sy.fall?(t-sy.fall):0;ctx.save();ctx.scale(s,s);ctx.translate(0,f*f*120%400);DS(()=>{ctx.beginPath();ctx.moveTo(0,-90);ctx.bezierCurveTo(30,-40,62,0,62,36);ctx.arc(0,36,62,0,Math.PI,false);ctx.bezierCurveTo(-62,0,-30,-40,0,-90);ctx.closePath();},500,p(0,.35),CR);DS(()=>{ctx.beginPath();ctx.arc(-20,40,22,Math.PI*.9,Math.PI*1.4);},40,p(1,.2));ctx.restore();},
 rainCloud(t,sy,p,s){ctx.save();const stop=sy.stop!=null?clamp((t-sy.stop)/.5):0;for(let i=0;i<7;i++){const ph=((t*1.6+i*.37)%1);const x=-130*s+i*43*s,y=60*s+ph*170*s;const a=(1-stop)*clamp((t-sy.t-.4)/.3)*(1-ph);if(a>0){ctx.save();ctx.globalAlpha*=a;DS(()=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-8*s,y+34*s);},40,1);ctx.restore();}}ctx.restore();SH.cloud(t,sy,p,s);},
 coins(t,sy,p,s){ctx.save();ctx.scale(s,s);for(let i=0;i<4;i++){const y=60-i*34,dy=-(1-spring(clamp((t-sy.t-i*.1)/.6)))*160;DS(()=>{ctx.beginPath();ctx.ellipse(i%2?8:-6,y+dy,82,26,0,0,Math.PI*2);},360,p(i,.25),GD);}
  DS(()=>{ctx.beginPath();ctx.ellipse(6,-62,50,14,0,0,Math.PI*2);},200,p(4,.2));ctx.restore();},
 bird(t,sy,p,s){ctx.save();ctx.scale(s*(sy.flipX?-1:1),s);const fl=Math.sin(t*(sy.flap?14:3))*(sy.flap?.5:.15);const fill=sy.dark?'#7B6377':GD;
  DS(()=>{ctx.beginPath();ctx.moveTo(-110,10);ctx.quadraticCurveTo(-40,-50,40,-20);ctx.quadraticCurveTo(80,-40,108,-30);ctx.lineTo(96,-12);ctx.quadraticCurveTo(70,40,-20,40);ctx.quadraticCurveTo(-70,40,-110,10);ctx.closePath();},520,p(0,.35),fill);
  ctx.save();ctx.translate(-10,-10);ctx.rotate(-fl);DS(()=>{ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(-30,-110,40,-130);ctx.quadraticCurveTo(40,-50,30,0);ctx.closePath();},360,p(1,.3),fill);ctx.restore();
  DS(()=>{ctx.beginPath();ctx.arc(72,-24,5,0,Math.PI*2);},30,p(2,.1),LN);ctx.restore();},
 cage(t,sy,p,s){ctx.save();ctx.scale(s,s);SH.bird(t,{t:sy.t,flap:sy.trap!=null&&t>sy.trap},p,.62);const dr=sy.trap!=null?spring((t-sy.trap)/.7):0;if(dr>0){ctx.save();ctx.translate(0,-(1-dr)*260);
  DS(()=>{ctx.beginPath();ctx.moveTo(-110,100);ctx.lineTo(-110,-60);ctx.quadraticCurveTo(0,-170,110,-60);ctx.lineTo(110,100);},700,1);for(let i=0;i<5;i++)DS(()=>{const x=-70+i*35;ctx.beginPath();ctx.moveTo(x,100);ctx.lineTo(x,-90+Math.abs(x)*.25);},200,1);DS(()=>{ctx.beginPath();ctx.moveTo(-125,100);ctx.lineTo(125,100);},260,1,null,LW+3);ctx.restore();}ctx.restore();},
 link(t,sy,p,s){const br=sy.break!=null?eo((t-sy.break)/.5):0;ctx.save();ctx.scale(s,s);[[-1],[1]].forEach(([d],i)=>{ctx.save();ctx.translate(d*(42+br*70),br*30);ctx.rotate(d*(.5+br*.5));const pth=()=>rr(-62,-34,124,68,34);DS(pth,380,p(i,.35),null,22,LN);DS(pth,380,p(i,.35),null,13,CR);ctx.restore();});ctx.restore();},
 hourglass(t,sy,p,s){ctx.save();ctx.scale(s,s);const fl=sy.flip!=null?ioc((t-sy.flip)/.6):0;ctx.rotate(fl*Math.PI);const u=clamp((t-sy.t-.4)/(sy.dur||3));const run=fl>0?1-u:u;
  DS(()=>{ctx.beginPath();ctx.moveTo(-70,-110);ctx.lineTo(70,-110);ctx.lineTo(10,0);ctx.lineTo(70,110);ctx.lineTo(-70,110);ctx.lineTo(-10,0);ctx.closePath();},760,p(0,.4),CR);
  if(p(1,.2)>0){ctx.fillStyle=GD;ctx.beginPath();ctx.moveTo(-58*(1-run),-100+100*run);ctx.lineTo(58*(1-run),-100+100*run);ctx.lineTo(0,-4);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(-60,104);ctx.lineTo(60,104);ctx.lineTo(60*(1-run*.6),104-80*run);ctx.lineTo(-60*(1-run*.6),104-80*run);ctx.closePath();ctx.fill();
   if(run<1&&run>0){ctx.strokeStyle=GD;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,100);ctx.stroke();}}
  [[-82,-116,82,-116],[-82,116,82,116]].forEach((l,i)=>DS(()=>{ctx.beginPath();ctx.moveTo(l[0],l[1]);ctx.lineTo(l[2],l[3]);},170,p(2+i,.2),null,LW+6));ctx.restore();},
 scale(t,sy,p,s){ctx.save();ctx.scale(s,s);const tl=sy.tilt!=null?spring((t-sy.tilt)/.8)*(sy.dir||1)*.28:0;DS(()=>{ctx.beginPath();ctx.moveTo(0,-80);ctx.lineTo(0,110);ctx.moveTo(-60,110);ctx.lineTo(60,110);},300,p(0,.3),null,LW+2);
  ctx.save();ctx.translate(0,-80);ctx.rotate(tl);DS(()=>{ctx.beginPath();ctx.moveTo(-130,0);ctx.lineTo(130,0);},260,p(1,.3),null,LW+2);
  [-130,130].forEach((x,i)=>{ctx.save();ctx.translate(x,0);ctx.rotate(-tl);DS(()=>{ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-44,80);ctx.moveTo(0,0);ctx.lineTo(44,80);},200,p(2+i,.25));DS(()=>{ctx.beginPath();ctx.moveTo(-56,80);ctx.quadraticCurveTo(0,124,56,80);ctx.closePath();},180,p(3+i,.25),GD);ctx.restore();});ctx.restore();
  DS(()=>{ctx.beginPath();ctx.arc(0,-86,10,0,Math.PI*2);},70,p(5,.15),GD);ctx.restore();},
 mountain(t,sy,p,s){ctx.save();ctx.scale(s,s);if(sy.star!=null||sy.sun!=null){const k=clamp((t-(sy.sun??sy.star))/.8);if(k>0){ctx.save();ctx.translate(sy.sun!=null?60:20,sy.sun!=null?-40-110*ioc(k):-150);if(sy.sun!=null)SH.sun(t,{t:sy.sun},(i,d)=>DP(t,sy.sun,i,d),.6);else SH.star(t,{t:sy.star},(i,d)=>DP(t,sy.star,i,d),.45);ctx.restore();}}
  DS(()=>{ctx.beginPath();ctx.moveTo(-160,110);ctx.lineTo(-30,-110);ctx.lineTo(30,-20);ctx.lineTo(70,-70);ctx.lineTo(170,110);ctx.closePath();},900,p(0,.45),CR);DS(()=>{ctx.beginPath();ctx.moveTo(-72,-38);ctx.lineTo(-30,-110);ctx.lineTo(8,-46);ctx.lineTo(-14,-58);ctx.lineTo(-34,-40);ctx.lineTo(-52,-52);ctx.closePath();},300,p(1,.3),GD);ctx.restore();},
 star(t,sy,p,s){ctx.save();ctx.scale(s,s);ctx.rotate(Math.sin(t*1.2)*.06);DS(()=>{ctx.beginPath();for(let i=0;i<10;i++){const r=i%2?50:120,a=-Math.PI/2+i*Math.PI/5;ctx[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r);}ctx.closePath();},900,p(0,.45),GD);ctx.restore();},
 book(t,sy,p,s){ctx.save();ctx.scale(s,s);const op=sy.open!=null?ioc((t-sy.open)/.6):1;[[-1],[1]].forEach(([d],i)=>{ctx.save();ctx.scale(d*(i?1:op*.98+.02),1);DS(()=>{ctx.beginPath();ctx.moveTo(0,-80);ctx.quadraticCurveTo(70,-100,140,-80);ctx.lineTo(140,90);ctx.quadraticCurveTo(70,70,0,90);ctx.closePath();},560,p(i,.35),CR);
  for(let l=0;l<3;l++)DS(()=>{ctx.beginPath();ctx.moveTo(30,-40+l*36);ctx.lineTo(110,-46+l*36);},80,p(2+l*.5,.15));ctx.restore();});ctx.restore();},
 candle(t,sy,p,s){ctx.save();ctx.scale(s,s);DS(()=>{ctx.beginPath();rr(-34,-20,68,150,10);},420,p(0,.35),CR);const out=sy.out!=null?clamp((t-sy.out)/.5):0;
  if(out<1){ctx.save();ctx.translate(0,-30);ctx.rotate(Math.sin(t*6)*.08);ctx.scale(1-out,1-out);DS(()=>{ctx.beginPath();ctx.moveTo(0,-86);ctx.quadraticCurveTo(34,-40,22,-8);ctx.quadraticCurveTo(0,10,-22,-8);ctx.quadraticCurveTo(-34,-40,0,-86);ctx.closePath();},260,p(1,.3),GD);ctx.restore();}
  if(out>0){ctx.save();ctx.globalAlpha*=1-clamp((t-sy.out-.5)/.8);DS(()=>{ctx.beginPath();ctx.moveTo(0,-40);ctx.bezierCurveTo(20,-80,-20,-110,6,-150);},140,clamp((t-sy.out)/.6));ctx.restore();}
  DS(()=>{ctx.beginPath();ctx.moveTo(0,-20);ctx.lineTo(0,-34);},20,p(2,.1));ctx.restore();},
 flame(t,sy,p,s){ctx.save();ctx.scale(s,s);const out=sy.out!=null?clamp((t-sy.out)/.6):0;const ig=sy.ignite!=null?ioc((t-sy.ignite)/.4):1;const k=(1-out)*(.55+.45*ig);ctx.rotate(Math.sin(t*5)*.06);ctx.scale(k,k);
  DS(()=>{ctx.beginPath();ctx.moveTo(0,-130);ctx.bezierCurveTo(50,-70,90,-10,60,50);ctx.quadraticCurveTo(30,100,0,100);ctx.quadraticCurveTo(-30,100,-60,50);ctx.bezierCurveTo(-90,-10,-50,-70,0,-130);ctx.closePath();},700,p(0,.4),GD);
  DS(()=>{ctx.beginPath();ctx.moveTo(0,-40+Math.sin(t*9)*6);ctx.bezierCurveTo(26,-6,34,30,18,60);ctx.quadraticCurveTo(0,76,-18,60);ctx.bezierCurveTo(-34,30,-26,-6,0,-40+Math.sin(t*9)*6);ctx.closePath();},330,p(1,.3),CR);ctx.restore();},
 mirror(t,sy,p,s){ctx.save();ctx.scale(s,s);DS(()=>{ctx.beginPath();ctx.ellipse(0,-10,95,125,0,0,Math.PI*2);},700,p(0,.4),GD);DS(()=>{ctx.beginPath();ctx.ellipse(0,-10,70,100,0,0,Math.PI*2);},540,p(1,.35),CR);
  DS(()=>{ctx.beginPath();ctx.moveTo(-30,-60);ctx.lineTo(-10,-80);ctx.moveTo(-34,-30);ctx.lineTo(6,-70);},90,p(2,.2));DS(()=>{ctx.beginPath();ctx.moveTo(0,115);ctx.lineTo(0,150);ctx.moveTo(-40,150);ctx.lineTo(40,150);},120,p(3,.2),null,LW+2);ctx.restore();},
 crown(t,sy,p,s){ctx.save();ctx.scale(s,s);DS(()=>{ctx.beginPath();ctx.moveTo(-130,70);ctx.lineTo(-140,-60);ctx.lineTo(-70,0);ctx.lineTo(0,-90);ctx.lineTo(70,0);ctx.lineTo(140,-60);ctx.lineTo(130,70);ctx.closePath();},1000,p(0,.45),GD);
  DS(()=>{ctx.beginPath();ctx.moveTo(-130,40);ctx.lineTo(130,40);},260,p(1,.2));[-140,0,140].forEach((x,i)=>DS(()=>{ctx.beginPath();ctx.arc(x,[-60,-90,-60][i]-14,12,0,Math.PI*2);},80,p(2+i*.3,.15),CR));ctx.restore();},
 shield(t,sy,p,s){ctx.save();ctx.scale(s,s);DS(()=>{ctx.beginPath();ctx.moveTo(0,-130);ctx.quadraticCurveTo(70,-100,120,-104);ctx.quadraticCurveTo(124,60,0,140);ctx.quadraticCurveTo(-124,60,-120,-104);ctx.quadraticCurveTo(-70,-100,0,-130);ctx.closePath();},900,p(0,.45),CR);
  DS(()=>{ctx.beginPath();ctx.moveTo(0,-90);ctx.quadraticCurveTo(46,-70,80,-72);ctx.quadraticCurveTo(80,40,0,96);ctx.closePath();},520,p(1,.35),GD);ctx.restore();},
 path(t,sy,p,s){ctx.save();ctx.scale(s,s);const pth=()=>{ctx.beginPath();ctx.moveTo(-170,140);ctx.bezierCurveTo(-40,100,-140,0,0,-20);ctx.bezierCurveTo(120,-40,40,-110,160,-140);};DS(pth,700,DP(t,sy.t,0,.8),null,30,LN);DS(pth,700,DP(t,sy.t,0,.8),null,22,CR);
  for(let i=0;i<5;i++){const q=DP(t,sy.t+.5,i,.15,.12);const pts=[[-120,118],[-70,60],[-10,-10],[70,-50],[120,-112]][i];if(q>0){ctx.save();ctx.globalAlpha*=q;ctx.fillStyle=GD;ctx.beginPath();ctx.ellipse(pts[0]+(i%2?10:-10),pts[1],7,11,.5,0,Math.PI*2);ctx.fill();ctx.restore();}}ctx.restore();},
 headstone(t,sy,p,s){ctx.save();ctx.scale(s,s);const up=outCubic((t-sy.t)/.6);ctx.beginPath();ctx.rect(-200,-300,400,420);ctx.clip();ctx.translate(0,(1-up)*240);DS(()=>{ctx.beginPath();ctx.moveTo(-80,110);ctx.lineTo(-80,-40);ctx.arc(0,-40,80,Math.PI,0);ctx.lineTo(80,110);ctx.closePath();},700,1,CR);
  for(let l=0;l<3;l++)DS(()=>{ctx.beginPath();ctx.moveTo(-40,-30+l*34);ctx.lineTo(40,-30+l*34);},80,DP(t,sy.t+.4,l,.2));DS(()=>{ctx.beginPath();ctx.moveTo(-120,112);ctx.lineTo(120,112);},240,1,null,LW+2);ctx.restore();},
 sprout(t,sy,p,s){ctx.save();ctx.scale(s,s);const gr=sy.grow!=null?ioc((t-sy.grow)/.8):0,wl=sy.wilt!=null?ioc((t-sy.wilt)/.9):0;const h=70+gr*50;
  DS(()=>{ctx.beginPath();ctx.ellipse(0,110,110,26,0,0,Math.PI*2);},420,p(0,.3),GD);ctx.save();ctx.translate(0,110);ctx.rotate(wl*.6);DS(()=>{ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(8,-h*.6,0,-h);},h*1.2,p(1,.3));
  [[-1],[1]].forEach(([d],i)=>{ctx.save();ctx.translate(0,-h);ctx.rotate(d*(.5+wl*.9));DS(()=>{ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(d*30,-40,d*80,-30);ctx.quadraticCurveTo(d*50,6,0,0);ctx.closePath();},220,p(2+i,.25),lerpCol('#F6E7D2','#B9A48C',wl));ctx.restore();});ctx.restore();ctx.restore();},
 house1(t,sy,p,s){ctx.save();ctx.scale(s,s);const up=outCubic((t-sy.t)/.55);ctx.beginPath();ctx.rect(-200,-300,400,402);ctx.clip();ctx.translate(0,(1-up)*260);const w=230,h=200;
  DS(()=>{ctx.beginPath();ctx.rect(-w/2,-h+100,w,h);},860,1,CR);DS(()=>{ctx.beginPath();ctx.moveTo(-30,100);ctx.lineTo(-30,40);ctx.arc(0,40,30,Math.PI,0);ctx.lineTo(30,100);},200,1,LN);DS(()=>{ctx.beginPath();ctx.rect(48,-60,36,36);},150,1,GD);ctx.restore();},
 tally(t,sy,p,s){ctx.save();ctx.scale(s,s);(sy.marks||[]).forEach((mt,i)=>{const q=clamp((t-mt)/.25);DS(()=>{ctx.beginPath();ctx.moveTo(-90+i*55,-80);ctx.lineTo(-90+i*55,80);},160,q,null,LW+6);});ctx.restore();},
 scroll(t,sy,p,s){ctx.save();ctx.scale(s,s);const un=sy.unroll!=null?outCubic((t-sy.unroll)/.6):1;const h=40+150*un;DS(()=>{ctx.beginPath();ctx.rect(-90,-h/2,180,h);},2*(180+h),p(0,.3),CR);
  [-1,1].forEach(d=>DS(()=>{rr(-110,d*h/2-14,220,28,14);},500,p(1,.3),GD));for(let l=0;l<3;l++){if(un>.5+l*.15)DS(()=>{ctx.beginPath();ctx.moveTo(-60,-40+l*40);ctx.lineTo(60,-40+l*40);},120,DP(t,(sy.unroll??sy.t)+.3,l,.2));}ctx.restore();},
});
// a row of small cards, each popping on its own word: {kind:'cardRow', items:[{t,kind}], w}
SH.cardRow=function(t,sy,p,s){const n=sy.items.length,w=sy.w||190,g=26;sy.items.forEach((it,i)=>{const k=clamp((t-it.t)/.35);if(k<=0)return;ctx.save();ctx.translate(((n-1)/2-i)*(w+g),0);drawCardBox(w,w,k,false);const ss=outBackS(clamp((t-it.t)/.3),1.6);ctx.scale(ss,ss);SH[it.kind](t,it,(j,d)=>DP(t,it.t,j,d),w*.75/300);ctx.restore();});};
