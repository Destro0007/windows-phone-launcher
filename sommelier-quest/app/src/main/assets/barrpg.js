'use strict';
/* Bar Legend: a cocktail-making role-playing game. Needs wl_cocktails.js and wl.js. */
(function(){
const CK=window.CLASSICS||[],low=s=>String(s).toLowerCase(),rnd=a=>a[Math.random()*a.length|0],Q=s=>document.querySelector(s);
const R=()=>{S.rpg=S.rpg||{xp:0,cash:0,rep:0,venue:0,shifts:0,perfect:0,tools:{},made:{},seen:0,best:0};return S.rpg};
const LV=[0,120,300,550,850,1250,1750,2400,3200,4200,5500],TITLE=['Bar Back','Commis Bartender','Bartender','Senior Bartender','Cocktail Bartender','Head Bartender','Bar Manager','Mixologist','Master Mixologist','Bar Legend','Bar Legend'];
const lvOf=x=>{let i=0;while(LV[i+1]!=null&&x>=LV[i+1])i++;return i};
const by=f=>CK.filter(f);
const VEN=[
['The Corner Pub','Bengaluru','🍺',0,'Highballs, simple mixes and soft drinks for a busy Friday crowd.',c=>['Highball','Zero proof','Duo'].includes(c.fam)],
['The Grand Lobby Bar','Mumbai','🛎️',1,'Hotel guests want stirred classics, served cold and exact.',c=>['Martini','Old Fashioned','Duo','Sparkling'].includes(c.fam)],
['Havana Nights','Havana','🎺',2,'Rum, lime and sugar. The Daiquiri is the test of every bartender here.',c=>c.base==='rum'&&c.fam!=='Tiki'||['Daiquiri','Mojito','Cuba Libre'].includes(c.name)],
['Tiki Hut','Goa','🌺',3,'Tropical drinks with many rums, crushed ice and big garnishes.',c=>['Tiki','Swizzle','Punch'].includes(c.fam)||c.base==='rum'],
['The Gin Palace','London','💂',4,'From the Martini to the Bramble: everything with gin.',c=>c.base==='gin'],
['The Speakeasy','New York','🎩',5,'Whiskey and brandy classics from before and after Prohibition.',c=>c.base==='whisky'||c.base==='brandy'],
['La Mezcalería','Oaxaca','🌵',6,'Agave spirits, pisco and cachaça. Smoke, salt and lime.',c=>c.base==='agave'||c.base==='other'],
['Aperitivo Hour','Venice','🚤',7,'Spritzes, bitters and sparkling wine before dinner.',c=>['Spritz','Sparkling','Negroni','Cobbler'].includes(c.fam)||c.base==='wine'||c.base==='liqueur'],
['The Precision Bar','Tokyo','🏮',8,'Every guest knows the spec by heart. Measures must be exact.',c=>c.base!=='zero'],
['World Cocktail Final','Singapore','🏆',9,'Seven judges, any classic, described not named. Win this and you are a Bar Legend.',c=>c.base!=='zero']];
const STORY=['Rosa, who ran bars on three continents, hands you an apron. "Everyone starts at the pub. Ice first, then the glass, then the spirit. And always smile."',
'"A hotel guest notices everything," says Rosa. "Stir a Martini until the tin is painfully cold. Never shake what should be stirred."',
'"In Havana the Daiquiri is a promise," Rosa says. "Rum, lime, sugar. If you can balance three things, you can balance anything."',
'"Tiki is theatre," Rosa laughs. "Crushed ice, many rums, a flower. But the balance still matters most."',
'"London gave the world gin," says Rosa. "Learn the families: the sour, the fizz, the Martini. Then you can invent your own."',
'"Here the drinks are older than you," Rosa says. "Rye, bitters, a peel. Respect the classics before you twist them."',
'"Taste the smoke in mezcal," Rosa says. "Agave takes years to grow. Do not waste a drop."',
'"Aperitivo is about the appetite," says Rosa. "Bitter, bubbly, light. Make guests hungry, not tired."',
'"In Tokyo a bartender measures like a watchmaker," Rosa says. "Five millilitres too much is a different drink."',
'"This is the final," Rosa says quietly. "The judges will not name their drinks. Read the clues, build it perfectly, and enjoy it. I am proud of you."'];
const TOOLS=[['jigger','📏','Japanese jigger',60,'Measures close to the spec count as perfect.'],['book','📖','Pocket recipe cards',80,'One free look at the recipe every shift.'],['tins','🥤','Weighted shaking tins',100,'Shaking needs fewer taps.'],['spoon','🥄','Long bar spoon',100,'The stirring sweet spot is wider.'],['music','🎵','Good sound system',120,'Guests are more patient, so speed bonuses last longer.'],['ice','🧊','Clear ice machine',160,'Guests tip 20% more.'],['apron','🎽','Leather apron',220,'Earn 15% more experience.']];
const has=k=>!!R().tools[k];
const GUEST=['Asha','Kabir','Meera','Rohan','Priya','Arjun','Fatima','Vikram','Neha','Dev','Sofia','Marco','Yuki','Kenji','Amara','Liam','Chloé','Diego','Lucía','Omar','Ingrid','Tom','Zara','Hana','Mateo','Ravi','Leila','Sam','Nina','Jonas'];
const FACE=['🙂','😄','🧐','😎','🤠','👩‍💼','👨‍💼','🧔','👩‍🎨','👨‍🍳','👵','👴','👩‍🔬','🕵️','💃','🕺','🤵','👰'];
const MOOD=['just finished a long shift','is celebrating a new job','is on a first date','is waiting for an old friend','writes about bars for a magazine','is visiting from abroad','had a very long week','is watching the cricket','wants to try something classic','is a regular and knows the menu'];
const GLASSES=[...new Set(CK.map(c=>c.glass))],GARN=[...new Set(CK.map(c=>c.garnish))],METH=['Shake','Stir','Build','Blend','Muddle','Roll','Layer','Swizzle'],ICE=['None','Cubes','Crushed','Large cube'];
const ALLING=[...new Set(CK.flatMap(c=>c.ing.map(i=>i.n)))],MEAS=[2.5,5,7.5,10,15,20,22.5,25,30,40,45,50,60,75,90,100,120,150];
const four=(a,pool)=>shuf([a,...shuf([...new Set(pool.filter(x=>x!==a))]).slice(0,3)]);
const iceOk=(c,o)=>o==='None'?/^none/i.test(c.ice):low(c.ice).split(/ or /).some(x=>x.trim()===low(o));
/* The drink builder: used by shifts and by practice from the cocktail page */
function build(box,c,o,cb){box.classList.add('bxs');let timers=[],step=0,peek=0,t0=Date.now();const P={glass:'',ice:'',ing:[],method:'',tech:0,garnish:''};
 const T=(f,ms)=>{const id=setTimeout(f,ms);timers.push(id);return id};const stop=()=>{timers.forEach(clearTimeout);timers.forEach(clearInterval);timers=[]};
 const title=o.hide?'The guest\'s drink':c.name,STEPS=['Glass','Ice','Pour','Method','Garnish'];
 const head=()=>`<div class="bhead"><div><small>${o.practice?'Practice':esc(o.who||'Order')}</small><b>${esc(title)}</b></div><button class="chip" id="pk">📖 Recipe</button></div><div class="bsteps">${STEPS.map((s,i)=>`<span class="${i<step?'d':i===step?'on':''}">${s}</span>`).join('')}</div>${o.patience?'<div class="gbar"><i id="pt"></i></div>':''}`;
 const tin=()=>P.ing.length?`<div class="tin">${P.ing.map((x,i)=>`<button class="chip" data-x="${i}">${esc(x.n)}${x.ml?` ${x.ml} ml`:''} ✕</button>`).join('')}</div>`:'<p class="mut">Your tin is empty. Tap a bottle to pour.</p>';
 const pickRow=(lab,opts,cbk,txt)=>{draw(`<h3 class="sp">${lab}</h3>${txt?`<p class="mut">${txt}</p>`:''}<div class="bopts">${opts.map((x,i)=>`<button class="opt" data-i="${i}"><span>${esc(x)}</span></button>`).join('')}</div>`);box.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{sfx.tap();cbk(opts[b.dataset.i])})};
 let body='';const draw=h=>{body=h;box.innerHTML=head()+`<div class="bbody">${h}</div>`;const k=box.querySelector('#pk');k.onclick=showSpec;if(peek)k.classList.add('on');paintP()};
 const paintP=()=>{const e=box.querySelector('#pt');if(e&&o.patience){const left=Math.max(0,1-(Date.now()-t0)/1000/o.patience);e.style.width=left*100+'%';e.style.background=left>.5?'var(--ok)':left>.2?'var(--gold)':'#d2574f'}};
 if(o.patience){const id=setInterval(paintP,500);timers.push(id)}
 function showSpec(){const show=()=>{sheet(`<h3>${esc(c.name)}</h3>${WLspec.facts(c)}${WLspec.specRows(c)}<button class="btn">Back to the bar</button>`);Q('#sheet .btn').onclick=closeSheet;const k=box.querySelector('#pk');k&&k.classList.add('on')};
  if(peek||o.practice){peek=peek||2;show();return}if(o.freePeek){peek=2;o.onPeek&&o.onPeek();toast('Free look with your recipe cards');show();return}
  sheet(`<h3>Look at the recipe?</h3><p>Looking costs half of this guest's tip.</p><button class="btn" id="y">Show me</button><button class="btn alt" id="n">No, I know it</button>`);Q('#n').onclick=closeSheet;Q('#y').onclick=()=>{peek=1;show()}}
 const next=()=>{step++;run()};
 function run(){
  if(step===0)pickRow('Pick the glass',four(c.glass,GLASSES),v=>{P.glass=v;next()});
  else if(step===1)pickRow('Ice in the glass?',ICE,v=>{P.ice=v;next()},'Cubes or crushed ice in the glass, or none for drinks served "up" or hot.');
  else if(step===2)pour();
  else if(step===3)pickRow('How do you mix it?',four(c.method,METH),v=>{P.method=v;tech()});
  else if(step===4)pickRow('Garnish',four(c.garnish,GARN),v=>{P.garnish=v;finish()})}
 function pour(){const mine=c.ing.map(i=>i.n),near=CK.filter(x=>x.base===c.base&&x!==c).flatMap(x=>x.ing.map(i=>i.n)),fw=x=>low(x).split(/[ ']/)[0],clash=x=>mine.some(m=>fw(m)===fw(x)||low(m).includes(low(x))||low(x).includes(low(m))),dis=shuf([...new Set([...near,...shuf(ALLING)].filter(x=>!clash(x)))]).slice(0,Math.max(4,9-mine.length)),shelf=shuf([...mine,...dis]);
  draw(`<h3 class="sp">Pour the ingredients</h3><p class="mut">Tap each bottle the drink needs and choose how much. Tap an item in the tin to take it out.</p><div class="shelf">${shelf.map((x,i)=>`<button class="bottle" data-b="${i}"><i>🍾</i>${esc(x)}</button>`).join('')}</div><h3 class="sp">In the tin</h3><div id="tn">${tin()}</div><button class="btn" id="dn" ${P.ing.length?'':'disabled'}>Done pouring</button>`);
  const ref=()=>{Q('#tn').innerHTML=tin();Q('#dn').disabled=!P.ing.length;box.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{P.ing.splice(+b.dataset.x,1);ref()})};ref();
  box.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const n=shelf[b.dataset.b];if(P.ing.some(x=>x.n===n)){toast('That is already in the tin.');return}sfx.glug();const want=c.ing.find(i=>i.n===n);
   if(want&&!want.ml){P.ing.push({n,v:want.v});ref();toast(`${n}: ${want.amt}`);return}
   sheet(`<h3>${esc(n)}</h3><p class="mut">How much do you pour?</p><div class="chips">${MEAS.map(m=>`<button class="chip" data-m="${m}">${m} ml</button>`).join('')}<button class="chip" data-m="t">Top up</button><button class="chip" data-m="d">A dash</button></div>`);
   Q('#sheet').querySelectorAll('[data-m]').forEach(k=>k.onclick=()=>{const m=k.dataset.m;P.ing.push({n,ml:+m||0,v:m==='t'?'top':m==='d'?'dash':m});closeSheet();sfx.glug();ref()})});
  Q('#dn').onclick=()=>{sfx.tap();next()}}
 function tech(){const m=P.method;
  if(m==='Shake'){const need=has('tins')?14:18;let n=0,go=false;draw(`<h3 class="sp">Shake it hard</h3><p class="mut">Tap the tins as fast as you can for 4 seconds.</p><button class="shaker" id="sh">🥤 Tap to shake</button><div class="gbar"><i id="sm"></i></div>`);
   Q('#sh').onclick=()=>{if(!go){go=true;T(()=>{P.tech=Math.min(1,n/need);toast(P.tech>=1?'Perfect shake, ice cold':'A bit gentle');next()},4000)}n++;sfx.tap();Q('#sm').style.width=Math.min(100,n/need*100)+'%';Q('#sh').classList.toggle('jig')}}
  else if(m==='Stir'){const z=has('spoon')?[55,85]:[62,80];let v=0,id=null;draw(`<h3 class="sp">Stir until cold</h3><p class="mut">Hold to stir. Let go when the dilution needle is in the green zone. Too little is warm and strong; too much is watery.</p><div class="bmeter"><b style="left:${z[0]}%;width:${z[1]-z[0]}%"></b><i id="nd"></i></div><button class="shaker" id="st">🥄 Hold to stir</button>`);
   const b=Q('#st'),up=()=>{if(id==null)return;clearInterval(id);id=null;const mid=(z[0]+z[1])/2,d=Math.abs(v-mid),half=(z[1]-z[0])/2;P.tech=d<=half?1:Math.max(0,1-(d-half)/30);toast(P.tech>=1?'Silky and cold':v<z[0]?'Not cold enough':'A little watery');next()};
   b.onpointerdown=e=>{e.preventDefault();if(id!=null)return;id=setInterval(()=>{v=Math.min(100,v+1.6);Q('#nd').style.left=v+'%';if(v>=100)up()},50);timers.push(id)};b.onpointerup=up;b.onpointerleave=up}
  else{const say={Build:'Build it in the glass, one ingredient after another.',Blend:'Blend with ice until smooth.',Muddle:'Press the fruit and herbs gently to release their oils.',Roll:'Roll it gently between two tins so it chills without foaming.',Layer:'Pour each layer slowly over the back of a bar spoon.',Swizzle:'Spin the swizzle stick between your palms until the glass frosts.'}[m]||'Mix it.';
   draw(`<h3 class="sp">${esc(m)}</h3><p class="mut">${esc(say)}</p><button class="shaker" id="go">✨ ${esc(m)}</button>`);Q('#go').onclick=()=>{sfx.pop();P.tech=1;next()}}}
 function finish(){stop();const C=c.ing.map(i=>i.n),hit=P.ing.filter(x=>C.includes(x.n)).length,extra=P.ing.length-hit,tol=has('jigger')?5:o.strict?0.01:2.5;
  const ml=c.ing.filter(i=>i.ml);let meas=0;for(const i of ml){const p=P.ing.find(x=>x.n===i.n);if(!p)continue;const d=Math.abs((p.ml||0)-i.ml);meas+=d<=tol?1:d<=i.ml*.34?.5:0}
  const sc={glass:P.glass===c.glass?10:0,ice:iceOk(c,P.ice)?10:0,ing:Math.round(40*Math.max(0,(hit-.5*extra)/C.length)),meas:Math.round(15*(ml.length?meas/ml.length:hit/C.length)),method:P.method===c.method?15:0,tech:P.method===c.method?Math.round(5*P.tech):0,garnish:P.garnish===c.garnish?5:0};
  const secs=(Date.now()-t0)/1000,speed=o.patience?Math.max(0,Math.round(10*(1-secs/o.patience))):0;let total=Object.values(sc).reduce((a,b)=>a+b,0);const perfect=total===100;total+=speed;
  const face=total>=95?'🤩':total>=80?'😋':total>=60?'🙂':total>=40?'😕':'😖',line=total>=95?'Perfect. I will tell all my friends.':total>=80?'Lovely drink, thank you.':total>=60?'Not bad at all.':total>=40?'Hmm, this is not quite what I ordered.':'Is this the right drink?';
  const row=(ok,lab,mine,want)=>`<tr><td>${ok?'✅':'❌'} ${lab}</td><td>${esc(mine||'none')}${ok?'':`<br><small class="mut">should be ${esc(want)}</small>`}</td></tr>`;
  const missing=C.filter(n=>!P.ing.some(x=>x.n===n)),wrongI=P.ing.filter(x=>!C.includes(x.n)).map(x=>x.n);
  sfx[total>=60?'ok':'no']();
  box.innerHTML=`<div class="gin"><span class="gbig">${face}</span><h2>${total} points</h2><p>"${line}"</p>${perfect?'<p class="mut">A perfect drink.</p>':''}</div><table class="spec">${row(sc.glass,'Glass',P.glass,c.glass)}${row(sc.ice,'Ice',P.ice,c.ice)}${row(!missing.length&&!wrongI.length,'Ingredients',P.ing.map(x=>x.n).join(', '),(missing.length?'add '+missing.join(', '):'')+(wrongI.length?(missing.length?'; ':'')+'leave out '+wrongI.join(', '):''))}${row(sc.meas>=15,'Measures',sc.meas+' of 15',WLspec.spec(c))}${row(sc.method,'Method',P.method,c.method)}${row(sc.garnish,'Garnish',P.garnish,c.garnish)}${speed?`<tr><td>⏱️ Speed bonus</td><td>+${speed}</td></tr>`:''}</table><details class="why"><summary><b>The full recipe</b></summary>${WLspec.facts(c)}${WLspec.specRows(c)}<p class="mut">${esc(c.note)}</p></details>`;
  const s=R();s.made[c.id]=Math.max(s.made[c.id]||0,total);save();cb({score:total,peek,perfect})}
 run();return stop}
