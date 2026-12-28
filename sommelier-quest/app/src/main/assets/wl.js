'use strict';
/* World Drinks Library and Classic Cocktails screens. Needs wl_data*.js and wl_cocktails.js. */
(function(){
S.wl=S.wl||{seen:{},best:{}};
const SEC=[];
for(const block of window.WLRAW||[]){let cur=null;for(const line of block.split('\n')){const p=line.split('|');if(line[0]==='#'){cur={key:p[0].slice(1),icon:p[1],title:p[2],intro:p[3],items:[]};SEC.push(cur)}else if(cur&&p.length===5)cur.items.push({name:p[0],from:p[1],made:p[2],about:p[3],serve:p[4],sec:cur.key,id:cur.key+':'+cur.items.length})}}
const ITEMS=SEC.flatMap(s=>s.items),SBY=Object.fromEntries(SEC.map(s=>[s.key,s])),CK=window.CLASSICS||[],CBY=Object.fromEntries(CK.map(c=>[c.id,c]));
window.WL={SEC,ITEMS,SBY,CK,CBY};
const low=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const spec=c=>c.ing.map(i=>`${i.n} ${i.amt}`).join(', ');
const specRows=c=>`<table class="spec">${c.ing.map(i=>`<tr><td>${esc(i.n)}</td><td>${esc(i.amt)}</td></tr>`).join('')}</table>`;
const facts=c=>`<div class="facts"><div><small>Glass</small><b>${esc(c.glass)}</b></div><div><small>Ice</small><b>${esc(c.ice)}</b></div><div><small>Method</small><b>${esc(c.method)}</b></div><div><small>Garnish</small><b>${esc(c.garnish)}</b></div></div>`;
window.WLspec={spec,specRows,facts};
const seenN=k=>SBY[k].items.filter(x=>S.wl.seen[x.id]).length;
const W3=(a,pool)=>shuf([...new Set(pool.filter(x=>x&&x!==a))]).slice(0,3);
/* questions made from the library */
function libQs(items,n){const qs=[];for(const x of shuf(items).slice(0,n)){const same=SBY[x.sec].items,k=Math.random()*3|0;
 if(k===0&&W3(x.name,same.map(y=>y.name)).length===3)qs.push({q:`Which drink is this? "${x.about}"`,a:x.name,w:W3(x.name,same.map(y=>y.name)),why:`${x.name}: from ${x.from}, made from ${x.made.toLowerCase()}.`,t:'World drinks'});
 else if(k===1&&W3(x.from,ITEMS.map(y=>y.from)).length===3)qs.push({q:`Where does ${x.name} come from?`,a:x.from,w:W3(x.from,same.map(y=>y.from).concat(ITEMS.map(y=>y.from))),why:x.about,t:'World drinks'});
 else qs.push({q:`What is ${x.name} made from?`,a:x.made,w:W3(x.made,same.map(y=>y.made).concat(ITEMS.map(y=>y.made))),why:x.about,t:'World drinks'})}
 return qs.filter(q=>q.w.length===3)}
function ckQs(list,n){const G=[...new Set(CK.map(c=>c.glass))],M=['Shake','Stir','Build','Blend','Muddle','Roll','Layer','Swizzle'],ING=[...new Set(CK.flatMap(c=>c.ing.map(i=>i.n)))],qs=[];
 for(const c of shuf(list).slice(0,n)){const k=Math.random()*5|0,why=`${c.name}: ${spec(c)}. ${c.method}, ${c.glass.toLowerCase()} glass, ice: ${c.ice.toLowerCase()}, garnish: ${c.garnish.toLowerCase()}.`,base={why,t:'Classic cocktails'};
  if(k===0)qs.push({...base,q:`Which glass is a ${c.name} served in?`,a:c.glass,w:W3(c.glass,G)});
  else if(k===1)qs.push({...base,q:`How is a ${c.name} made?`,a:c.method,w:W3(c.method,M)});
  else if(k===2){const mine=new Set(c.ing.map(i=>i.n)),a=rnd(c.ing).n;qs.push({...base,q:`Which of these goes into a ${c.name}?`,a,w:W3(a,ING.filter(x=>!mine.has(x)))})}
  else if(k===3&&c.ing[0].ml){const a=c.ing[0].ml+' ml',opts=['10','15','20','22.5','25','30','40','45','50','60','75','90'].map(v=>v+' ml');qs.push({...base,q:`How much ${c.ing[0].n.toLowerCase()} goes into a ${c.name}?`,a,w:W3(a,opts)})}
  else qs.push({...base,q:`Which cocktail is this? ${spec(c)}.`,a:c.name,w:W3(c.name,CK.filter(x=>x.fam===c.fam||x.base===c.base).map(x=>x.name).concat(CK.map(x=>x.name)))})}
 return qs.filter(q=>q.w.length===3)}
const rnd=a=>a[Math.random()*a.length|0];
window.WLq={libQs,ckQs};
function result(key,r,n,again){const p=Math.round(r/n*100),ok=p>=70;S.wl.best[key]=Math.max(S.wl.best[key]||0,p);save();const gain=reward(r*5,ok?8:2);ok?(sfx.win(),confetti()):sfx.no();
 view.innerHTML=`<div class="score">${glass(p,'#d2574f')}<h2>${ok?'Well done':'Keep going'}</h2><p>${r} of ${n}, ${p}%</p>${gain}</div><button class="btn" id="a">Another round</button><button class="btn alt" id="b">Back</button>`;view.scrollTop=0;$('#a').onclick=again;$('#b').onclick=()=>pop()}
Object.assign(SCREENS,{
wlib(){setC('#2f8f83');const nS=Object.keys(S.wl.seen).length;
 view.innerHTML=`<section class="hero"><h2>World drinks</h2><p class="mut">${ITEMS.length} drinks from every corner of the world and ${CK.length} classic cocktails. You have opened ${nS}.</p></section>
 <input id="wq" class="wsearch" type="search" placeholder="Search any drink or cocktail" aria-label="Search drinks">
 <div id="wres"></div>
 <div id="wmain"><button class="daily" id="ck" style="--g:#d2574f"><span class="gi">🍸</span><div><small>${CK.length} specs with glass, ice, method and garnish</small><b>Classic cocktails</b></div><i>›</i></button>
 <div class="two"><button class="btn alt" id="g1">🍸 Bar Legend</button><button class="btn alt" id="g2">⚗️ Craft House</button></div>
 <h3 class="sp">Sections</h3>${SEC.map(s=>`<button class="les" data-s="${s.key}"><span>${s.icon}</span><div><b>${esc(s.title)}</b><small>${s.items.length} drinks, ${seenN(s.key)} opened${S.wl.best[s.key]!=null?`, quiz best ${S.wl.best[s.key]}%`:''}</small></div><span class="cnt">›</span></button>`).join('')}
 <button class="btn" id="qz" style="margin-top:18px">Quiz me on all the world's drinks</button></div>`;
 $('#ck').onclick=()=>{sfx.tap();go('wcocks',[],'Classic cocktails')};$('#qz').onclick=()=>go('wquiz',['all'],'World drinks quiz');
 $('#g1').onclick=()=>openGame('legend');$('#g2').onclick=()=>openGame('craft');
 view.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{sfx.tap();go('wsec',[b.dataset.s],SBY[b.dataset.s].title)});
 const q=$('#wq'),res=$('#wres'),main=$('#wmain');q.oninput=()=>{const t=low(q.value.trim());if(t.length<2){res.innerHTML='';main.hidden=false;return}main.hidden=true;
  const a=ITEMS.filter(x=>low(x.name+' '+x.from+' '+x.made).includes(t)).slice(0,40),b=CK.filter(c=>low(c.name+' '+spec(c)).includes(t)).slice(0,40);
  res.innerHTML=(a.length||b.length)?[...b.map(c=>`<button class="les" data-c="${c.id}"><span>🍸</span><div><b>${esc(c.name)}</b><small>Cocktail, ${esc(c.fam.toLowerCase())}</small></div></button>`),...a.map(x=>`<button class="les" data-e="${x.id}"><span>${SBY[x.sec].icon}</span><div><b>${esc(x.name)}</b><small>${esc(x.from)}</small></div></button>`)].join(''):'<p class="mut">Nothing found. Try another word, such as a country or an ingredient.</p>';
  res.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>go('wcock',[b.dataset.c],CBY[b.dataset.c].name));res.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{const x=ITEMS.find(y=>y.id===b.dataset.e);go('went',[x.id],x.name)})}},
wsec(k){setC('#2f8f83');const s=SBY[k];view.innerHTML=`<section class="hero"><h2>${s.icon} ${esc(s.title)}</h2><p class="mut">${esc(s.intro)}</p></section><button class="btn" id="qz">Quiz on this section</button>${s.items.map(x=>`<button class="les" data-e="${x.id}"><span>${S.wl.seen[x.id]?'✓':'•'}</span><div><b>${esc(x.name)}</b><small>${esc(x.from)}</small></div></button>`).join('')}`;
 $('#qz').onclick=()=>go('wquiz',[k],s.title+' quiz');view.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{sfx.tap();const x=ITEMS.find(y=>y.id===b.dataset.e);go('went',[x.id],x.name)})},
