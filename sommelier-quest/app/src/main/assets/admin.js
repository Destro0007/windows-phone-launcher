'use strict';
/* ---------- answer history, admin view and learner export ----------
   Who is an admin is decided only by the database rules (sommelier-quest/firestore.rules).
   The app holds no admin password: it asks the database for an admin-only document and
   shows the admin screens only if the database allows it. */
const AL_MAX=300;
/* one line per answered question: [time, question key, topic, question, answer given, right answer, 1 if right, where] */
function ansLog(q,v,ok){try{if(!q)return;S.alog=S.alog||[];const top=stack[stack.length-1]||[];S.alog.push([Math.round(Date.now()/1000),qk(q),String(q.t||'').slice(0,60),String(q.q||'').slice(0,140),String(v??'').slice(0,90),String(q.a||'').slice(0,90),ok?1:0,String(top[2]||top[0]||'').slice(0,50)]);if(S.alog.length>AL_MAX)S.alog=S.alog.slice(-AL_MAX)}catch(e){}}

/* join the parts of the backup added in 4.2 without losing anything */
function mergeMore(o){const mx=(a,b)=>Math.max(a||0,b||0);
 if(Array.isArray(o.alog)){const seen=new Set((S.alog||[]).map(x=>x[0]+'|'+x[1]));S.alog=[...(S.alog||[]),...o.alog.filter(x=>Array.isArray(x)&&!seen.has(x[0]+'|'+x[1]))].sort((a,b)=>a[0]-b[0]).slice(-AL_MAX)}
 if(o.cert&&typeof o.cert==='object'){S.cert=S.cert||{};for(const id in o.cert){const a=S.cert[id]||{best:{},tries:[],read:{}},b=o.cert[id]||{};const best={...(b.best||{})};for(const k in a.best||{})best[k]=mx(a.best[k],best[k]);S.cert[id]={best,tries:(b.tries||[]).length>(a.tries||[]).length?b.tries:a.tries||[],read:{...(b.read||{}),...(a.read||{})}}}}
 if(o.rpg&&(!S.rpg||(o.rpg.xp||0)>(S.rpg.xp||0)))S.rpg=o.rpg;
 if(o.craft&&(!S.craft||(o.craft.cellar||[]).length>(S.craft.cellar||[]).length))S.craft=o.craft;
 if(o.wl){S.wl=S.wl||{seen:{},best:{}};S.wl.seen={...(o.wl.seen||{}),...(S.wl.seen||{})};const b=S.wl.best=S.wl.best||{};for(const k in o.wl.best||{})b[k]=mx(b[k],o.wl.best[k])}}

/* ---------- is this Google account an admin? ---------- */
function adminMenu(){const on=S.user?.uid&&S.admin===S.user.uid,i=MENU.findIndex(m=>m[0]==='admin');if(on&&i<0)MENU.push(['*','Admin'],['admin','🛡️','Learner data and export']);if(!on&&i>=0)MENU.splice(i-1,2)}
const allowed=async p=>{try{await db('GET',p);return true}catch(e){if(e.st===403)return false;throw e}};
async function adminCheck(){const u=S.user;if(!u?.uid||FB().uid!==u.uid)return false;const yes=await allowed('/admin/check'),main=yes&&await allowed('/admin/owner');if(S.user?.uid!==u.uid)return false;S.admin=yes?u.uid:'';S.adminMain=main?u.uid:'';save();adminMenu();return yes}
async function adminOpen(){toast('Checking admin access…');let ok=false;try{ok=await adminCheck()}catch(e){toast(e.message);return}if(ok){stack=[stack[0]];go('admin',[],'Learner data')}else toast('This Google account is not an admin.')}
/* called after every Google login; returns true when it opened the admin screen */
async function adminAfterLogin(){const want=S.wantAdmin;S.wantAdmin=0;save();if(!want){adminCheck().catch(()=>{});return false}let ok=false;try{ok=await adminCheck()}catch(e){toast(e.message);return false}if(ok){stack=[stack[0]];go('admin',[],'Learner data');return true}toast('This Google account is not an admin. You are logged in as a learner.');return false}

