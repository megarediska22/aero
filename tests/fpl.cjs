const {chromium}=require('playwright'),assert=require('node:assert')
;(async()=>{const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({viewport:{width:375,height:800}}),errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto('file://'+process.cwd()+'/index.html#fplmanual')
 assert(await p.locator('#page-fplmanual').isVisible())
 for(const width of [375,1366]){await p.setViewportSize({width,height:800});assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))}
 const result=await p.evaluate(()=>{
 const v=Object.fromEntries(all.map(([k,t,h])=>[k,h]));v.a7='/ZONA 0100N00400E 0106N00400E 0106N00406E 0100N00400E/'
 const valid=fplErrors(v)
 const invalid=fplErrors({...v,equipment:'Q9/N',rules8:'XX',levelCode:'210 m',depName:''})
 el('fplStart').value='2027-01-01T01:00';el('fplEnd').value='2027-01-01T02:25';el('fplOffset').value='3';flightClock()
 return {valid,invalid,date:el('date').value,time:el('time').value,duration:el('duration').value,message:fplMessage(v)}
 })
 assert.deepEqual(result.valid,[]);assert(result.invalid.length>=4)
 assert.equal(result.date,'261231');assert.equal(result.time,'2200');assert.equal(result.duration,'0125')
 assert(result.message.includes('-M0021/M0025 /ZONA'));assert.deepEqual(errors,[]);console.log('FPL checks OK')
}finally{await browser.close()}})()
