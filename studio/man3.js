// ===== man v3 (owner's reference): young, curly dark hair, faceless, full dark beard without moustache,
// white thawb with stand collar, buttoned placket, chest pocket, cuffs, brown leather shoes =====
function man3(x,y,s,o={}){
  const pose=o.pose||'stand',look=o.look||0; // look: head tilt (radians, + = up/right)
  const robe='#F6F2EA',shade='#DED7CA',line='#8F877A',skin='#D6AE86',skinS='#C0966E',hair='#2E211A',hairL='#4A3628',beard='#24180F',shoe='#6A4329';
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  // shoes + a little ankle (thawb above the ankles)
  ctx.fillStyle=skinS;ctx.fillRect(-40,-50,20,30);ctx.fillRect(20,-50,20,30);
  ctx.fillStyle=shoe;for(const sx of [-34,34]){ctx.beginPath();ctx.moveTo(sx-26,-4);ctx.quadraticCurveTo(sx-24,-30,sx,-30);ctx.quadraticCurveTo(sx+30,-28,sx+34,-6);ctx.quadraticCurveTo(sx,4,sx-26,-4);ctx.fill();}
  ctx.fillStyle='rgba(255,255,255,.12)';for(const sx of [-34,34]){ctx.beginPath();ctx.ellipse(sx+6,-22,10,4,0,0,Math.PI*2);ctx.fill();}
  // thawb body
  ctx.fillStyle=robe;ctx.beginPath();ctx.moveTo(-30,-438);ctx.quadraticCurveTo(-74,-432,-80,-404);ctx.quadraticCurveTo(-78,-250,-90,-48);
  ctx.quadraticCurveTo(0,-40,90,-48);ctx.quadraticCurveTo(78,-250,80,-404);ctx.quadraticCurveTo(74,-432,30,-438);ctx.closePath();ctx.fill();
  ctx.fillStyle=shade;ctx.beginPath();ctx.moveTo(46,-430);ctx.quadraticCurveTo(76,-428,80,-404);ctx.quadraticCurveTo(78,-250,90,-48);ctx.lineTo(60,-46);ctx.quadraticCurveTo(58,-260,46,-430);ctx.fill();
  ctx.strokeStyle='rgba(143,135,122,.45)';ctx.lineWidth=2.4;ctx.beginPath();
  ctx.moveTo(-36,-300);ctx.quadraticCurveTo(-42,-170,-50,-52);ctx.moveTo(-8,-250);ctx.quadraticCurveTo(-10,-150,-14,-48);ctx.moveTo(30,-280);ctx.quadraticCurveTo(36,-160,40,-48);ctx.stroke();
  // placket band (narrow, pointed at the bottom) with 4 buttons
  ctx.fillStyle=robe;ctx.strokeStyle=line;ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(-9,-430);ctx.lineTo(-9,-312);ctx.lineTo(0,-302);ctx.lineTo(9,-312);ctx.lineTo(9,-430);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#FFFFFF';for(const by of [-414,-388,-362,-336]){ctx.beginPath();ctx.arc(0,by,4,0,Math.PI*2);ctx.fill();ctx.stroke();}
  // chest pocket (on his left side, viewer's right)
  ctx.beginPath();ctx.moveTo(26,-392);ctx.lineTo(58,-392);ctx.lineTo(58,-354);ctx.quadraticCurveTo(42,-348,26,-354);ctx.closePath();ctx.stroke();
  ctx.beginPath();ctx.moveTo(26,-386);ctx.lineTo(58,-386);ctx.stroke();
  // arms with cuffs
  const arm=(side,hx,hy)=>{const sx=side*74,sy=-410;ctx.fillStyle=side>0?shade:robe;
    ctx.beginPath();ctx.moveTo(sx-side*6,sy-10);ctx.quadraticCurveTo(sx+side*24,sy+40,hx+side*15,hy-24);ctx.lineTo(hx-side*15,hy-28);ctx.quadraticCurveTo(sx-side*14,sy+70,sx-side*28,sy+8);ctx.closePath();ctx.fill();
    ctx.strokeStyle='rgba(143,135,122,.5)';ctx.lineWidth=2;ctx.stroke();
    ctx.fillStyle=robe;ctx.beginPath();ctx.ellipse(hx,hy-24,17,9,0,0,Math.PI*2);ctx.fill();ctx.strokeStyle=line;ctx.stroke();
    // hand with thumb
    ctx.fillStyle=skin;ctx.beginPath();ctx.ellipse(hx,hy-6,13,18,0,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.ellipse(hx-side*11,hy-12,5,10,side*0.5,0,Math.PI*2);ctx.fill();};
  if(pose==='chest'){arm(-1,-96,-202);arm(1,-18,-336);}else if(pose==='raise'){arm(-1,-96,-202);arm(1,150,-410);}else{arm(-1,-96,-202);arm(1,96,-202);}
  // neck + stand collar
  ctx.fillStyle=skinS;ctx.fillRect(-15,-462,30,32);
  ctx.fillStyle=robe;ctx.strokeStyle=line;ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(-30,-440);ctx.quadraticCurveTo(0,-452,30,-440);ctx.lineTo(28,-426);ctx.quadraticCurveTo(0,-436,-28,-426);ctx.closePath();ctx.fill();ctx.stroke();
  // head (tilt), faceless
  ctx.save();ctx.translate(0,-470);ctx.rotate(look);ctx.translate(0,470);
  ctx.fillStyle=skin;ctx.beginPath();ctx.ellipse(-37,-500,8,12,0,0,Math.PI*2);ctx.ellipse(37,-500,8,12,0,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.ellipse(0,-502,36,47,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle=skinS;ctx.globalAlpha=.3;ctx.beginPath();ctx.ellipse(13,-502,22,45,0,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
  // short, neatly trimmed full beard along the jaw and chin, joined to a moustache (owner's reference, 3 Dec 2026)
  {ctx.fillStyle=beard;
   ctx.beginPath();ctx.moveTo(-35,-516);
   ctx.quadraticCurveTo(-38,-488,-30,-470);                // sideburn into the jaw
   ctx.quadraticCurveTo(-18,-448,0,-444);                  // chin (short)
   ctx.quadraticCurveTo(18,-448,30,-470);
   ctx.quadraticCurveTo(38,-488,35,-516);
   ctx.lineTo(31,-516);ctx.quadraticCurveTo(33,-492,24,-478); // inner edge (cheeks stay bare)
   ctx.quadraticCurveTo(12,-470,0,-469);ctx.quadraticCurveTo(-12,-470,-24,-478);
   ctx.quadraticCurveTo(-33,-492,-31,-516);ctx.closePath();ctx.fill();
   // moustache
   ctx.beginPath();ctx.moveTo(-20,-479);ctx.quadraticCurveTo(-10,-487,0,-484);ctx.quadraticCurveTo(10,-487,20,-479);ctx.lineTo(25,-468);ctx.lineTo(20,-468);ctx.quadraticCurveTo(15,-476,10,-477);ctx.quadraticCurveTo(0,-478,-10,-477);ctx.quadraticCurveTo(-15,-476,-20,-468);ctx.lineTo(-25,-468);ctx.closePath();ctx.fill();
   // soft texture
   ctx.strokeStyle='rgba(255,235,215,.10)';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(-22,-464);ctx.quadraticCurveTo(-12,-452,0,-450);ctx.moveTo(22,-464);ctx.quadraticCurveTo(12,-452,0,-450);ctx.stroke();}
  // curly hair on top
  ctx.fillStyle=hair;ctx.beginPath();ctx.moveTo(-38,-512);ctx.quadraticCurveTo(-44,-548,-20,-556);ctx.quadraticCurveTo(0,-566,22,-556);ctx.quadraticCurveTo(44,-548,38,-512);ctx.quadraticCurveTo(30,-532,0,-534);ctx.quadraticCurveTo(-30,-532,-38,-512);ctx.fill();
  for(const [cx,cy,r] of [[-34,-540,13],[-20,-556,14],[-2,-562,15],[16,-558,14],[32,-544,13],[40,-526,10],[-42,-522,10],[-10,-548,11],[10,-548,11]]){ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.fill();}
  ctx.strokeStyle=hairL;ctx.lineWidth=2.2;for(const [cx,cy] of [[-24,-556],[0,-562],[22,-552],[-38,-534],[36,-536]]){ctx.beginPath();ctx.arc(cx,cy,6,0.3,2.6);ctx.stroke();}
  ctx.restore();
  ctx.restore();
}