/* ---------- reading every learner ---------- */
const ADM={list:null,at:0,q:''};
async function listAll(col){const out=[];let tok='';for(let i=0;i<50;i++){const r=await db('GET',`/${col}?pageSize=300${tok?'&pageToken='+encodeURIComponent(tok):''}`);(r?.documents||[]).forEach(d=>out.push({id:d.name.split('/').pop(),f:dec(d),upd:d.updateTime||''}));tok=r?.nextPageToken;if(!tok)break}return out}
let QMAP=null;
function qmap(){if(QMAP)return QMAP;QMAP={};const add=q=>{if(q&&q.q&&q.a){const k=qk(q);if(!QMAP[k])QMAP[k]=q}};try{ALL.forEach(x=>Qall(x).forEach(add))}catch(e){}try{(typeof oldQ!=='undefined'?oldQ:[]).forEach(add)}catch(e){}(window.CQ||[]).forEach(r=>add({q:r[1],a:r[2],t:'Certificate practice'}));return QMAP}
const certName=id=>(window.CERTS||[]).find(c=>c.id===id)?.short||id;
const paperName=(cid,pid)=>((window.CERTS||[]).find(c=>c.id===cid)?.papers||[]).find(p=>p.id===pid)?.name||pid;
const exName=k=>{if(k==='mock')return'Master Sommelier mock exam';if(k==='topic')return'Question bank practice';const m=/^cert:([^:]+):(.+)$/.exec(k);return m?certName(m[1])+': '+paperName(m[1],m[2]):k};
const dt=s=>{if(!s)return'';const d=new Date(typeof s==='number'?s*(s<1e11?1000:1):s);return isNaN(d)?'':d.toLocaleString('en-GB',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})};

/* turns one learner's profile and backup into the rows the admin sees and exports */
function learner(uid,p,b){const o=b||{},les=o.les||{},lvl=o.lvl||{},qs=o.qs||{},top=o.topics||{},days=Object.keys(o.days||{}).sort();
 const levels=COURSE.map((l,i)=>({no:i+1,title:l.title,best:lvl[l.id]||0,won:(lvl[l.id]||0)>=PASS}));
 const cur=levels.find(l=>!l.won),classes=ALL.map(x=>({level:COURSE[x.lv].title,no:`${x.lv+1}.${x.no+1}`,title:x.title,best:les[x.id]?.best||0,tries:les[x.id]?.tries||0,passed:(les[x.id]?.best||0)>=3}));
 const qk_=Object.keys(qs),right=qk_.filter(k=>qs[k]===1).length;
 const exams=(o.ex||[]).map(e=>({name:exName(e[0]),pct:e[1],at:e[2]}));
 const certs=[];for(const id in o.cert||{}){const c=o.cert[id]||{},st=(window.CERTS||[]).find(x=>x.id===id);for(const pid in c.best||{})certs.push({cert:certName(id),paper:paperName(id,pid),best:c.best[pid],passed:st?(c.best[pid]>=((st.papers||[]).find(x=>x.id===pid)?.pass||st.pass||70)):'',tries:(c.tries||[]).filter(t=>t[0]===pid).length})}
 const topics=Object.entries(top).map(([t,v])=>({topic:t,right:v[0]||0,total:v[1]||0}));
 const log=(o.alog||[]).map(a=>({at:a[0],topic:a[2],q:a[3],given:a[4],answer:a[5],ok:!!a[6],where:a[7]}));
 const inLog=new Set((o.alog||[]).map(a=>a[1])),M=qmap(),older=[];let unknown=0;for(const k of qk_){if(inLog.has(k))continue;const q=M[k];if(q)older.push({at:0,topic:q.t||'',q:q.q,given:'',answer:q.a,ok:qs[k]===1,where:'Earlier answer (latest result)'});else unknown++}
 return{uid,name:p?.name||p?.gname||'',email:p?.email||p?.gemail||'',nick:p?.nick||'',phone:p?.phone||'',job:p?.job||'',company:p?.company||'',xp:o.xp||0,rank:RANKS[rankAt(o.xp||0)][1],
  level:cur?`${cur.no}. ${cur.title}`:'All levels won',levelsWon:levels.filter(l=>l.won).length,classesPassed:classes.filter(c=>c.passed).length,classesPerfect:classes.filter(c=>c.best===5).length,
  answered:qk_.length,right,acc:qk_.length?Math.round(right/qk_.length*100):0,examsTaken:exams.length,bestExam:exams.reduce((m,e)=>Math.max(m,e.pct||0),0),
  daysActive:days.length,lastActive:days[days.length-1]||'',backup:b?._upd||'',badges:Object.keys(o.badges||{}).length,
  barLegend:o.rpg?`${o.rpg.shifts||0} shifts, ${o.rpg.xp||0} points`:'',craft:o.craft?`${(o.craft.cellar||[]).length} drinks made`:'',drinksSeen:Object.keys(o.wl?.seen||{}).length,
  levels,classes,exams,certs,topics,answers:[...log.sort((a,b)=>b.at-a.at),...older],unknown}}

