'use strict';
// Regressão local. Executar só numa cópia descartável. Não usa contas nem o perfil do utilizador.
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {pathToFileURL}=require('node:url'),{createHash}=require('node:crypto');
const {chromium}=require('playwright');
const {agregarEtapa}=require('./relatorios/publicar.cjs');
const superReport=require('./prototipo/supervisao.cjs');
const root=path.resolve(__dirname,'..'),file='Dashboard_Gestor_Redes_Sociais.html';
const url=pathToFileURL(path.join(root,file)).href,key='gestor.redes.painel.v4';
const read=f=>fs.readFileSync(path.join(root,f),'utf8').replace(/\r\n/g,'\n');
const data=JSON.parse(read(file).match(/id="data">([\s\S]*?)<\/script>/)[1]);
const out=process.env.GRS_OUT||path.resolve('artifacts','regressao-local');
fs.mkdirSync(out,{recursive:true});
const log=(name,value)=>fs.writeFileSync(path.join(out,name+'.txt'),JSON.stringify(value,null,2));
const sha=s=>createHash('sha256').update(s).digest('hex');
const eq=assert.deepStrictEqual,ok=assert.ok,options={channel:'msedge',headless:true,chromiumSandbox:true};
const config={locale:'pt-PT',offline:true,serviceWorkers:'block',viewport:{width:1366,height:768}};
let browser;
test.before(async()=>{browser=await chromium.launch(options)});
test.after(async()=>{await browser?.close()});
const stored=p=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
const click=(p,id)=>p.locator('#'+id).click();
const text=(p,id)=>p.locator('#'+id).textContent();
const input=(p,id)=>p.locator('#'+id).inputValue();
const wait=(p,fn,arg)=>p.waitForFunction(fn,arg,{timeout:4000});
const send=(name,obj)=>({name,mimeType:'application/json',buffer:Buffer.from(typeof obj==='string'?obj:JSON.stringify(obj))});
async function upload(p,obj){
 await p.evaluate(()=>document.querySelector('#toast').hidden=true);
 await p.locator('#upload').setInputFiles(send('progresso.json',obj));
 await wait(p,()=>!document.querySelector('#toast').hidden);
 return text(p,'toast');
}
async function download(p){
 const event=p.waitForEvent('download');await click(p,'export');
 const f=await event;ok(f.suggestedFilename().endsWith('.json'));return JSON.parse(fs.readFileSync(await f.path(),'utf8'));
}
function scenario(title,fn,init){
 test(title,async t=>{
  const ctx=await browser.newContext(config),p=await ctx.newPage(),errors=[];
  p.setDefaultTimeout(5000);
  ctx.on('request',req=>{if(/^https?:/.test(req.url())&&req.url()!=='http://127.0.0.1:49217/dashboard')errors.push('rede')});
  ctx.on('weberror',e=>errors.push(e.error().message));
  p.on('console',m=>{if(m.type()==='error')errors.push('consola '+m.type())});
  let accept=true; p.on('dialog',d=>accept?d.accept():d.dismiss());
  try{
   if(init)await p.addInitScript(init);
   await p.goto(url);await fn(p,id=>click(p,id),b=>accept=b,t);
   eq(errors,[]);
  }finally{await ctx.close()}
 })
}
scenario('DASH-001 · uma ronda demasiado longa não se transforma noutra válida',async(p,c)=>{
 await c('step3');await p.fill('#b','B100');await c('apply');
 eq((await stored(p)).items[0].b,'B01');
});
scenario('DASH-002 · um ciclo demasiado longo não é truncado ao aplicar',async(p,c)=>{
 await c('step4');await p.fill('#c','C1000');await c('apply');
 eq((await stored(p)).items[0].c,'C001');
});
for(const acao of ['reset','import']){
 scenario('DASH-003 · preservar gravação mais recente perante '+acao+' num separador antigo',async(p,c)=>{
  const anterior=await download(p);
  const outra=await p.context().newPage();outra.on('dialog',d=>d.accept());await outra.goto(url);
  await c('noteTitle');await p.fill('#notes','Edição mais recente');
  if(acao==='reset')await click(outra,'reset');
  else await upload(outra,anterior);
  eq((await stored(p)).items[0].notes,'Edição mais recente');
  ok((await text(outra,'storageAlert')).includes('Outro separador'));
 });
}
scenario('DASH-004 · aviso de referências pendentes sobrevive à troca de passo',async(p,c)=>{
 await c('step3');await p.fill('#c','C010');await c('step1');await c('step4');await c('copy');
 ok((await text(p,'toast')).includes('Aplica as referências'));
 eq(await input(p,'c'),'C010');
});
scenario('DASH-005 · histórico global acessível com Tab e PageDown',async(p,c)=>{
 for(let i=0;i<8;i++)await c('check0');
 await p.locator('#journal > summary').click();await p.locator('#globalHistory > summary').click();
 await p.keyboard.press('Tab');eq(await p.evaluate(()=>document.activeElement.id),'histGlobal');
 await p.keyboard.press('PageDown');await wait(p,()=>document.getElementById('histGlobal').scrollTop>0);eq(await p.locator('#histGlobal').getAttribute('tabindex'),'0');
});
scenario('DASH-006 · contraste do passo dispensado e selecionado',async(p,c)=>{
 await c('check2');await c('skip');await c('step3');
 const ratio=await p.evaluate(()=>{
  const lum=v=>v.match(/\d+/g).slice(0,3).map(n=>n/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
  const fg=lum(getComputedStyle(document.querySelector('#step3 strong')).color);
  const bg=lum(getComputedStyle(document.querySelector('#step3').parentNode).backgroundColor);
  return (bg+.05)/(fg+.05)
 });
 log('contraste',{ratio});ok(ratio>=4.5,'Contraste '+ratio);
});
scenario('DASH-007 · botões do cabeçalho alinhados em 320 px',async p=>{
 await p.setViewportSize({width:320,height:740});
 const hs=await p.locator('.toolbar .actions button').evaluateAll(bs=>bs.map(b=>b.getBoundingClientRect().height));eq(new Set(hs).size,1);
});

async function pasteProbe(p){
 await p.bringToFront();
 await p.evaluate(()=>{const t=document.createElement('textarea');t.id='destinoTeste';t.setAttribute('aria-label','Colagem isolada');document.body.append(t)});
}
async function paste(p,expected){
 const field=p.locator('#destinoTeste');await field.fill('');await field.focus();
 await p.keyboard.press('Control+v');
 ok(await field.evaluate((el,v)=>el.value===v,expected),'Divergência de colagem');
 await field.fill('');
}
async function copyCheck(p,id,expected,msg='copiad'){
 const before=await stored(p);
 await p.evaluate(()=>document.querySelector('#toast').hidden=true);
 await click(p,id);
 await wait(p,m=>{const t=document.querySelector('#toast');return !t.hidden&&t.textContent.toLowerCase().includes(m)},msg);
 await paste(p,expected);
 eq(await stored(p),before);
}
scenario('31 integrais e 31 curtos · colagem real, atribuição, textos e navegação',async(p,c)=>{
 const refs=JSON.parse(read('qa/prototipo/pedidos-curtos.sha256.json'));
 const results=[],unique=new Set();
 const titles=['Fundação técnica, autenticação e biblioteca de vídeos','Calendário e aprovações','Publicação e recuperação','Indicadores e CRM','IA e aceitação do piloto','Integrações autorizadas'];
 await pasteProbe(p);
 async function verify(src,expectedPath,i,j){
  eq(src.path,expectedPath);eq(src.body,read(expectedPath));
  ok(!src.body.includes('\uFFFD')&&!src.short.includes('\uFFFD'));
  ok(src.short.includes(expectedPath)&&src.short.includes('etapa '+(j+1)+' de I'+(i+1)));
  eq(sha(src.short),refs[expectedPath]);
  eq(await text(p,'agent'),[2,4].includes(j)?'Codex':'Claude Code');
  eq(await text(p,'file'),expectedPath);
  for(const mode of ['full','short']){
   await c(mode);const v=mode==='full'?src.body:src.short;
   eq(sha(await input(p,'body')),sha(v));ok(!unique.has(v));unique.add(v);
   await copyCheck(p,'copy',v,'texto copiado');eq(await text(p,'pct'),'0%');
   results.push({ficheiro:expectedPath,modo:mode,agente:await text(p,'agent'),carateres:v.length,sha256:sha(v),colagem:true});
   log('copias',results);
  }
 }
 await c('phase0');await c('step0');await c('start');await verify(data.init,'INICIAR.txt',0,0);
 ok((await text(p,'hint')).includes('apenas uma'));await c('dev');
 for(const [i,phase] of data.phases.entries()){
  await c('phase'+i);eq(await text(p,'title'),titles[i]);eq(await text(p,'scope'),phase.scope);
  ok(phase.scope.length>5);eq(await text(p,'count'),'0 de 6');
  for(const [j,dir] of ['','auditoria/','codex/','correcoes/','codex/revalidar/'].entries()){
   await c('step'+j);await verify(phase.steps[j],'prompts/'+dir+'I'+(i+1)+'.md',i,j);
   await c('forward');eq((await stored(p)).step,j+1);
  }
  eq(await text(p,'agent'),'Tu');await c('forward');eq((await stored(p)).phase,(i+1)%6);
 }
 eq(results.length,62);await c('resume');eq((await stored(p)).phase,0);
});
scenario('Guia · 19 comandos e prompts de preparação e auditoria, sem progresso',async(p,c)=>{
 await pasteProbe(p);await p.locator('#winShell summary').click();
 for(let i=0;i<19;i++)await copyCheck(p,'wc'+i,await text(p,'wv'+i));
 for(const [btn,source] of [['envCopy',data.environment],['preCopy',data.audit]]){
  eq(source.body,read(source.path));await copyCheck(p,btn,source.body);
 }
 eq(await text(p,'preCount'),'0 / 28');eq(await text(p,'winCount'),'0 / 12');
 await p.locator('#winChecks summary').click();await c('winCheck0');
 await p.locator('#preDetails summary').click();await c('crit0');
 await p.reload();eq(await text(p,'preCount'),'1 / 28');eq(await text(p,'winCount'),'1 / 12');eq(await text(p,'pct'),'0%');
});
scenario('Cópia alternativa, seleção manual, Ctrl+C e Ctrl+V',async(p,c)=>{
 await pasteProbe(p);
 await p.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:undefined,configurable:true}));
 await copyCheck(p,'copy',data.init.body);await copyCheck(p,'copy',data.init.body);
 await p.evaluate(()=>{Object.defineProperty(navigator,'clipboard',{value:{writeText:async()=>{throw new Error('recusada')}}});document.execCommand=()=>false});
 await c('short');await c('copy');ok((await text(p,'toast')).includes('Ctrl+C'));await c('select');
 await p.keyboard.press('Control+c');await paste(p,data.init.short);eq(await text(p,'pct'),'0%');
});

