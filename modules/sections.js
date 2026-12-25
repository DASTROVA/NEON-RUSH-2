const TIERS=[['Easy','#55ffaa'],['Normal','#00eeff'],['Hard','#ffcc33'],['Insane','#ff7733'],['Extreme','#ff2277']];
const inTier=t=>LEVELS.map((l,i)=>i).filter(i=>LEVELS[i].tier==t);
ACH[2]=['All levels clear',d=>Object.keys(d.done).length>=LEVELS.length];
TIERS.forEach(([n],t)=>ACH.push([n+' section clear',d=>inTier(t).every(i=>d.done[i])]));
const show2=UI.show;UI.tab=0;
UI.show=function(s){show2.call(this,s);const d=Store.d,scr=ui.querySelector('.scr');
if(s=='levels'){const ids=inTier(this.tab);
scr.innerHTML=`<h2>Select a level</h2><div class="tabs">${TIERS.map(([n,c],t)=>`<button data-a="tab:${t}" class="${t==this.tab?'on':''}" style="--c:${c}">${n}<small>${inTier(t).filter(i=>d.done[i]).length}/${inTier(t).length}</small></button>`).join('')}</div>
<div class="grid">${ids.map((i,k)=>`<button data-a="lv:${i}" style="--h:${LEVELS[i].hue};--i:${k}" ${k&&!d.done[ids[k-1]]?'disabled':''}>${k+1}. ${LEVELS[i].name}<small>${d.done[i]?'Completed':(d.best[i]||0)+'%'}</small></button>`).join('')}</div>${B('go:menu','Back')}`}
if(s=='done'){scr.querySelectorAll('[data-a^="lv:"]').forEach(b=>b.remove());const ids=inTier(Game.L.tier),next=ids[ids.indexOf(Game.li)+1];
if(next!=null&&d.done[Game.li])scr.querySelector('[data-a=retry]').insertAdjacentHTML('beforebegin',B('lv:'+next,'Next level'))}};
const act0=UI.act;UI.act=function(a){const[c,v]=a.split(':');if(c=='tab'){this.tab=+v;return this.show('levels')}if(c=='lv')this.tab=LEVELS[+v].tier;act0.call(this,a)};