async function adminLoad(){const[us,ss]=await Promise.all([listAll('users'),listAll('saves')]);const P={},B={};us.forEach(d=>P[d.id]=d.f);ss.forEach(d=>{let o=null;try{o=JSON.parse(d.f.data||'null')}catch(e){}if(o){o._upd=d.upd;B[d.id]=o}});
 const ids=[...new Set([...Object.keys(P),...Object.keys(B)])];ADM.list=ids.map(id=>learner(id,P[id],B[id])).sort((a,b)=>b.xp-a.xp);ADM.at=Date.now();return ADM.list}

/* ---------- export: a real .xlsx built here, plus a raw JSON copy ---------- */
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc32=b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=CRC[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0};
function zip(files){const te=new TextEncoder,parts=[],cd=[];let off=0;const d=new Date,time=(d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1),date=((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate();
 for(const[name,text]of files){const nm=te.encode(name),data=te.encode(text),crc=crc32(data),h=new DataView(new ArrayBuffer(30));
  h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(8,0,true);h.setUint16(10,time,true);h.setUint16(12,date,true);h.setUint32(14,crc,true);h.setUint32(18,data.length,true);h.setUint32(22,data.length,true);h.setUint16(26,nm.length,true);h.setUint16(28,0,true);
  parts.push(new Uint8Array(h.buffer),nm,data);const c=new DataView(new ArrayBuffer(46));
  c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint16(10,0,true);c.setUint16(12,time,true);c.setUint16(14,date,true);c.setUint32(16,crc,true);c.setUint32(20,data.length,true);c.setUint32(24,data.length,true);c.setUint16(28,nm.length,true);c.setUint16(30,0,true);c.setUint16(32,0,true);c.setUint16(34,0,true);c.setUint16(36,0,true);c.setUint32(38,0,true);c.setUint32(42,off,true);
  cd.push(new Uint8Array(c.buffer),nm);off+=30+nm.length+data.length}
 const cdSize=cd.reduce((s,x)=>s+x.length,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cdSize,true);e.setUint32(16,off,true);
 const all=[...parts,...cd,new Uint8Array(e.buffer)],out=new Uint8Array(all.reduce((s,x)=>s+x.length,0));let p=0;for(const x of all){out.set(x,p);p+=x.length}return out}
const xe=s=>String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const colName=i=>{let s='';i++;while(i){const m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=(i-m-1)/26}return s};
function sheetXml(rows){const w=(rows[0]||[]).map((_,c)=>Math.min(60,Math.max(8,...rows.slice(0,200).map(r=>String(r[c]??'').length))+2));
 return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>${w.length?`<cols>${w.map((x,i)=>`<col min="${i+1}" max="${i+1}" width="${x}" customWidth="1"/>`).join('')}</cols>`:''}<sheetData>${rows.map((r,i)=>`<row r="${i+1}">${r.map((v,c)=>{const ref=colName(c)+(i+1),st=i?'':' s="1"';return typeof v==='number'&&isFinite(v)?`<c r="${ref}"${st}><v>${v}</v></c>`:`<c r="${ref}" t="inlineStr"${st}><is><t xml:space="preserve">${xe(v??'')}</t></is></c>`}).join('')}</row>`).join('')}</sheetData>${rows.length>1&&rows[0].length?`<autoFilter ref="A1:${colName(rows[0].length-1)}${rows.length}"/>`:''}</worksheet>`}
function xlsx(sheets){const n=sheets.length,ws=sheets.map((s,i)=>[`xl/worksheets/sheet${i+1}.xml`,sheetXml(s[1])]);
 return zip([['[Content_Types].xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`],
  ['_rels/.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
  ['xl/workbook.xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheets.map((s,i)=>`<sheet name="${xe(s[0].slice(0,31))}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`],
  ['xl/_rels/workbook.xml.rels',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((_,i)=>`<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId${n+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`],
  ['xl/styles.xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'],...ws])}
function exportSheets(L){const who=l=>[l.name||'(no name)',l.email];
 return[['Learners',[['Name','Email','Nickname','Mobile','Job title','Company','Points','Rank','Current level','Levels won','Classes passed','Perfect classes','Questions answered','Answered right','Accuracy %','Exams taken','Best exam %','Days active','Last active','Badges','Bar Legend','Craft House','World drinks read','Last backup'],
   ...L.map(l=>[l.name,l.email,l.nick,l.phone,l.job,l.company,l.xp,l.rank,l.level,l.levelsWon,l.classesPassed,l.classesPerfect,l.answered,l.right,l.acc,l.examsTaken,l.bestExam,l.daysActive,l.lastActive,l.badges,l.barLegend,l.craft,l.drinksSeen,dt(l.backup)])]],
  ['Levels',[['Name','Email','Level','Title','Best test %','Won'],...L.flatMap(l=>l.levels.filter(v=>v.best>0).map(v=>[...who(l),v.no,v.title,v.best,v.won?'Yes':'No']))]],
  ['Classes',[['Name','Email','Level','Class','Title','Best score of 5','Tries','Passed'],...L.flatMap(l=>l.classes.filter(c=>c.tries>0).map(c=>[...who(l),c.level,c.no,c.title,c.best,c.tries,c.passed?'Yes':'No']))]],
  ['Exams',[['Name','Email','Exam','Score %','Date'],...L.flatMap(l=>l.exams.map(e=>[...who(l),e.name,e.pct,dt(e.at)]))]],
  ['Certificates',[['Name','Email','Certificate','Paper','Best %','Passed','Tries'],...L.flatMap(l=>l.certs.map(c=>[...who(l),c.cert,c.paper,c.best,c.passed===''?'':c.passed?'Yes':'No',c.tries]))]],
  ['Topics',[['Name','Email','Topic','Right','Answered','Accuracy %'],...L.flatMap(l=>l.topics.map(t=>[...who(l),t.topic,t.right,t.total,t.total?Math.round(t.right/t.total*100):0]))]],
  ['Answers',[['Name','Email','Date','Where','Topic','Question','Their answer','Right answer','Result'],...L.flatMap(l=>l.answers.map(a=>[...who(l),a.at?dt(a.at):'',a.where,a.topic,a.q,a.given,a.answer,a.ok?'Right':'Wrong']))]]]}
const b64=u=>{let s='';for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)};
function saveOut(name,mime,bytes,share){if(window.App&&App.saveFile){App.saveFile(name,mime,b64(bytes),!!share);return}const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([bytes],{type:mime}));a.download=name;document.body.appendChild(a);a.click();a.remove()}
const stamp=()=>new Date().toISOString().slice(0,16).replace(/[-:T]/g,'').replace(/^(\d{8})/,'$1-');
function exportXlsx(L,share){saveOut(`sommelier-quest-learners-${stamp()}.xlsx`,'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',xlsx(exportSheets(L)),share)}
function exportJson(L,share){saveOut(`sommelier-quest-learners-${stamp()}.json`,'application/json',new TextEncoder().encode(JSON.stringify({exported:new Date().toISOString(),learners:L},null,1)),share)}