/* the career game */
function legend(box,end){box.classList.add('bxs');const s=R(),lv=lvOf(s.xp);let stopB=null,peekUsed=0;
 const hub=()=>{const L=lvOf(s.xp),next=LV[L+1],pct=next?Math.round((s.xp-LV[L])/(next-LV[L])*100):100;s.venue=Math.min(s.venue,L,VEN.length-1);
  box.innerHTML=`<div class="rpg"><div class="rcard"><span class="gbig">🧑‍🍳</span><div><small>Level ${L+1}</small><b>${TITLE[L]}</b><div class="gbar"><i style="width:${pct}%"></i></div><small class="mut">${next?`${next-s.xp} experience to ${TITLE[L+1]}`:'Top of the profession'}</small></div></div>
  <div class="facts"><div><small>Tips saved</small><b>💰 ${s.cash}</b></div><div><small>Reputation</small><b>⭐ ${s.rep}</b></div><div><small>Shifts worked</small><b>${s.shifts}</b></div><div><small>Perfect drinks</small><b>${s.perfect}</b></div></div>
  <h3 class="sp">Choose where to work</h3>${VEN.map((v,i)=>{const open=L>=v[3];return`<button class="les ${s.venue===i?'on':''}" data-v="${i}" ${open?'':'disabled'}><span>${open?v[2]:'🔒'}</span><div><b>${esc(v[0])}, ${esc(v[1])}</b><small>${open?esc(v[4]):`Opens at level ${v[3]+1}, ${TITLE[v[3]]}`}</small></div><span class="cnt">${s.venue===i?'✓':''}</span></button>`}).join('')}
  <button class="btn" id="sh" style="margin-top:16px">Start the shift at ${esc(VEN[s.venue][0])}</button><div class="two" style="margin-top:14px"><button class="btn alt" id="sp">🛒 Bar shop</button><button class="btn alt" id="bk">📖 Recipe book</button></div></div>`;
  box.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{s.venue=+b.dataset.v;save();sfx.tap();hub()});Q('#sh').onclick=()=>{sfx.pop();start()};Q('#sp').onclick=shop;Q('#bk').onclick=book};
 function shop(){box.innerHTML=`<div class="rpg"><h3 class="sp">Bar shop</h3><p class="mut">Spend your tips on better tools. You have 💰 ${s.cash}.</p>${TOOLS.map(t=>`<button class="les" data-t="${t[0]}" ${s.tools[t[0]]?'disabled':''}><span>${t[1]}</span><div><b>${esc(t[2])}</b><small>${esc(t[4])}</small></div><span class="cnt">${s.tools[t[0]]?'Owned':'💰 '+t[3]}</span></button>`).join('')}<button class="btn alt" id="bk" style="margin-top:16px">Back</button></div>`;
  Q('#bk').onclick=hub;box.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const t=TOOLS.find(x=>x[0]===b.dataset.t);if(s.cash<t[3]){sfx.no();toast(`You need ${t[3]-s.cash} more in tips.`);return}s.cash-=t[3];s.tools[t[0]]=1;save();sfx.coin();toast(`${t[2]} bought`);shop()})}
 function book(){const L=VEN.filter(v=>lvOf(s.xp)>=v[3]),list=CK.filter(c=>L.some(v=>v[5](c)));box.innerHTML=`<div class="rpg"><h3 class="sp">Recipe book</h3><p class="mut">The drinks your open bars serve. Your best score for each is on the right.</p>${list.map(c=>`<button class="les" data-c="${c.id}"><span>${CBASE[c.base][0]}</span><div><b>${esc(c.name)}</b><small>${esc(WLspec.spec(c))}</small></div><span class="cnt">${s.made[c.id]!=null?s.made[c.id]:'–'}</span></button>`).join('')}<button class="btn alt" id="bk" style="margin-top:16px">Back</button></div>`;
  Q('#bk').onclick=hub;box.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const c=WL.CBY[b.dataset.c];sheet(`<h3>${esc(c.name)}</h3>${WLspec.facts(c)}${WLspec.specRows(c)}<p class="mut">${esc(c.note)}</p><button class="btn">Close</button>`);Q('#sheet .btn').onclick=closeSheet})}
 function start(){const vi=s.venue,v=VEN[vi],pool=CK.filter(v[5]),N=vi===9?7:5,orders=shuf(pool).slice(0,N);let k=0,total=0,tips=0,xp=0,perf=0;
  const intro=()=>{if(s.seen>vi){guest();return}s.seen=vi+1;save();box.innerHTML=`<div class="gin"><span class="gbig">👩‍🦳</span><h2>${esc(v[0])}</h2><p>${esc(STORY[vi])}</p><button class="btn" id="ok">Open the bar</button></div>`;Q('#ok').onclick=guest};
  function guest(){const c=orders[k],name=rnd(GUEST),face=rnd(FACE),hide=vi>=4&&Math.random()<(vi===9?1:.35),clue=c.ing.filter(i=>!/syrup|juice|bitters|water|sugar/i.test(i.n)||c.ing.length<3).map(i=>i.n.toLowerCase()).slice(0,3).join(', ');
   box.innerHTML=`<div class="blg"><span class="gbig">${face}</span><small class="mut">Guest ${k+1} of ${N} at ${esc(v[0])}</small><h2>${esc(name)}</h2><p class="mut">${esc(name)} ${esc(rnd(MOOD))}.</p><div class="why"><b>${hide?'"Surprise me with a classic:"':'"Could I have a…"'}</b>${hide?`${esc(clue)}, ${esc(c.method.toLowerCase())}, in a ${esc(c.glass.toLowerCase())} glass.`:esc(c.name)+', please.'}</div><button class="btn" id="go">${hide?'Work out the drink':'Make it'}</button></div>`;
   Q('#go').onclick=()=>{sfx.tap();if(!hide)make(c,name,0);else{const opts=shuf([c,...shuf(pool.filter(x=>x!==c)).slice(0,3)]);box.innerHTML=`<div class="blg"><h3 class="sp">Which classic is ${esc(name)} asking for?</h3><p class="mut">${esc(clue)}, ${esc(c.method.toLowerCase())}, in a ${esc(c.glass.toLowerCase())} glass.</p><div class="bopts">${opts.map((x,i)=>`<button class="opt" data-i="${i}"><span>${esc(x.name)}</span></button>`).join('')}</div></div>`;
    box.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const p=opts[b.dataset.i];if(p===c){sfx.ok();toast('Right, a '+c.name);make(c,name,0)}else{sfx.no();toast(`No: ${name} wanted a ${c.name}`);make(c,name,15)}})}}}
  function make(c,name,pen){const pat=Math.round((vi===8||vi===9?70:90)*(has('music')?1.25:1));
   stopB=build(box,c,{who:name,patience:pat,strict:vi===8||vi===9,hide:false,freePeek:has('book')&&!peekUsed,onPeek:()=>{peekUsed=1}},r=>{stopB=null;const sc=Math.max(0,r.score-pen);let tip=Math.round(sc/10*(1+vi*.3)*(has('ice')?1.2:1));if(r.peek===1)tip=Math.round(tip/2);total+=sc;tips+=tip;xp+=Math.round(sc/4*(has('apron')?1.15:1));if(r.perfect)perf++;
    box.insertAdjacentHTML('beforeend',`<p class="gain"><span>+💰 ${tip} tip</span>${pen?`<span>−${pen} for the wrong guess</span>`:''}</p><button class="btn" id="nx">${k+1<N?'Next guest':'Close the bar'}</button>`);Q('#nx').onclick=()=>{k++;k<N?guest():close()}})}
  function close(){const L0=lvOf(s.xp),avg=Math.round(total/N);s.xp+=xp;s.cash+=tips;s.rep+=Math.max(0,Math.round((avg-50)/10));s.shifts++;s.perfect+=perf;s.best=Math.max(s.best,total);const L1=lvOf(s.xp);save();
   const up=L1>L0?`<div class="won"><span>🎉</span><div><small>Promoted</small><h3>${TITLE[L1]}</h3></div></div>${VEN.filter(x=>x[3]>L0&&x[3]<=L1).map(x=>`<div class="won"><span>${x[2]}</span><div><small>New bar open</small><h3>${esc(x[0])}, ${esc(x[1])}</h3></div></div>`).join('')}`:'';
   end(Math.round(total*5/N),`<b>Shift report, ${esc(v[0])}</b>${N} guests, average ${avg} points. Tips 💰 ${tips}, experience +${xp}${perf?`, ${perf} perfect drink${perf>1?'s':''}`:''}.${up?'<br>'+up:''}<br>Play again to go back to the bar and choose your next shift.`)}
  intro()}
 hub();return()=>{stopB&&stopB()}}
window.BAR={build,VEN};
window.GAMES.push({id:'legend',icon:'🧑‍🍳',name:'Bar Legend',desc:'Cocktail career, pub to world final',color:'#c8553d',how:'Work your way from bar back at a Bengaluru pub to the World Cocktail Final. Each guest orders a classic: pick the glass and ice, pour exact measures, shake or stir, and garnish. Tips buy better tools, experience opens new bars around the world.',stars:[250,375,460],run:legend});
})();
