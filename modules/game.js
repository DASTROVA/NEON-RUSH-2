const SKINS=['Core','Visor','Split','Target','Grin','Prism'],COLORS=['#00eeff','#ff22bb','#8855ff','#3377ff','#55ffaa','#ffcc33'],TRAILS=['Ghost','Sparks','Beam','Rainbow'];
function drawCube(g,s,skin,col){g.save();g.shadowColor=col;g.shadowBlur=s*.5;g.fillStyle=col;g.fillRect(-s/2,-s/2,s,s);g.shadowBlur=0;g.fillStyle=g.strokeStyle='#080a1c';g.lineWidth=s*.09;
const r=(x,y,w,h)=>g.fillRect(x*s,y*s,w*s,h*s);g.strokeRect(-s*.38,-s*.38,s*.76,s*.76);
if(skin==0)r(-.14,-.14,.28,.28);if(skin==1)r(-.3,-.16,.6,.18);if(skin==2){r(-.05,-.38,.1,.76);r(-.38,-.05,.76,.1)}
if(skin==3){g.beginPath();g.arc(0,0,s*.2,0,7);g.stroke()}if(skin==4){r(-.25,-.2,.14,.14);r(.11,-.2,.14,.14);r(-.25,.12,.5,.1)}
if(skin==5){g.beginPath();g.moveTo(0,-s*.28);g.lineTo(s*.28,s*.2);g.lineTo(-s*.28,s*.2);g.fill()}g.restore()}
const cv=document.getElementById('c'),g=cv.getContext('2d'),keys={};let W,H,T,GY;
function resize(){const r=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*r;cv.height=H*r;g.setTransform(r,0,0,r,0,0);T=Math.min(H/10,W/14);GY=H*.74}
addEventListener('resize',resize);resize();
const Game={state:'menu',li:0,mode:'classic',time:0,parts:[],shake:0,
start(li,mode){this.li=li;this.mode=mode;this.L=LEVELS[li];this.cp=null;this.got=new Set();this.spawn();this.state='play';UI.show('hud')},
spawn(){const c=this.cp;this.p={x:c?c.x:2,y:c?c.y:0,vy:0,ground:true,rot:0,trail:[]};this.beatN=-1;this.clock=0},
die(){const d=Store.d;d.deaths++;this.burst(this.p.x,this.p.y+.5,40);this.shake=d.shake?14:0;Sound.sfx('die');
if(this.mode!='practice'){this.record();this.state='dead';UI.show('dead')}else this.spawn();Store.save()},
pct(){return Math.min(100,Math.floor(this.p.x/this.L.end*100))},
record(){const b=Store.d.best;if(this.mode!='practice')b[this.li]=Math.max(b[this.li]||0,this.pct())},
win(){const d=Store.d;this.reward=0;if(this.mode!='practice'){d.best[this.li]=100;if(!d.done[this.li]){d.done[this.li]=1;this.reward=10+this.li}d.coins+=this.reward;Store.save()}
this.state='done';Sound.sfx('win');for(let i=0;i<6;i++)this.burst(this.p.x-3+i,2+i%3,20);UI.show('done')},
checkpoint(){if(this.p.ground)this.cp={x:this.p.x,y:this.p.y}},
burst(x,y,n){while(n--)this.parts.push({x,y,vx:Math.random()*10-5,vy:Math.random()*10-3,l:1,c:COLORS[n%4]})},
step(dt){const p=this.p,L=this.L,free=this.mode=='platformer';this.clock+=dt;
const dx=(free?((keys.right?1:0)-(keys.left?1:0))*6:L.speed)*dt;
if(keys.jump&&p.ground){p.vy=14;p.ground=false;Store.d.jumps++;Sound.sfx('jump')}
const hit=o=>p.x+.9>o.x&&p.x+.1<o.x+o.w&&p.y<o.y+o.h-.02&&p.y+.9>o.y;
p.x=Math.max(0,p.x+dx);
for(const o of L.obs)if(o.t=='block'&&hit(o)){if(!free)return this.die();p.x=dx>0?o.x-.9:o.x+o.w-.1}
const oy=p.y;p.vy-=56*dt;p.y+=p.vy*dt;p.ground=false;
if(p.y<=0){p.y=0;p.vy=0;p.ground=true}
for(const o of L.obs){if(o.t=='block'){if(hit(o)){if(p.vy<=0&&oy>=o.h-.1){p.y=o.h;p.vy=0;p.ground=true}else{p.y=oy;p.vy=0}}}
else if(Math.abs(o.x-p.x)<2){const saw=o.t=='saw',b=saw?.15*(1+Math.sin(this.time*5+o.x)):0;
if(hit({x:o.x+(saw?.25:.35),y:b,w:saw?.5:.3,h:.5}))return this.die()}}
p.rot=p.ground?Math.round(p.rot/(Math.PI/2))*Math.PI/2:p.rot+dt*Math.PI*2;
for(const c of L.coins){const id=this.li+':'+c.id;if(!this.got.has(id)&&Math.hypot(c.x-p.x-.5,c.y-p.y-.5)<.9){this.got.add(id);Sound.sfx('coin');this.burst(c.x,c.y,12);
if(this.mode!='practice'&&!Store.d.got[id]){Store.d.got[id]=1;Store.d.coins+=5;Store.save()}}}
p.trail.push([p.x,p.y]);if(p.trail.length>18)p.trail.shift();
const n=Math.floor(free?this.clock*L.speed/2:p.x/2);if(n!=this.beatN){this.beatN=n;Sound.beat(n,this.li)}
if(p.x>=L.end)this.win()},
draw(){const L=this.L||LEVELS[0],p=this.p,play=this.state!='menu',hue=play?L.hue:220,cam=play?p.x-4:this.time*2,beat=1-((play?p.x:cam)/2%1+1)%1;
const X=x=>(x-cam)*T,Y=y=>GY-y*T,col=`hsl(${hue},100%,60%)`;
g.fillStyle=`hsl(${hue+40},55%,8%)`;g.fillRect(0,0,W,H);g.save();
if(this.shake>.5){g.translate((Math.random()-.5)*this.shake,(Math.random()-.5)*this.shake);this.shake*=.9}
FX.bg(hue,cam,beat);
g.strokeStyle=`hsla(${hue+90},100%,65%,.18)`;g.lineWidth=2;
for(let i=0;i<14;i++){const s=30+i*37%70,x=((i*173-cam*(8+i%3*8))%(W+200)+W+200)%(W+200)-100;g.save();g.translate(x,(i*97)%(GY*.9));g.rotate(this.time*.2+i);g.strokeRect(-s/2,-s/2,s*(1+beat*.1),s*(1+beat*.1));g.restore()}
g.fillStyle=`hsl(${hue},60%,12%)`;g.fillRect(0,GY,W,H-GY);g.shadowColor=col;g.shadowBlur=10+beat*15;g.strokeStyle=col;
g.beginPath();g.moveTo(0,GY);g.lineTo(W,GY);for(let x=-(cam*T%(T*2));x<W;x+=T*2){g.moveTo(x,GY);g.lineTo(x-T,H)}g.stroke();
if(play){g.fillStyle='#0b0d24';for(const o of L.obs){const x=X(o.x);if(x>W||x+o.w*T<0)continue;g.beginPath();
if(o.t=='block')g.rect(x,Y(o.h),o.w*T,o.h*T);else if(o.t=='spike'){g.moveTo(x,GY);g.lineTo(x+T/2,GY-T);g.lineTo(x+T,GY)}
else{const cy=Y(.15*(1+Math.sin(this.time*5+o.x))+.25);for(let i=0;i<16;i++){const a=i/16*6.283+this.time*8,r=T*(i%2?.25:.42);g.lineTo(x+T/2+Math.cos(a)*r,cy+Math.sin(a)*r)}}
g.closePath();g.fill();g.stroke()}
g.fillStyle=g.shadowColor='#ffd23c';for(const c of L.coins)if(!this.got.has(this.li+':'+c.id)){g.beginPath();g.ellipse(X(c.x),Y(c.y),T*.25*Math.abs(Math.cos(this.time*4))+2,T*.25,0,0,7);g.fill()}
g.fillStyle='#fff';g.fillRect(X(L.end),0,6,GY);
if(this.cp&&this.mode=='practice'){g.fillStyle='#5fa';g.fillRect(X(this.cp.x),Y(this.cp.y+1),4,T)}
const d=Store.d,c=COLORS[d.color];
if(this.state!='dead'){p.trail.forEach(([x,y],i)=>{g.globalAlpha=i/40;g.fillStyle=g.shadowColor=d.trail==3?`hsl(${i*20},100%,60%)`:c;
const s=d.trail==1?T*.15:T*.7*i/18;g.fillRect(X(x+.5)-s/2,Y(y+.5)-(d.trail==2?3:s/2)+(d.trail==1?Math.sin(i*9)*T*.3:0),d.trail==2?T*.4:s,d.trail==2?6:s)});
g.globalAlpha=1;g.save();g.translate(X(p.x+.5),Y(p.y+.5));g.translate(0,T*FX.sq/2);g.scale(1+FX.sq,1-FX.sq);g.rotate(p.rot);drawCube(g,T,d.skin,c);g.restore()}}
for(const q of this.parts){g.globalAlpha=Math.max(0,q.l);g.fillStyle=q.c;g.fillRect(X(q.x),Y(q.y),5,5)}FX.fg();g.restore();g.globalAlpha=1}};
let last=0,acc=0;
function loop(t){const dt=Math.min((t-last)/1000||0,.05);last=t;
if(Game.state!='pause'){Game.time+=dt;acc+=dt;while(acc>=1/120){if(Game.state=='play')Game.step(1/120);acc-=1/120}
Game.parts=Game.parts.filter(q=>(q.l-=dt)>0);for(const q of Game.parts){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy-=9*dt}}
if(Game.state!='pause')FX.update(dt);Game.draw();if(Game.state=='play')UI.hud();requestAnimationFrame(loop)}
