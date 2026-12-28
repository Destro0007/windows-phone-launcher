// Loads the app's data files outside the phone and checks them. Run by CI: node sommelier-quest/ci/check.js
const fs=require('fs'),vm=require('vm'),path=require('path');
const A=path.join(__dirname,'..','app','src','main','assets');
const ctx={window:{},console};ctx.window=ctx;vm.createContext(ctx);
const load=f=>vm.runInContext(fs.readFileSync(path.join(A,f),'utf8'),ctx,{filename:f});
let bad=0;const fail=m=>{bad++;console.log('FAIL',m)};
for(const f of ['course.js','regions.js','winedb.js','drinks.js'])load(f);
for(const f of ['certs_data.js','certs.js',...fs.readdirSync(A).filter(f=>/^certs_[a-z0-9]+\.js$/.test(f)&&f!=='certs_data.js').sort(),'winedb2.js'])if(fs.existsSync(path.join(A,f)))load(f);
for(const f of ['wl_data1.js','wl_data2.js','wl_data3.js','wl_cocktails.js'])if(fs.existsSync(path.join(A,f)))load(f);
if(ctx.CLASSICS){let n=0;for(const b of ctx.WLRAW)for(const l of b.split('\n'))if(l[0]!=='#'){n++;if(l.split('|').length!==5)fail('library line '+l.slice(0,50))}
const ids=new Set;for(const c of ctx.CLASSICS){if(ids.has(c.id))fail('duplicate cocktail '+c.id);ids.add(c.id);if(!c.note||!c.glass||!c.ing.length||!c.ing.every(i=>i.n&&i.v))fail('cocktail '+c.name)}
console.log('library',n,'cocktails',ctx.CLASSICS.length)}
console.log('course levels',ctx.COURSE.length,'bank',ctx.BANK.length,'extra',ctx.EXTRAQ.length);
if(ctx.CERTS)require('./check-certs.js')(ctx,fail);
if(fs.existsSync(path.join(__dirname,'labels-ocr.json')))require('./check-labels.js')(ctx,fail);
console.log(bad?bad+' problems':'all checks passed');process.exit(bad?1:0);