went(id){setC('#2f8f83');const x=ITEMS.find(y=>y.id===id),s=SBY[x.sec],i=s.items.indexOf(x),seen=new Set;if(!S.wl.seen[id]){S.wl.seen[id]=1;save();if(Object.keys(S.wl.seen).length%10===0)reward(10,1)}
 const rel=CK.filter(c=>c.ing.some(g=>low(g.n).includes(low(x.name.split(/[ (]/)[0]))&&x.name.length>3)).slice(0,6);
 view.innerHTML=`<section class="hero"><small class="mut">${s.icon} ${esc(s.title)}</small><h2>${esc(x.name)}</h2></section><div class="facts"><div><small>Where from</small><b>${esc(x.from)}</b></div><div><small>Made from</small><b>${esc(x.made)}</b></div></div><div class="why"><b>About it</b>${rich(x.about,seen)}</div><div class="why"><b>How to serve it</b>${rich(x.serve,seen)}</div>${rel.length?`<h3 class="sp">Cocktails that use it</h3><div class="chips">${rel.map(c=>`<button class="chip" data-c="${c.id}">${esc(c.name)}</button>`).join('')}</div>`:''}<div class="two" style="margin-top:16px"><button class="btn alt" id="pv" ${i?'':'disabled'}>‹ Previous</button><button class="btn alt" id="nx" ${i<s.items.length-1?'':'disabled'}>Next ›</button></div>`;
 view.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>go('wcock',[b.dataset.c],CBY[b.dataset.c].name));$('#pv').onclick=()=>go('went',[s.items[i-1].id],s.items[i-1].name,1);$('#nx').onclick=()=>go('went',[s.items[i+1].id],s.items[i+1].name,1)},
