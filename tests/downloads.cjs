const {chromium}=require('playwright');(async()=>{let b=await chromium.launch({channel:'chrome'});try{
let p=await b.newPage({viewport:{width:375,height:800}});p.setDefaultTimeout(4500);p.on('pageerror',e=>console.log(e.message));console.log((await p.goto(process.argv[2]||'file://'+process.cwd()+'/index.html')).status())
console.log(await p.locator('#page-plan input').count())
for(let w of [375,1366]){await p.setViewportSize({width:w,height:810});for(let id of await p.evaluate(()=>Object.keys(pages))){await p.evaluate(id=>{location.hash=id;route()},id);if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))console.log('overflow',id,w)}}
await p.fill('#search','ветра');console.log('search',await p.locator('#hits a').count());await p.evaluate(()=>{location.hash='convert';route()});await p.selectOption('#ord','lat');await p.fill('#pair','12.5;44.75');console.log((await p.innerText('#result')).slice(0,100))
await p.evaluate(()=>{location.hash='files';route()});for(let btn of await p.locator('#page-files button').all()){if(!(await btn.innerText()).includes('Скачать'))continue;let [d]=await Promise.all([p.waitForEvent('download'),btn.click()]);console.log(d.suggestedFilename());await d.saveAs('.git/qa/public-'+d.suggestedFilename())}
}finally{await b.close()}})()
