'use strict';
/* Certificate courses and exam simulators: WSET Levels 1-4, Court of Master Sommeliers levels and
   other programmes. Loaded after app.js and certs.js. Original practice material: these are not
   real exam papers and the app is not linked to, or approved by, any of these bodies. */
(function(){
const C=window.CERTS||[],CBY={};C.forEach(c=>CBY[c.id]=c);
S.cert=S.cert||{};
const stat=id=>S.cert[id]=S.cert[id]||{best:{},tries:[],read:{}};
const bestOf=(id,p)=>stat(id).best[p];
const mmss=s=>`${s/60|0}:${String(s%60).padStart(2,'0')}`;
const pct=(a,b)=>b?Math.round(a/b*100):0;
const NOTE='<p class="mut sm">Practice only. Sommelier Quest is not linked to, or approved by, WSET, the Court of Master Sommeliers, the Society of Wine Educators, the Wine Scholar Guild or the Institute of Masters of Wine. Formats follow what these bodies publish; always check the latest rules with your course provider.</p>';

/* ---------- question pools ---------- */
const lessonQs=ids=>ids.flatMap(id=>LES[id]?Qall(LES[id]):[]);
/* each question is tagged cert:area for every certificate it suits, e.g. "wset1:grow wset2:factors" */
const CQX=(window.CQ||[]).map(q=>({tags:Object.fromEntries(q[0].split(' ').map(t=>t.split(':'))),q:q[1],a:q[2],w:q.slice(3,6),why:q[6]||''}));
const cq=(cert,area)=>CQX.filter(x=>x.tags[cert.id]&&(!area||x.tags[cert.id]===area)).map(x=>({q:x.q,a:x.a,w:x.w,why:x.why,t:cert.short+': '+(cert.areaName?.[x.tags[cert.id]]||x.tags[cert.id]),area:x.tags[cert.id]}));
/* questions made from the appellation table */
const AP=(window.APPS||[]).map(r=>({n:r[0],c:r[1],r:r[2],g:r[3].split('/'),s:r[4],t:r[5],x:r[6]||''}));
const STYLE={red:'Red wine',white:'White wine',rose:'Rosé wine',spark:'Sparkling wine',sweet:'Sweet wine',fort:'Fortified wine'};
function gen(kind,maxT,minT,n,ctry){const out=[],pool=AP.filter(a=>a.t<=maxT&&a.t>=(minT||1)&&(!ctry||[].concat(ctry).some(x=>a.c===x||a.r===x))),DP=AP.filter(a=>a.t<=Math.max(2,maxT));if(!pool.length)return out;
 const pickW=(arr,ans,k=3)=>shuf([...new Set(arr.filter(x=>x&&x!==ans))]).slice(0,k);
 for(const a of shuf(pool)){if(out.length>=n)break;
  if(kind==='grape'){if(a.x.includes('g'))continue;const same=DP.filter(b=>b.s===a.s&&!a.g.includes(b.g[0])).map(b=>b.g[0]),w=pickW(same,a.g[0]);if(w.length<3)continue;out.push({q:`What is the main grape of ${a.n}?`,a:a.g[0],w,why:`${a.n} (${a.r}, ${a.c}) is mainly ${a.g.join(' with ')}.`,t:'Grapes and places',area:'gen'})}
  else if(kind==='country'){const w=pickW(DP.map(b=>b.c),a.c);if(w.length<3)continue;out.push({q:`${a.n} is a wine region of which country?`,a:a.c,w,why:`${a.n} is in ${a.r}, ${a.c}.`,t:'Grapes and places',area:'gen'})}
  else if(kind==='region'){if(a.x.includes('r')||a.r===a.n||a.r===a.c)continue;const w=pickW(AP.filter(b=>b.c===a.c).map(b=>b.r),a.r);if(w.length<3)continue;out.push({q:`In which part of ${a.c} is ${a.n}?`,a:a.r,w,why:`${a.n} is in ${a.r}.`,t:'Grapes and places',area:'gen'})}
  else if(kind==='style'){if(a.x.includes('s'))continue;const w=pickW(Object.values(STYLE),STYLE[a.s]);out.push({q:`${a.n} is best known for which style?`,a:STYLE[a.s],w,why:`${a.n}: mainly ${STYLE[a.s].toLowerCase()} from ${a.g.join(', ')}.`,t:'Grapes and places',area:'gen'})}}
 return out}
const genMix=(maxT,minT,n,c)=>[...gen('grape',maxT,minT,Math.ceil(n*.4),c),...(c?[]:gen('country',maxT,minT,Math.ceil(n*.2))),...gen('region',maxT,minT,Math.ceil(n*(c?.4:.25)),c),...gen('style',maxT,minT,Math.ceil(n*.15),c)];
/* business maths for sommeliers, new numbers every time */
const rnd=(a,b,s=1)=>Math.round((a+Math.random()*(b-a))/s)*s;
function maths(n,cur='$'){const out=[];const near=(v,f)=>shuf([...new Set([v,...[1.25,.8,1.5,.67,2].map(k=>f(v*k))])].filter(x=>x!==v)).slice(0,3);
 for(let i=0;i<n;i++){const k=i%6;
  if(k===0){const cost=rnd(12,60),p=[20,25,30][rnd(0,2)],price=Math.round(cost/(p/100));out.push({q:`A bottle costs ${cur}${cost}. What menu price gives a ${p}% beverage cost?`,a:cur+price,w:near(price,v=>Math.round(v)).map(v=>cur+v),why:`Price = cost ÷ cost percentage = ${cost} ÷ ${p/100} = ${price}.`,t:'Business maths',area:'math'})}
  else if(k===1){const ml=[125,150,175][rnd(0,2)],btl=[750,1500][rnd(0,1)],pours=Math.floor(btl/ml);out.push({q:`How many full ${ml} ml pours are in a ${btl} ml bottle?`,a:String(pours),w:[pours-1,pours+1,pours+2].map(String),why:`${btl} ÷ ${ml} = ${(btl/ml).toFixed(2)}, so ${pours} full pours.`,t:'Business maths',area:'math'})}
  else if(k===2){const cost=rnd(16,48,2),gl=rnd(9,22),c=Math.round(cost/5/gl*100);out.push({q:`A bottle costs ${cur}${cost} and you sell five glasses from it at ${cur}${gl} each. What is the cost percentage per glass?`,a:c+'%',w:near(c,v=>Math.round(v)).map(v=>v+'%'),why:`Cost per glass = ${cost} ÷ 5 = ${(cost/5).toFixed(2)}. ${(cost/5).toFixed(2)} ÷ ${gl} = ${c}%.`,t:'Business maths',area:'math'})}
  else if(k===3){const op=rnd(8,30,1)*1000,pu=rnd(5,20)*1000,cl=rnd(6,25)*1000,cogs=op+pu-cl;if(cogs<=0){i--;continue}out.push({q:`Opening stock ${cur}${op.toLocaleString('en-US')}, purchases ${cur}${pu.toLocaleString('en-US')}, closing stock ${cur}${cl.toLocaleString('en-US')}. What is the cost of goods sold?`,a:cur+cogs.toLocaleString('en-US'),w:[op+pu+cl,op-pu+cl,pu+cl-op].filter(v=>v>0&&v!==cogs).slice(0,3).map(v=>cur+v.toLocaleString('en-US')).concat([cur+(cogs+1000).toLocaleString('en-US')]).slice(0,3),why:'COGS = opening stock + purchases − closing stock.',t:'Business maths',area:'math'})}
  else if(k===4){const cogs=rnd(6,20)*1000,sales=rnd(25,60)*1000,c=Math.round(cogs/sales*100);out.push({q:`The wine cost of goods sold is ${cur}${cogs.toLocaleString('en-US')} and wine sales are ${cur}${sales.toLocaleString('en-US')}. What is the cost percentage?`,a:c+'%',w:near(c,v=>Math.round(v)).map(v=>v+'%'),why:`${cogs} ÷ ${sales} = ${c}%.`,t:'Business maths',area:'math'})}
  else {const cases=rnd(2,9),per=[6,12][rnd(0,1)],price=rnd(10,40),tot=cases*per*price;out.push({q:`You buy ${cases} cases of ${per} bottles at ${cur}${price} a bottle. What is the total cost?`,a:cur+tot.toLocaleString('en-US'),w:near(tot,v=>Math.round(v)).map(v=>cur+v.toLocaleString('en-US')),why:`${cases} × ${per} × ${price} = ${tot}.`,t:'Business maths',area:'math'})}}
 return out}
function pool(cert,area){const A=cert.areas[area]||{};let a=[...cq(cert,area),...lessonQs(A.les||[]).map(q=>({...q,area}))];
 if(A.gen)a.push(...genMix(A.gen[0],A.gen[1],A.gen[2]||40,A.gen[3]).map(q=>({...q,area})));
 if(A.math)a.push(...maths(A.math,cert.cur||'$').map(q=>({...q,area})));
 const seen=new Set;return a.filter(q=>{const k=q.q;if(seen.has(k)||!q.w||q.w.length<3)return false;seen.add(k);return true})}
function paperQs(cert,paper){let qs=[];for(const [area,n] of paper.mix)qs.push(...pick(pool(cert,area),n).map(q=>({...q,area})));
 const want=paper.n;if(qs.length<want){const rest=Object.keys(cert.areas).flatMap(a=>pool(cert,a)).filter(q=>!qs.some(x=>x.q===q.q));qs.push(...pick(rest,want-qs.length))}
 return shuf(qs).slice(0,want)}
window.CERTPOOL=(id,area)=>pool(CBY[id],area);window.CERTPAPER=(id,p)=>paperQs(CBY[id],CBY[id].papers.find(x=>x.id===p));

/* ---------- grading ---------- */
function grade(cert,p){const g=(cert.grades||[]).find(g=>p>=g[0]);return g?g[1]:p>=cert.pass?'Pass':'Not yet'}
function record(cert,paperId,p,extra){const s=stat(cert.id);s.best[paperId]=Math.max(s.best[paperId]||0,p);s.tries.push([paperId,p,Date.now()]);s.tries=s.tries.slice(-60);S.ex.push(['cert:'+cert.id+':'+paperId,p,Date.now()]);S.ex=S.ex.slice(-200);mark();save()}
function result(cert,paper,got,max,body){const p=pct(got,max),ok=p>=paper.pass;record(cert,paper.id,p);const gain=reward(Math.round(got*(paper.kind==='mcq'?6:4))+(ok?40:0),ok?15:3);ok?(sfx.win(),confetti()):sfx.no();
 view.innerHTML=`<div class="score">${glass(p,cert.color||'#b3264a')}<h2>${ok?grade(cert,p):'Not yet'}</h2><p>${Math.round(got*10)/10} of ${max} marks, ${p}%</p><p class="mut">${esc(paper.name)}: the pass mark is ${paper.pass}%.${paper.passNote?' '+esc(paper.passNote):''}</p>${gain}</div>${body||''}<div class="two sp"><button class="btn alt" id="bk">Back to ${esc(cert.short)}</button><button class="btn" id="ag">Sit it again</button></div>`;view.scrollTop=0;
 $('#bk').onclick=()=>{guard=null;pop()};$('#ag').onclick=()=>paint()}
const byArea=(cert,log)=>{const m={};log.forEach(x=>{const a=x.q.area||'other',k=m[a]=m[a]||[0,0];k[1]++;if(x.ok)k[0]++});const rows=Object.entries(m);if(rows.length<2)return'';
 return `<h3 class="sp">By syllabus area</h3>${rows.map(([a,[r,n]])=>{const p=pct(r,n);return `<div class="br1"><div><span>${esc(cert.areaName?.[a]||a)}</span><b>${r}/${n}</b></div><i style="background:var(--card2)"><u style="left:0;width:${p}%;background:${p<55?'var(--no)':p<70?'var(--gold)':'var(--ok)'}"></u></i></div>`}).join('')}`};
const wrongList=log=>{const w=log.filter(x=>!x.ok);return w.length?`<h3 class="sp">Check these ${w.length}</h3>${w.map(x=>`<details class="qa"><summary>${esc(x.q.q)}</summary><p>You said: ${esc(x.v||'no answer')}<br><strong>Answer: ${esc(x.q.a)}</strong>${x.q.why?`<br><span class="mut">${esc(x.q.why)}</span>`:''}</p></details>`).join('')}`:'<p class="mut sp">Every answer was right.</p>'};

/* ---------- timer shared by every paper ---------- */
function clock(sec,onEnd){const end=Date.now()+sec*1000;const tick=()=>{const s=Math.max(0,Math.round((end-Date.now())/1000));const e=$('#ck');if(e){e.textContent=mmss(s);e.classList.toggle('low',s<300)}if(!s){stopT();onEnd()}};tick();timer=setInterval(tick,1000);return()=>Math.max(0,Math.round((end-Date.now())/1000))}

/* ---------- multiple choice under exam conditions ---------- */
function runMCQ(cert,paper,qs,then){qs=qs||paperQs(cert,paper);if(!qs.length){view.innerHTML='<p class="mut">No questions are ready for this paper yet.</p>';return}
 const ans=qs.map(()=>null),flag=qs.map(()=>false),ops=qs.map(q=>shuf([q.a,...q.w.slice(0,3)]));let i=0,done=false;guard=true;
 const show=()=>{const q=qs[i];view.innerHTML=`<div class="clock"><span>${esc(paper.name)}: ${i+1} of ${qs.length}</span><b id="ck"></b></div><div class="prog"><i style="width:${ans.filter(x=>x!=null).length/qs.length*100}%"></i></div><div class="qq">${esc(q.q)}</div><div id="ops">${ops[i].map((x,j)=>`<button class="opt ${ans[i]===x?'pick':''}" data-j="${j}"><em>${'ABCD'[j]}</em><span>${esc(x)}</span></button>`).join('')}</div>
  <div class="two sp"><button class="btn alt" id="pv" ${i?'':'disabled'}>Previous</button><button class="btn" id="nx">${i<qs.length-1?'Next':'Review and hand in'}</button></div><div class="two"><button class="btn alt" id="fl">${flag[i]?'Remove flag':'Flag to come back'}</button><button class="btn alt" id="gr">All questions</button></div>`;view.scrollTop=0;tickNow();
  $('#ops').onclick=e=>{const b=e.target.closest('.opt');if(!b)return;sfx.tap();ans[i]=ops[i][b.dataset.j];show()};
  $('#pv').onclick=()=>{i--;show()};$('#nx').onclick=()=>{if(i<qs.length-1){i++;show()}else grid()};$('#fl').onclick=()=>{flag[i]=!flag[i];show()};$('#gr').onclick=grid};
 const grid=()=>{const left=ans.filter(x=>x==null).length;view.innerHTML=`<div class="clock"><span>${ans.length-left} of ${qs.length} answered</span><b id="ck"></b></div><p class="mut">Tap a number to go to that question. Flagged ones show a dot. Wrong answers lose no marks, so answer every question.</p><div class="qgrid">${qs.map((_,j)=>`<button class="${ans[j]!=null?'done':''} ${flag[j]?'flag':''}" data-j="${j}">${j+1}</button>`).join('')}</div><button class="btn sp" id="hand">${left?`Hand in with ${left} unanswered`:'Hand in my paper'}</button>`;tickNow();
  view.querySelector('.qgrid').onclick=e=>{const b=e.target.closest('[data-j]');if(b){i=+b.dataset.j;show()}};$('#hand').onclick=()=>{if(left){sheet(`<h3>Hand in now?</h3><p>${left} question${left>1?'s are':' is'} still blank.</p><button class="btn" id="go2">Hand in</button><button class="btn alt" id="st2">Keep working</button>`);$('#go2').onclick=()=>{closeSheet();end()};$('#st2').onclick=closeSheet}else end()}};
 let tickNow=()=>{};const left=clock(paper.min*60,()=>{toast('Time is up. Your paper has been handed in.');end()});tickNow=()=>{const e=$('#ck');if(e)e.textContent=mmss(left())};
 const end=()=>{if(done)return;done=true;stopT();guard=null;const log=qs.map((q,j)=>{const ok=ans[j]===q.a;track(q.t,ok);S.qs[qk(q)]=ok?1:0;ansLog(q,ans[j],ok);return{q,v:ans[j],ok}});const r=log.filter(x=>x.ok).length;
  if(then)return then(r,qs.length,log);result(cert,paper,r,qs.length,byArea(cert,log)+wrongList(log))};show()}

/* ---------- short written answers, essays and oral questions: write, then mark against the points ---------- */
const words=s=>(s.trim().match(/\S+/g)||[]).length;
const hits=(txt,keys)=>{const t=WINE.norm(txt);return keys.map(k=>k.split('|').some(alt=>t.includes(WINE.norm(alt).trim())))};
function runWritten(cert,paper,items,then){if(!items.length){view.innerHTML='<p class="mut">No questions are ready for this paper yet.</p>';return}
 const txt=items.map(()=>''),pts=items.map(it=>it.parts.map(p=>p[2].map(()=>false)));let i=0,done=false;guard=true;
 const show=()=>{const it=items[i];view.innerHTML=`<div class="clock"><span>${esc(paper.name)}: question ${i+1} of ${items.length}</span><b id="ck"></b></div><div class="card"><p style="margin:0"><b>${esc(it.q)}</b></p></div>${it.parts.map((p,j)=>`<label for="t${j}">${esc(p[0])} <span class="mut">(${p[1]} mark${p[1]>1?'s':''})</span></label><textarea id="t${j}" rows="${Math.min(12,3+p[1])}" placeholder="Write your answer">${esc((txt[i]||[])[j]||'')}</textarea>`).join('')}<p class="mut sm" id="wc"></p><div class="two sp"><button class="btn alt" id="pv" ${i?'':'disabled'}>Previous</button><button class="btn" id="nx">${i<items.length-1?'Next question':'Hand in and mark'}</button></div>`;view.scrollTop=0;tickNow();
  const keep=()=>{txt[i]=[...view.querySelectorAll('textarea')].map(t=>t.value);$('#wc').textContent=words(txt[i].join(' '))+' words'};view.querySelectorAll('textarea').forEach(t=>t.oninput=keep);keep();
  $('#pv').onclick=()=>{keep();i--;show()};$('#nx').onclick=()=>{keep();if(i<items.length-1){i++;show()}else{sheet(`<h3>Hand in and mark?</h3><p>Next you mark your own answers against the marking points.</p><button class="btn" id="go2">Mark my paper</button><button class="btn alt" id="st2">Keep writing</button>`);$('#go2').onclick=()=>{closeSheet();end()};$('#st2').onclick=closeSheet}}};
 let tickNow=()=>{};if(paper.min){const left=clock(paper.min*60,()=>{toast('Time is up. Now mark your answers.');end()});tickNow=()=>{const e=$('#ck');if(e)e.textContent=mmss(left())}}else tickNow=()=>{const e=$('#ck');if(e)e.textContent='Untimed'};
 const end=()=>{if(done)return;done=true;stopT();items.forEach((it,a)=>it.parts.forEach((p,b)=>{const h=hits(((txt[a]||[])[b])||'',p[2]);pts[a][b]=h}));mark_(0)};
 const mark_=a=>{const it=items[a];view.innerHTML=`<div class="clock"><span>Marking ${a+1} of ${items.length}</span><b></b></div><div class="card"><p style="margin:0"><b>${esc(it.q)}</b></p></div>${it.parts.map((p,b)=>`<h3 class="sp">${esc(p[0])} <span class="mut">(${p[1]})</span></h3><div class="card mine"><p class="mut sm" style="margin:0 0 6px">Your answer</p><p style="margin:0;white-space:pre-wrap">${esc(((txt[a]||[])[b])||'(blank)')}</p></div><p class="mut sm">Tick each point you made clearly. Points the app found in your words are already ticked; check them.</p>${p[2].map((k,c)=>`<label class="tick"><input type="checkbox" data-b="${b}" data-c="${c}" ${pts[a][b][c]?'checked':''}> <span>${esc(k.split('|')[0])}${(it.why&&it.why[b]&&it.why[b][c])?` <span class="mut">${esc(it.why[b][c])}</span>`:''}</span></label>`).join('')}<p class="mut sm" id="m${b}"></p>`).join('')}${it.model?`<details class="qa"><summary>Show a model answer</summary><p>${esc(it.model)}</p></details>`:''}<div class="two sp"><button class="btn alt" id="pv" ${a?'':'disabled'}>Previous</button><button class="btn" id="nx">${a<items.length-1?'Next question':'See my mark'}</button></div>`;view.scrollTop=0;
  const sc=()=>it.parts.forEach((p,b)=>{const n=pts[a][b].filter(Boolean).length;const e=$('#m'+b);if(e)e.textContent=`${Math.min(p[1],n*(p[3]||1))} of ${p[1]} marks`});sc();
  view.querySelectorAll('input[type=checkbox]').forEach(x=>x.onchange=()=>{pts[a][+x.dataset.b][+x.dataset.c]=x.checked;sc()});
  $('#pv').onclick=()=>mark_(a-1);$('#nx').onclick=()=>a<items.length-1?mark_(a+1):fin()};
 const fin=()=>{guard=null;let got=0,max=0;items.forEach((it,a)=>it.parts.forEach((p,b)=>{max+=p[1];got+=Math.min(p[1],pts[a][b].filter(Boolean).length*(p[3]||1))}));if(then)return then(got,max);result(cert,paper,got,max,'<p class="mut sp">Real examiners mark more strictly than a tick list: a point counts only when it is correct, explained and linked to the question.</p>')};show()}
function runOral(cert,paper){const src=paper.src==='bank'?BANK.filter(b=>(paper.tiers||'AM').includes(b[0])).map(b=>({q:b[2],a:b[3],t:b[1]})):[];const own=(window.ORAL||[]).filter(o=>o[0].split(' ').includes(cert.id)).map(o=>({q:o[2],a:o[3],t:o[1]}));
 const qs=shuf([...own,...src]).slice(0,paper.n);let i=0,r=0;guard=true;
 const show=()=>{const q=qs[i];let s=paper.sec||30;stopT();view.innerHTML=`<div class="clock"><span>Question ${i+1} of ${qs.length}</span><b id="ck">${s}</b></div><p class="mut sm">${esc(q.t)}</p><div class="qq">${esc(q.q)}</div><p class="mut">Say your answer out loud, as you would to the examiner, then check it.</p><div id="ar"><button class="btn" id="sh">Show the answer</button></div>`;view.scrollTop=0;
  timer=setInterval(()=>{s--;const e=$('#ck');if(!e||s<0){stopT();if(e)e.textContent='Time';return}e.textContent=s},1000);
  $('#sh').onclick=()=>{stopT();$('#ar').innerHTML=`<div class="why"><b>Answer</b>${esc(q.a)}</div><div class="two"><button class="btn alt" id="no">I missed it</button><button class="btn" id="ye">I had it all</button></div>`;const n=ok=>{if(ok)r++;track(q.t,ok);i++;i<qs.length?show():(guard=null,result(cert,paper,r,qs.length,''))};$('#no').onclick=()=>n(0);$('#ye').onclick=()=>n(1)}};show()}

/* ---------- tasting ---------- */
const GRID=window.TGRID||{};
const T=window.TASTE||[];
const optsOf=(l,col)=>typeof l.opts==='string'?GRID[l.opts]:Array.isArray(l.opts)?l.opts:(l.opts[col]||l.opts.all);
function gridForm(col,vals,ref){const L=(GRID.lines||[]).filter(l=>!l.only||l.only.includes(col));
 return L.map(l=>{const opts=optsOf(l,col);const v=vals[l.k];return `<div class="gline"><span>${esc(l.name)}</span><div class="chips" data-k="${l.k}">${opts.map(o=>`<button class="chip ${v===o?'on':''} ${ref&&ref[l.k]===o?'good':''}" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div></div>`}).join('')}
function scoreGrid(col,vals,ref){let got=0,max=0;for(const l of (GRID.lines||[]).filter(l=>!l.only||l.only.includes(col))){if(ref[l.k]==null)continue;max+=1;const opts=optsOf(l,col);const a=opts.indexOf(vals[l.k]),b=opts.indexOf(ref[l.k]);if(a<0)continue;if(a===b)got+=1;else if(l.scale&&Math.abs(a-b)===1)got+=.5}return[got,max]}
/* real wines in your glass: fill the grid under exam time, then say what the wines were */
function runGlass(cert,paper){const n=paper.wines,ws=Array.from({length:n},(_,j)=>({col:(paper.cols||[])[j]||'white',v:{},notes:'',ref:''}));let i=0,done=false;guard=true;
 view.innerHTML=`<section class="hero"><h2>${esc(paper.name)}</h2><p class="mut">Pour ${n} wine${n>1?'s':''} for yourself, or ask a friend to pour them blind. You have ${paper.min} minutes. Fill the grid for each glass. At the end you say what each wine was, and the app checks your grid against a typical example of that wine.</p></section>${(paper.cols||[]).length?`<p class="mut">The exam pours: ${paper.cols.map(c=>c).join(', ')}.</p>`:''}<button class="btn" id="st">Start the clock</button>`;
 $('#st').onclick=()=>{const left=clock(paper.min*60,()=>{toast('Time is up.');end()});tickNow=()=>{const e=$('#ck');if(e)e.textContent=mmss(left())};show()};let tickNow=()=>{};
 const show=()=>{const w=ws[i];view.innerHTML=`<div class="clock"><span>Glass ${i+1} of ${n}</span><b id="ck"></b></div><div class="chips" id="cl">${['white','rose','red','sparkling','fortified','sweet'].map(c=>`<button class="chip ${w.col===c?'on':''}" data-c="${c}">${esc(GRID.colName?.[c]||c)}</button>`).join('')}</div>${gridForm(w.col,w.v)}<label for="nt">Your conclusion: grape, place, age</label><textarea id="nt" rows="3">${esc(w.notes)}</textarea><div class="two sp"><button class="btn alt" id="pv" ${i?'':'disabled'}>Previous glass</button><button class="btn" id="nx">${i<n-1?'Next glass':'Finish tasting'}</button></div>`;view.scrollTop=0;tickNow();
  $('#cl').onclick=e=>{const b=e.target.closest('[data-c]');if(b){w.col=b.dataset.c;show()}};view.querySelectorAll('.gline .chips').forEach(g=>g.onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;w.v[g.dataset.k]=b.dataset.v;g.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b))});
  $('#nt').oninput=e=>w.notes=e.target.value;$('#pv').onclick=()=>{i--;show()};$('#nx').onclick=()=>{if(i<n-1){i++;show()}else end()}};
 const end=()=>{if(done)return;done=true;stopT();reveal(0)};
 const reveal=j=>{const w=ws[j],opts=T.filter(t=>t.col===w.col||(w.col==='sparkling'&&t.col==='sparkling'));view.innerHTML=`<div class="clock"><span>Glass ${j+1}: what was it?</span><b></b></div><p class="mut">Choose the wine that was in the glass, or the nearest typical style.</p><select id="rf"><option value="">Not in the list (mark it myself)</option>${opts.map(t=>`<option value="${t.id}" ${w.ref===t.id?'selected':''}>${esc(t.name)}</option>`).join('')}</select><div class="two sp"><button class="btn alt" id="pv" ${j?'':'disabled'}>Previous</button><button class="btn" id="nx">${j<n-1?'Next glass':'Score my grids'}</button></div>`;
  $('#rf').onchange=e=>w.ref=e.target.value;$('#pv').onclick=()=>reveal(j-1);$('#nx').onclick=()=>j<n-1?reveal(j+1):fin()};
 const fin=()=>{guard=null;let got=0,max=0,body='<h3 class="sp">Your glasses</h3>';ws.forEach((w,j)=>{const t=T.find(x=>x.id===w.ref);if(!t){body+=`<div class="why"><b>Glass ${j+1}</b>No wine chosen, so this glass was not scored.</div>`;return}const [g,m]=scoreGrid(w.col,w.v,t.g);got+=g;max+=m;
  body+=`<div class="why"><b>Glass ${j+1}: ${esc(t.name)}, ${g} of ${m}</b>${esc(t.why||'')}</div><details class="qa"><summary>Compare your grid with a typical example</summary>${gridForm(w.col,w.v,t.g)}</details>`});
  if(!max){view.innerHTML=body+`<button class="btn sp" id="bk">Back</button>`;$('#bk').onclick=()=>pop();return}result(cert,paper,got,max,'<p class="mut sp">Wines vary with producer and vintage, so a line one step away earns half a mark here. Ask a teacher to check your notes too.</p>'+body)};}
/* deduce the wine from what is in the glass, as on a deductive grid: grape and country from six choices */
function runDeduce(cert,paper){const W=shuf(T.filter(t=>!paper.cols||paper.cols.includes(t.col)));const want=paper.wines;const sel=[];
 for(const c of (paper.order||[])){const x=W.find(w=>w.col===c&&!sel.includes(w));if(x)sel.push(x)}for(const w of W){if(sel.length>=want)break;if(!sel.includes(w))sel.push(w)}
 const items=sel.slice(0,want).map(t=>{const same=T.filter(x=>x.col===t.col&&x.grape!==t.grape);return{t,go:shuf([t.grape,...shuf([...new Set(same.map(x=>x.grape))]).slice(0,5)]),co:shuf([t.country,...shuf([...new Set(T.map(x=>x.country).filter(c=>c!==t.country))]).slice(0,5)]),cl:['Cool','Moderate','Warm'],ag:['1 to 3 years','4 to 7 years','8 years or more'],qu:GRID.quality,a:{}}});
 let i=0,done=false;guard=true;const left=clock(paper.min*60,()=>{toast('Time is up.');fin()});
 const show=()=>{const x=items[i],t=x.t;view.innerHTML=`<div class="clock"><span>Wine ${i+1} of ${items.length}</span><b id="ck">${mmss(left())}</b></div><div class="card"><p style="margin:0">${esc(t.clue)}</p></div>${[['go','Grape'],['co','Country'],['cl','Climate'],['ag','Age of the wine'],['qu','Quality']].map(([k,n])=>`<h3 class="sp">${n}</h3><div class="chips" data-k="${k}">${x[k].map(v=>`<button class="chip ${x.a[k]===v?'on':''}" data-v="${esc(v)}">${esc(v)}</button>`).join('')}</div>`).join('')}<div class="two sp"><button class="btn alt" id="pv" ${i?'':'disabled'}>Previous</button><button class="btn" id="nx">${i<items.length-1?'Next wine':'Finish'}</button></div>`;view.scrollTop=0;
  view.querySelectorAll('.chips[data-k]').forEach(g=>g.onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;x.a[g.dataset.k]=b.dataset.v;g.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c===b))});
  $('#pv').onclick=()=>{i--;show()};$('#nx').onclick=()=>{if(i<items.length-1){i++;show()}else fin()}};
 const fin=()=>{if(done)return;done=true;stopT();guard=null;let got=0,max=0;const body=items.map((x,j)=>{const t=x.t,ok={go:x.a.go===t.grape,co:x.a.co===t.country,cl:x.a.cl===t.climate,ag:x.a.ag===t.age,qu:x.a.qu===t.quality};const g=(ok.go?3:0)+(ok.co?2:0)+(ok.cl?1:0)+(ok.ag?1:0)+(ok.qu?1:0);got+=g;max+=8;
  return `<div class="why"><b>Wine ${j+1}: ${esc(t.name)}, ${g} of 8</b>Grape ${esc(t.grape)} ${ok.go?'✓':'✗'} · ${esc(t.country)} ${ok.co?'✓':'✗'} · ${esc(t.climate)} climate ${ok.cl?'✓':'✗'} · ${esc(t.age)} ${ok.ag?'✓':'✗'} · ${esc(t.quality)} ${ok.qu?'✓':'✗'}<br><span class="mut">${esc(t.why||'')}</span></div>`}).join('');
  result(cert,paper,got,max,'<p class="mut sp">Marks: grape 3, country 2, climate, age and quality 1 each.</p>'+body)};
 show();}

/* ---------- service practical ---------- */
function runService(cert,paper){const SV=shuf((window.SERVICE||[]).filter(s=>!s.lv||s.lv.split(' ').includes(cert.id))).slice(0,paper.tasks);let i=0,got=0,max=0,done=false;const log=[];guard=true;
 const left=clock(paper.min*60,()=>{toast('Time is up.');fin()});
 const task=()=>{const s=SV[i];if(!s)return fin();const steps=shuf(s.steps.map((t,k)=>({t,k})));const order=[];
  const draw=()=>{view.innerHTML=`<div class="clock"><span>Station ${i+1} of ${SV.length}: ${esc(s.title)}</span><b id="ck">${mmss(left())}</b></div><div class="card guest"><p style="margin:0">${esc(s.task)}</p></div><p class="mut">Tap the steps in the order you would do them.</p><ol class="ord">${order.map(o=>`<li>${esc(o.t)}</li>`).join('')}</ol><div class="flow">${steps.filter(x=>!order.includes(x)).map(x=>`<button class="opt" data-k="${x.k}"><span>${esc(x.t)}</span></button>`).join('')}</div>${order.length?'<button class="btn alt" id="un">Undo last step</button>':''}`;
   view.querySelectorAll('.flow .opt').forEach(b=>b.onclick=()=>{order.push(steps.find(x=>x.k===+b.dataset.k));sfx.tap();order.length===steps.length?qs():draw()});const u=$('#un');if(u)u.onclick=()=>{order.pop();draw()}};
  const qs=()=>{/* longest run of steps kept in the right order */const seq=order.map(o=>o.k);let best=0;const L=[];seq.forEach((v,a)=>{L[a]=1;for(let b=0;b<a;b++)if(seq[b]<v)L[a]=Math.max(L[a],L[b]+1);best=Math.max(best,L[a])});const m=s.steps.length,g=Math.round(best/m*m);got+=g;max+=m;log.push(`<div class="why"><b>${esc(s.title)}: steps ${g} of ${m}</b><ol>${s.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>${s.tip?`<span class="mut">${esc(s.tip)}</span>`:''}</div>`);ask(0)};
  const ask=j=>{const q=(s.q||[])[j];if(!q){i++;return task()}const op=shuf([q[1],...q.slice(2,5)]);view.innerHTML=`<div class="clock"><span>${esc(s.title)}: the guest asks</span><b id="ck">${mmss(left())}</b></div><div class="card guest"><p style="margin:0">${esc(q[0])}</p></div><div id="ops">${op.map((x,k)=>`<button class="opt" data-k="${k}"><em>${'ABCD'[k]}</em><span>${esc(x)}</span></button>`).join('')}</div>`;
   $('#ops').onclick=e=>{const b=e.target.closest('.opt');if(!b)return;const ok=op[b.dataset.k]===q[1];max++;if(ok)got++;log.push(`<div class="why ${ok?'y':'n'}"><b>${ok?'Right':'Not quite'}: ${esc(q[0])}</b>${esc(q[1])}${q[5]?` <span class="mut">${esc(q[5])}</span>`:''}</div>`);ask(j+1)}};draw()};
 const fin=()=>{if(done)return;done=true;stopT();guard=null;result(cert,paper,got,Math.max(max,1),'<h3 class="sp">Stations</h3>'+log.join(''))};task()}
/* wine list with mistakes to find, as in a business-of-the-sommelier task */
function runList(cert,paper){const base=shuf(AP.filter(a=>a.t<=(paper.tier||3)&&!a.x.includes('g'))).slice(0,10);const errs=new Set(shuf(base.map((_,k)=>k)).slice(0,3));
 const rows=base.map((a,k)=>{if(!errs.has(k))return{a,txt:`${a.n} · ${a.g[0]} · ${a.c}`,bad:false};const kind=k%2;if(kind){const wrong=shuf(AP.filter(b=>b.s===a.s&&!a.g.includes(b.g[0])))[0];return{a,txt:`${a.n} · ${wrong?wrong.g[0]:'Pinotage'} · ${a.c}`,bad:true,fix:`${a.n} is ${a.g[0]}`}}const wc=shuf(AP.filter(b=>b.c!==a.c))[0].c;return{a,txt:`${a.n} · ${a.g[0]} · ${wc}`,bad:true,fix:`${a.n} is in ${a.c}`}});
 const pickd=new Set;guard=true;const left=clock(paper.min*60,()=>fin());
 const draw=()=>{view.innerHTML=`<div class="clock"><span>Find the 3 mistakes</span><b id="ck">${mmss(left())}</b></div><p class="mut">This wine list has three lines with a wrong grape or a wrong country. Tap them, then check.</p>${rows.map((r,k)=>`<button class="les ${pickd.has(k)?'on':''}" data-k="${k}"><div><b>${esc(r.txt)}</b></div><span>${pickd.has(k)?'✗':''}</span></button>`).join('')}<button class="btn sp" id="ok">Check the list</button>`;
  view.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;pickd.has(k)?pickd.delete(k):pickd.add(k);draw()});$('#ok').onclick=fin};
 let done=false;const fin=()=>{if(done)return;done=true;stopT();guard=null;let got=0;rows.forEach((r,k)=>{if(r.bad===pickd.has(k))got++});result(cert,paper,got,rows.length,`<h3 class="sp">The list</h3>${rows.map((r,k)=>`<div class="why ${r.bad===pickd.has(k)?'y':'n'}"><b>${esc(r.txt)}</b>${r.bad?esc(r.fix):'This line was right.'}</div>`).join('')}`)};draw()}

/* ---------- a combined paper, e.g. Level 3 theory: multiple choice then short answers ---------- */
function runCombined(cert,paper){const mcqP={...paper,id:paper.id,name:paper.name+', part 1',n:paper.mcq,min:paper.min,mix:paper.mix};const end0=Date.now()+paper.min*60*1000;
 runMCQ(cert,{...mcqP,min:paper.min},null,(r,n,log)=>{const leftMin=Math.max(1,Math.round((end0-Date.now())/60000));const items=pickWritten(cert,paper.saq,paper.saqFrom);
  view.innerHTML=`<section class="hero"><h2>Part 1 done</h2><p class="mut">${r} of ${n} in multiple choice. Now the short written answers: ${items.length} questions in the ${leftMin} minutes left.</p></section><button class="btn" id="go2">Start part 2</button>`;
  $('#go2').onclick=()=>runWritten(cert,{...paper,name:paper.name+', part 2',min:leftMin},items,(g,m)=>{const p1=pct(r,n),p2=pct(g,m),both=p1>=paper.pass&&p2>=paper.pass,tot=Math.round((r/n*paper.w1+g/m*paper.w2)/(paper.w1+paper.w2)*100);
   record(cert,paper.id,both?tot:Math.min(tot,paper.pass-1));const gain=reward(r*6+Math.round(g*2)+(both?40:0),both?15:3);both?(sfx.win(),confetti()):sfx.no();
   view.innerHTML=`<div class="score">${glass(tot,cert.color||'#b3264a')}<h2>${both?'Passed':'Not yet'}</h2><p>Part 1: ${p1}% · Part 2: ${p2}%</p><p class="mut">You need ${paper.pass}% in each part.</p>${gain}</div>${byArea(cert,log)}${wrongList(log)}<div class="two sp"><button class="btn alt" id="bk">Back</button><button class="btn" id="ag">Sit it again</button></div>`;$('#bk').onclick=()=>pop();$('#ag').onclick=()=>paint()})})}
function pickWritten(cert,n,from){const all=(window.SAQ||[]).filter(s=>s.c.split(' ').includes(from||cert.id));return shuf(all).slice(0,n)}

/* ---------- screens ---------- */
const BODY=[['WSET','Wine & Spirit Education Trust'],['CMS','Court of Master Sommeliers'],['More','Other programmes']];
const prog=c=>{const st=stat(c.id),ps=c.papers.filter(p=>p.kind!=='info');const passed=ps.filter(p=>(st.best[p.id]||0)>=p.pass).length;return[passed,ps.length]};
SCREENS.certs=function(){const path=(window.CERTPATH||[]).map(id=>CBY[id]).filter(Boolean);
 view.innerHTML=`<section class="hero"><h2>From the basics to Master level</h2><p class="mut">Each certificate has study notes in the order of its syllabus, then practice papers run the way the real exam is run: the same number of questions, time and pass mark, with timed blind tastings and service tasks where the exam has them.</p></section>
 <h3 class="sp">Suggested path</h3><div class="ladder">${path.map((c,k)=>{const [a,b]=prog(c);return `<button class="rung ${a===b&&b?'ok':''}" data-c="${c.id}" style="--g:${c.color}"><i>${k+1}</i><div><small>${esc(c.bodyShort)}</small><b>${esc(c.short)}</b><span>${a?`${a} of ${b} papers passed`:esc(c.lead)}</span></div><em>›</em></button>`}).join('')}</div>
 ${BODY.map(([b,n])=>{const cs=C.filter(c=>c.group===b);return cs.length?`<h3 class="sp">${esc(n)}</h3>${cs.map(c=>{const [a,t]=prog(c);return `<button class="les" data-c="${c.id}"><span>${c.icon}</span><div><b>${esc(c.name)}</b><small>${esc(c.lead)}</small><br><small style="color:var(--gold)">${a?`${a} of ${t} papers passed`:'Not started'}</small></div></button>`}).join('')}`:''}).join('')}${NOTE}`;
 view.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>go('cert',[b.dataset.c],CBY[b.dataset.c].short))};
SCREENS.cert=function(id){const c=CBY[id];setC(c.color||'#e0b64a');const st=stat(id);
 view.innerHTML=`<section class="hero"><h2>${esc(c.name)}</h2><p class="mut">${esc(c.body)}</p><p>${esc(c.about)}</p></section>
 <div class="card"><h3 style="margin-top:0">How the real exam works</h3><ul class="fmt">${c.format.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>${c.src?`<p class="mut sm">From ${esc(c.src)}. Rules can change, so check with your course provider.</p>`:''}</div>
 ${c.study&&c.study.length?`<h3 class="sp">Study, in syllabus order</h3>${c.study.map((s,k)=>{const r=st.read[k];return `<button class="les" data-s="${k}"><span>${r?'✅':['📗','📘','📙','📕'][k%4]}</span><div><b>${esc(s.t)}</b><small>${esc(s.sub||'')}</small></div></button>`}).join('')}`:''}
 <h3 class="sp">Practice papers</h3>${c.papers.map(p=>{const b=st.best[p.id];return `<button class="les" data-p="${p.id}"><span>${({mcq:'📝',combined:'📝',saq:'✍️',essay:'✍️',oral:'🗣️',glass:'🍷',deduce:'🔍',service:'🕴️',list:'📋',info:'📌'})[p.kind]||'📝'}</span><div><b>${esc(p.name)}</b><small>${esc(p.desc)}</small><br><small style="color:${b>=p.pass?'var(--ok)':'var(--gold)'}">${p.kind==='info'?'Guide':b!=null?`Best ${b}%${b>=p.pass?', passed':''}`:`Pass mark ${p.pass}%`}</small></div></button>`}).join('')}
 ${c.papers.some(p=>p.kind==='mcq'||p.kind==='combined')?`<button class="btn alt sp" id="pr">Practise by topic with answers shown</button>`:''}${NOTE}`;
 view.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>go('cstudy',[id,+b.dataset.s],c.study[+b.dataset.s].t));
 view.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>go('cpaper',[id,b.dataset.p],c.papers.find(p=>p.id===b.dataset.p).name));
 const pr=$('#pr');if(pr)pr.onclick=()=>go('ctopic',[id],c.short+' topics')};
SCREENS.ctopic=function(id,area){const c=CBY[id];setC(c.color||'#e0b64a');if(!area){view.innerHTML=`<p class="mut">Ten questions at a time, with the answer and the reason after each one.</p>${Object.keys(c.areas).map(a=>`<button class="les" data-a="${a}"><div><b>${esc(c.areaName?.[a]||a)}</b><small>${pool(c,a).length} questions</small></div></button>`).join('')}`;view.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>go('ctopic',[id,b.dataset.a],c.areaName?.[b.dataset.a]||b.dataset.a));return}
 const qs=pick(pool(c,area),10);quiz({qs,done:(r,n,log)=>finish('topic',r,n,c.pass||60,review(log))})};
SCREENS.cstudy=function(id,k){const c=CBY[id],s=c.study[k],seen=new Set;setC(c.color||'#e0b64a');stat(id).read[k]=1;save();
 const les=(s.les||[]).filter(x=>LES[x]);
 view.innerHTML=`<section class="hero"><h2>${esc(s.t)}</h2>${s.sub?`<p class="mut">${esc(s.sub)}</p>`:''}</section>${(s.notes||[]).map(n=>`<section class="sec"><h3>${esc(n[0])}</h3><p>${rich(n[1],seen)}</p></section>`).join('')}
 ${les.length?`<h3 class="sp">Classes in the app that cover this</h3>${les.map(x=>`<button class="les" data-l="${x}"><span>${LES[x].icon}</span><div><b>${esc(LES[x].title)}</b><small>Class ${LES[x].lv+1}.${LES[x].no+1}${lesPass(x)?', passed':''}</small></div></button>`).join('')}`:''}
 ${s.area?`<button class="btn sp" id="q">Ten practice questions on this</button>`:''}<div class="two sp"><button class="btn alt" id="pv" ${k?'':'disabled'}>Previous topic</button><button class="btn alt" id="nx" ${k<c.study.length-1?'':'disabled'}>Next topic</button></div>`;
 view.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>go('lesson',[b.dataset.l],LES[b.dataset.l].title));
 const q=$('#q');if(q)q.onclick=()=>go('ctopic',[id,s.area],s.t);$('#pv').onclick=()=>go('cstudy',[id,k-1],c.study[k-1].t,1);$('#nx').onclick=()=>go('cstudy',[id,k+1],c.study[k+1].t,1)};
SCREENS.cpaper=function(id,pid,run){const c=CBY[id],p=c.papers.find(x=>x.id===pid);setC(c.color||'#e0b64a');
 if(p.kind==='info'){view.innerHTML=`<section class="hero"><h2>${esc(p.name)}</h2></section>${p.notes.map(n=>`<section class="sec"><h3>${esc(n[0])}</h3><p>${esc(n[1])}</p></section>`).join('')}${p.check?`<h3 class="sp">Checklist</h3>${p.check.map((x,k)=>`<label class="tick"><input type="checkbox" data-k="${k}" ${stat(id).read['ck'+pid+k]?'checked':''}> <span>${esc(x)}</span></label>`).join('')}`:''}`;view.querySelectorAll('input[data-k]').forEach(x=>x.onchange=()=>{stat(id).read['ck'+pid+x.dataset.k]=x.checked?1:0;save()});return}
 if(!run){view.innerHTML=`<section class="hero"><h2>${esc(p.name)}</h2><p class="mut">${esc(c.short)}</p></section><div class="card"><ul class="fmt">${p.rules.map(r=>`<li>${esc(r)}</li>`).join('')}</ul></div>${p.tip?`<p class="mut">${esc(p.tip)}</p>`:''}<button class="btn sp" id="st">${p.kind==='glass'?'Set up the tasting':'Start'}</button>`;$('#st').onclick=()=>go('cpaper',[id,pid,1],p.name,1);return}
 ({mcq:()=>runMCQ(c,p),combined:()=>runCombined(c,p),saq:()=>runWritten(c,p,pickWritten(c,p.n,p.from)),essay:()=>runWritten(c,p,pickWritten(c,p.n,p.from)),oral:()=>runOral(c,p),glass:()=>runGlass(c,p),deduce:()=>runDeduce(c,p),service:()=>runService(c,p),list:()=>runList(c,p)})[p.kind]()};

/* menu and home screen entry points */
const mi=MENU.findIndex(m=>m[0]==='*'&&m[1]==='Exam practice');if(mi>=0)MENU.splice(mi+1,0,['certs','🎓','Certificates: WSET, CMS and more']);
const ex=MENU.find(m=>m[0]==='exam');if(ex)ex[2]='Quick Master Sommelier drills';
const H=SCREENS.home;SCREENS.home=function(){H.apply(this,arguments);const b=document.createElement('button');b.className='daily certs';b.style.setProperty('--g','#b3264a');b.innerHTML=`<span class="gi">🎓</span><div><small>Certificate courses and mock exams</small><b>WSET 1 to 4, Court of Master Sommeliers and more</b></div><i>›</i>`;b.onclick=()=>go('certs',[],'Certificates');const d=$('#dy');d?d.after(b):view.prepend(b)};
})();