wcocks(base,fam){setC('#d2574f');const FAM=[...new Set(CK.map(c=>c.fam))];const list=CK.filter(c=>(!base||c.base===base)&&(!fam||c.fam===fam));
 view.innerHTML=`<section class="hero"><h2>Classic cocktails</h2><p class="mut">${CK.length} classics, from the 1800s to today. Pick a spirit or a family. Measures are in millilitres.</p></section><button class="btn" id="qz">Quiz me on these cocktails</button>
 <div class="gline"><span>Base</span><div class="chips"><button class="chip ${!base?'on':''}" data-b="">All</button>${Object.entries(CBASE).map(([k,v])=>`<button class="chip ${base===k?'on':''}" data-b="${k}">${v[0]} ${esc(v[1])}</button>`).join('')}</div></div>
 <div class="gline"><span>Family</span><div class="chips"><button class="chip ${!fam?'on':''}" data-f="">All</button>${FAM.map(f=>`<button class="chip ${fam===f?'on':''}" data-f="${esc(f)}">${esc(f)}</button>`).join('')}</div></div>
 <p class="mut">${list.length} cocktails</p>${list.map(c=>`<button class="les" data-c="${c.id}"><span>${CBASE[c.base][0]}</span><div><b>${esc(c.name)}</b><small>${esc(c.fam)}, ${esc(c.method.toLowerCase())}, ${esc(c.glass.toLowerCase())}</small></div><span class="cnt">${S.wl.seen['c:'+c.id]?'✓':'›'}</span></button>`).join('')}`;
 view.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>go('wcocks',[b.dataset.b,fam],'Classic cocktails',1));view.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>go('wcocks',[base,b.dataset.f],'Classic cocktails',1));
 view.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{sfx.tap();go('wcock',[b.dataset.c],CBY[b.dataset.c].name)});$('#qz').onclick=()=>go('wquiz',['ck:'+(base||'')+':'+(fam||'')],'Cocktail quiz')},
