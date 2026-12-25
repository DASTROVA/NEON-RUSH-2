SKINS.push('Robot','Ninja','Cat','Star','Bolt','Heart','Checker','Diamond');
const baseCube=drawCube;
drawCube=function(g,s,skin,col){baseCube(g,s,skin,col);if(skin<6)return;g.save();g.fillStyle=g.strokeStyle='#080a1c';g.lineWidth=s*.07;
const r=(x,y,w,h,c='#080a1c')=>{g.fillStyle=c;g.fillRect(x*s,y*s,w*s,h*s)},P=(pts,c='#080a1c')=>{g.fillStyle=c;g.beginPath();pts.forEach(([x,y])=>g.lineTo(x*s,y*s));g.fill()};
if(skin==6){r(-.25,-.18,.18,.18);r(.07,-.18,.18,.18);r(-.2,-.13,.07,.07,'#fff');r(.12,-.13,.07,.07,'#fff');for(let i=0;i<4;i++)r(-.22+i*.12,.14,.07,.13)}
if(skin==7){r(-.38,-.2,.76,.24);r(-.24,-.13,.15,.08,'#fff');r(.09,-.13,.15,.08,'#fff')}
if(skin==8){P([[-.3,-.34],[-.1,-.16],[-.32,-.08]]);P([[.3,-.34],[.1,-.16],[.32,-.08]]);r(-.2,-.02,.1,.12);r(.1,-.02,.1,.12);P([[-.07,.16],[.07,.16],[0,.25]])}
if(skin==9)P([...Array(10)].map((_,i)=>{const a=i*.628-1.571,d=i%2?.13:.32;return[Math.cos(a)*d,Math.sin(a)*d]}));
if(skin==10)P([[.1,-.34],[-.22,.05],[-.02,.05],[-.1,.34],[.22,-.07],[.02,-.07]]);
if(skin==11)P([[0,.28],[-.3,-.04],[-.24,-.24],[-.08,-.24],[0,-.12],[.08,-.24],[.24,-.24],[.3,-.04]]);
if(skin==12)for(let i=0;i<16;i++)if((i+(i>>2))%2)r(-.32+i%4*.16,-.32+(i>>2)*.16,.16,.16);
if(skin==13){P([[0,-.33],[.33,0],[0,.33],[-.33,0]]);P([[0,-.15],[.15,0],[0,.15],[-.15,0]],'#fff')}g.restore()};
