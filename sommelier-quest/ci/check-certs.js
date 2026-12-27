// Checks the certificate data: every question is well formed and every paper has enough questions.
module.exports=(ctx,fail)=>{const C=ctx.CERTS,by={};C.forEach(c=>by[c.id]=c);
 const lesQ={};ctx.COURSE.forEach(l=>l.lessons.forEach(x=>lesQ[x.id]=x.q.length));ctx.EXTRAQ.forEach(q=>lesQ[q[0]]=(lesQ[q[0]]||0)+1);
 const cq={};(ctx.CQ||[]).forEach((q,i)=>{if(q.length<6)return fail('CQ '+i+' too short');const [tags,qq,a,...w]=q;
  if(w.slice(0,3).includes(a))fail('CQ answer repeated in wrong answers: '+qq);if(new Set(w.slice(0,3)).size<3)fail('CQ duplicate wrong answers: '+qq);
  tags.split(' ').forEach(t=>{const [c,ar]=t.split(':');if(!by[c])return fail('CQ unknown cert '+c+' in '+qq);if(!by[c].areas[ar])return fail('CQ unknown area '+t+' in '+qq);cq[t]=(cq[t]||0)+1})});
 const seenQ=new Set;(ctx.CQ||[]).forEach(q=>{if(seenQ.has(q[1]))fail('CQ duplicate question: '+q[1]);seenQ.add(q[1])});
 const ap=ctx.APPS||[];ap.forEach(r=>{if(r.length<6||!['red','white','rose','spark','sweet','fort'].includes(r[4]))fail('APPS bad row '+r[0])});
 for(const c of C){for(const [a,A] of Object.entries(c.areas))(A.les||[]).forEach(l=>{if(lesQ[l]==null)fail(c.id+' area '+a+' unknown lesson '+l)});
  for(const s of c.study||[])(s.les||[]).forEach(l=>{if(lesQ[l]==null)fail(c.id+' study unknown lesson '+l)});
  for(const p of c.papers){if(!p.rules&&p.kind!=='info')fail(c.id+' '+p.id+' has no rules');
   if(p.kind==='mcq'||p.kind==='combined'){let tot=0;for(const [a,n] of p.mix){if(!c.areas[a]){fail(c.id+' '+p.id+' unknown area '+a);continue}const A=c.areas[a];const have=(cq[c.id+':'+a]||0)+(A.les||[]).reduce((s,l)=>s+(lesQ[l]||0),0)+(A.gen?A.gen[2]||40:0)+(A.math||0);tot+=n;console.log(`  ${c.id} ${p.id} ${a}: needs ${n}, about ${have} (own ${cq[c.id+':'+a]||0})`);if(have<n)fail(`${c.id} ${p.id} area ${a} has ${have} questions, needs ${n}`)}
    if(tot!==(p.kind==='combined'?p.mcq:p.n))fail(`${c.id} ${p.id} mix adds to ${tot}, not ${p.n}`)}
   if(p.kind==='saq'||p.kind==='essay'||p.kind==='combined'){const from=p.from||p.saqFrom||c.id,n=(ctx.SAQ||[]).filter(s=>s.c.split(' ').includes(from)).length,need=p.kind==='combined'?p.saq:p.n;console.log(`  ${c.id} ${p.id} written from ${from}: ${n}`);if(n<need)fail(`${c.id} ${p.id} needs ${need} written questions from ${from}, has ${n}`)}
   if(p.kind==='service'){const n=(ctx.SERVICE||[]).filter(s=>!s.lv||s.lv.split(' ').includes(c.id)).length;if(n<p.tasks)fail(`${c.id} ${p.id} needs ${p.tasks} service stations, has ${n}`)}
   if(p.kind==='deduce'){const n=(ctx.TASTE||[]).filter(t=>!p.cols||p.cols.includes(t.col)).length;if(n<p.wines)fail(`${c.id} ${p.id} needs ${p.wines} wines, has ${n}`)}
   if(p.kind==='oral'){const n=(ctx.ORAL||[]).filter(o=>o[0].split(' ').includes(c.id)).length+(p.src==='bank'?ctx.BANK.length:0);if(n<p.n)fail(`${c.id} ${p.id} oral has ${n}`)}}}
 (ctx.SAQ||[]).forEach((s,i)=>{if(!s.q||!s.parts||!s.parts.length)fail('SAQ '+i+' malformed');s.parts.forEach(p=>{if(!(p[1]>0)||!Array.isArray(p[2])||!p[2].length)fail('SAQ part malformed: '+s.q)})});
 (ctx.TASTE||[]).forEach(t=>{const G=ctx.TGRID;for(const l of G.lines){if(t.g[l.k]==null)continue;const o=typeof l.opts==='string'?G[l.opts]:Array.isArray(l.opts)?l.opts:(l.opts[t.col]||l.opts.all);if(!o.includes(t.g[l.k]))fail(`TASTE ${t.id} ${l.k}=${t.g[l.k]} not an option`)}if(!G.quality.includes(t.quality))fail('TASTE quality '+t.id);if(!['Cool','Moderate','Warm'].includes(t.climate))fail('TASTE climate '+t.id);if(!['1 to 3 years','4 to 7 years','8 years or more'].includes(t.age))fail('TASTE age '+t.id)});
 (ctx.SERVICE||[]).forEach(s=>{(s.q||[]).forEach(q=>{if(q.slice(2,5).includes(q[1])||q.length<5)fail('SERVICE q bad: '+q[0])})});
 console.log('certs',C.length,'own questions',(ctx.CQ||[]).length,'written',(ctx.SAQ||[]).length,'wines',(ctx.TASTE||[]).length,'stations',(ctx.SERVICE||[]).length,'oral',(ctx.ORAL||[]).length,'places',ap.length)};