scenario('36 passos · marcar, reabrir, percentagens e recuperação dos três estados',async(p,c,accept)=>{
 const counts=[],refs=[0,17,33,50,67,83,100];
 async function progress(n){
  eq(await text(p,'pct'),Math.round(100*n/36)+'%');
  eq(await text(p,'summary'),n+' de 36 passos tratados');
  eq(await p.locator('#phases .ticks .ok,#phases .ticks .na').count(),n);
  if(n%6===0){eq(await text(p,'pct'),refs[n/6]+'%');counts.push([n,refs[n/6]])}
 }
 const initial=await download(p);eq(initial,await stored(p));await progress(0);
 await c('check5');await progress(0);await c('phase1');await c('check4');await progress(0);
 for(const i of [0,1,2,3])await c('check'+i);
 await c('check4');await c('check5');eq((await stored(p)).items[1].status[5],0);await c('reset');
 for(let i=0;i<6;i++){
  await c('phase'+i);await c('step3');
  await p.fill('#c','C01'+i);await p.fill('#b','B0'+(i+1));await c('apply');
  if(!await p.isVisible('#notes'))await c('noteTitle');await p.fill('#notes','I'+(i+1)+' · Ação <b>sem HTML</b>');
  for(let k=0;k<6;k++){
   const n=i*6+k;
   if(k===5){accept(false);await c('check5');accept(true);await progress(n)}
   await c('check'+k);await progress(n+1);eq(await text(p,'count'),(k+1)+' de 6');
   await c('check'+k);await progress(n);await c('check'+k);
  }
  if(i===2){
   const part=await download(p);eq(part,await stored(p));
   await p.reload();eq(part,await stored(p));
   await c('reset');await upload(p,part);eq(await stored(p),part);
  }
 }
 const full=await download(p);eq(full,await stored(p));await progress(36);
 await p.reload();eq(await stored(p),full);ok(await p.locator('#resume').isDisabled());
 accept(false);await c('reset');eq(await stored(p),full);
 await p.locator('#upload').setInputFiles(send('vazio.json',initial));await p.evaluate(()=>new Promise(r=>setTimeout(r,80)));eq(await stored(p),full);
 accept(true);await c('phase0');await c('check2');let x=await stored(p);
 eq(x.items[0].status,[1,1,0,0,0,0]);eq(x.items[5].status,[1,1,1,1,1,0]);
 await c('resume');eq((await stored(p)).step,2);await c('check2');await c('only');eq((await stored(p)).items[0].status,[1,1,1,2,0,0]);
 await c('skip');await c('skip');eq((await stored(p)).items[0].status,[1,1,1,2,2,0]);
 eq(await p.locator('#list .na').count(),2);await c('skip');eq((await stored(p)).items[0].status,[1,1,1,0,0,0]);
 await c('reset');await progress(0);await upload(p,full);eq(await stored(p),full);
 await upload(p,initial);eq(await stored(p),initial);
 log('percentagens',counts);
});
scenario('JSON anterior, inválido, incompleto, excessivo e fora de limites',async(p,c)=>{
 await c('phase3');await c('check0');await c('noteTitle');await p.fill('#notes','Ação conservada');
 const valid=await download(p);
 for(const v of ['', '{',null,[],{}, {...valid,format:'x'},{...valid,phase:6},{...valid,step:-1},{...valid,items:[]},
  {...valid,brief:'curto'},{...valid,preparation:[0]}, {...valid,items:valid.items.map(x=>({...x,c:'C000'}))},
  {...valid,items:valid.items.map(x=>({...x,status:[1,1,0,0,0,1]}))},
  {...valid,items:valid.items.map(x=>({...x,notes:'x'.repeat(4001)}))}]){
  assert.match(await upload(p,v),/inválido/);eq(await stored(p),valid)
 }
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'grs-limite-')),large=path.join(dir,'excessivo.json');
 try{
  const fd=fs.openSync(large,'wx');fs.ftruncateSync(fd,64000001);fs.closeSync(fd);
  await p.evaluate(()=>document.querySelector('#toast').hidden=true);
  await p.locator('#upload').setInputFiles(large);await wait(p,()=>!document.querySelector('#toast').hidden);
  assert.match(await text(p,'toast'),/inválido/);eq(await stored(p),valid);
 }finally{fs.unlinkSync(large);fs.rmdirSync(dir)}
 const old={format:key,phase:3,step:0,start:false,items:valid.items};
 await c('reset');await upload(p,old);eq((await stored(p)).items,old.items);
 eq(await text(p,'winCount'),'0 / 12');eq(await text(p,'preCount'),'0 / 28');
});
scenario('Referências válidas e inválidas, nova ronda e cópia sem referências obsoletas',async(p,c)=>{
 await c('step3');
 for(const [a,b] of [['C000','B01'],['C1000','B01'],['C002','B00'],['C002','B100'],['',''],['abc','01']]){
  await p.fill('#c',a);await p.fill('#b',b);await c('apply');assert.match(await text(p,'toast'),/C001 a C999/);
  await c('select');assert.match(await text(p,'toast'),/Aplica/);
  eq((await stored(p)).items[0].c,'C001');
 }
 await pasteProbe(p);
 for(const [a,b] of [['C001','B01'],['C002','B02'],['C010','B05'],['C999','B99']]){
  await p.fill('#c',a);await p.fill('#b',b);await c('apply');
  await copyCheck(p,'copy',data.phases[0].steps[3].short.replaceAll('C001',a).replaceAll('B01',b));
  await c('full');eq(await input(p,'body'),read('prompts/correcoes/I1.md'));
 }
 for(let i=0;i<6;i++)await c('check'+i);
 await p.fill('#b','B08');await c('apply');eq((await stored(p)).items[0].status,[1,1,1,0,0,0]);
});
for(const tipo of ['quota','indisponivel','corrompido']){
 scenario('Recuperação após armazenamento '+tipo,async(p,c)=>{
  await p.addInitScript(({key,tipo})=>{
   if(tipo==='quota')Storage.prototype.setItem=()=>{throw new DOMException('quota','QuotaExceededError')};
   if(tipo==='indisponivel')Object.defineProperty(window,'localStorage',{get:()=>{throw new DOMException('indisponível','SecurityError')}});
   if(tipo==='corrompido')localStorage.setItem(key,'{');
  },{key,tipo});
  await p.reload();await c('check0');await c('noteTitle');await p.fill('#notes','Recuperar');
  ok(await p.locator('#storageAlert').isVisible());assert.match(await text(p,'saveState'),/Sem gravação/);
  const x=await download(p);eq(x.items[0].notes,'Recuperar');eq(x.items[0].status[0],1);
  if(tipo==='corrompido')eq(await p.evaluate(k=>localStorage.getItem(k),key),'{');
  const fresh=await p.context().newPage();fresh.on('dialog',d=>d.accept());await fresh.goto(url);
  await upload(fresh,x);eq(await stored(fresh),x);
 });
}
test('Perfil temporário · reinício real do Edge com progresso parcial e completo',async()=>{
 const profile=fs.mkdtempSync(path.join(os.tmpdir(),'grs-perfil-'));
 let expected;
 try{
  for(const stage of [0,1,2]){
   const ctx=await chromium.launchPersistentContext(profile,{...options,...config});
   try{
    const p=ctx.pages()[0];p.setDefaultTimeout(5000);p.on('dialog',d=>d.accept());await p.goto(url);
    if(expected)eq(await stored(p),expected);
    if(!stage){
     await click(p,'phase2');await click(p,'step4');await p.fill('#c','C010');await p.fill('#b','B05');await click(p,'apply');await click(p,'check0');
     await click(p,'noteTitle');await p.fill('#notes','Persistência · I3');
    }
    if(stage===1){
     eq(await input(p,'notes'),'Persistência · I3');eq(await input(p,'b'),'B05');eq(await p.locator('#short').getAttribute('aria-pressed'),'true');
     await click(p,'reset');
     for(let i=0;i<6;i++){await click(p,'phase'+i);for(const n of [0,1,2])await click(p,'check'+n);await click(p,'skip');await click(p,'done')}
    }
    if(stage===2)eq(await text(p,'pct'),'100%');
    expected=await stored(p);
   }finally{await ctx.close()}
  }
 }finally{
  if(path.dirname(profile)===path.resolve(os.tmpdir())&&path.basename(profile).startsWith('grs-perfil-')&&!fs.lstatSync(profile).isSymbolicLink())fs.rmSync(profile,{recursive:true,force:true,maxRetries:3})
 }
});
scenario('Teclado, foco, diálogo e nomes acessíveis',async(p,c)=>{
 await p.keyboard.press('Tab');eq(await p.evaluate(()=>document.activeElement.id),'guide');
 await p.keyboard.press('Enter');ok(await p.locator('#help').isVisible());
 await p.keyboard.press('Escape');eq(await p.evaluate(()=>document.activeElement.id),'guide');
 await p.keyboard.press('Tab');eq(await p.evaluate(()=>document.activeElement.id),'import');
 await p.keyboard.press('Shift+Tab');eq(await p.evaluate(()=>document.activeElement.id),'guide');
 await p.focus('#check1');await p.keyboard.press('Space');eq(await p.evaluate(()=>document.activeElement.id),'check1');ok(await p.isChecked('#check1'));
 ok(await p.evaluate(()=>getComputedStyle(document.activeElement).outlineStyle!=='none'));
 eq(await p.evaluate(()=>[...document.querySelectorAll('button,input,textarea,select')].filter(e=>e.getClientRects().length&&!e.textContent.trim()&&!e.labels?.length&&!e.getAttribute('aria-label')&&!e.getAttribute('aria-labelledby')).map(e=>e.id)),[]);
});

