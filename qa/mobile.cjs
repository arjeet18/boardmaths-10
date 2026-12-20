const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
;(async()=>{
const browser=await chromium.launch({channel:'chrome'})
try{
const ctx=await browser.newContext({isMobile:true,hasTouch:true,viewport:{width:360,height:800}})
const p=await ctx.newPage()
const base='http://127.0.0.1:8080/'
const issues=[]
p.on('pageerror',e=>issues.push(p.url()+' '+e.message))
for(const theme of ['light','dark']){
 await p.emulateMedia({colorScheme:theme})
 for(const page of 'index exam daily vault notebook mistakes formulas-expanded geometry geometry-studio geometry-interactive geometry-proof-library geometry-pyq-guided expected-questions yearwise-pyqs revision-notes pdf-reader'.split(' ')){
 await p.goto(base+page+'.html'+(page==='notebook'?'?id=written-1':''),{waitUntil:'domcontentloaded'})
 const info=await p.evaluate(()=>({dark:document.documentElement.classList.contains('bm-dark'),width:document.documentElement.scrollWidth,view:innerWidth,content:document.body.innerText.length}))
 console.log(page,theme,info)
 if(info.width>info.view+2||info.dark!==(theme==='dark')||info.content<20)issues.push(page+' '+JSON.stringify(info))
 await p.locator('.site-menu-toggle').click({timeout:4000})
 await p.locator('#site-menu input').fill('geometry')
 assert(await p.locator('#site-menu a[href="./geometry-studio.html"]').isVisible())
 await p.keyboard.press('Escape')
 }
}
await p.goto(base+'index.html')
await p.locator('#offline-btn').evaluate(b=>b.closest('details').open=true)
await p.locator('#offline-btn').click()
await p.locator('#offline-msg').filter({hasText:'Ready'}).waitFor({timeout:12000})
await ctx.setOffline(true)
await p.reload()
await p.locator('#question-card h3').waitFor()
await p.goto(base+'exam.html')
await p.locator('#exam-mock').click()
await p.locator('#exam-progress').filter({hasText:'of 38'}).waitFor()
console.log('Offline practice and mock loaded',issues)
assert.deepEqual(issues,[])
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})