/* ---------- admin screens ---------- */
const pc=(a,b)=>b?Math.round(a/b*100):0;
SCREENS.admin=function(){const own=S.user?.uid&&S.admin===S.user.uid;if(!own){view.innerHTML='<section class="hero"><h2>Admin only</h2><p class="mut">Log in with the admin Google account to see learner data.</p></section><button class="btn" id="a">Log in as admin</button>';$('#a').onclick=()=>go('login',[],'Log in');return}
 const draw=()=>{const L=ADM.list||[],q=ADM.q.toLowerCase(),F=q?L.filter(l=>(l.name+' '+l.email+' '+l.nick+' '+l.company).toLowerCase().includes(q)):L,act=L.filter(l=>l.lastActive&&(Date.now()-new Date(l.lastActive))<7*864e5).length;
  view.innerHTML=`<section class="hero"><h2>Learner data</h2><p class="mut">${L.length} learner${L.length===1?'':'s'} with an account. ${act} active in the last 7 days. Read ${dt(ADM.at)}.</p></section>
  ${S.adminMain===S.user.uid?'<button class="btn alt" id="mg">👥 Manage admins</button>':''}<div class="two"><button class="btn" id="xx">Save as Excel</button><button class="btn alt" id="xs">Send as Excel</button></div><div class="two"><button class="btn alt" id="xj">Save raw data (JSON)</button><button class="btn alt" id="rf">Refresh</button></div>
  <label for="aq">Find a learner</label><input id="aq" type="search" value="${esc(ADM.q)}" placeholder="Name, email or company">
  <div id="al">${F.map(l=>`<button class="les" data-u="${esc(l.uid)}"><span>${l.levelsWon>=COURSE.length?'🏆':'🍷'}</span><div><b>${esc(l.name||l.nick||'No name yet')}</b><small>${esc(l.level)} · ${l.xp.toLocaleString('en-IN')} points · ${l.classesPassed}/${ALL.length} classes · ${l.answered?l.acc+'% right':'no answers yet'}</small></div></button>`).join('')||'<p class="mut sp">No learners found.</p>'}</div>
  <p class="mut sm sp">Only this admin account can open this screen. The database checks it every time, so the app holds no admin password. Learners agreed to this when they saved their details.</p>`;
  $('#xx').onclick=()=>exportXlsx(F);$('#xs').onclick=()=>exportXlsx(F,1);$('#xj').onclick=()=>exportJson(F);$('#rf').onclick=()=>{ADM.list=null;paint()};if($('#mg'))$('#mg').onclick=()=>go('admins',[],'Admins');
  $('#aq').oninput=e=>{ADM.q=e.target.value;const p=e.target.selectionStart;draw();const n=$('#aq');n.focus();n.setSelectionRange(p,p)};
  $('#al').onclick=e=>{const b=e.target.closest('[data-u]');if(b){sfx.tap();go('adminLearner',[b.dataset.u],'Learner')}}};
 if(ADM.list){draw();return}
 view.innerHTML='<section class="hero"><h2>Learner data</h2><p class="mut">Reading every learner\'s progress…</p></section>';
 adminLoad().then(()=>{if(stack[stack.length-1][0]==='admin')draw()}).catch(e=>{if(stack[stack.length-1][0]!=='admin')return;view.innerHTML=`<section class="hero"><h2>Could not read learner data</h2><p class="mut">${e.st===403?'This Google account is not an admin any more.':esc(e.message)}</p></section><button class="btn" id="rf">Try again</button>`;if(e.st===403){S.admin='';save();adminMenu()}$('#rf').onclick=()=>paint()})};
