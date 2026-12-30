const fs=require('node:fs'),path=require('node:path'),{chromium}=require('playwright'),{pathToFileURL}=require('node:url');
const sizes=[[320,740],[375,812],[390,844],[430,932],[768,1024],[1024,768],[1280,720],[1366,768],[1440,900],[1920,1080],[2560,1440]];
const target=pathToFileURL(path.resolve('Dashboard_Gestor_Redes_Sociais.html')).href;
const folder=process.env.GRS_IMG||path.resolve('artifacts','visual'),results=[],errors=[];
const tags=['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'];
async function main(){
 fs.mkdirSync(folder,{recursive:true});
 const browser=await chromium.launch({channel:'msedge',chromiumSandbox:true});
 try {
 const context=await browser.newContext({locale:'pt-PT',offline:true,serviceWorkers:'block'});
 const p=await context.newPage();
 p.setDefaultTimeout(5000);
 p.on('pageerror',e=>errors.push(e.message));
 p.on('request',req=>{if(/^https?:/.test(req.url()))errors.push('Pedido externo')});
 p.on('dialog',d=>d.accept());
 await p.goto(target);
 const click=id=>p.locator('#'+id).click();
 const center=sel=>p.locator(sel).evaluate(el=>el.scrollIntoView({block:'center'}));
 async function snap(name,sel){
  if(sel)await center(sel);
  const {width,height}=p.viewportSize();
  const problems=await p.evaluate(()=>{
   const bad=[];
   if(document.documentElement.scrollWidth>innerWidth+1)bad.push('página');
   const seen=new Set();
   for(const el of document.querySelectorAll('[id]')){if(seen.has(el.id))bad.push('id '+el.id);seen.add(el.id)}
   for(const el of document.querySelectorAll('button,summary,input,textarea,.card,.step,progress')){
    const r=el.getBoundingClientRect();if(!r.width||!r.height)continue;
    if(r.left< -1||r.right>innerWidth+1||el.matches('button,summary,.card,.step')&&el.scrollWidth>el.clientWidth+2)bad.push(el.id||el.className||el.tagName)
   }
   return bad;
  });
  const file=width+'x'+height+'_'+name+'.png';
  await p.screenshot({path:path.join(folder,file),animations:'disabled'});
  results.push({file,problems});
 }
 const analyses=[];
 async function axe(state){
  const data=await p.evaluate(async tags=>{
   const a=await axe.run(document,{runOnly:{type:'tag',values:tags}});
   const format=rs=>rs.map(r=>({id:r.id,impact:r.impact,nodes:r.nodes.map(n=>[n.target.join(' '),n.failureSummary])}));
   return {passes:a.passes.length,violations:format(a.violations),incomplete:format(a.incomplete)}
  },tags);
  analyses.push({state,...data});
  console.log(state,data.passes,data.violations.map(v=>[v.id,v.nodes.length,v.nodes[0]]),data.incomplete.map(x=>x.id))
 }
 await p.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
 for(const [width,height] of sizes){
  await p.setViewportSize({width,height});await p.evaluate(()=>scrollTo(0,0));await snap('inicio');await snap('I1','#panel');
  if(width===320||width===1366)await axe('inicial-'+width);
 }
 for(const [width,height] of [[375,812],[1366,768]]){
  await p.setViewportSize({width,height});
  await p.reload();await p.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
  await click('reset');
  for(let i=0;i<6;i++){await click('phase'+i);await snap('fase'+(i+1),'#heading')}
  await click('step3');await snap('correcoes','#cycle');await snap('integral','#body');
  await click('step4');await click('short');await snap('revalidacao','#cycle');await snap('curto','#body');
  await click('copy');await p.waitForFunction(()=>document.querySelector('#toast').textContent.includes('Texto copiado'));await snap('copia');
  await p.fill('#c','C000');await click('apply');await snap('erro');
  await click('phase0');await click('check0');await snap('parcial','#list');
  await click('check1');await click('check2');await click('skip');await snap('dispensa','#list');
  await click('noteTitle');await p.fill('#notes','Evidência local · revisão da ronda B01');await snap('notas','#notes');
  await click('guide');await snap('ajuda');await axe('ajuda-'+width);await p.keyboard.press('Escape');
  await p.evaluate(()=>{for(const el of document.querySelectorAll('details'))el.open=true});
  await click('step3');await snap('historico','#journal');await snap('contraste','#list');await p.locator('#histGlobal').focus();await snap('foco','#histGlobal');await snap('preparacao','#winChecks');await axe('expandido-'+width);
  await p.evaluate(()=>{for(const el of document.querySelectorAll('details'))el.open=false});
  await click('check5');
  for(let i=1;i<6;i++){await click('phase'+i);for(let j=0;j<6;j++)await click('check'+j)}
  await snap('completo','#pct');await snap('aprovado','#list');
  await p.evaluate(()=>{Storage.prototype.setItem=()=>{throw Error('quota')}});await click('phase0');await snap('armazenamento','#storageAlert');
 }
 fs.writeFileSync(path.join(folder,'axe.json'),JSON.stringify({versao:require('axe-core').version,analyses},null,2));
 if(analyses.some(x=>x.violations.length))errors.push('axe');
 }finally{
  await browser.close();fs.writeFileSync(path.join(folder,'vistas.json'),JSON.stringify({errors,results},null,2));
  console.log('Vistas',results.length,results.filter(x=>x.problems.length),errors);
  if(errors.length||results.some(x=>x.problems.length))process.exitCode=1;
 }
}
main().catch(e=>{console.error(e);process.exitCode=1});
