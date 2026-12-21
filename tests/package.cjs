const {chromium}=require('playwright'),assert=require('node:assert')
;(async()=>{const browser=await chromium.launch({channel:'chrome'})
try{
 const page=await browser.newPage(),errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto((process.argv[2]||'file://'+process.cwd()+'/index.html')+'#files')
 page.setDefaultTimeout(7500)
 await page.locator('#page-files input[type=file]').setInputFiles(process.env.PACK_PATH)
 await page.waitForFunction(()=>localDocs.A5&&localDocs.D11&&localDocs.D12)
 for(const k of ['A5','D11','D12','A5-sample']){
 let [d]=await Promise.all([page.waitForEvent('download'),page.click('#packlinks button[onclick*="\''+k+'\'"]')])
 await d.saveAs('.git/qa/import-'+k+'.docx')
 }
 const result=await page.evaluate(()=>{
 let v=Object.fromEntries(all.map(([k,t,h])=>[k,h]))
 v.a6='010000N0040000E 010600N0040000E 010600N0040600E 010000N0040000E'
 v.a7='/ZONA 0100N00400E 0106N00400E 0106N00506E 0100N00400E/'
 v.time='2350';v.level='350–440 м AMSL';v.dep='020000N0040000E';v.org='Пилот';v.begin='10.02.2027 12:15 UTC+3'
 return [aspectRows.length,auditInput(v),issues('a6',v.a6.slice(0,-16)),issues('date','270230'),issues('duration','0060')]
 })
 assert.equal(result[0],364);for(let n of ['89','75','76','79','84','50'])assert(result[1].some(t=>t.startsWith(n)),n)
 assert(result.slice(2).every(Boolean));assert.deepEqual(errors,[]);console.log('ZIP import, 364 rows, negative cases OK')
 assert(await page.evaluate(async()=>{
 const v=Object.fromEntries(all.map(([k,t,h])=>[k,h]))
 v.who='Длинный учебный заявитель '.repeat(22).trim()
 const z=await JSZip.loadAsync(await word(5,v))
 return (await z.file('word/document.xml').async('string')).includes(v.who)
 }))
 await page.click('[onclick="clearPack()"]');assert(await page.evaluate(()=>!localDocs.A5&&!localDocs.D11))
}finally{await browser.close()}})()
