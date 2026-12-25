const Store={key:'neonrush1',d:{coins:0,best:{},done:{},got:{},deaths:0,jumps:0,owned:['s0','c0','t0'],skin:0,color:0,trail:0,music:.6,sfx:.8,mute:false,shake:true},
load(){try{Object.assign(this.d,JSON.parse(localStorage.getItem(this.key))||{})}catch(e){}},
save(){try{localStorage.setItem(this.key,JSON.stringify(this.d))}catch(e){}}};
Store.load();
