const {chromium}=require('playwright'),assert=require('node:assert'),fs=require('fs');
(async()=>{let b=await chromium.launch({channel:'chrome'});try{
let p=await b.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4000)
await p.goto(process.argv[2]||'file://'+process.cwd()+'/index.html')
let click=s=>p.click(s),nav=k=>click('nav a[href="#'+k+'"]'),fill=(k,v)=>p.fill('#'+k,v)
assert(await p.evaluate(()=>{try{polygon([[1,2],[1,2],[3,4],[5,7]]);return false}catch{return true}}));await nav('ready');assert(await p.locator('#preview').innerText().then(x=>x.includes('Проверь поля')))
await nav('tools');await fill('when','2027-01-01T01:00');await fill('offset','3');await fill('amount','10');assert.equal(await p.innerText('#clock'),'2026-12-31 22:00 UTC');assert.equal(await p.innerText('#converted'),'3.048')
await nav('convert');await p.selectOption('#ord','lat');await fill('pair','91;4');assert.match(await p.innerText('#result'),/90/);await fill('pair','1;4');await click('#conv button')
await nav('zone');await p.selectOption('#zord','lat');await fill('batch','1;4\n1.1;4\n1.1;4.1\n1;4.1');await click('#page-zone button');await click('[onclick="both()"]')
for(let i=1;i<=6;i++)await p.evaluate(i=>nextStep(i),i)
for(let [k,t,h] of await p.evaluate(()=>all))if(!await p.inputValue('#'+k))await fill(k,h)
console.log(await p.inputValue('#a6'),await p.inputValue('#a7'))
for(let width of [360,412,1366]){await p.setViewportSize({width,height:800});assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))}
let save=async(sel,name)=>{let [d]=await Promise.all([p.waitForEvent('download'),click(sel)]);await d.saveAs('.git/qa/'+name)}
await nav('ready');await p.check('#approve')
for(let i of [5,6,7])await save('[onclick="generate(['+i+'])"]','test'+i+'.docx')
await save('[onclick="generate(selected(),true)"]','three.zip')
await nav('form');let f=p.locator('#page-form input[type=file]')
await f.setInputFiles('.git/qa/test6.docx');await p.waitForFunction(()=>el('toast').textContent.includes('не поддерживается'))
await f.setInputFiles(process.env.A5_PATH);await p.waitForFunction(()=>!!localDocs.A5)
await nav('ready');await p.check('#approve');await save('[onclick="generate([5])"]','original5.docx');await save('[onclick="generate(selected(),true)"]','orig.zip');console.log('OK',errors);assert(!errors.length)
}finally{await b.close()}})()
