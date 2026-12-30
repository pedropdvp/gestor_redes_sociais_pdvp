'use strict';
// Revalidação da auditoria de 29/12. Executar numa cópia descartável, com perfil temporário.
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url'),{chromium}=require('playwright');
const url=pathToFileURL(path.resolve(__dirname,'../Dashboard_Gestor_Redes_Sociais.html')).href;
const out=process.env.GRS_IMG||path.resolve('artifacts','revalidacao-local');
const key='gestor.redes.painel.v4',stored=p=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
fs.mkdirSync(out,{recursive:true});
let browser;
test.before(async()=>{browser=await chromium.launch({channel:'msedge',chromiumSandbox:true})});
test.after(async()=>{await browser?.close()});
const stat=async p=>(await stored(p)).items[0].status;
const snap=(p,id)=>p.screenshot({path:path.join(out,id+'-'+Object.values(p.viewportSize()).join('x')+'.png')});
function check(name,fn,width=1366,height=768){
 test(name,async()=>{
  const ctx=await browser.newContext({locale:'pt-PT',offline:true,serviceWorkers:'block',viewport:{width,height}});
  const errors=[];
  ctx.on('weberror',e=>errors.push(e.error().message));
  ctx.on('request',r=>{if(/^https?:/.test(r.url()))errors.push('rede')});
  const p=await ctx.newPage();p.setDefaultTimeout(5000);
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  let accept=true;p.on('dialog',d=>accept?d.accept():d.dismiss());
  try{
   await p.goto(url);await fn(p,id=>p.locator('#'+id).click(),v=>accept=v);
   assert.deepEqual(errors,[]);
  }finally{await ctx.close()}
 });
}
async function restore(p,x){
 await p.evaluate(()=>document.getElementById('toast').hidden=true);
 await p.locator('#upload').setInputFiles({name:'copia.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(x))});
 await p.waitForFunction(()=>!document.getElementById('toast').hidden);
 return p.textContent('#toast');
}
async function download(p){
 const event=p.waitForEvent('download');await p.click('#export');
 return JSON.parse(fs.readFileSync(await (await event).path(),'utf8'));
}
check('29/03 · Ctrl+C do modelo bloqueado com referências pendentes',async(p,c)=>{
 await c('step3');await c('short');
 await p.evaluate(()=>{const t=document.createElement('textarea');t.id='prova';document.body.append(t)});
 await p.fill('#prova','marcador local');await p.keyboard.press('Control+a');await p.keyboard.press('Control+c');
 await p.fill('#b','B09');await p.focus('#body');await p.keyboard.press('Control+a');await p.keyboard.press('Control+c');
 await p.fill('#prova','');await p.keyboard.press('Control+v');
 assert.ok(await p.inputValue('#prova')==='marcador local');assert.match(await p.textContent('#toast'),/Aplica/);
});
check('29/04 · aprovação bloqueada enquanto a nova ronda está por aplicar',async(p,c)=>{
 for(let j=0;j<5;j++)await c('check'+j);
 await c('step4');await p.fill('#b','B02');await c('step5');await c('done');
 await snap(p,'ronda');assert.equal((await stat(p))[5],0);
 await c('step4');assert.equal(await p.inputValue('#b'),'B02');await c('apply');
 assert.deepEqual(await stat(p),[1,1,1,0,0,0]);
});
check('29/05 · campos estranhos não aumentam o tamanho da cópia de progresso',async p=>{
 const original=await download(p);const copy=structuredClone(original);
 copy.extra=Array(40000).fill(0);copy.items[0].extra=copy.extra;
 await restore(p,copy);
 const next=await download(p);assert.ok(!('extra' in next)&&!('extra' in next.items[0]));
 assert.deepEqual(next,original);assert.match(await restore(p,next),/importado/);
});
check('29/06 · foco ao dispensar apenas as correções e nome da ajuda',async(p,c)=>{
 await c('guide');assert.ok(await p.getByRole('dialog',{name:'Como usar o painel'}).isVisible());await p.keyboard.press('Escape');
 await c('check2');await p.focus('#only');await p.keyboard.press('Enter');await snap(p,'dispensar');
 assert.equal(await p.evaluate(()=>document.activeElement.id),'step4');
});
check('29/07 · ativar revalidação com teclado mantém foco visível',async p=>{
 await p.focus('#step4');await p.keyboard.press('Enter');
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const focus=await p.evaluate(()=>{const el=document.activeElement,r=el.getBoundingClientRect();return {id:el.id,top:r.top,bottom:r.bottom,view:innerHeight}});
 await snap(p,'teclado');assert.ok(focus.id&&focus.top>=0&&focus.bottom<=focus.view,JSON.stringify(focus));
},375,812);
check('29/08 · aviso de cópia anterior não confirma uma variante nova',async(p,c)=>{
 await c('copy');await p.waitForFunction(()=>document.querySelector('#toast').textContent.includes('Texto copiado'));
 await c('short');await snap(p,'variante');assert.ok(await p.isHidden('#toast')||!/copiado/.test(await p.textContent('#toast')));
});
check('29/09 · recusar estado incoerente atual sem alterar as notas',async(p,c)=>{
 const copy=await download(p);await c('noteTitle');await p.fill('#notes','Proteger notas');
 const before=await stored(p);copy.items[0].status=[0,0,1,0,1,0];
 assert.match(await restore(p,copy),/inválido/);assert.deepEqual(await stored(p),before);
});
check('29/09 · migração da versão 4.0 com dependência desatualizada',async p=>{
 const {format,phase,step,start,items}=await download(p);items[0].status=[0,0,1,0,1,0];items[0].notes='Nota 4.0';
 await restore(p,{format,phase,step,start,items});
 assert.deepEqual(await stat(p),[0,0,1,0,0,0]);assert.equal((await stored(p)).items[0].notes,'Nota 4.0');
});
check('29/10 · percentagem visível por incremento e gráfico, incluindo dispensas',async(p,c)=>{
 await c('check0');await p.locator('#phases').scrollIntoViewIfNeeded();await snap(p,'percentagens');
 for(let i=0;i<6;i++){
  await c('phase'+i);
  for(let n=i===0?1:0;n<=6;n++){
   if(n===4)await c('skip');else if(n>0&&n!==5&&!(i===0&&n===1))await c('check'+(n-1));
   if(n===4)continue;
   const node=p.locator('#phase'+i),pct=Math.round(n*100/6)+'%';
   assert.ok((await node.innerText()).includes(pct),pct);assert.equal(await node.locator('i.ok,i.na').count(),n);
   assert.equal(await p.textContent('#pct'),Math.round((6*i+n)*100/36)+'%');
  }
 }
},320,740);
check('29/11 · alvo das notas com altura de pelo menos 24 px',async p=>{
 await p.focus('#noteTitle');await snap(p,'notas-alvo');
 const {height}=await p.locator('#noteTitle').boundingBox();assert.ok(height>=24,'altura '+height);
});
check('29/13 · abrir segundo separador preserva o armazenamento da sessão',async(p,c)=>{
 await c('noteTitle');await p.fill('#notes','Primeira edição');
 const before=await stored(p);const other=await p.context().newPage();await other.goto(url);
 assert.deepEqual(await stored(p),before);
 await p.fill('#notes','Segunda edição');assert.equal((await stored(p)).items[0].notes,'Segunda edição');
 assert.ok(await p.isHidden('#storageAlert'));
});
check('29/14 · nomes acessíveis coerentes, HTML, seletores e navegação',async(p,c)=>{
 for(let i=0;i<6;i++){
  await c('phase'+i);
  const el=p.locator('#phase'+i),label=(await el.innerText()).replace(/\s+/g,' ').trim();
  assert.ok((await el.ariaSnapshot()).includes(label),label);
  assert.deepEqual(await p.evaluate(()=>{
   const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);
   return [...ids.filter((id,j)=>ids.indexOf(id)!==j),...[...document.querySelectorAll('[aria-labelledby],[aria-describedby],label[for]')].flatMap(e=>['aria-labelledby','aria-describedby','for'].flatMap(a=>(e.getAttribute(a)||'').split(' ').filter(id=>id&&!document.getElementById(id))))];
  }),[]);
 }
});

check('Referência aplicada · a dispensa antiga não autoriza a nova ronda',async(p,c)=>{
 const {agregarEtapa}=require('./relatorios/publicar.cjs');
 let r;
 for(const etapa of [1,2,3]){
  r=agregarEtapa(r,{formato:'grs.etapa.v1',tipo:'I1',etapa,execucao:'prova-'+etapa,agente:etapa===3?'Codex':'Claude Code',
   versao:'A',resultado:etapa===3?'aprovado':'concluido',ciclo:etapa===3?'C001':null,ronda:null,ambito:'Exemplo',problemas:[],
   concluidoEm:new Date(Date.UTC(2022,0,etapa)).toISOString(),testes:{passaram:1,falharam:0,bloqueados:0,pendentes:0},prova:'Ensaio local'});
 }
 const event=p.waitForEvent('filechooser');await c('chooseReports');
 await (await event).setFiles({name:'I1.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(r))});
 await p.waitForFunction(()=>document.querySelector('#reportMsg').textContent!=='');
 assert.deepEqual(await stat(p),[1,1,1,2,2,0]);await c('check5');assert.equal((await stat(p))[5],1);
 await c('step4');await p.fill('#b','B02');await c('apply');await c('skip');await c('check5');
 await snap(p,'dispensa-antiga');assert.deepEqual(await stat(p),[1,1,1,0,0,0]);
 await c('check3');assert.equal((await stat(p))[3],0);
 await p.fill('#b','B01');await c('apply');await c('skip');await c('check5');assert.equal((await stat(p))[5],1);
});
check('Cópia assíncrona · resposta tardia e duas cópias consecutivas',async(p,c)=>{
 await p.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:()=>new Promise(r=>window.terminar=r)},configurable:true}));
 await c('copy');await c('short');await p.evaluate(()=>window.terminar());
 assert.ok(await p.isHidden('#toast')||!/copiado/.test(await p.textContent('#toast')));
 await p.evaluate(()=>{delete navigator.clipboard;const t=document.createElement('textarea');t.id='prova';document.body.append(t)});
 await c('copy');await c('copy');await p.waitForFunction(()=>document.querySelector('#toast').textContent.includes('Texto copiado'));
 await p.focus('#prova');await p.keyboard.press('Control+v');
 assert.equal(await p.inputValue('#prova'),await p.inputValue('#body'));
});
check('Contraste do indicador e das entradas do histórico com deslocamento',async(p,c)=>{
 for(let j=0;j<10;j++)await c('check0');
 await p.locator('#journal > summary').click();await p.locator('#globalHistory > summary').click();
 const measurements=await p.evaluate(()=>{
  function luminance(rgb){
   return rgb.match(/\d+/g).slice(0,3).map(n=>n/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0)
  }
  const scores={};
  for(const node of document.querySelectorAll('#pct,#histGlobal .jEntry small,#histGlobal .jEntry strong')){
   node.scrollIntoView({block:'center'});
   let parent=node;
   while(parent&&getComputedStyle(parent).backgroundColor==='rgba(0, 0, 0, 0)')parent=parent.parentElement;
   const fg=getComputedStyle(node).color,bg=getComputedStyle(parent).backgroundColor;
   const x=luminance(fg),y=luminance(bg);scores[fg+' / '+bg]=(Math.max(x,y)+.05)/(Math.min(x,y)+.05);
  }
  return scores;
 });
 console.log('Contraste',measurements);assert.ok(Object.keys(measurements).length>=3);
 for(const ratio of Object.values(measurements))assert.ok(ratio>=4.5);
});
check('Tamanho da cópia JSON · rejeição de propriedades desconhecidas em cada nível',async p=>{
 const original=await download(p);
 for(const nivel of ['raiz','item']){
  const x=structuredClone(original);(nivel==='raiz'?x:x.items[0]).campoInesperado=[0,1,2];
  assert.match(await restore(p,x),/inválido/);assert.deepEqual(await stored(p),original);
 }
});
