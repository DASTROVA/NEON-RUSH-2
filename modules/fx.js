const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const FX={bits:[],rings:[],flash:0,sq:0,msg:'',msgT:0,mark:0,
add(x,y,n,c,power,size,drift=0){if(calm)n=n/3|0;while(n-->0){const a=Math.random()*6.283,s=Math.random()*power;this.bits.push({x,y,vx:Math.cos(a)*s-drift,vy:Math.sin(a)*s,l:1,c,s:size*(.5+Math.random()),r:a})}},
pos(){const p=Game.p;return[4.5*T,GY-(p.y+.5)*T]},
update(dt){this.flash=Math.max(0,this.flash-dt*3);this.sq*=Math.pow(.001,dt);this.msgT-=dt;
for(const q of this.bits){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=600*dt;q.r+=dt*8;q.l-=dt*1.6}this.bits=this.bits.filter(q=>q.l>0).slice(-250);
for(const r of this.rings){r.s+=dt*T*12;r.l-=dt*2.5}this.rings=this.rings.filter(r=>r.l>0);
if(Game.state!='play')return;const n=Math.floor(Game.pct()/25);if(n>this.mark&&n<4){this.msg=n*25+'%';this.msgT=1}this.mark=n},
bg(hue,cam,beat){const s=g.createLinearGradient(0,0,0,GY);s.addColorStop(0,`hsl(${hue+60},70%,6%)`);s.addColorStop(1,`hsl(${hue},75%,18%)`);g.fillStyle=s;g.fillRect(0,0,W,GY);
g.fillStyle='#cfefff';for(let i=0;i<60;i++){g.globalAlpha=.25+.5*Math.abs(Math.sin(Game.time*1.5+i));g.fillRect(((i*137-cam*4)%W+W)%W,(i*71)%(GY*.7),2,2)}g.globalAlpha=1;
const cx=W*.72,cy=GY*.55,R=Math.min(W,H)*.2*(1+beat*.04),o=g.createLinearGradient(0,cy-R,0,cy+R);o.addColorStop(0,`hsl(${hue+130},100%,68%)`);o.addColorStop(1,`hsl(${hue+70},100%,45%)`);
g.fillStyle=o;g.globalAlpha=.55;for(let y=-R,i=0;y<R;i++){const h=Math.max(3,R*.2-i*R*.014),w=Math.sqrt(R*R-y*y);g.fillRect(cx-w,cy+y,w*2,h);y+=h+2+i*.8}g.globalAlpha=1;
[[10,.18,11],[22,.3,7]].forEach(([v,hh,l],k)=>{const w=70+k*30,off=cam*v,first=Math.floor(off/w);for(let i=first;i*w-off<W;i++){const h=GY*hh*(.4+.6*Math.abs(Math.sin(i*12.9+k))),x=i*w-off;
g.fillStyle=`hsl(${hue+40},60%,${l}%)`;g.fillRect(x,GY-h,w-6,h);g.fillStyle=`hsla(${hue},100%,65%,${.3+beat*.5})`;g.fillRect(x,GY-h,w-6,2)}})},
fg(){for(const r of this.rings){g.globalAlpha=Math.max(0,r.l);g.strokeStyle=r.c;g.lineWidth=2+r.l*5;g.beginPath();g.arc(r.x,r.y,r.s,0,7);g.stroke()}
for(const q of this.bits){g.save();g.globalAlpha=Math.max(0,q.l);g.translate(q.x,q.y);g.rotate(q.r);g.fillStyle=q.c;g.fillRect(-q.s/2,-q.s/2,q.s,q.s);g.restore()}
if(Game.state=='menu'){const t=Game.time*1.6%2,j=t<1?4*t*(1-t):0,d=Store.d;g.save();g.translate(W*.14,GY-T/2-j*T*2);g.rotate(t<1?t*Math.PI:0);drawCube(g,T,d.skin,COLORS[d.color]);g.restore()}
if(this.msgT>0){g.globalAlpha=Math.min(1,this.msgT*2);g.textAlign='center';g.font=`italic bold ${T*(1.3+Math.max(0,this.msgT-.8)*3)}px "Trebuchet MS",sans-serif`;g.fillStyle='#fff';g.shadowColor='#f2b';g.shadowBlur=20;g.fillText(this.msg,W/2,H*.25);g.shadowBlur=0}
g.globalAlpha=this.flash*.5;g.fillStyle='#fff';g.fillRect(-20,-20,W+40,H+40);g.globalAlpha=1}};
const step0=Game.step,die0=Game.die,win0=Game.win,start0=Game.start;
Game.start=function(...a){FX.bits=[];FX.rings=[];FX.mark=0;FX.msgT=0;start0.apply(this,a)};
Game.step=function(dt){const p=this.p,was=p.ground,v=p.vy;step0.call(this,dt);if(p!==this.p||this.state!='play')return;
if(was!=p.ground){const[x,y]=FX.pos(),land=p.ground;if(!land&&p.vy<=0)return;if(land&&v>-3)return;FX.sq=land?.3:-.25;FX.add(x,y+T/2,land?10:6,COLORS[Store.d.color],120,T*.12,this.mode=='platformer'?0:60)}};
Game.die=function(){const[x,y]=FX.pos(),c=COLORS[Store.d.color];FX.add(x,y,35,c,420,T*.25);FX.add(x,y,20,'#fff',300,T*.1);FX.rings.push({x,y,s:T*.4,l:1,c},{x,y,s:0,l:.7,c:'#fff'});if(!calm)FX.flash=1;die0.call(this)};
Game.win=function(){win0.call(this);for(let i=0;i<5;i++){const x=W*(.1+i*.2),y=H*(.2+i%2*.15),c=COLORS[i];FX.add(x,y,30,c,350,T*.18);FX.rings.push({x,y,s:0,l:1,c})}};
