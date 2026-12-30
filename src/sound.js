'use strict';
// Standalone HTMLAudio tracks work on file:// as well as on an HTTP origin.
// The short in-game effects are synthesized from physical events and UI input.
let ctx=null,bus,noiseBuffer,opened=false;
const tracks=['still','eclipse','voyage','dawn'].map(name=>{
 const a=new Audio('audio/'+name+'.mp3');a.loop=true;a.volume=0;a.preload='none';return a
});
function unlock(){
  if(!opened){
    opened=true;
    try{
      ctx=new AudioContext();
      bus=ctx.createGain();bus.connect(ctx.destination);
      noiseBuffer=ctx.createBuffer(1,ctx.sampleRate*.5,ctx.sampleRate);
      const data=noiseBuffer.getChannelData(0);
      for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
    }catch{}
  }
  if(ctx?.state==='suspended')ctx.resume().catch(()=>{});
}
function mix(dt){
  if(!opened)return;
  const v=opt.mute||document.hidden?0:opt.volume*.1;
  if(bus)bus.gain.value=v*.72;
  const combat=mode==='play'||mode==='pause';
  const current=combat?(isBoss()?1:isDawn()?3:longRoad()?2:1):0;
  tracks.forEach((a,i)=>{
    const target=i!==current?0:v*(combat?(mode==='pause'?.095:.37):.56);
    a.volume=lerp(a.volume,target,min(1,dt*3.5));
    if(target===0&&a.volume<.003&&!a.paused)a.pause();
    if(target>0&&a.paused&&!a.error&&performance.now()>=(a.retryAt||0)){
      a.retryAt=performance.now()+900;a.play().catch(()=>{})
    }
  })
}
function blip(type,start,end,gain,life,delay=0){
  const t=ctx.currentTime+delay,env=ctx.createGain(),osc=type==='noise'?ctx.createBufferSource():ctx.createOscillator();
  if(type==='noise'){
    const filter=ctx.createBiquadFilter();filter.type='bandpass';filter.frequency.value=start;
    filter.frequency.exponentialRampToValueAtTime(end,t+life);
    osc.buffer=noiseBuffer;osc.connect(filter);filter.connect(env)
  }else{
    osc.type=type;osc.frequency.setValueAtTime(start,t);osc.frequency.exponentialRampToValueAtTime(end,t+life);
    osc.connect(env)
  }
  env.gain.setValueAtTime(.0001,t);env.gain.linearRampToValueAtTime(gain,t+.006);
  env.gain.exponentialRampToValueAtTime(.0001,t+life);
  env.connect(bus);osc.start(t);osc.stop(t+life+.01)
}
const lastFX={};
function fx(name){
  if(!ctx||opt.mute||ctx.currentTime-(lastFX[name]??-1)<.055)return;
  lastFX[name]=ctx.currentTime;
  const sin=(a,b,v,d,wait)=>blip('sine',a,b,v,d,wait),air=(a,b,v,d)=>blip('noise',a,b,v,d);
  switch(name){
    case 'loom':air(640,4200,.38,.59);sin(910,1820,.18,.37);sin(1850,1780,.105,1.05,.16);break;
    case 'wave':air(910,4800,.46,.52);air(3300,165,.32,.87);sin(193,720,.14,.43);break;
    case 'stasis':sin(1880,1610,.18,.86);sin(1840,1619,.14,1.36);air(6100,390,.32,.34);break;
    case 'meteor':air(5110,200,.48,.43);sin(512,46,.33,.44);break;
    case 'twin':sin(320,1450,.21,.36);sin(360,1530,.16,.46,.1);air(930,4340,.32,.53);break;
    case 'click':sin(540,810,.23,.19);air(3600,1100,.27,.12);break;
    case 'hover':sin(490,660,.12,.09);break;
    case 'shoot':sin(830+Math.random()*60,250,.073,.108);air(4200,1900,.08,.095);break;
    case 'eat':sin(530,1220,.24,.19);sin(1240,1450,.11,.21,.048);break;
    case 'kill':air(1100,130,.47,.24);sin(181,46,.37,.27);break;
    case 'hit':air(770,340,.28,.078);sin(255,75,.19,.11);break;
    case 'coin':sin(1740,1610,.075,.14);break;
    case 'hurt':blip('sawtooth',136,42,.21,.37);air(910,110,.65,.36);break;
    case 'ring':sin(198,1030,.26,.42);sin(1140,1140,.13,.75,.19);air(7200,540,.5,.48);break;
    case 'rush':air(640,142,.63,.4);break;
    case 'dash':air(2500,205,.7,.44);sin(490,72,.3,.26);break;
    case 'fall':sin(370,46,.36,1.55);air(940,90,.54,.5);break;
    case 'treasure':sin(950,970,.18,1.04);sin(2030,1990,.095,1.26,.075);sin(3300,3400,.05,.86,.16);break;
    case 'spawn':sin(54,102,.3,.72);air(240,1200,.33,.42);break;
    case 'peal':sin(102,99,.27,.9);sin(296,291,.12,1.15);air(910,180,.4,.21);break;
    case 'blast':air(1860,82,.48,.35);sin(140,40,.3,.34)
  }
}
