const Sound={ctx:null,
init(){if(!this.ctx){const A=window.AudioContext||window.webkitAudioContext;if(A)this.ctx=new A()}if(this.ctx)this.ctx.resume()},
tone(f,dur,type,vol,slide){const c=this.ctx;if(!c||Store.d.mute||vol<=0)return;const o=c.createOscillator(),g=c.createGain(),t=c.currentTime;
o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+dur);
g.gain.setValueAtTime(vol*.25,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+dur)},
sfx(n){const v=Store.d.sfx;if(n=='jump')this.tone(280,.1,'square',v*.5,560);if(n=='coin'){this.tone(990,.1,'sine',v);this.tone(1480,.2,'sine',v*.7)}
if(n=='die')this.tone(220,.4,'sawtooth',v,40);if(n=='win')[523,659,784,1046].forEach((f,i)=>setTimeout(()=>this.tone(f,.3,'triangle',v),i*110))},
beat(n,level){const v=Store.d.music,root=55*Math.pow(2,(level*5%12)/12);
if(n%2==0)this.tone(150,.15,'sine',v*1.6,40);else this.tone(6000,.03,'square',v*.15);
this.tone(root*[1,1,1.5,1,1.33,1.33,1.78,1.5][(n>>1)%8],.18,'sawtooth',v*.5);
this.tone(root*4*[1,1.5,2,1.2,1.78,1.5,2.4,2][(n*(1+level%3))%8],.12,'triangle',v*.6)}};
