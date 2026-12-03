// ===== man v3 (owner's reference): young, curly dark hair, faceless, full dark beard without moustache,
// white thawb with stand collar, buttoned placket, chest pocket, cuffs, brown leather shoes =====
function man3(x,y,s,o={}){
  const pose=o.pose||'stand',look=o.look||0; // look: head tilt (radians, + = up/right)
  const robe='#F6F2EA',shade='#DED7CA',line='#8F877A',skin='#D6AE86',skinS='#C0966E',hair='#2E211A',hairL='#4A3628',beard='#24180F',shoe='#6A4329';
  ctx.save();ctx.translate(x,y);ctx.scale(s*0.84,s*1.0);
  // shoes + a little ankle (thawb above the ankles)
  
  ctx.fillStyle=shoe;for(const sx of [-34,34]){ctx.beginPath();ctx.moveTo(sx-26,-4);ctx.quadraticCurveTo(sx-24,-30,sx,-30);ctx.quadraticCurveTo(sx+30,-28,sx+34,-6);ctx.quadraticCurveTo(sx,4,sx-26,-4);ctx.fill();}
  ctx.fillStyle='rgba(255,255,255,.12)';for(const sx of [-34,34]){ctx.beginPath();ctx.ellipse(sx+6,-22,10,4,0,0,Math.PI*2);ctx.fill();}
  // thawb body
  ctx.fillStyle=robe;ctx.beginPath();ctx.moveTo(-30,-438);ctx.quadraticCurveTo(-74,-432,-80,-404);ctx.quadraticCurveTo(-78,-250,-96,-22);
  ctx.quadraticCurveTo(0,-14,96,-22);ctx.quadraticCurveTo(78,-250,80,-404);ctx.quadraticCurveTo(74,-432,30,-438);ctx.closePath();ctx.fill();
  ctx.fillStyle=shade;ctx.beginPath();ctx.moveTo(46,-430);ctx.quadraticCurveTo(76,-428,80,-404);ctx.quadraticCurveTo(78,-250,96,-22);ctx.lineTo(60,-20);ctx.quadraticCurveTo(58,-260,46,-430);ctx.fill();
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
  // head: three-quarter turn to the right, chin slightly up (as in the picture), faceless
  ctx.save();ctx.translate(0,-452);ctx.rotate(-0.10+look);ctx.scale(1.16,1.16);ctx.translate(8,452);
  ctx.fillStyle=skin;ctx.beginPath();ctx.ellipse(-33,-500,8,13,0.1,0,Math.PI*2);ctx.fill();          // one ear (viewer's left)
  ctx.beginPath();ctx.ellipse(2,-503,35,46,0.06,0,Math.PI*2);ctx.fill();
  ctx.fillStyle=skinS;ctx.globalAlpha=.32;ctx.beginPath();ctx.ellipse(-16,-503,18,42,0.06,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
  // short trimmed full beard with moustache: thin sideburn, beard along the jaw, short at the chin, neat moustache (3/4 view), faceless
  {ctx.fillStyle='#22170F';
   ctx.beginPath();ctx.moveTo(-31,-504);
   ctx.quadraticCurveTo(-30,-488,-24,-476);            // thin sideburn down the near cheek
   ctx.quadraticCurveTo(-12,-468,2,-470);              // lower cheek line
   ctx.quadraticCurveTo(10,-471,14,-476);              // corner of the mouth
   ctx.quadraticCurveTo(22,-474,30,-474);              // under the lip toward the far side
   ctx.quadraticCurveTo(36,-476,37,-484);              // far cheek edge
   ctx.quadraticCurveTo(39,-466,30,-456);              // far jaw
   ctx.quadraticCurveTo(18,-446,2,-447);               // short chin
   ctx.quadraticCurveTo(-22,-450,-31,-466);            // near jaw
   ctx.quadraticCurveTo(-35,-484,-31,-504);ctx.closePath();ctx.fill();
   // neat moustache above the mouth, joined to the beard at the corners
   ctx.beginPath();ctx.moveTo(8,-476);ctx.quadraticCurveTo(18,-486,31,-483);ctx.quadraticCurveTo(37,-481,37,-474);ctx.lineTo(30,-471);ctx.quadraticCurveTo(20,-472,10,-470);ctx.closePath();ctx.fill();
   ctx.strokeStyle='rgba(214,174,134,.55)';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(16,-474);ctx.quadraticCurveTo(24,-476,32,-475);ctx.stroke();}
  // voluminous dark curly hair, swept back
  ctx.fillStyle=hair;ctx.beginPath();ctx.moveTo(-36,-506);ctx.quadraticCurveTo(-48,-544,-16,-552);ctx.quadraticCurveTo(10,-560,30,-548);ctx.quadraticCurveTo(44,-542,36,-520);
  ctx.quadraticCurveTo(24,-534,4,-536);ctx.quadraticCurveTo(-20,-534,-28,-512);ctx.closePath();ctx.fill();
  for(const [cx,cy,r] of [[-44,-522,12],[-42,-540,12],[-30,-552,12],[-14,-558,12],[2,-559,12],[18,-555,11],[30,-546,10],[37,-532,8],[-50,-506,9],[-40,-500,8],[-24,-546,9]]){ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.fill();}
  ctx.strokeStyle=hairL;ctx.lineWidth=2.2;for(const [cx,cy] of [[-30,-550],[-10,-558],[12,-554],[-44,-530],[28,-542]]){ctx.beginPath();ctx.arc(cx,cy,6,0.3,2.6);ctx.stroke();}
  ctx.restore();
  ctx.restore();
}
