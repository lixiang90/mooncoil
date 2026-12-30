'use strict';
// Shared drawing primitives. One unit is a pixel of the illustrated 640 × 360 stage.
const $ = s => document.querySelector(s), TAU = Math.PI * 2,
  {sin,cos,atan2,sqrt,abs,min,max,floor,round,hypot,PI} = Math;
const clamp = (x,l,h) => max(l,min(x,h)), lerp = (x,y,p) => x+(y-x)*p;
function dice(seed=1) {
  return () => {
    seed = seed + 0x6D2B79F5 | 0;
    let v = Math.imul(seed ^ seed>>>15, 1|seed);
    v = v + Math.imul(v ^ v>>>7, 61|v) ^ v;
    return ((v ^ v>>>14)>>>0) / 4294967296;
  };
}
const rnd = (r,n) => floor(r()*n), pick=(r,list)=>list[rnd(r,list.length)];
function sheet(w,h,fn,x=0,y=0) {
  const el=document.createElement('canvas');
  el.width=w; el.height=h;
  paint(el,fn,x,y);
  return el;
}
let g;
function paint(el,fn,x=0,y=0) {
  const old=g;
  g=el.getContext('2d'); g.save(); g.translate(x,y); g.imageSmoothingEnabled=false;
  fn(g);
  g.restore(); g=old;
}
function at(x,y,f,s=1,v=s,a=0) {
  g.save(); g.translate(x,y); if(a)g.rotate(a);g.scale(s,v);f();g.restore();
}
function alpha(a,fn) {const last=g.globalAlpha;g.globalAlpha*=clamp(a,0,1);fn();g.globalAlpha=last}
function tint(c,a) {return c+round(clamp(a,0,1)*255).toString(16).padStart(2,'0')}
function grad(x,y,u,v,colors) {
  const z=g.createLinearGradient(x,y,u,v);
  colors.forEach((c,i)=>z.addColorStop(i/(colors.length-1),c));
  return z;
}
function glow(x,y,r,c,a=1,add=true) {
  const z=g.createRadialGradient(x,y,0,x,y,r);
  z.addColorStop(0,tint(c,a));z.addColorStop(.35,tint(c,a*.48));z.addColorStop(1,c+'00');
  const op=g.globalCompositeOperation;
  if(add)g.globalCompositeOperation='lighter';
  rect(x-r,y-r,2*r,2*r,z);g.globalCompositeOperation=op;
}
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function dot(x,y,c,w=1,h=1){rect(round(x),round(y),w,h,c)}
function oval(x,y,w,h,c,b,t=1){
  g.beginPath();g.ellipse(x,y,w,h,0,0,TAU);
  if(c){g.fillStyle=c;g.fill()}
  if(b){g.strokeStyle=b;g.lineWidth=t;g.stroke()}
}
function path(p,c,b,t=1) {
  const z=typeof p==='string'?new Path2D(p):p;
  if(c){g.fillStyle=c;g.fill(z)}
  if(b){g.lineWidth=t;g.strokeStyle=b;g.stroke(z)}
  return z;
}
function poly(p,c,b,t=1) {
  const z=new Path2D();z.moveTo(p[0],p[1]);
  for(let i=2;i<p.length;i+=2)z.lineTo(p[i],p[i+1]);
  z.closePath();return path(z,c,b,t)
}
function clip(p,fn){g.save();g.clip(typeof p==='string'?new Path2D(p):p);fn();g.restore()}
function line(x,y,u,v,c,w=1) {
  g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke();
}
function pixLine(x,y,u,v,c,w=1) {
  const steps=max(abs(x-u),abs(y-v),1);
  for(let i=0;i<=steps;i++)dot(lerp(x,u,i/steps),lerp(y,v,i/steps),c,w,w)
}
function disc(x,y,r,c,ry=r) {
  x=round(x);y=round(y);ry=max(1,round(ry));
  for(let i=-ry;i<=ry;i++){
    const w=round(sqrt(max(0,1-i*i/(ry*ry)))*r);
    rect(x-w,y+i,2*w+1,1,c)
  }
}
function diamond(x,y,r,h,c,b,w){return poly([x-r,y,x,y-h,x+r,y,x,y+h],c,b,w)}
function star(x,y,r,c){
  poly([x-r*.8,y,x-r*.18,y-r*.2,x,y-r*1.28,x+r*.18,y-r*.2,x+r*.8,y,x+r*.18,y+r*.2,x,y+r*1.28,x-r*.18,y+r*.2],c)
}
function texture(x,y,w,h,n,colors,r=dice(66),size=1) {
  for(let i=0;i<n;i++)dot(x+r()*w,y+r()*h,pick(r,colors),1+rnd(r,size),1)
}
function chain(x,y,a,b,d,c='#090e1d',hi='#444361',gap=6) {
  const count=round((hypot(a-x,b-y)+abs(d)*1.25)/gap);
  for(let i=0;i<=count;i++){
    const t=i/count,u=lerp(x,a,t),v=lerp(y,b,t)+4*d*t*(1-t);
    at(round(u),round(v),()=>{
      rect(-4,-1,9,2,c);
      if(i%2===0){
        rect(-3,-2,7,5,c);rect(-2,-1,5,2,hi);rect(-2,0,5,1,c);
        rect(-2,-2,4,1,hi)
      }
    },gap/6,gap/6,atan2(b-y+4*d*(1-2*t),a-x))
  }
}
function candle(x,y,h=8) {
  rect(x-3,y-1,7,2,'#201830');rect(x-2,y-h-1,5,h+2,'#392335');
  rect(x-1,y-h,3,h,grad(0,y-h,0,y,['#ffd68b','#ad6752','#593346']));
  rect(x-1,y-h,1,h*.6,'#ffdfa5');rect(x-2,y-h,5,2,'#ffe6a6');
  rect(x+1,y-h+1,2,3,'#ffbd70');rect(x,y-h-2,1,2,'#3e1e34')
}
function flame(x,y,t,k=1,c='#ff8034',core='#fff4a6') {
  const s=sin(t*6+x)+.6*sin(t*9-y);
  glow(x,y-2,(20+s)*k,c,.28);
  glow(x,y-2,(7+s*.5)*k,c,.62);
  at(x,y,()=>{
    disc(0,-2,1.6,c,2.5);dot(0,-5,c);dot(s*.55,-6,c);
    dot(-1,-3,core,2,3);dot(0,-4,'#ffffdf',1,4)
  },k,k*(1+s*.09))
}
function moth(x,y,t,k=1) {
  glow(x,y,34*k,'#ff9a29',.35);glow(x,y,12*k,'#ffb437',.48);
  at(x,y,()=>{
    for (const m of [-1,1])at(0,0,()=>{
      poly([0,1,1,-4,4,-7,9,-9,8,-4,6,0,3,1,5,2,4,5,2,5,0,3],'#ffae32','#ffd765',1);
      poly([0,1,2,-4,7,-7,5,-2,1,2,4,3,3,4],'#ffffc7')
    },m*(.64+.32*sin(t*9)),1);
    rect(-.6,-2,1.4,6,'#fffad9');star(0,0,3,'#ffffdf')
  },k,k,-.29)
}