SCREENS.adminLearner=function(uid){const l=(ADM.list||[]).find(x=>x.uid===uid);if(!l){pop();return}const tr=(a,f)=>a.map(f).join('');
 view.innerHTML=`<section class="hero"><h2>${esc(l.name||l.nick||'No name yet')}</h2><p class="mut">${esc([l.email,l.job,l.company].filter(Boolean).join(' · '))}</p></section>
 <section class="card"><dl class="kv"><dt>Current level</dt><dd>${esc(l.level)}</dd><dt>Points and rank</dt><dd>${l.xp.toLocaleString('en-IN')}, ${esc(l.rank)}</dd><dt>Classes passed</dt><dd>${l.classesPassed} of ${ALL.length} (${l.classesPerfect} perfect)</dd><dt>Questions</dt><dd>${l.answered} answered, ${l.right} right (${l.acc}%)</dd><dt>Exams taken</dt><dd>${l.examsTaken}${l.examsTaken?`, best ${l.bestExam}%`:''}</dd><dt>Days active</dt><dd>${l.daysActive}${l.lastActive?`, last on ${esc(l.lastActive)}`:''}</dd>${l.phone?`<dt>Mobile</dt><dd>${esc(l.phone)}</dd>`:''}${l.nick?`<dt>Nickname</dt><dd>${esc(l.nick)}</dd>`:''}</dl></section>
 <button class="btn" id="xx">Save this learner as Excel</button>
 <h3 class="sp">Levels</h3><section class="card"><dl class="kv">${tr(l.levels,v=>`<dt>${v.no}. ${esc(v.title)}</dt><dd>${v.won?'✅ Won':v.best?'Not yet'+'':'Not tried'}${v.best?`, best ${v.best}%`:''}</dd>`)}</dl></section>
 ${l.exams.length?`<h3 class="sp">Exams</h3><section class="card"><dl class="kv">${tr(l.exams.slice(-15).reverse(),e=>`<dt>${esc(e.name)}</dt><dd>${e.pct}%, ${esc(dt(e.at))}</dd>`)}</dl></section>`:''}
 ${l.topics.length?`<h3 class="sp">Topics</h3><section class="card"><dl class="kv">${tr([...l.topics].sort((a,b)=>b.total-a.total).slice(0,25),t=>`<dt>${esc(t.topic)}</dt><dd>${t.right} of ${t.total} right (${pc(t.right,t.total)}%)</dd>`)}</dl></section>`:''}
 <h3 class="sp">Latest answers</h3>${l.answers.length?l.answers.slice(0,40).map(a=>`<details class="qa"><summary>${a.ok?'✅':'❌'} ${esc(a.q)}</summary><p>${a.given?`Answered: ${esc(a.given)}<br>`:''}<strong>Right answer: ${esc(a.answer)}</strong><br><span class="mut">${esc([a.where,a.at?dt(a.at):''].filter(Boolean).join(' · '))}</span></p></details>`).join(''):'<p class="mut">No answers yet.</p>'}${l.unknown?`<p class="mut sm">${l.unknown} earlier answers have no question text saved.</p>`:''}`;
 $('#xx').onclick=()=>exportXlsx([l])};