wcock(id){setC('#d2574f');const c=CBY[id],seen=new Set;if(!S.wl.seen['c:'+id]){S.wl.seen['c:'+id]=1;save()}const i=CK.indexOf(c);
 view.innerHTML=`<section class="hero"><small class="mut">${CBASE[c.base][0]} ${esc(c.fam)}</small><h2>${esc(c.name)}</h2></section>${facts(c)}<h3 class="sp">Recipe</h3>${specRows(c)}<div class="why"><b>The story</b>${rich(c.note,seen)}</div><button class="btn" id="mk">Practise making it</button><div class="two" style="margin-top:14px"><button class="btn alt" id="pv" ${i?'':'disabled'}>‹ Previous</button><button class="btn alt" id="nx" ${i<CK.length-1?'':'disabled'}>Next ›</button></div><p class="mut" style="margin-top:16px">Please drink responsibly. Never serve alcohol to anyone under the legal age.</p>`;
 $('#mk').onclick=()=>go('wpractice',[id],'Practise: '+c.name);$('#pv').onclick=()=>go('wcock',[CK[i-1].id],CK[i-1].name,1);$('#nx').onclick=()=>go('wcock',[CK[i+1].id],CK[i+1].name,1)},
wpractice(id){setC('#d2574f');const c=CBY[id];if(!window.BAR){view.innerHTML='<p>Bar Legend is not loaded.</p>';return}view.className='play';view.innerHTML='<div id="gbox"></div>';
 cleanup=BAR.build($('#gbox'),c,{practice:1},r=>{const b=$('#gbox');b.insertAdjacentHTML('beforeend','<button class="btn" id="ag" style="margin-top:14px">Make it again</button><button class="btn alt" id="bk">Back to the recipe</button>');$('#ag').onclick=()=>paint();$('#bk').onclick=()=>pop()})},
wquiz(k){setC(/^ck/.test(k)?'#d2574f':'#2f8f83');let qs;if(/^ck/.test(k)){const [,b,f]=k.split(':');qs=ckQs(CK.filter(c=>(!b||c.base===b)&&(!f||c.fam===f)),10)}else qs=libQs(k==='all'?ITEMS:SBY[k].items,10);
 if(qs.length<3){view.innerHTML='<p class="mut">Not enough drinks here for a quiz. Pick a wider group.</p>';return}
 quiz({qs,done:(r,n,log)=>{result(k,r,n,()=>paint());view.insertAdjacentHTML('beforeend',review(log))}})}
});
/* menu and home */
const mi=MENU.findIndex(m=>m[0]==='*'&&m[1]==='Exam practice');if(mi>=0)MENU.splice(mi,0,['*','World drinks'],['wlib','🌍','World drinks library'],['wcocks','🍸','Classic cocktails']);
const H=SCREENS.home;SCREENS.home=function(){H.apply(this,arguments);const b=document.createElement('button');b.className='daily wl';b.style.setProperty('--g','#2f8f83');b.innerHTML=`<span class="gi">🌍</span><div><small>${ITEMS.length} drinks and ${CK.length} classic cocktails</small><b>World drinks library</b></div><i>›</i>`;b.onclick=()=>go('wlib',[],'World drinks');const d=view.querySelector('.daily.certs')||$('#dy');d?d.after(b):view.prepend(b)};
})();