scenario('DASH-008 · ajuda abre no início e devolve o foco em ecrã estreito',async(p,c)=>{
 await p.setViewportSize({width:375,height:812});
 for(let i=0;i<2;i++){
  await c('guide');
  eq(await p.locator('#help').evaluate(d=>d.scrollTop),0);
  eq(await p.evaluate(()=>document.activeElement.tagName),'H2');
  await p.locator('#help').evaluate(d=>d.scrollTop=d.scrollHeight);
  await p.keyboard.press('Escape');
  eq(await p.evaluate(()=>document.activeElement.id),'guide');
 }
});

async function localPage(p){
 const local='http://127.0.0.1:49217/dashboard';
 await p.route(local,route=>route.fulfill({contentType:'text/html; charset=utf-8',body:read(file)}));
 await p.goto(local);
}
// O seletor é substituído. Diretórios, ficheiros e leituras são reais, no armazenamento privado do contexto.
async function directory(p,dir,files,button){
 const result=await p.evaluate(async ({dir,files})=>{
  const origin=await navigator.storage.getDirectory(),root=await origin.getDirectoryHandle(dir,{create:true});
  for(const [name,value] of Object.entries(files)){
   const bits=name.split('/'),file=bits.pop();let d=root;
   for(const bit of bits)d=await d.getDirectoryHandle(bit,{create:true});
   const h=await d.getFileHandle(file,{create:true}),writer=await h.createWritable();
   await writer.write(typeof value==='string'?value:JSON.stringify(value));await writer.close()
  }
  window.showDirectoryPicker=async options=>{
   if(options.mode!=='read')throw Error('Modo inesperado');return root
  };
  return [root.name,root instanceof FileSystemDirectoryHandle,await root.queryPermission({mode:'read'})];
 },{dir,files});
 eq(result,[dir,true,'granted']);await click(p,button);
}
function prelim(tipo){
 const r=JSON.parse(read('qa/relatorios/modelo-'+tipo+'.json'));
 Object.assign(r,{execucao:'isolado-'+tipo,concluidoEm:'2022-01-01T10:00:00.000Z',decisao:'aprovado'});
 const count={W08:15,A01:33,A03:15,A04:3,A11:31,A12:31,A13:62,A23:11};
 for(const [id,v] of Object.entries(r.itens)){
  v.estado='passou';v.prova='Teste sintético. Sem valor de aprovação.';
  if('valor' in v)v.valor=count[id]||0;
 }
 return r;
}
async function reports(p,list,invalid=false){
 await p.evaluate(()=>document.querySelector('#reportMsg').textContent='');
 const event=p.waitForEvent('filechooser');await click(p,'chooseReports');
 await (await event).setFiles(list.map(x=>send((x.tipo||'I1')+'.json',x)));
 await wait(p,()=>!!document.querySelector('#reportMsg').textContent);
 eq(await p.locator('#reportMsg').evaluate(el=>el.classList.contains('bad')),invalid,await text(p,'reportMsg'));
}
function stages(id){
 let r,n=0;
 const add=(etapa,resultado,versao,ronda=null,states=[],ciclo='C001')=>{
  ++n;
  const problemas=states.flatMap((estado,j)=>!estado?[]:[{id:'CX-'+id+'-C001-00'+(j+1),estado,gravidade:'alta',titulo:'Título '+(j+1),prova:'Prova local '+id+' <img src=x>'}]);
  r=agregarEtapa(r,{tipo:id,formato:'grs.etapa.v1',execucao:id+'-e'+n,concluidoEm:new Date(Date.UTC(2021,0,n)).toISOString(),etapa,agente:[3,5].includes(etapa)?'Codex':'Claude Code',resultado,ciclo:etapa>=3?ciclo:null,ronda,versao,ambito:ciclo==='C001'?'Âmbito inicial':'Âmbito revisto',prova:'Evidência local',testes:{passaram:3,falharam:+(resultado==='correcoes'),bloqueados:0,pendentes:+(resultado==='prova_manual')},problemas});
  return r;
 };
 add(1,'concluido','A');add(2,'concluido','A');
 return add;
}
scenario('Pasta e ficheiros · W01–W12 e A01–A28, dados antigos e inválidos',async(p,c)=>{
 await localPage(p);await c('check0');await c('noteTitle');await p.fill('#notes','Conservar');
 const a=prelim('auditoria'),w=prelim('windows');
 await directory(p,'relatorios-codex',{'windows.json':w,'auditoria.json':a},'connectFolder');
 await wait(p,()=>document.getElementById('linkStatus').textContent.includes('Última leitura'));
 eq(await text(p,'preCount'),'28 / 28');eq(await text(p,'winCount'),'12 / 12');await c('stopReports');
 const initial=await stored(p);eq(initial.items[0].notes,'Conservar');eq(initial.items[0].status,[1,0,0,0,0,0]);
 await reports(p,[w,a]);eq(await stored(p),initial);
 for(const list of [[{...a,execucao:'antigo',concluidoEm:'2019-01-01T00:00:00.000Z'}],['{'],[w,w],[{...a,itens:{}}]]){
  await reports(p,list,true);eq(await stored(p),initial)
 }
 await p.reload();eq(await stored(p),initial);
});
scenario('I1–I6 · duas rondas, histórico, filtros, próxima prompt, decisão e reabertura',async(p,c)=>{
 await localPage(p);const ids=data.phases.map(x=>x.id),add=ids.map(stages);
 const all=(...args)=>add.map(fn=>fn(...args));
 const first=all(3,'correcoes','A',null,['aberto','aberto']);
 eq(await input(p,'autoBody'),'');await c('noteTitle');await p.fill('#notes','Nota preservada');await pasteProbe(p);
 await directory(p,'relatorios-codex',Object.fromEntries(first.map(r=>[r.tipo+'.json',r])),'connectFolder');
 await wait(p,()=>document.getElementById('linkStatus').textContent.includes('Última leitura'));
 eq(await text(p,'pct'),'50%');
 async function checkPlan(agent,round){
  for(const [i,id] of ids.entries()){
   await c('phase'+i);eq(await text(p,'autoLabel'),'Copiar para '+agent);
   const v=await input(p,'autoBody');
   for(const token of [id,'C001',round,'CX-'+id+'-C001-002','Prova local',agent])ok(v.includes(token),token);
   eq(await p.locator('#nextPrompt img,#histTrail img').count(),0);
   if(i===0){
    await c('autoView');const before=await stored(p);
    await copyCheck(p,'autoCopy',v);await c('autoSelect');eq(await stored(p),before);eq(before.items[0].notes,'Nota preservada');
   }
  }
 }
 await checkPlan('Claude Code','B01');
 const candidate=all(4,'candidato','B','B01',['corrigido','corrigido']);
 await directory(p,'relatorios-codex',Object.fromEntries(candidate.map(r=>[r.tipo+'.json',r])),'refreshReports');
 await wait(p,()=>document.getElementById('summary').textContent.includes('24 de 36'));await c('stopReports');
 await checkPlan('Codex','B01');
 await reports(p,all(5,'correcoes','B','B01',['validado','persiste']));await checkPlan('Claude Code','B02');
 await c('phase0');await p.locator('#journal > summary').click();const active=await input(p,'autoBody');
 await p.selectOption('#histA','1');eq(await input(p,'autoBody'),active);await p.selectOption('#histA','2');
 assert.match(await text(p,'issueDiff'),/CX-I1-C001-002/);
 await p.selectOption('#issueFilter','closed');eq(await p.locator('#histIssues > *').count(),1);
 await p.selectOption('#issueFilter','all');eq(await p.locator('#histIssues > *').count(),2);
 await p.locator('#globalHistory > summary').click();
 for(const [width,height] of [[375,812],[1366,768]]){
  await p.setViewportSize({width,height});
  if(!await p.isVisible('#autoBody'))await c('autoView');
  for(const sel of ['#journal','#nextPrompt','#histTrail']){
   await p.locator(sel).evaluate(el=>el.scrollIntoView({block:'start'}));
   await p.screenshot({path:path.join(out,'historico-'+width+sel.slice(1)+'.png')});
   ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  }
 }
 await p.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
 const ax=await p.evaluate(async()=>{
  const results=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
  return {passes:results.passes.length,violations:results.violations.map(v=>[v.id,v.nodes.map(n=>[n.target,n.failureSummary])]),inconclusivos:results.incomplete.map(v=>[v.id,v.nodes.map(n=>n.target)])};
 });
 log('axe-historico',ax);eq(ax.violations,[]);
 await reports(p,all(4,'candidato','C','B02',[null,'corrigido']));await checkPlan('Codex','B02');
 const final=all(5,'aprovado','C','B02',[null,'validado']);await reports(p,final);
 eq(await text(p,'pct'),'83%');ok((await stored(p)).items.every(x=>x.status[5]===0));
 for(const [i] of ids.entries()){
  await c('phase'+i);eq(await input(p,'autoBody'),'');eq(await p.locator('#histTrail > .jEntry').count(),7);
  eq(await input(p,'histA'),'4');eq(await input(p,'histB'),'6');await c('check5')
 }
 eq(await text(p,'pct'),'100%');const approved=await download(p);await reports(p,final);eq(await stored(p),approved);
 const bad=structuredClone(final[0]);bad.historico[2].agente='Claude Code';await reports(p,[bad],true);eq(await stored(p),approved);
 const incoherent=structuredClone(final[0]);incoherent.historico.pop();await reports(p,[incoherent],true);eq(await stored(p),approved);
 await p.reload();eq(await stored(p),approved);
 await c('phase0');await reports(p,[add[0](3,'correcoes','A',null,['reaberto'],'C002')]);
 assert.match(await text(p,'scopeDiff'),/Âmbito diferente/);assert.match(await input(p,'autoBody'),/C002/);
 ok((await stored(p)).items.every(x=>x.status[5]===0));
 await c('reset');await upload(p,approved);eq(await stored(p),approved);
 await c('reset');const legacy=structuredClone(first[0]);delete legacy.historico;
 await reports(p,[legacy]);eq((await stored(p)).reports.I1.historico.length,3);
});
scenario('Prova manual e dispensas automáticas sem aprovação humana',async(p,c)=>{
 const r=stages('I1')(3,'prova_manual','A',null,['manual']);await reports(p,[r]);
 eq((await stored(p)).items[0].status,[1,1,1,2,0,0]);eq(await text(p,'autoLabel'),'Copiar para Codex');
 await c('reset');await reports(p,[stages('I1')(3,'aprovado','A')]);eq((await stored(p)).items[0].status,[1,1,1,2,2,0]);
});

