// Loads the app's data files outside the phone and checks them. Run by CI: node sommelier-quest/ci/check.js
const fs=require('fs'),vm=require('vm'),path=require('path');
const A=path.join(__dirname,'..','app','src','main','assets');
const ctx={window:{},console};ctx.window=ctx;vm.createContext(ctx);
const load=f=>vm.runInContext(fs.readFileSync(path.join(A,f),'utf8'),ctx,{filename:f});
let bad=0;const fail=m=>{bad++;console.log('FAIL',m)};
for(const f of ['course.js','regions.js','winedb.js','drinks.js'])load(f);
for(const f of ['certs_data.js','certs.js',...fs.readdirSync(A).filter(f=>/^certs_[a-z0-9]+\.js$/.test(f)&&f!=='certs_data.js').sort(),'winedb2.js'])if(fs.existsSync(path.join(A,f)))load(f);
console.log('course levels',ctx.COURSE.length,'bank',ctx.BANK.length,'extra',ctx.EXTRAQ.length);
if(ctx.CERTS)require('./check-certs.js')(ctx,fail);
if(fs.existsSync(path.join(__dirname,'labels-ocr.json')))require('./check-labels.js')(ctx,fail);
console.log(bad?bad+' problems':'all checks passed');process.exit(bad?1:0);
