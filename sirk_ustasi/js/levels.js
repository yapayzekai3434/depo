const WORLDS=[['Klasik Sirk','ring','lion'],['Lunapark','ball','horse'],['Orman Sirki','barrel','elephant'],['Buz Sirki','spikes','penguin'],['Gökyüzü Sirki','spring','bird'],['Mekanik Sirk','gear','bear'],['Büyülü Sirk','portal','seal'],['Büyük Final','mix','monkey']];
const LEVEL_NAMES=['İlk gösteri','Yıldız yolu','Denge zamanı','Yüksek sıçrayış','Sürpriz geçit','Çevik adımlar','Akrobasi sınavı','Usta parkuru','Büyük gösteri','Dünya finali'];
const TYPES=['ring','ball','barrel','spikes','spring','gear','portal','gap','lift','balance','wind','belt'];
const THEMES=[['ring','spring','barrel','balance'],['ball','lift','spring','ring'],['barrel','balance','gap','spring'],['spikes','gap','lift','ball'],['wind','spring','gap','lift'],['gear','belt','lift','ball'],['portal','wind','ring','balance'],TYPES];
const TYPE_LABELS={ring:'Halka',ball:'Top',barrel:'Fıçı',spikes:'Diken',spring:'Trambolin',gear:'Dişli',portal:'Portal',gap:'Boşluk',lift:'Asansör',balance:'Denge',wind:'Rüzgâr',belt:'Bant'};
function rng(seed){return()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
function buildLevel(id,custom=null,endless=false){
 id=Math.max(1,Math.min(80,Number(id)||1));let w=Math.floor((id-1)/10),n=(id-1)%10,rand=rng(id*731+19),x=0,plats=[],obs=[],stars=[],checks=[],modules=[],npcs=[];
 let pool=THEMES[w],seq=custom?custom.filter(t=>TYPES.includes(t)).slice(0,64):Array.from({length:endless?42:7+n},(_,i)=>{if(i===0)return pool[n%pool.length];if(i%4===3&&n>=3)return TYPES[(i+n+w)%TYPES.length];return pool[(i+Math.floor(rand()*pool.length)+n)%pool.length]});
 function ground(a,b,y=380,type=w===2?'wood':'platform',extra={}){if(b>0)plats.push({x:a,y,w:b,h:38,type,...extra});}
 function star(a,b){stars.push({x:a,y:b,taken:false})}
 ground(0,340);x=340;npcs.push({x:100,y:380,kind:WORLDS[w][2],phase:0,range:22});
 seq.forEach((t,i)=>{let len=320+Math.floor(rand()*75)+(t==='spring'?180:0),a=x,cx=a+160,phase=rand()*Math.PI*2,hard=n/9;let m={type:t,start:a,end:a+len,cx};
 if(t==='gap'||t==='balance'){let edge=a+112,gap=t==='balance'?92+Math.round(hard*12):102+Math.round(hard*22);ground(a,112);ground(edge+gap,len-112-gap);m.edge=edge;m.gap=gap;if(t==='balance')ground(edge+gap/2-17,34,370,'wood',{balance:true});for(let j=0;j<3;j++)star(edge+j*gap/2,305-Math.sin(j*Math.PI/2)*32);}
 else {ground(a,len);if(t==='ring'){obs.push({type:t,x:cx-42,y:198,w:84,h:182});star(cx,293);}
 else if(t==='spring'){obs.push({type:t,x:cx-35,y:350,w:70,h:30});ground(a+230,100,250,'platform');star(a+270,220);}
 else if(t==='portal'){obs.push({type:t,x:cx-28,y:306,w:56,h:74,target:cx+83});star(cx+104,315);}
 else if(t==='lift'){ground(cx-50,100,288,'platform',{lift:true,baseY:288,phase,amplitude:40});star(cx,225);}
 else if(t==='wind'||t==='belt'){obs.push({type:t,x:cx-55,y:t==='wind'?245:366,w:110,h:t==='wind'?110:14,force:t==='wind'?115:85});star(cx, t==='wind'?244:316);}
 else {let sz=t==='spikes'?{w:64,h:30}:t==='gear'?{w:56,h:56}:{w:48,h:48};obs.push({type:t,x:cx-sz.w/2,y:380-sz.h,...sz,base:cx-sz.w/2,phase,moving:t==='ball'||t==='gear'});star(cx,270);}}
 star(a+40,325);star(a+len-38,325);if(i%2===1){checks.push(a+len-38);npcs.push({x:a+len-45,y:380,kind:i%4===1?WORLDS[w][2]:'clown',phase,range:18});}modules.push(m);x+=len;});
 ground(x,330);return {id,w,n,name:LEVEL_NAMES[n],length:x+330,finish:x+220,plats,obs,stars,checks,seq,modules,npcs};
}
