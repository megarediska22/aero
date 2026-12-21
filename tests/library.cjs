const {chromium}=require('playwright'),assert=require('node:assert')
;(async()=>{const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage(),errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(process.argv[2]||'file://'+process.cwd()+'/index.html')
 for(const w of [360,412,1366]){
 await p.setViewportSize({width:w,height:820})
 for(const k of ['air','g101','g201','g401','g701','legal','fpl','shr','official']){
 await p.evaluate(k=>{location.hash=k;route()},k)
 assert(await p.locator('#page-'+k).isVisible())
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 if(k.startsWith('g')){
 const urls=await p.locator('#page-'+k+' a[target]').evaluateAll(ls=>ls.map(a=>a.href))
 assert(urls[0].includes('Geoscan_'+(k==='g101'?'Lite':k.slice(1))+'_Manual.pdf'))
 assert(urls[1].endsWith(k==='g401'?'401.pdf':'plane.pdf'))
 }}
 }
 await p.fill('#search','Геоскан 701');assert(await p.locator('#hits a[href="#g701"]').count())
 assert.deepEqual(errors,[]);console.log('Library OK')
}finally{await browser.close()}})()
