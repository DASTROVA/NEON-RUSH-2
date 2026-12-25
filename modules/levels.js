// s spike, d double spike, b block, t stairs, i islands over spikes, m moving saw, - rest
// Extra levels: seeded, so each one is the same on every run and no two layouts match
const GEN=(()=>{let seed=2026;const rnd=n=>(seed=(seed*48271)%2147483647)%n;
const A='Amber Azure Binary Cosmic Crystal Digital Electric Frozen Glitch Hollow Lunar Magnetic Nova Quantum Solar Turbo'.split(' ');
const Z='Arc Bastion Cascade Drive Engine Forge Grid Harbor Isle Junction Kernel Labyrinth Mirage Nexus Orbit Spire'.split(' ');
const POOL=['sssbb-','sssddbbt','ssddbtmi','sdddttmmii','ddttiimm'],used=new Set(),out=[];
for(let t=0;t<5;t++)for(let k=0;k<44;k++){let p;do{p='';const len=7+t+(k>>3);for(let j=0;j<len;j++)p+=POOL[t][rnd(POOL[t].length)];p=p.replace(/^-+|-+$/g,'')}while(p.length<6||used.has(p));
used.add(p);const n=out.length;out.push([A[n%16]+' '+Z[(n+(n>>4))%16],p,t])}return out})();
const LEVELS=[
['First Spark','s-s-b-s-s-b-s'],['Cyan Drift','b-s-b-b-s-d-s'],['Pulse Alley','s-d-s-d-b-d-s'],['Step Signal','t-s-t-b-d-t'],
['Violet Gate','m-s-m-b-m-d-m'],['Island Hop','i-s-i-b-i-d'],['Twin Fangs','d-d-b-d-s-d-d-t'],['Saw Garden','m-m-t-m-b-m-m-s'],
['Skyline','t-t-i-t-s-t-i'],['Magenta Rain','d-m-b-d-m-s-d-m-t'],['Circuit Break','i-d-t-m-i-d-t-m'],['Night Freight','b-b-d-i-i-m-d-b-d'],
['Prism Run','s-m-t-d-i-m-t-d-s-i'],['Overclock','d-s-d-m-d-b-d-t-d-m'],['Zigzag Core','t-m-t-i-t-m-t-d-i'],['Glass Reef','i-i-m-m-i-d-d-i-t-m'],
['Hyper Lane','d-t-d-i-d-m-d-t-d-i-d'],['Void Ladder','t-t-t-i-m-i-t-t-d-m-t'],['Last Voltage','m-d-i-t-m-d-i-t-d-m-i-d'],['NEON RUSH','d-i-t-m-d-d-i-t-m-d-i-t-m-d'],
['Soft Glow','s-b-s-s-b-s-b',0],['Calm Circuit','b-s-s-b-b-s-s',0],['Twin Steps','s-d-t-s-d-b-t',1],['Echo Bridge','b-i-s-d-b-i-s',1],['Saw Street','m-d-t-m-b-d-m-t',2],['Broken Grid','i-d-m-i-t-d-b-m',2],['Storm Core','t-i-d-m-t-i-m-d-d',3],['Phantom Rail','d-m-i-d-t-m-i-d-t',3],['Zero Mercy','i-t-d-m-i-t-d-m-d-i-t',4],['Final Horizon','t-d-i-m-d-t-i-d-m-t-i-d',4],
...GEN
].map(([name,p,t],n)=>{const tier=t??n>>2,speed=t==null?7+n*.14:[7.2,7.7,8.3,8.9,9.5][t],obs=[],coins=[];let x=14;
[...p].forEach((k,j)=>{if(k=='-'){x+=2;return}let len=1;const sp=(a)=>obs.push({t:'spike',x:a,y:0,w:1,h:1}),bl=(a,h)=>obs.push({t:'block',x:a,y:0,w:3,h});
if(k=='s')sp(x);if(k=='d'){sp(x);sp(x+1);len=2}if(k=='b'){bl(x,1);len=3}if(k=='t'){bl(x,1);bl(x+5,2);len=8}
if(k=='i'){bl(x,1);sp(x+3);sp(x+4);bl(x+5,1);len=8}if(k=='m')obs.push({t:'saw',x,y:0,w:1,h:1});
if(j%4==0&&coins.length<3)coins.push({x:x+.5,y:k=='t'||k=='b'||k=='i'?2.3:2,id:coins.length});
x+=len+Math.ceil(speed*.5)+2;x=Math.ceil(x/2)*2});
return{name,obs,coins,speed,end:x+6,hue:(185+n*47)%360,tier,diff:['Easy','Normal','Hard','Insane','Extreme'][tier]}});
