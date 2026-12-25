function fit(){const tall=H>W;T=Math.min(H/10,W/(tall?12:14));GY=H*(tall?.66:.74)}
addEventListener('resize',fit);fit();
const show1=UI.show;
UI.show=function(s){show1.call(this,s);
ui.querySelectorAll('[data-a^="item:s:"]').forEach(b=>{const i=+b.dataset.a.split(':')[2],c=document.createElement('canvas');c.width=c.height=88;const x=c.getContext('2d');x.translate(44,44);drawCube(x,60,i,COLORS[Store.d.color]);b.prepend(c);
if(!Store.d.owned.includes('s'+i)){b.dataset.a=`item:s:${i}:${i*15}`;b.querySelector('small').textContent=this.pre&&this.pre.s==i?'Selected':i*15+' coins'}});
if(s=='menu'&&document.documentElement.requestFullscreen)ui.querySelector('.scr').insertAdjacentHTML('beforeend','<button id="fs">Full screen</button>')};
ui.addEventListener('click',e=>{if(e.target.id!='fs')return;if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().then(()=>screen.orientation.lock('landscape')).catch(()=>{})});
const die1=Game.die;Game.die=function(){if(Store.d.shake&&navigator.vibrate)navigator.vibrate(60);die1.call(this)};
addEventListener('contextmenu',e=>e.preventDefault());
UI.show('menu');
