'use strict';
// Hand-pixelled silhouettes and a small animated sprite atlas.
const atlas=new Map(),dataURLs=new Map();
function sprite(key,w,fn){
  if(!atlas.has(key))atlas.set(key,sheet(w,w,fn,w/2,w/2));
  return atlas.get(key)
}
function stamp(s,x,y,k=1,a=0,mirror=false){
  if(!a&&!mirror&&k===1)g.drawImage(s,round(x)-s.width/2,round(y)-s.height/2);
  else at(x,y,()=>g.drawImage(s,-s.width/2,-s.height/2),mirror?-k:k,k,a);
}
function shard(x,y,s,c='#70ffff'){
  diamond(x,y,s,s*1.32,ink,'#161029',1.5);
  diamond(x,y,s-1,s*1.32-1,c);
  poly([x,y-s,x+s*.78,y,x,y+s,x,y], '#151a534d');
  diamond(x-1,y-1,s*.43,s*.65,'#fffde6')
}
function hpArt(full){
  return sprite('hp'+full,18,()=>{
    const map=['..####..####..','.######.#####.','##############','##############','##############','##############','.############.','..##########..','...########...','....######....','.....####.....','......##......'];
    for(let i=0;i<map.length;i++)for(let j=0;j<14;j++)if(map[i][j]==='#')rect(j-8,i-7,3,3,'#0a0b1d');
    for(let i=0;i<map.length;i++)for(let j=0;j<14;j++)if(map[i][j]==='#')rect(j-7,i-6,1,1,full?(i>8||j>11?'#9f2049':i<2?'#ff9a88':i>5?'#e12550':'#ff4a5e'):i<2?'#515474':'#282739');
    if(full){rect(-5,-3,3,2,'#fff1c4');rect(-4,-4,2,1,'#fff1c4');dot(3,-4,'#ffcdc4',2)}
  })
}
function coinArt(){
  return sprite('coin',18,()=>{
    disc(0,0,7,ink);disc(0,0,6,'#b96323');disc(0,-1,6,'#ffdb64',5);disc(0,-1,4,'#de8827');disc(0,0,4,'#ffb834',3);
    diamond(0,0,2,4,'#9a5329');rect(-4,-5,4,1,'#fffcb2');rect(-5,-4,2,2,'#fffcd5');dot(3,2,'#ffffb2',2)
  })
}
function tailArt(j,frill=false){
  return sprite('scale'+j+frill,22,()=>{
    let shade=j%3===0?'#a0c6d8':'#a9adc8';
    if(frill)poly([-10,0,-7,-10,0,-6,7,-10,10,0,7,10,0,6,-7,10],'#ff7591',ink,1.6);
    disc(0,0,8,ink);disc(0,0,7,'#57557d');disc(0,-1,7,shade,6);disc(0,-2,6,'#f3eddb',4);
    if(j%4===0){
      disc(0,0,6,'#b66c3a');disc(0,-1,6,honey,5);disc(-1,-3,4,'#fff7ba',2);diamond(0,0,2.6,4,'#df6227')
    }else{
      dot(-3,-5,'#ffffff',4,2);diamond(1,0,3,2,'#f9ffed');dot(3,2,'#7a86ac',2);
    }
  })
}
function headArt(blink=false){
  return sprite('head'+blink,36,()=>{
    for(const j of [-1,1])at(0,0,()=>{
      poly([-11,4,-15,14,-4,9],honey,ink,2);
      disc(-7,5,3,'#ffec88')
    },1,j);
    disc(-2,0,11,ink,12);disc(5,0,8,ink,9);
    disc(-2,0,10,'#656189',10);disc(5,0,7,'#626589',8);
    disc(-1,-1,9,'#cdd1dd',9);disc(5,-1,7,'#d4cfd2',7);disc(1,-2,9,ivory,7);disc(7,-1,5,ivory,5);
    for(const j of [-1,1]){
      disc(3,j*6,3,ink,blink?1:3);
      if(!blink){dot(3,j*6-2,'#fffde8',2,2);dot(2,j*6+1,'#ed8c40',2)}
      rect(-3,j*7,3,1,'#f29696');dot(9,j*2,'#64384b');
    }
    diamond(-5,0,6,4,'#d98031');diamond(-5,0,4,3,honey);diamond(-4,0,2,1,ivory)
  })
}
function enemySprite(id,f=0,litup=false){
  const boss=bestiary[id].boss;
  return sprite(id+f+litup,boss?86:44,()=>{
    const dark='#100c20',blood='#ff3356',pink='#ff8b84',vio='#784d89';
    g.lineJoin='round';
    const eye=(x,y,s=1,c=blood)=>{
      disc(x,y,3*s,dark);disc(x,y,2*s,c);dot(x,y-s,'#fff4ba',s+1,s)
    };
    const pair=fn=>{for(const j of [-1,1])at(0,0,fn,j,1)};
    const wing=(s,c)=>{
      poly([-3,1,-7,-7,-15,-11+s,-19,-5+s,-16,-5+s,-16,1+s,-12,-2+s,-10,3+s,-7,1,-5,6],c,dark,1.5);
      pixLine(-15,-9+s,-8,-4,'#ba7397');pixLine(-15,-9+s,-14,-6+s,'#df8094')
    };
    if(dayMoves[id])drawCitizen(id,f,eye,pair);
    else if(naturalMoves[id])drawVisitor(id,f,eye,pair);
    else if(id==='shade'){
      poly([-10,10,-8,-3,-6,-8,0,-11,7,-7,9,-1,8,5,11,9,4,8,1,11,-3,8],'#423457',dark,2);
      disc(0,-3,7,'#735780');disc(-1,-4,6,'#b17c9c',4);
      rect(-7,-4,14,7,dark);rect(-5,-6,10,9,dark);
      pair(()=>{rect(2,-3,2,4,'#ff726d');dot(2,-3,'#fff7db',2,2);dot(5,5+f,'#866080',2,1)});
      dot(-2,-10,'#d8b2bb',4,1)
    }else if(id==='bat'){
      pair(()=>wing(f*6,'#5d416c'));
      poly([-8,-9,0,-4,8,-9,6,3,0,8,-6,3],'#663e6b',dark,2);
      disc(0,0,6,'#302342');pair(()=>{eye(3,0);rect(1,4,1,3,ivory);dot(4,-5,pink,1,2)})
    }else if(id==='eye'){
      pair(()=>poly([0,7,4,11+f,5,7,9,8,8,2],'#a14753',dark,1.4));
      disc(0,-1,10,dark);disc(0,-1,9,'#ab5969');disc(0,-2,8,'#f4b886',7);disc(0,-3,7,'#fff0c7',6);
      eye(0,-2,2);rect(-1,-5,2,7,dark);dot(-4,-5,'#fff',3,2);dot(5,3,pink,2,3);
      pair(()=>pixLine(3,-10,6,-13,dark,2))
    }else if(id==='wisp'){
      poly([-5,5,-9,-3,-7,-12,-3,-9,2+f*4,-17,5,-8,9,-10,7,2],'#f75a47',dark,2);
      disc(0,-3,6,'#ffac50');disc(0,1,8,dark);disc(0,1,6,'#ba324a');disc(-1,-1,5,'#ff7039');
      pair(()=>{rect(1,0,3,2,dark);dot(2,-1,ivory)});
      dot(-2,8,honey,4,1);dot(0,10,red,1,3)
    }else if(id==='crab'){
      pair(()=>{
        for(let i=0;i<3;i++)poly([6,i*3-6,14-i+(f?1:0),i*4-7,12,i*4,7,4],'#8067a2',dark,1.5);
      });
      disc(0,0,11,dark);disc(0,-1,9,'#5b578a');disc(0,-3,9,'#888bc0',7);
      pair(()=>{
        poly([1,-10,7,-13,9,-8,6,1,1,3],'#b5bfdb',dark);
        pixLine(2,-9,6,-11,'#ffffea',2);poly([4,3,8,8,3,12,3,7,0,6],'#ffe2af',dark,2);
        eye(4,3)
      })
    }else if(id==='scribe'||id==='knight'){
      poly([-10,10,-6,-3,0,-9,7,-4,10,11,4,8,0,13,-6,9],id==='scribe'?'#616194':maroon,dark,2);
      disc(0,-3,10,dark);disc(0,-4,9,id==='knight'?'#aa7295':'#bbabd0',8);
      disc(0,-2,7,'#332344',6);
      if(id==='knight'){
        pair(()=>{poly([1,-11,11,-15,7,-8,9,-4,3,-4,1,-1],'#dc9b77',dark,1.4);
          rect(2,-2,3,2,blood);rect(4,4,3,2,honey)});
        rect(-1,-9,2,12,'#face8c');
        poly([8,3,9,-7,12,-12,14,-7,12,4,14,5,7,6],'#ff854e',ink,1.2)
      }else{
        eye(0,-2,1.5,'#f35eac');diamond(0,-10,2,4,honey);
        pair(()=>poly([0,5,9,3,8,9,0,11],'#ffe2ae',dark,1.5))
      }
    }else if(id==='warden'){
      pair(()=>{
        disc(17,-11,11,dark);disc(17,-11,9,'#a86a68');disc(17,-11,6,'#542c4a');
        poly([6,-4,27,13+f*3,16,21,10,15],'#c6593b',dark,2)
      });
      disc(0,18,8,dark);disc(0,18,6,honey);
      path('M-23 13 L-18 4 Q-20 -21 0 -23 Q19 -21 18 4 L23 13Z','#9f5437',dark,3);
      path('M-17 8 Q-20 -18 0 -21 Q14 -18 13 6Z','#f09237');
      path('M-16 -3 Q-10 -21 0 -20 L-7 -14 L-11 1Z','#ffde73');
      rect(-20,7,40,8,dark);rect(-19,9,38,4,honey);
      pair(()=>{
        poly([1,-7,16,-11,12,-1,4,2],dark);eye(8,-4,1.35);
        diamond(13,11,2,3,'#bf6044')
      });
      diamond(0,-14,4,8,'#ffdb5c',dark,2);
      oval(0,-25,6,6,null,dark,4);oval(0,-25,6,6,null,honey,2)
    }else if(id==='oracle'){
      pair(()=>{
        wing(4*f,'#405c94');
        for(let i=0;i<3;i++){
          const a=f*4+i*9;
          at(13+i*6,2+i*3,()=>{
            path('M-3 -14 Q10 0 1 8 Q-3 17 6 11 Q0 21 -5 13 Q-9 10 -7 -8Z','#4669a1',ink,1.7);
            pixLine(0,1,-3,8,'#71ccd4',2)
          },1,1,.05*a)
        }
      });
      disc(0,-6,20,dark,19);disc(0,-7,18,'#7882d0');disc(-1,-10,16,'#92dcf2',14);
      pair(()=>poly([0,-6,15,-13,11,3,0,9],'#322153',ink,1.5));
      eye(0,-3,2.6,'#ff55a3');diamond(0,-3,2,6,dark);
      pair(()=>{poly([0,14,19,8,17,20,0,25],'#f7ce9a',dark,2);pixLine(4,16,15,13,'#915055');pixLine(6,19,13,17,'#915055')});
      diamond(0,-20,5,10,'#bb6aaf',ink,2);star(0,-21,5,'#ffe181')
    }else if(id==='queen'){
      oval(0,-6,27,27,null,'#fe9e43',2);oval(0,-6,30,30,null,'#ffdf7a',.7);
      pair(()=>{
        for(let i=0;i<4;i++){
          const h=-21+i*9+f*3;
          poly([8,6,37-i*3,h,31-i*3,h+10,12,19],i%2?'#c05470':'#f48b82',dark,2);
          pixLine(14,6,32-i*3,h+5,'#ffbe82')
        }
      });
      poly([-21,22,-12,4,0,-6,11,4,22,22,12,20,0,30,-9,21],'#8b213e',dark,2.5);
      disc(0,-6,19,dark);disc(0,-7,17,'#853451',16);disc(0,-6,14,'#ffdca7');
      pair(()=>{
        poly([0,-13,10,-24,19,-23,16,-12,22,12,8,2,15,1,10,-5,1,1],'#ece0b9',ink,1.7);
        poly([2,-2,12,-6,8,2,4,3],ink);eye(7,-1,1.2);
        poly([1,-11,6,-23,14,-30,11,-15],'#ffa532',dark,2)
      });
      diamond(0,-13,6,15,honey,dark,2);diamond(0,-14,3,9,red);
      diamond(0,15,6,10,'#ffb345',ink,2);star(0,15,6,'#fffac6')
    }
    if(litup){g.globalCompositeOperation='source-atop';rect(-44,-44,88,88,'#fff9d5c7')}
  })
}
function iconArt(id){
  if(relics[id]?.day)return sprite('art-'+id,40,()=>dawnItem(id));
  if(arts[id]||additions.some(a=>a[0]===id))return sprite('art-'+id,40,()=>voyageIcon(id));
  if(bestiary[id])return enemySprite(id);
  if(id==='gold')return coinArt();
  if(id==='hp')return hpArt(true);
  if(id==='empty')return hpArt(false);
  const c=relics[id]?.color||'#ffdc75';
  return sprite('art-'+id,40,()=>{
    const w='#fffadc',d='#1a1028',h='#fbad36',v='#70507e';
    const outline=(p,z=c,b=d)=>path(p,z,b,1.8);
    g.lineJoin='round';g.lineCap='round';
    const sym=fn=>{for(let j of [-1,1])at(0,0,fn,j,1)};
    if(id==='fang'||id==='rush'){
      outline('M-12 13 Q4 1 -4 -10 L10 -14 Q18 6 -12 13');
      if(id==='rush')for(let i=0;i<4;i++)poly([-8,10-i*3,-6+i*2,-4-i*3,9-i,4-i*3],'#96daff',ink,1.2);
      path('M-10 12 Q7 1 0 -10 L7 -12 Q10 0 -10 12',w);
      pixLine(-4,-8,11,-13,h,3);diamond(6,-10,4,6,h,ink);star(5,-11,3,w)
    }else if(id==='wind'||id==='fire'||id==='chill'){
      const bottle=id==='chill';
      oval(0,-11,5,5,null,h,2);path('M0 5V14 M-4 10H4',null,h,2);
      outline(bottle?'M-4 -10H4V-4Q19 10 3 13H-4Q-18 10 -4 -4Z':'M-13 7L-10 3Q-11 -10 0 -11Q11 -10 10 3L13 7Z',v);
      disc(0,1,8,c,bottle?10:7);rect(-7,-2,14,2,w);diamond(0,2,4,6,w);star(0,3,4,h);
      rect(bottle?-7:-11,bottle?-10:6,bottle?14:22,3,h);rect(-4,-12,8,2,w)
    }else if(id==='twins'){
      sym(()=>outline('M-2 -12 Q-19 0 -2 12 C-22 11 -22 -11 -2 -12Z'));
      diamond(0,0,5,9,h,d,1.6);star(0,-1,4,w)
    }else if(id==='bird'||id==='rebirth'){
      sym(()=>{
        outline('M-1 0L-8 -7L-16 -10L-15 -3L-6 4L-11 8L-5 12L0 5Z',id==='bird'?h:pinkish());
        poly([-3,2,-13,-6,-12,-1,-3,3],w);star(-6,7,2,w)
      });
      diamond(0,1,4,11,c,d,1.3);diamond(0,0,2,6,w);
      oval(0,-12,6,2,null,h,1.5)
    }else if(id==='shield'||id==='red'){
      outline('M0 -15L13 -9L10 6L0 15L-10 6L-13 -9Z',h);
      outline('M0 -11L9 -7L7 4L0 11L-7 4L-9 -7Z',v);
      diamond(0,-1,6,10,c,d);star(-1,-3,4,w);
      if(id==='red')path('M-4 12L-6 -2L1 3L3 -6L8 -1L14 -15',null,red,2)
    }else if(id==='heart'){
      stamp(hpArt(true),0,0,1.92);star(6,-7,6,'#fffdbc')
    }else if(id==='pierce'||id==='thorns'||id==='trail'){
      for(let i=-1;i<=1;i++){
        at(i*5,3*abs(i),()=>{
          diamond(0,-2,4,14,c,ink,1.6);diamond(-1,-2,1.5,10,w);rect(-2,9,5,3,h)
        },1,1,.55+i*.24)
      }
    }else if(id==='nova'){
      outline('M-10 10L-15 -9L-5 -4L0 -14L6 -4L15 -9L10 10Z',h);rect(-10,7,21,3,w);shard(0,0,6,c)
    }else if(id==='luck'){stamp(coinArt(),0,0,1.9);star(7,-6,6,w)}
    else if(id==='feast'){
      outline('M-16 0Q0 -24 16 0Q0 24 -16 0Z',w);
      disc(0,0,9,v);disc(0,0,7,c);diamond(0,0,3,7,ink);star(4,-3,4,w)
    }else if(id==='echo'){
      disc(0,0,14,d);disc(0,-1,12,c);
      path('M-10 9Q14 15 10 -4C7 -15 -10 -10 -8 0C-6 9 7 6 3 -2Q1 -5 -2 -2',null,v,3);
      star(-9,-8,5,w)
    }else if(id==='loop'){
      oval(0,0,11,11,null,ink,8);oval(0,0,11,11,null,c,5);oval(0,0,12,12,null,w,1);
      diamond(7,-7,6,9,red,d,1.5);star(5,-8,4,w)
    }else if(id==='moon'){shard(0,0,10)}
    else if(id==='lock'){
      oval(0,-4,7,9,null,'#586680',3);rect(-10,-2,20,14,'#657089');diamond(0,5,2,4,d)
    }else stamp(headArt(),0,0,1,.45,true);
    function pinkish(){return '#ff887e'}
  })
}
function icon(id,cl='art'){
  if(!dataURLs.has(id))dataURLs.set(id,iconArt(id).toDataURL());
  return '<img draggable="false" alt="" class="'+cl+'" src="'+dataURLs.get(id)+'">'
}
