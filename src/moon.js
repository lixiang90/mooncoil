'use strict';
// The title diorama is drawn once in separate planes. Extend the night beyond
// the composition so wide and tall windows don't expose the edge of the set.
const panorama=fn=>sheet(880,480,fn,120,60);
const candles=[],flecks=[];
function skyArt() {
  const r=dice(46);
  rect(-120,-60,880,480,grad(0,-30,0,300,['#06091d','#122044','#184768','#55a3ac','#1e4258']));
  glow(462,128,247,'#43d7fc',.46);
  for(let i=0;i<1200;i++){
    let x=r()*880-120,y=r()*244-60;
    dot(x,y,tint('#acfaff',r()*.55));
    if(i%31===0){star(x,y,.8+r()*2,'#c2eff7');glow(x,y,6,'#72e6ff',.25)}
  }
  // Halo, moon seas and the bright lip around the disc.
  const x=455,y=123,radius=101;
  glow(x,y,160,'#80feff',.8);glow(x,y,188,'#98ffd1',.28);
  for(const d of [103,107,118,126]){
    oval(x,y,d,d,null,d===118?'#c3fff744':'#99f4ee45',d===103?2:.48)
  }
  for(let i=0;i<96;i++){
    const a=i*TAU/96;
    line(x+cos(a)*118,y+sin(a)*118,x+cos(a)*(i%4?120:125),y+sin(a)*(i%4?120:125),'#cffff870',.65);
    if(!(i%12))star(x+cos(a)*126,y+sin(a)*126,4,'#eeffd6')
  }
  disc(x,y,radius,grad(0,22,0,216,['#fffde0','#fff6c6','#ffe7a2']));
  g.save();g.beginPath();g.arc(x,y,radius-3,0,TAU);g.clip();
  for(let i=0;i<55;i++){
    const a=r()*TAU,d=(1-r()**2)*102,u=x+d*cos(a),v=y+d*sin(a),size=1+r()*11;
    for(let j=0;j<10;j++){
      const q=u+r()*size*2,p=v+r()*size*1.1;
      disc(q,p,r()*size,tint('#e9aa68',r()*.055),r()*size*.8)
    }
  }
  texture(350,20,210,206,2700,['#ffffec4c','#edb47729'],r,3);
  g.restore();
  oval(x,y,radius,radius,null,'#ffffed',1.7);
  // Fast, wispy bands break into small stepped cloud banks.
  for(let j=0;j<99;j++){
    const x=r()*860-120,y=r()*191+42;
    if(y<138 && x>358 && x<500)continue;
    const w=r()*66+8,h=r()*11+2;
    let c=x<300?'#4161a2':x<565?'#b0f9ef':'#73add1';
    alpha(.04+r()*.22,()=>{
      for(let i=0;i<7;i++)disc(x+r()*w,y+r()*h,w*(.25+r()*.4),c,h*(r()*.42));
      dot(x-w*.5,y+h,w>45?'#e1fcf6':c,round(1.9*w))
    });
  }
  // Fading strata of drowned buildings
  for(let j=0;j<3;j++) {
    const c=['#326684','#234566','#172943'][j];
    for(let x=-110;x<790;){
      const w=5+rnd(r,22),y=round(188+r()*23+28*j-abs(420-x)*.05);
      rect(x,y,w,180,c);poly([x,y,x+w*.5,y-w*.8,x+w,y],c);
      if(r()<.37)spire(x+w*.5,y+rnd(r,24),.34+r()*.35,c,'#89d9d4',r);
      x+=w;
    }
  }
  spire(261,195,1.33,'#182f4c','#71c8dc',r);
  spire(296,218,1.2,'#182f4c','#71c8dc',r);
  spire(317,231,.84,'#1d415e','#76c5de',r);
  spire(589,204,1.61,'#17324d','#8adce3',r);
  spire(560,231,1.32,'#16334d','#8adce3',r);
  spire(534,229,.8,'#274d66','#9cecd8',r);
  rect(-120,185,880,130,grad(0,185,0,315,['#32889700','#68c3c952','#16334c']));
  for(let i=0;i<19;i++){
    let x=287+r()*85,y=75+r()*60;
    if(i>11){x+=205;y-=20}
    const k=.3+r()*.56;
    at(x,y,()=>path('M-6 -2 Q-2 -2 0 0 Q2 -4 6 -4 Q3 -3 1 1 L-1 2Z','#1b3246'),k,k,r()-.55)
  }
  for (let i=0;i<70;i++){
    const u=290+r()*430;
    poly([u,68,u+4+r()*18,68,u-118,290,u-140-r()*32,290],grad(u,68,u-120,290,['#e4ffd400','#dcffe10a','#ffffeb00']))
  }
  for(const [x,y,k] of [[82,264,2.5],[138,291,1.6],[223,283,1.3],[646,259,2],[681,262,1.32]])spire(x,y,k,'#0a172e','#38668a',r);
  for(let i=0;i<3;i++){
    let c=['#102542','#0c1a30','#080f22'][i];
    for(let x=-120;x<762;x+=5){
      const h=round(sin(x*.023)*9+r()*16+245+i*23-abs(x-428)*.085);
      rect(x,h,8,180,c);
      if(r()<.25){rect(x,h-15,5,20,c);pixLine(x-4,h-15,x+8,h-15,c,2)}
    }
  }
  chain(271,164,386,211,27,'#152644','#2d5971',3);
  chain(662,88,521,190,36,'#132542','#2b4e62',4);
  // Shadow below the lettering.
  rect(-120,-60,576,480,grad(-20,0,380,0,['#060918fa','#080e20eb','#080d20cb','#090d2097','#080f2000']));
  texture(-110,0,810,355,11400,['#0307190c','#accbfa09'],r,2)
}
function spire(x,y,s,c,lit,r) {
  at(round(x),round(y),()=>{
    rect(-11,-42,22,126,c);
    for(let j=0;j<3;j++){
      const u=[-10,10,0][j],h=j===2?-82:-61,w=j===2?8:3;
      poly([u-w,-43,u-w*.4,h+14,u,h,u+w*.4,h+14,u+w,-43],c);
      rect(u-.55,h-4,1.1,15,c);rect(u-2,h,4,1,c)
    }
    for(let h=-42;h<68;h+=20){
      rect(-12,h,24,2,c);rect(-11,h,22,.6,tint(lit,.32));
      for(let j=-7;j<=7;j+=4.5){
        const z=h+6;
        poly([j-1,z+9,j-1,z,j,z-3,j+1,z,j+1,z+9],tint(lit,.12+r()*.58))
      }
    }
  },s)
}
function ivy(x,y,h,r,col='#0b1427',hi='#214156'){
  let prev=x;
  for(let i=0;i<h;i+=3){
    const u=x+sin(i*.17)*2;
    pixLine(prev,y+i,u,y+i+3,col,1);
    if(r()<.83){
      const w=(r()<.5?-1:1)*(3+r()*5);
      poly([u,y+i,u+w*.7,y+i-1,u+w,y+i+5,u+w*.25,y+i+3],col);
      pixLine(u,y+i,u+w*.62,y+i+2,hi)
    }
    prev=u
  }
}
function frameArt() {
  const r=dice(102);
  chain(-25,21,171,-39,43);chain(509,-38,688,29,36);
  chain(544,-13,662,54,25,'#080c1d','#242843',5);
  chain(-40,68,84,-14,29,'#04091a','#282e47',8);
  chain(614,-8,614,120,0,'#080c1b','#363853',4);
  // Suspended relic
  at(614,129,()=>{
    diamond(0,0,6,12,'#101429','#63536a',1);diamond(0,0,3,7,'#dca362','#30213a');
    glow(0,-1,16,'#ff9630',.4);star(0,0,3,'#ffe9a6')
  });
  for(let m of [-1,1])at(m===1?0:640,0,()=>{
    rect(-125,-65,121,490,'#06091a');
    for(let y=-52;y<401;y+=16){
      const w=round(9+sin(y*.31)*3+r()*4+max(0,62-y)**1.45*.067);
      rect(-7,y,w+9,16,'#05091a');rect(w-6,y,w>25?6:4,14,'#11192b');
      rect(w-1,y+2,2,12,'#1a2740');rect(w-4,y+12,5,1,'#20304b');
      if(r()<.22)rect(w-6,y+13,10,3,'#0c1021')
    }
    for(let i=0;i<27;i++){
      const x=r()*108,y=-40;
      ivy(x,y,round((133-x)*(.29+r()*.64)),r,'#070d1f','#1a3041')
    }
    for(let i=0;i<5;i++)ivy(r()*22,65+r()*120,40+r()*92,r);
  },m,1);
  // Abbey roof seen from below
  rect(-120,-60,880,62,grad(0,-43,0,2,['#05091a','#070d1f00']));
  // Fallen carved stone podium
  rect(285,293,384,130,'#080d1c');
  poly([275,301,285,288,334,285,348,277,424,276,474,279,502,275,567,278,615,301], '#111629');
  poly([285,289,359,278,441,279,482,278,543,277,594,289,549,304,350,303],'#364359');
  for(let i=0;i<260;i++)dot(320+r()*262,283+r()*15,pick(r,['#657589','#1a2b41','#788e9b','#252643']),1+rnd(r,13));
  for(let row=0;row<4;row++){
    const h=row===0?9:25,y=row===0?298:308+(row-1)*26;
    for(let x=256;x<638;){
      const w=36+rnd(r,55),z=y+rnd(r,4);
      poly([x,z+2,x+2,z,x+w-2,z,x+w,z+4,x+w-2,z+h,x+2,z+h],grad(0,z,0,z+h,[row?'#131b30':'#404758','#10162a','#080f1f']));
      rect(x+3,z,w-7,1,row?'#252c40':'#687388');
      rect(x+w-6,z+2,3,h-3,'#181e31');
      for(let k=0;k<w/3;k++)dot(x+r()*(w-6),z+r()*(h-1),pick(r,['#0d1025','#38435b55']),1+rnd(r,4),1+rnd(r,2));
      x+=w+1
    }
  }
  chain(299,297,421,304,32,'#060817','#282c46',7);
  chain(486,301,552,307,19,'#060817','#30344a',7);
  // Main clusters of votive lights
  for(let [x,y,h] of [[315,296,13],[323,296,23],[328,298,10],[566,295,15],[574,292,26],[583,296,11],[597,306,19],[288,320,12],[86,305,19],[75,308,10],[50,291,22]]){
    candle(x,y,h);candles.push([x,y-h-1])
  }
  for(let j=0;j<2;j++)for(let x=-103;x<760;x+=3+rnd(r,9)) {
    let y=round(309+j*22+max(-35,min(42,54-abs(x-444)*.54))+sin(x*.06)*8+r()*21);
    if(x<280)y+=20;
    rect(x-10,y,22,400-y,'#05091a');
    bloom(x,y,11+rnd(r,24),r,j===1)
  }
  for(const x of [320,388,530,566])ivy(x,304,rnd(r,45),r);
  for(const [x,y] of [[365,304],[393,310],[521,313],[536,309],[285,304],[483,352],[60,290],[611,243],[20,259],[336,322]])bloom(x,y,17,r,false,true);
  rect(-120,302,880,123,grad(0,303,0,377,['#04061900','#04051933','#040717f7']));
  for(let i=0;i<118;i++){
    const x=r()*770-65;
    flecks.push({x,y:r()*365,t:r()*TAU,s:r()*.93+.35})
  }
}
function bloom(x,y,h,r,dark=false,flower=false){
  let c=dark?'#050918':'#0b1729',hi=dark?'#0f162d':'#16354a';
  for(let j=0;j<7;j++){
    let u=x+r()*34-17,v=y-h*r();
    poly([x-2,y,(u+x)*.5-4,v+4,u,v-5,(x+u)*.5+5,v+7,x+2,y+1],c);
    pixLine(u,v-4,(x+u)*.5,v+7,hi);
    if(!dark)pixLine(u,v-4,(x+u)*.5+2,v+3,'#204d5c');
    if((r()<.14&&!dark)||flower&&j%2===0){
      pixLine(x,y,u,v-5,'#1e4457');
      for(let k=0;k<5;k++){
        const a=k*TAU/5;
        dot(u+cos(a)*2-1,v-6+sin(a)*2,'#336486',3,3);
        dot(u+cos(a)*2,v-6+sin(a)*2,'#78d6e3',2)
      }
      dot(u,v-4,'#f0df91',2,2)
    }
  }
}
// Xiaoman, the keeper of the last name. The strings use a fixed set of
// outline, cool shadow and reflected light colors at every sprite scale.
const ink='#121329',deep='#40416a',penumbra='#777da5',half='#abbcce',lit='#e1e5db',ivory='#fff9dd',honey='#ffcf51';
function coils(){
  const shape=(d,c,t=2.5)=>path(d,c,ink,t);
  oval(461,286,106,16,'#0a0b1bee');
  // Raised tail, tapering into a golden fin.
  shape('M490 247 Q537 258 547 238 C557 218 539 199 558 179 Q553 197 565 212 C591 264 548 289 505 286Z',penumbra);
  path('M525 256 Q555 250 551 218 Q548 196 554 187 Q553 206 561 220 Q568 255 536 265Z',lit);
  path('M533 254 Q554 246 551 223 L554 215 Q564 245 533 254',ivory);
  path('M560 207 Q585 243 558 267 L533 274 Q574 244 560 207',deep);
  shape('M551 210 Q555 213 565 208 L568 215 Q562 220 551 218Z','#af5736',1.6);
  path('M552 211 L563 210 L564 215 L552 217Z',honey);rect(554,211,4,5,'#fff3a6');
  shape('M551 205 Q540 185 565 169 Q559 179 562 189 Q566 203 551 205Z','#f69832',1.8);
  path('M551 202 Q545 186 562 173 Q555 184 557 194Z','#ffe474');
  line(550,198,554,185,'#fffede',2);
  // Far coil
  shape('M369 270 C330 249 385 226 428 226 C476 223 537 232 552 258 L519 285Z',deep,3);
  path('M358 256 Q361 233 421 229 L451 251 Q399 237 379 261Z',half);
  path('M361 250 Q371 233 418 229 Q389 233 388 241 Q373 241 361 250Z',ivory);
  path('M381 256 Q389 242 427 244 L469 262Z','#27274b');
  // Closest loop with moon scales
  const loop='M462 237 C551 212 586 266 537 287 C513 298 421 306 375 289 C336 275 356 241 402 249 Q439 260 475 246Z';
  shape(loop,deep,3);
  clip(loop,()=>{
    path('M356 239 L565 219 L558 258 Q542 292 474 288 Q376 297 354 271Z',penumbra);
    path('M353 243 L547 224 Q576 252 528 271 Q493 284 442 280 Q366 291 350 269Z',half);
    path('M518 235 Q546 234 551 248 Q538 260 480 268 Q446 271 420 265 Q362 282 357 263 Q365 243 388 247Z',lit);
    path('M354 261 Q366 247 388 249 L412 255 Q376 252 368 266 Q363 268 354 261 M509 236 Q535 230 545 245 Q531 238 510 246Z',ivory);
    path('M390 246 Q471 255 516 234 L524 249 Q500 269 445 268 Q400 270 390 246','#565780');
    path('M414 284 Q504 288 522 272 Q529 285 535 290 L470 307 L398 293Z','#615e89');
    path('M363 277 Q419 304 512 286 Q531 283 544 276 L534 296 L403 305Z','#393555');
    for(let i=0;i<11;i++){
      const x=369+i*15,y=270+sin(i*.33)*9;
      path('M'+x+' '+y+' q-4 5 2 9',null,'#71779a',1);
      if(i%2)diamond(x+5,y-5,3,2,'#fbf4cf')
    }
    for(let [x,y] of [[379,256],[383,260],[449,274],[455,274],[462,274],[539,251],[535,255],[545,255],[421,267]])diamond(x,y,2.6,1.5,'#fffee5');
  });
  path(loop,null,ink,2.5);
  path('M369 284 Q412 301 471 296 M512 292 Q541 286 551 275',null,'#bbb8b4',1.4)
}
function breast() {
  const neck='M413 177 C399 207 388 220 400 247 C412 278 467 280 503 264 Q532 253 509 240 C478 227 474 210 479 174Z';
  path(neck,deep,ink,3);
  clip(neck,()=>{
    path('M395 191 L462 185 Q449 230 504 247 Q512 261 474 266 Q421 279 389 245Z',penumbra);
    path('M405 193 L443 197 Q417 249 483 260 Q455 281 404 258Z',half);
    path('M404 199 Q377 261 434 267 Q413 246 428 195Z',lit);
    path('M409 207 Q394 238 410 257 Q406 223 422 208Z',ivory);
    path('M402 207 Q439 233 474 212 L473 185 L407 187Z','#575880');
    path('M420 214 Q405 246 430 270 M400 228 L414 230 M399 237 L414 239 M402 247 L416 248 M407 257 L421 258',null,'#ab98a3',1.2);
    for(let [x,y] of [[463,234],[476,243],[477,231],[487,236],[496,244]])diamond(x,y,5,3,half);
    for(let [x,y] of [[433,248],[438,254],[443,248]])diamond(x,y,2.4,1.4,lit)
  });
  path(neck,null,ink,2.6)
}
const red='#dd2940',scarlet='#ff674b',maroon='#83183d';
function ribbons(t) {
  // Paths are anchored to a cloth strip with two travelling waves.
  for(const j of [1,0]){
    let a=[],b=[];
    for(let i=0;i<=78;i++){
      const p=i/78,x=470+p*(j?106:136);
      const wave=sin(p*8-t*2.4+j)*p*5;
      const y=194-p*35+sin(p*7+3)*9+wave+j*(13+sin(p*8)*9);
      let w=(1-p*.62)*(j?8:12)+sin(p*9+1)*2;
      if(i>64)w*=1-(i-64)/16;
      a.push([x,y-w]);b.push([x,y+w])
    }
    const ribbon=(u,v,c,border=null)=>poly(a.map(([x,y],i)=>[x,lerp(y,b[i][1],u)]).concat(a.map(([x,y],i)=>[x,lerp(y,b[i][1],v)]).reverse()).flat(),c,border,2.5);
    ribbon(0,1,j?'#9e1239':red,ink);ribbon(.68,.98,j?'#591334':maroon);
    ribbon(.02,.17,j?red:scarlet);
    if(!j)ribbon(.22,.28,'#ffab5e');
  }
}
function scarf(){
  path('M404 183 Q433 201 473 179 L485 192 Q468 218 421 214 Q398 211 399 200Z',maroon,ink,2.7);
  path('M401 193 Q435 206 464 189 L479 191 Q469 209 426 209 Q408 209 401 201Z',red);
  path('M403 201 Q423 209 441 203 Q422 213 404 205 M454 199 L473 188 L477 191Z',scarlet);
  path('M471 193 Q490 183 489 198 Q489 211 471 207 Q465 203 471 193Z',red,ink,2);
  path('M475 205 L488 196 Q487 208 475 205','#981235');
  path('M404 206 Q433 234 474 205',null,'#6a3935',2);
  path('M404 205 Q433 232 474 204',null,'#ffd770',1.1);
  oval(417,214,3,5,null,'#572639',2);oval(417,214,2.6,4,null,honey,1.5);
  oval(417,225,9,9,'#cb6934',ink,2);
  disc(416,222,6,'#ffbd38');disc(414,221,3,'#fff68e',2);
  path('M409 225 Q417 229 425 224 M417 226 L417 233',null,'#7c3831',1.7);
  disc(417,228,1,'#4f2331',2);star(412,220,3,'#fffee0')
}
function face(t){
  const blink=clamp((abs((t+1)%4.9-2.45)-.035)*13,.04,1);
  g.lineJoin='round';g.lineCap='round';
  // Small gilded horns, swept back
  for(const [x,y,k,a] of [[408,136,.8,-.46],[472,133,1,.34]]){
    at(x,y,()=>{
      path('M-9 -2 Q-13 -13 -3 -25 L5 -36 Q4 -27 9 -16 Q13 -4 5 3Z','#c67938',ink,3);
      path('M-8 -4 Q-9 -12 -3 -24 L4 -34 Q0 -24 4 -14 Q5 -9 -2 -1Z',honey);
      path('M-7 -9 Q-6 -19 2 -28 L-1 -17Z','#fffbc2');
      path('M-9 -9 Q-2 -8 8 -17 M-6 -17 L4 -23',null,'#a3603c',1.3)
    },k,k,a)
  }
  const d='M388 151 Q393 121 433 117 C471 113 497 131 496 158 Q495 181 471 191 C457 198 419 202 394 193 Q370 186 373 169 Q374 158 388 151Z';
  path(d,penumbra,ink,3.5);
  clip(d,()=>{
    path('M371 183 L369 110 L493 110 Q496 153 484 166 Q474 186 446 190 L399 196Z',half);
    path('M373 177 L368 110 L475 110 Q491 163 450 179 Q429 189 395 185Z',lit);
    path('M369 173 Q384 165 406 170 Q416 162 434 156 C452 139 473 143 482 130 L451 113 L397 115 L363 165Z',ivory);
    path('M376 166 Q381 155 393 154 Q394 130 424 121 Q393 127 386 147Z M398 141 Q405 123 437 121 Q412 127 406 140Z','#fff');
    path('M376 175 Q397 185 413 175 Q429 168 434 180 Q449 188 463 183 Q452 195 419 195 Q382 198 376 175Z','#f3e4c8');
    path('M379 182 Q398 196 422 189 L453 188 L427 201 L387 193Z','#c3b6b0');
    for(let [x,y] of [[474,163],[484,156],[483,170],[473,177],[467,150],[457,137],[445,130]])diamond(x,y,4,3,'#f9f2d7');
    path('M448 117 L457 125 L449 123 L443 118 M467 121 L476 132 L468 129 L461 120','#8283a4')
  });
  path(d,null,ink,3.2);path('M391 146 Q398 123 426 119 Q458 113 477 129',null,'#fff8c6',1.4);
  // Dark glass eyes
  for(const [x,y,s] of [[397,148,.44],[440,157,1]]){
    at(x,y,()=>{
      oval(0,0,12,15,'#121129',ink,1.7);
      oval(-1,0,10,13,'#271d36');
      path('M-10 3 Q-2 12 9 3 Q7 14 -2 13 Q-9 11 -10 3','#9e4b35');
      path('M-8 7 Q1 13 8 6 Q4 13 -3 12Z','#ffb441');
      oval(-2,-3,7,11,'#08091a');
      disc(-5,-7,4,'#ffffed');disc(4,-2,1,'#fffad8',2);dot(-4,9,'#ffee9f',3,2);
      path('M-11 -8 Q-2 -23 11 -9 L14 -11 L11 -5 Q3 -17 -10 -6Z',ink)
    },s,s*blink,-.09);
    if(blink<.28)path('M'+(x-9*s)+' '+y+'q'+9*s+' -5 '+18*s+' 0',null,ink,2)
  }
  disc(456,175,8,'#e7988e',3);
  for(let i=0;i<3;i++)pixLine(454+i*3,173,452+i*3,176,'#ba5f6b');
  path('M381 173 Q391 181 401 174 Q405 172 407 174',null,'#462339',1.8);
  oval(384,165,1.6,1.9,'#49364a');oval(396,165,1.8,1.6,'#49364a');
  if(t%5>4.1) {
    const a=sin((t%5-4.1)*3.49)*17;
    path('M389 177 q-5 4 -'+a+' 3 l-4 -2 m4 2 l-3 4',null,'#b61d46',1.7)
  }
  // Star crest set into the forehead
  path('M401 130 Q412 135 419 130 Q440 111 464 121 L451 123 Q431 122 418 137 L412 140Z','#f4a732','#763633',1.2);
  diamond(414,133,7,12,honey,'#843b31',1.5);diamond(414,133,4,8,'#fff9a6');
  diamond(414,133,2.5,5,'#f68136');
  star(418,129,3,'#fffdd4')
}
function moonScene(){
  const bg=panorama(skyArt),fg=panorama(frameArt);
  const lower=sheet(240,168,coils,-340,-153);
  const neck=sheet(185,118,breast,-360,-165);
  const collar=sheet(125,72,scarf,-380,-170);
  let oldBlink=false,head;
  const scene=$('#scene');
  return function(t,id=0){
    paint(scene,()=>{
      g.drawImage(bg,-120,-60);
      for(let i=0;i<19;i++){
        const x=(i*77+t*(i%2?3:6))%930-180,y=46+(i*137)%210;
        const w=40+(i*27)%84;
        rect(floor(x),y,w,1,grad(x,y,x+w,y,['#c0ffff00','#c0ffff42','#83d2e100']))
      }
      g.drawImage(fg,-120,-60);
      for(const [x,y] of candles)flame(x,y,t);
      if(id===0||id===7){
        if(!id)lanternSky(t);
        const v=round(sin(t*2.25)*1.6);
        g.drawImage(lower,340,153);
        g.drawImage(neck,360,165+min(0,v));
        at(0,v,()=>ribbons(t));
        g.drawImage(collar,380,170+v);
        const moving=abs((t+1)%4.9-2.45)<.15||t%5>=4.1;
        if(!head||moving||oldBlink)head=sheet(149,120,()=>face(t),-362,-86);
        oldBlink=moving;
        g.drawImage(head,362,86+v);
        glow(378,163,38,'#ffa039',.24);
        const x=347+sin(t*1.27)*6,y=140+sin(t*1.78)*7;
        moth(x,y,t,1.3);
        for(let i=1;i<=7;i++){
          let d=(i*.143+t*.45)%1;
          star(x-16*d+sin(t+i)*6,y+42*d,2-d*1.4,tint('#ffcb60',1-d))
        }
        if(sin(t*1.83)>.5)star(553,213,5*(sin(t*1.83)-.5)*2,'#fff5cc');
      }
      if(id)vignette(id,t);
      for(let i=0;i<flecks.length;i++){
        const f=flecks[i],x=f.x+sin(t*f.s+f.t)*6,y=(f.y+400-t*4*f.s%400)%400-16,a=.48+.44*sin(f.t+t*f.s*2);
        if(i%4===0){glow(x,y,7,'#ff8226',a*.45);star(x,y,f.s*2.2,tint('#ffd25d',a))}
        else dot(x,y,tint(i%3===0?'#85eff6':'#ffce68',a),f.s>1?2:1)
      }
    },120,60);
  }
}
// Draw the four title glyphs by hand so that the same display lettering
// survives file:// launch and systems with very different font collections.
function wordmark(){
  const c=sheet(600,246,()=>{
    const r=dice(467),paint=grad(0,30,0,177,['#fffef0','#fff7d8','#ffe6ae','#efaa54']);
    const glyphs=[
      // 衔
      'M10 38 Q34 22 43 6 L55 15 Q37 33 10 38 M3 71 Q30 51 42 29 L54 38 L39 53 L43 55 L37 97 L26 110 L25 65Z M44 52 Q62 30 65 6 L82 12 L71 29 L85 24 L91 33 L66 38Z M51 52 L80 42 L87 51 L73 54 L70 65 L86 60 L88 68 L68 73 L65 86 L82 77 L61 104 L50 97 L55 77 L40 81 L42 72 L57 68 L59 58 L51 59Z M87 18 L110 9 L121 18 L90 27Z M86 39 L122 28 L132 38 L110 42 L102 96 L89 110 L73 92 L89 94 L96 46 L85 48Z',
      // 月
      'M0 111 Q25 84 28 14 L43 18 L90 5 L105 16 Q100 19 98 39 L86 97 L70 111 L48 91 L69 94 Q79 64 83 21 L44 30 L40 48 L65 38 L75 46 L39 56 L36 70 L60 60 L70 68 L32 78 Q23 99 0 111Z',
      // 之
      'M32 12 Q48 15 57 23 L49 38 L36 33Z M4 55 L77 32 L89 43 L34 82 Q60 85 123 80 L101 97 Q67 105 28 90 Q18 87 3 107 L-7 94 L12 82 L24 80 L60 50 L9 66Z',
      // 蛇
      'M7 41 L16 42 L31 37 L35 8 L49 13 L44 33 L56 28 L63 35 L54 65 L37 68 L34 83 L45 79 L43 72 Q53 74 57 89 L45 95 L45 87 L2 107 L-2 94 L23 87 L26 70 L14 73 L7 80Z M18 49 L16 63 L27 60 L29 45Z M42 42 L39 58 L47 55 L50 40Z M85 6 Q98 6 107 15 L100 24 L118 20 L130 30 L106 46 L110 31 L75 40 Q73 54 59 55 L63 27 L72 31 L94 25Z M78 42 L93 45 L86 65 L111 44 L122 55 L83 74 Q75 91 88 90 L105 88 L122 68 L120 96 Q99 106 75 103 Q58 101 65 82Z'
    ];
    const draw=(p,x,y,s,j)=>{
      g.save();g.translate(x,y);g.scale(s,s);g.transform(1,-.045,-.035,1,0,0);
      const z=new Path2D(p);g.lineJoin='round';
      for(const [l,c,d] of [[8,'#040815',5],[4,'#753f30',2],[1,'#fddd95',1.5]]){
        g.save();g.translate(0,d);path(z,c,c,l);g.restore()
      }
      const color=j===2?grad(0,16,0,90,['#fff7a4','#ffbc55']):paint;
      g.fillStyle=color;g.fill(z,'evenodd');
      clip(z,()=>{
        texture(0,5,135,100,230,['#92511566','#ffffff8a','#c2864066'],r,2);
        for(let n=0;n<50;n++){
          const x=r()*123,y=r()*110;
          poly([x,y,x+4+r()*12,y-3,x+2,y+.05],'#45243560')
        }
      });
      g.restore()
    };
    draw(glyphs[0],8,39,1.4,0);draw(glyphs[1],153,28,1.55,1);
    draw(glyphs[2],310,65,1,2);draw(glyphs[3],406,27,1.43,3);
    for(const [x,y] of [[17,57],[159,26],[203,190],[379,73],[492,29],[423,181],[569,122],[599,50],[327,54],[379,118],[77,185],[252,29]]){
      for(let i=0;i<6;i++)disc(x+r()*13-6,y+r()*16-8,r()*2,tint('#ffdb85',r()));
    }
    // A small gold new moon above the calligraphy.
    path('M304 6 A20 20 0 1 0 338 24 A22 22 0 1 1 304 6','#fbc261');
    star(321,16,10,'#ffdc84');star(338,2,4,'#ffd672');
    for(const [x,y] of [[92,59],[248,57],[468,145],[377,61],[533,32]]){
      glow(x,y,24,'#ffc55d',.5);star(x,y,9,'#fffde5')
    }
    for(const m of [-1,1])at(300,221,()=>{
      const z=grad(123,0,263,0,['#ffd687','#e49739','#9e5f2500']);
      rect(135,-1,127,2,z);star(131,0,7,'#ffdc85');diamond(151,0,4,4,'#ffc56a')
    },m,1);
  });
  return c.toDataURL()
}