scenario('Pastas de validação e supervisão · I1–I6, reversão, duplicados e registos parciais',async(p,c)=>{
 await localPage(p);
 const real=(id,day,status)=>{
  const r=JSON.parse(read('qa/relatorios/modelo-ciclo-real.json'));
  Object.assign(r,{incremento:id,execucao:'exec-'+day,concluidoEm:'2022-01-'+day+'T06:00:00.000Z',resultado:status});
  for(const [k,v] of Object.entries(r.criterios)){
   v.estado=status==='validado'||k!=='R08'?'passou':status;v.prova='Prova '+id+' '+k;
  }
  return r;
 };
 for(const k of [0,1,2])await c('check'+k);await c('skip');await c('done');
 const decision=(await stored(p)).items;
 const v={},sp={};
 for(const {id} of data.phases){
  for(const [part,day,status] of [['a','04','falhou'],['b','03','validado'],['c','04','falhou']]){
   v[id+'/'+part+'/VALIDACAO_REAL.json']=real(id,day,status);
   sp[id+'/'+part+'/SUPERVISAO_12.json']=superReport(id,day,status==='validado'?'passou':status);
  }
 }
 v['I2/d/VALIDACAO_REAL.json']='{';sp['I1/d/SUPERVISAO_12.json']='{';
 await directory(p,'validacao-ciclo-real',v,'vFolder');
 await wait(p,()=>document.getElementById('vSource').textContent.includes('Verificado'));
 assert.match(await text(p,'vProblems'),/incompleto/);
 await directory(p,'supervisao-12',sp,'spFolder');
 await wait(p,()=>document.getElementById('spNote').textContent.includes('Novos relatórios'));
 assert.match(await text(p,'spProblems'),/incompleto/);
 const st=await stored(p);
 for(const rows of [st.realChecks,st.supervisions]){
  eq(rows.length,6);
  for(const [i,row] of rows.entries()){
   eq(row.history.length,2);eq(row.report.incremento,'I'+(i+1));eq(row.report.resultado,'falhou');
   eq(row.checks.length,12);eq(row.checks[7],false);eq(row.checks.filter(Boolean).length,11);
   ok(row.history[0].concluidoEm<row.history[1].concluidoEm);
  }
 }
 await c('vStop');await c('spStop');
 for(let i=0;i<6;i++){
  await c('phase'+i);
  for(const id of ['frFixText','frReviewText','sfFixText','sfReviewText']){
   const v=await input(p,id);ok(v.includes('R08')&&v.includes('I'+(i+1)),id);
  }
 }
 await c('phase0');eq((await stored(p)).items,decision);
 const history=await download(p);await c('reset');await upload(p,history);eq(await stored(p),history);
 await p.reload();eq(await stored(p),history);
 await directory(p,'validacao-ciclo-real',{'I1/d/VALIDACAO_REAL.json':real('I1','05','validado')},'vFolder');
 await wait(p,()=>document.getElementById('realCount').textContent.includes('12 / 12'));
 await directory(p,'supervisao-12',{'I1/d/SUPERVISAO_12.json':superReport('I1','05')},'spFolder');
 await wait(p,()=>document.getElementById('sfReviewText').value==='');
 for(const id of ['frFixText','frReviewText','sfFixText','sfReviewText'])eq(await input(p,id),'');
 assert.match(await input(p,'svBody'),/Nenhum · 12\/12/);eq((await stored(p)).items,decision);
});
scenario('Seleção e colagem de validação, supervisão e seguimentos em HTML direto',async(p,c)=>{
 await pasteProbe(p);
 for(let i=0;i<6;i++){
  await c('phase'+i);await p.selectOption('#realLimit',String(i+1));await p.selectOption('#frLimit',String(i+2));
  eq(await input(p,'realBody'),read(data.real.path).replaceAll('{{FASE}}','I'+(i+1)).replaceAll('{{LIMITE}}',String(i+1)));
  const sv=await input(p,'svBody');ok(sv.includes('I'+(i+1))&&sv.includes((i+2)+' rondas'));
 }
 await c('phase0');const vr=JSON.parse(read('qa/relatorios/modelo-ciclo-real.json'));
 Object.assign(vr,{execucao:'ensaio-local',concluidoEm:'2022-01-03T06:00:00.000Z',resultado:'falhou'});
 Object.values(vr.criterios).forEach((v,i)=>{v.estado=['falhou','pendente','bloqueado'][i]||'passou';v.prova='Prova isolada'});
 await p.locator('#realInput').setInputFiles(send('VALIDACAO_REAL.json',vr));await wait(p,()=>document.getElementById('svBody').value.includes('ensaio-local'));
 await p.locator('#spInput').setInputFiles(send('SUPERVISAO_12.json',superReport('I1','04','falhou')));await wait(p,()=>!!document.getElementById('sfReviewText').value);
 for(const id of ['real','sv','frFix','frReview','sfFix','sfReview']){
  const body=id+(['real','sv'].includes(id)?'Body':'Text'),v=await input(p,body);
  if(id.startsWith('fr'))for(const k of ['R01','R02','R03','ensaio-local','Prova isolada'])ok(v.includes(k),id+' '+k);
  if(id.startsWith('sf'))ok(v.includes('R08'));
  await copyCheck(p,id+'Copy',v);
  const el=p.locator('#'+id+'Select');if(!await el.isVisible())await p.locator('#'+(id==='real'?'realText':id+'View')+' > summary').click();
  await el.click();ok(await p.locator('#'+body).evaluate(t=>t.selectionStart===0&&t.selectionEnd===t.value.length));
 }
 eq(await text(p,'pct'),'0%');
});

