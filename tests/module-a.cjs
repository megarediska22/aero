const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage(),errors=[]
 p.setDefaultTimeout(5000)
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
 const r=await p.goto(process.argv[2]||'file://'+process.cwd()+'/index.html')
 assert.equal(r.status(),200)
 await p.locator('#page-learn').waitFor({state:'visible'})
 const ids=['start','a2','a3','a4','a5','a6','a7']
 const data=await p.evaluate(ids=>{
 const bad=[...document.querySelectorAll('a[href^="#"]')].map(a=>decodeURIComponent(a.hash.slice(1))).filter(k=>!(k in pages))
 const rows=ids.map(k=>[...new Set([...document.querySelectorAll('#page-'+k+' [data-row]')].map(e=>Number(e.dataset.row)))].sort((a,b)=>a-b))
 return {bad,rows,expected:groups.map(g=>g[3]),points:aspectRows.filter(r=>r[0][0]==='А').map(r=>[r[1],r[2]]),stages:[...document.querySelectorAll('.stage')].map(a=>a.hash.slice(1))}
 },ids)
 assert.deepEqual(data.bad,[]);assert.deepEqual(data.rows,data.expected);assert.deepEqual(data.stages,ids)
 assert.equal(new Set(data.rows.flat()).size,77);assert.equal(data.points.reduce((s,[,w])=>s+Math.round(w*10),0),180)
 for(const w of [360,412,1366]){
 await p.setViewportSize({width:w,height:850})
 await p.click('nav a[href="#learn"]')
 await p.locator('#page-learn').waitFor({state:'visible'})
 if(w!==360)await p.screenshot({path:'.git/qa/learn-'+w+'.png'})
 await p.click('#page-learn .hot')
 for(const k of ['start','coordinates','sky','a2','a3','a4','papers','a5','a6','a7','reconcile','finish']){
 const page=p.locator('#page-'+k)
 await page.waitFor({state:'visible'})
 assert(!/undefined|NaN/.test(await page.innerText()),k)
 if(['a5','a6','a7'].includes(k)){
 await page.locator('details').filter({hasText:'Посмотреть заполненный пример'}).evaluate(d=>d.open=true)
 assert((await page.innerText()).includes('TEST42'))
 }
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),k+' '+w)
 if(k!=='finish')await page.locator('a.hot').click()
 }
 }
 assert.deepEqual(errors,[]);console.log('A1–7, 77/18, navigation, examples, 360/412/1366 OK')
 }finally{await b.close()}
})()