/* the main admin adds or removes other admins by their Google email; the database rules allow only the main admin to do it */
const mailOk=e=>/^[^@\/\s]+@[^@\/\s]+\.[^@\/\s]+$/.test(e);
SCREENS.admins=function(){if(!(S.user?.uid&&S.adminMain===S.user.uid)){view.innerHTML='<section class="hero"><h2>Main admin only</h2><p class="mut">Only the main admin can add or remove admins.</p></section>';return}
 const draw=list=>{view.innerHTML=`<section class="hero"><h2>Admins</h2><p class="mut">Admins can see and export every learner's progress. Only you, the main admin, can add or remove them.</p></section>
  <section class="card"><dl class="kv"><dt>Main admin</dt><dd>${esc(S.user.email||'You')}</dd></dl></section>
  <h3 class="sp">Other admins</h3>${list.length?list.map(a=>`<div class="card two" style="align-items:center"><div><b>${esc(a.email)}</b><br><small class="mut">Added ${esc(dt(a.at))}</small></div><button class="btn alt" data-rm="${esc(a.email)}">Remove</button></div>`).join(''):'<p class="mut">None yet.</p>'}
  <label for="nm">Add an admin by Google email</label><input id="nm" type="email" autocomplete="off" placeholder="name@gmail.com"><p id="er" role="alert" style="color:var(--no)"></p><button class="btn" id="ad">Add admin</button>
  <p class="mut sm sp">They sign in with that Google account and tap Log in as admin. Removing someone takes their access away at once.</p>`;
  $('#ad').onclick=async()=>{const e=($('#nm').value||'').trim().toLowerCase();if(!mailOk(e)){$('#er').textContent='Please check the email address.';return}if(e===(S.user.email||'').toLowerCase()){$('#er').textContent='You are already the main admin.';return}const b=$('#ad');b.disabled=true;b.textContent='Adding…';
   try{await commit([{...put('admins/'+e,{email:e,by:S.user.email||''}),updateTransforms:[{fieldPath:'at',setToServerValue:'REQUEST_TIME'}]}]);toast('Admin added');load_()}catch(x){b.disabled=false;b.textContent='Add admin';$('#er').textContent=x.message}};
  view.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{const e=b.dataset.rm;sheet(`<h3 style="text-transform:none">Remove ${esc(e)}?</h3><p>They will no longer see learner data.</p><button class="btn alt" id="y">Remove</button><button class="btn" id="n">Keep</button>`);$('#n').onclick=closeSheet;$('#y').onclick=async()=>{closeSheet();try{await commit([del('admins/'+e)]);toast('Removed');load_()}catch(x){toast(x.message)}}})};
 const load_=()=>{view.innerHTML='<p class="mut sp">Reading the admin list…</p>';listAll('admins').then(r=>{if(stack[stack.length-1][0]==='admins')draw(r.map(d=>({email:d.f.email||d.id,at:d.f.at})).sort((a,b)=>a.email.localeCompare(b.email)))}).catch(e=>{view.innerHTML=`<p class="mut sp">${esc(e.message)}</p>`})};load_()};
adminMenu();
