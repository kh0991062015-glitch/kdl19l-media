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
 lock(t,sy,p,s){ctx.save();ctx.scale(s,s);const cl=sy.close!=null?spring((t-sy.close)/.6):0;const up=(1-cl)*46;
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
  const items=sy.items||[sy];let cur=null;for(const it of items){if(t>=it.t)cur=it;}if(!cur){ctx.restore();return;}
  const sc=(cur.s||1)*(sy.card?((sy.card.w||290)*.85/300):1)*(sy.card||cur.kind==='houses'?1:.6+.4*outBackS(clamp((t-cur.t)/.35)));
  const pf=(i,d)=>DP(t,cur.t,i,d);ctx.save();if(sy.card)ctx.scale(outBackS(clamp((t-cur.t)/.3),1.6),outBackS(clamp((t-cur.t)/.3),1.6));SH[cur.kind](t,cur,pf,sc,x);ctx.restore();ctx.restore();}
