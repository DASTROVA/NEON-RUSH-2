const ui=document.getElementById('ui'),B=(a,t,off)=>`<button data-a="${a}" ${off?'disabled':''}>${t}</button>`,back=B('go:menu','Back');
const wrap=(t,body)=>`<div class="scr col"><h2>${t}</h2>${body}</div>`;
const ACH=[['First clear',d=>Object.keys(d.done).length>0],['Five clears',d=>Object.keys(d.done).length>=5],['All 20 clears',d=>Object.keys(d.done).length>=20],['10 coin pickups',d=>Object.keys(d.got).length>=10],['Persistent: 100 deaths',d=>d.deaths>=100],['500 jumps',d=>d.jumps>=500],['Collector: 8 cosmetics',d=>d.owned.length>=8]];
const UI={pick:0,pre:null,
show(s){this.cur=s;const d=Store.d,L=Game.L;let h='';
if(s=='menu'){Game.state='menu';h=`<div class="scr col"><h1>NEON RUSH</h1>${B('go:levels','Play')}${B('go:shop','Cube shop')}${B('go:custom','Customize')}${B('go:ach','Achievements')}${B('go:stats','Statistics')}${B('go:settings','Settings')}</div>`}
if(s=='levels')h=`<div class="scr"><h2>Select a level</h2><div class="grid">${LEVELS.map((l,i)=>B('lv:'+i,`${i+1}. ${l.name}<small>${l.diff} | ${d.done[i]?'Completed':(d.best[i]||0)+'%'}</small>`,i&&!d.done[i-1])).join('')}</div>${back}</div>`;
if(s=='modes')h=wrap(LEVELS[this.pick].name,B('play:classic','Classic')+B('play:practice','Practice')+B('play:platformer','Platformer')+B('go:levels','Back'));
if(s=='hud')h=`<div class="hud">${B('pause','II')}<div id="bar"><i></i></div><b id="pc">0%</b></div>`+(Game.mode=='platformer'?`<div class="pad"><span><button data-k="left">◀</button><button data-k="right">▶</button></span><button data-k="jump">▲</button></div>`:Game.mode=='practice'?`<div class="pad">${B('cp','Set flag')}${B('nocp','Clear flag')}</div>`:'');
if(s=='pause')h=wrap('Paused',B('resume','Resume')+B('retry','Restart')+B('go:levels','Level select')+B('go:menu','Main menu'));
if(s=='dead')h=wrap('Game over',`<p>${Game.pct()}% reached</p>`+B('retry','Retry')+B('go:levels','Level select'));
if(s=='done')h=wrap('Level completed',`<p>${Game.mode=='practice'?'Practice run: progress not saved':'Reward: '+Game.reward+' coins'}</p>`+(Game.li<19&&d.done[Game.li]?B('lv:'+(Game.li+1),'Next level'):'')+B('retry','Replay')+B('go:levels','Level select'));
if(s=='shop'||s=='custom'){const shop=s=='shop',pv=this.pre||{s:d.skin,c:d.color,t:d.trail};
const row=(k,list,cost)=>`<div class="grid">${list.map((n,i)=>{const own=d.owned.includes(k+i);return shop||own?B(`item:${k}:${i}:${cost*i}`,`${n}<small style="${k=='c'?'color:'+n:''}">${pv[k]==i?'Selected':own?'Owned':cost*i+' coins'}</small>`):''}).join('')}</div>`;
const sel=this.pre&&this.pre.buy;
h=`<div class="scr"><h2>${shop?'Cube shop':'Customize'}</h2><p>${d.coins} coins</p><canvas id="pv" width="120" height="120" style="position:static;width:90px;height:90px"></canvas>${sel?'<p>'+B('buy','Buy for '+sel.cost,d.coins<sel.cost)+'</p>':''}${row('s',SKINS,30)}${row('c',COLORS,20)}${row('t',TRAILS,40)}${back}</div>`}
if(s=='ach')h=wrap('Achievements',ACH.map(([n,f])=>`<p>${f(d)?'★':'☆'} ${n}</p>`).join('')+back);
if(s=='stats')h=wrap('Statistics',`<p>Coins: ${d.coins}</p><p>Completed: ${Object.keys(d.done).length}/${LEVELS.length}</p><p>Deaths: ${d.deaths}</p><p>Jumps: ${d.jumps}</p>${LEVELS.map((l,i)=>d.best[i]?`<p>${l.name}: ${d.best[i]}%</p>`:'').join('')}`+back);
if(s=='settings')h=wrap('Settings',['music','sfx'].map(k=>`<p>${k=='sfx'?'Effects':'Music'} volume<br><input type="range" data-v="${k}" min="0" max="1" step=".1" value="${d[k]}"></p>`).join('')+B('tog:mute','Sound: '+(d.mute?'muted':'on'))+B('tog:shake','Screen shake: '+(d.shake?'on':'off'))+back);
ui.innerHTML=h;const c=document.getElementById('pv');if(c){const x=c.getContext('2d'),pv=this.pre||{s:d.skin,c:d.color,t:d.trail};x.translate(60,60);
for(let i=3;i;i--){x.globalAlpha=.2;x.fillStyle=pv.t==3?`hsl(${i*90},100%,60%)`:COLORS[pv.c];x.fillRect(-25-i*11,pv.t==2?-4:-12,pv.t==1?8:24,pv.t==2?8:24)}x.globalAlpha=1;drawCube(x,60,pv.s,COLORS[pv.c])}},
hud(){const b=document.querySelector('#bar i');if(b){b.style.width=Game.pct()+'%';document.getElementById('pc').textContent=Game.pct()+'%'}},
pause(){if(Game.state=='play'){Game.state='pause';keys.jump=keys.left=keys.right=false;this.show('pause')}},
act(a){const [c,v,i,cost]=a.split(':'),d=Store.d;
if(c=='go'){Game.state='menu';this.pre=null;this.show(v)}if(c=='lv'){this.pick=+v;Game.state='menu';this.show('modes')}
if(c=='play')Game.start(this.pick,v);if(c=='retry')Game.start(Game.li,Game.mode);if(c=='pause')this.pause();
if(c=='resume'){Game.state='play';this.show('hud')}if(c=='cp')Game.checkpoint();if(c=='nocp')Game.cp=null;
if(c=='tog'){d[v]=!d[v];Store.save();this.show('settings')}
const F={s:'skin',c:'color',t:'trail'};
if(c=='item'){this.pre={s:d.skin,c:d.color,t:d.trail,[v]:+i};if(d.owned.includes(v+i)){d[F[v]]=+i;Store.save()}else this.pre.buy={k:v,i:+i,cost:+cost};this.show(this.cur)}
if(c=='buy'){const b=this.pre.buy;if(d.coins>=b.cost){d.coins-=b.cost;d.owned.push(b.k+b.i);d[F[b.k]]=b.i;this.pre=null;Store.save();this.show('shop')}}}};
ui.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b){Sound.init();b.blur();UI.act(b.dataset.a)}});
ui.addEventListener('input',e=>{if(e.target.dataset.v){Store.d[e.target.dataset.v]=+e.target.value;Store.save()}});
addEventListener('pointerdown',e=>{Sound.init();const k=e.target.dataset&&e.target.dataset.k;if(e.target.closest('button,input'))
{if(k){keys[k]=true;const up=()=>{keys[k]=false;e.target.removeEventListener('pointerup',up);e.target.removeEventListener('pointercancel',up);e.target.removeEventListener('pointerleave',up)};
['pointerup','pointercancel','pointerleave'].forEach(n=>e.target.addEventListener(n,up))}return}
if(Game.state=='play'&&Game.mode!='platformer')keys.jump=true});
const release=e=>{if(!(e.target.dataset&&e.target.dataset.k)&&Game.mode!='platformer')keys.jump=false};
addEventListener('pointerup',release);addEventListener('pointercancel',release);
const MAP={Space:'jump',ArrowUp:'jump',KeyW:'jump',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right'};
addEventListener('keydown',e=>{if(e.code=='Escape'){Game.state=='pause'?UI.act('resume'):UI.pause();return}
const k=MAP[e.code];if(!k)return;if(Game.state=='play'){e.preventDefault();keys[k]=true}else if(Game.state=='dead'&&k=='jump'&&!e.repeat){e.preventDefault();UI.act('retry')}});
addEventListener('keyup',e=>{if(MAP[e.code])keys[MAP[e.code]]=false});
document.addEventListener('visibilitychange',()=>{if(document.hidden)UI.pause()});
addEventListener('blur',()=>{keys.jump=keys.left=keys.right=false});
UI.show('menu');requestAnimationFrame(loop);
const show0=UI.show;let shown='';
UI.show=function(s){show0.call(this,s);const scr=ui.querySelector('.scr');if(scr&&s==shown)scr.classList.add('same');shown=s;
ui.querySelectorAll('button').forEach((b,i)=>{b.style.setProperty('--i',Math.min(i,14));const[c,n]=(b.dataset.a||'').split(':');if(c=='lv')b.style.setProperty('--h',LEVELS[n].hue)})};
UI.show('menu');shown='menu';
