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
for(const width of [320,360,412])for(const theme of ['light','dark']){
 await p.setViewportSize({width,height:800})
 await p.emulateMedia({colorScheme:theme})
 for(const page of 'index exam daily vault notebook mistakes formulas-expanded geometry geometry-studio geometry-interactive geometry-proof-library geometry-pyq-guided expected-questions yearwise-pyqs revision-notes pdf-reader'.split(' ')){
 try{
 await p.goto(base+page+'.html'+(page==='notebook'?'?id=written-1':''),{waitUntil:'load',timeout:15000})
 if(page==='formulas-expanded'){
 const scope=p.locator('#scope')
 for(const [val,n] of [['core',89],['extra',11],['all',100]]){
 await scope.selectOption(val,{timeout:2000})
 assert((await p.locator('#position').innerText()).endsWith('of '+n))
 }
 await p.selectOption('#mode','examples')
 assert.equal(await p.locator('#position').innerText(),'Card 1 of 100')
 await p.fill('#find-card','reciprocal zeroes')
 assert.equal(await p.locator('#position').innerText(),'Card 1 of 1')
 await p.click('#flip',{timeout:3000})
 assert((await p.locator('#steps').innerText()).includes('15/4'))
 }
 const info=await p.evaluate(()=>({dark:document.documentElement.classList.contains('bm-dark'),width:document.documentElement.scrollWidth,view:innerWidth,content:document.body.innerText.length}))
 console.log(page,theme,info)
 if(info.width>width+2||info.dark!==(theme==='dark')||info.content<20)issues.push(page+' '+JSON.stringify(info))
 await p.locator('.site-menu-toggle').tap({timeout:4000})
 await p.locator('#site-menu input').fill('geometry',{timeout:1800})
 assert(await p.locator('#site-menu a[href="./geometry-studio.html"]').isVisible())
 await p.keyboard.press('Escape')
 }catch(e){issues.push(page+' '+theme+' '+e.message.slice(0,90));console.log('issue',page,await p.evaluate(()=>[document.querySelector('dialog')?.open,document.querySelector('dialog input')?.getBoundingClientRect().width]))}
 }
}
console.log('layout results',issues)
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