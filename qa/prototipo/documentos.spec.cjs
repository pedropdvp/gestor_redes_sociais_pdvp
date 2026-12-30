// Ensaios auxiliares dos documentos HTML. Não substituem os testes funcionais QA-01 a QA-48.
const { test, expect } = require('playwright/test');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const root = resolve(__dirname, '../..');
const url = path => pathToFileURL(resolve(root,path)).href;
const plan = url('docs/plano/Plano_Videos_Redes_Sociais.html');
test.beforeEach(async({context})=>{
  await context.route(/^https?:\/\//,route=>route.abort());
});
test('Protótipo · abre a agenda e distingue vídeos de publicações',async({page})=>{
  await page.goto(plan);
  await expect(page.getByRole('status')).toContainText('Vídeos na agenda — 3 · Total de publicações — 4');
  await expect(page.locator('#agenda .event')).toHaveCount(3);
  await expect(page.locator('#agenda')).toContainText('TikTok com lembrete');
});
test('Protótipo · adiciona um lote, recusa a duplicação e repõe o cenário',async({page})=>{
  await page.goto(plan);
  const add=page.getByRole('button',{name:'Adicionar à agenda'});
  await add.click();
  await expect(page.getByRole('status')).toContainText('Vídeos na agenda — 5 · Total de publicações — 8');
  await add.click();
  await expect(page.getByRole('status')).toContainText('Já existe uma publicação');
  await expect(page.locator('#agenda .event')).toHaveCount(5);
  await page.getByRole('button',{name:'Repor exemplo'}).click();
  await expect(page.locator('#agenda .event')).toHaveCount(3);
});
test('Protótipo · não grava um lote sem uma rede selecionada',async({page})=>{
  await page.goto(plan);
  for(const name of ['Instagram','Facebook'])await page.getByRole('checkbox',{name,exact:true}).uncheck();
  await page.getByRole('button',{name:'Adicionar à agenda'}).click();
  await expect(page.getByRole('status')).toContainText('pelo menos um vídeo e uma rede');
  await expect(page.locator('#agenda .event')).toHaveCount(3);
});
const dashboard=url('Dashboard_Gestor_Redes_Sociais.html');
test('Painel · todas as 31 prompts e a cópia sem marcar progresso',async({page})=>{
 await page.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>{window.copied=t}}}));
 await page.goto(dashboard);
 const verify=async path=>{
   const expected=readFileSync(resolve(root,path),'utf8').replaceAll('\r\n','\n');
   await expect(page.locator('#body')).toHaveValue(expected);
   await page.locator('#copy').click();
   expect(await page.evaluate(()=>window.copied)).toEqual(expected);
   await page.locator('#short').click();
   expect(await page.locator('#body').inputValue()).toContain(path);
   await page.locator('#full').click();
 };
 await page.locator('#winShell summary').click();
 for(let i=0;i<19;i++){
  await page.locator('#wc'+i).click();
  expect(await page.evaluate(()=>window.copied)).toEqual(await page.locator('#wv'+i).textContent());
 }
 await expect(page.locator('#winCount')).toHaveText('0 / 12');
 await page.locator('#winNext').click();await expect(page.locator('#envCopy')).toBeFocused();
 await page.locator('#envCopy').click();
 expect(await page.evaluate(()=>window.copied)).toEqual(readFileSync(resolve(root,'prompts/codex/VERIFICAR_WINDOWS_11.txt'),'utf8').replaceAll('\r\n','\n'));
 await expect(page.locator('#winCount')).toHaveText('0 / 12');
 await page.locator('#envNext').click();await expect(page.locator('#preCopy')).toBeFocused();
 await page.locator('#preCopy').click();
 expect(await page.evaluate(()=>window.copied)).toEqual(readFileSync(resolve(root,'prompts/codex/AUDITORIA_DASHBOARD.txt'),'utf8').replaceAll('\r\n','\n'));
 await expect(page.locator('#preCount')).toHaveText('0 / 28');
 const live=readFileSync(resolve(root,'prompts/codex/VALIDAR_CICLO_REAL_WINDOWS_11.txt'),'utf8').replaceAll('\r\n','\n');
 await page.locator('#realLimit').selectOption('2');
 await page.locator('#realCopy').click();
 expect(await page.evaluate(()=>window.copied)).toBe(live.replaceAll('{{FASE}}','I1').replaceAll('{{LIMITE}}','2'));
 await page.locator('#realText summary').click();await page.locator('#realSelect').click();
 expect(await page.locator('#realBody').evaluate(t=>t.selectionEnd===t.value.length&&t.selectionStart===0)).toBe(true);
 await page.locator('#realText summary').click();await page.locator('#realChecklist summary').click();
 const vr=JSON.parse(readFileSync(resolve(root,'qa/relatorios/modelo-ciclo-real.json'),'utf8'));
 vr.execucao='ensaio-local';vr.concluidoEm='2021-01-01T10:00:00.000Z';
 for(const item of Object.values(vr.criterios))item.prova='Ensaio local';
 vr.criterios.R01={estado:'passou',prova:'<img src=x>'};
 await page.locator('#realInput').setInputFiles({name:'VALIDACAO_REAL.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(vr))});
 await expect(page.locator('#realCheck0')).toBeChecked();
 await expect(page.locator('#realList img')).toHaveCount(0);
 await expect(page.locator('#realCount')).toContainText('1 / 12');
 for(const key of ['frFix','frReview']){
  const box=page.locator('#'+key+'Text');
  await page.locator('#'+key+'Copy').click();
  expect(await page.evaluate(()=>window.copied)).toBe(await box.inputValue());
  expect(await box.inputValue()).toContain('R02 · Pendente');
  expect(await box.inputValue()).not.toContain('R01 ·');
  await page.locator('#'+key+'View summary').click();
  await page.locator('#'+key+'Select').click();
  expect(await box.evaluate(t=>t.selectionEnd===t.value.length&&t.selectionStart===0)).toBe(true);
  await page.locator('#'+key+'View summary').click();
 }
 await expect(page.locator('#check5')).not.toBeChecked();
 await page.locator('#frLimit').selectOption('4');
 await page.locator('#svCopy').click();
 const sup=await page.locator('#svBody').inputValue();
 expect(await page.evaluate(()=>window.copied)).toBe(sup);
 expect(sup).toContain('4 rondas e 8 invocações');
 expect(sup).toContain('ensaio-local · 2021-01-01T10:00:00.000Z');
 await page.locator('#svView summary').click();await page.locator('#svSelect').click();
 expect(await page.locator('#svBody').evaluate(t=>t.selectionEnd===t.value.length&&t.selectionStart===0)).toBe(true);
 await page.locator('#svView summary').click();
 const sample=require('./supervisao.cjs');
 const uploadSuper=async s=>page.locator('#spInput').setInputFiles({name:'SUPERVISAO_12.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(s))});
 await uploadSuper(sample('I1','03'));await page.locator('#spChecklist summary').click();
 await expect(page.locator('#spCheck7')).toBeChecked();
 await expect(page.locator('#spCheck7')).toBeDisabled();
 await expect(page.locator('#spList img')).toHaveCount(0);
 await uploadSuper(sample('I1','04','falhou'));await expect(page.locator('#spCheck7')).not.toBeChecked();
 for(const key of ['sfFix','sfReview']){
  const box=page.locator('#'+key+'Text');
  await page.locator('#'+key+'Copy').click();
  expect(await page.evaluate(()=>window.copied)).toBe(await box.inputValue());
  expect(await box.inputValue()).toContain('R08 · Falhou');
  await page.locator('#'+key+'View summary').click();await page.locator('#'+key+'Select').click();
  expect(await box.evaluate(t=>t.selectionEnd===t.value.length&&t.selectionStart===0)).toBe(true);
  await page.locator('#'+key+'View summary').click();
 }
 await page.locator('#spPhase0').click();await expect(page.locator('#spRows article')).toHaveCount(2);
 await expect(page.locator('#spRows article').first()).toContainText('R08 · Passou → Falhou');
 await expect(page.locator('#check5')).not.toBeChecked();
 await expect(page.locator('#realCount')).toContainText('1 / 12');
 await uploadSuper(sample('I1','05'));await expect(page.locator('#sfWork')).toBeHidden();
 await expect(page.locator('#sfReviewText')).toHaveValue('');
 await page.locator('#spHistory > summary').click();await page.locator('#spChecklist summary').click();
 await page.locator('#vPhase0').click();
 await expect(page.locator('#vCount')).toHaveText('I1 · 1');
 await expect(page.locator('#vRows article')).toHaveCount(1);
 await page.locator('#vRows summary').first().click();
 await expect(page.locator('#vRows img')).toHaveCount(0);
 await expect(page.locator('#vRows')).toContainText('<img src=x>');
 await page.locator('#vHistory > summary').click();
 await page.locator('#realChecklist summary').click();

 await verify('INICIAR.txt');
 await page.locator('#dev').click();
 for(let i=0;i<6;i++){
   await page.locator('#phase'+i).click();
   for(const [j,dir] of ['','auditoria/','codex/','correcoes/','codex/revalidar/'].entries()){
     await page.locator('#step'+j).click();
     await verify('prompts/'+dir+'I'+(i+1)+'.md');
   }
 }
 await expect(page.locator('#pct')).toHaveText('0%');
});
test('Painel · dispensa, aprovação, persistência e reabertura',async({page})=>{
 page.on('dialog',d=>d.accept());
 await page.goto(dashboard);
 await page.locator('#winChecks summary').click();await page.locator('#winCheck0').check();
 await page.locator('#preDetails summary').click();await page.locator('#crit0').check();
 await page.reload();await expect(page.locator('#winCount')).toHaveText('1 / 12');await expect(page.locator('#preCount')).toHaveText('1 / 28');
 await expect(page.locator('#pct')).toHaveText('0%');await page.locator('#preDetails summary').click();
 await page.locator('#preNext').click();await expect(page.locator('#file')).toHaveText('INICIAR.txt');
 await page.locator('#check5').click();
 await expect(page.locator('#check5')).not.toBeChecked();
 for(const k of [0,1,2])await page.locator('#check'+k).click();
 await page.locator('#skip').click();await page.locator('#done').click();
 await page.reload();await expect(page.locator('#check5')).toBeChecked();
 await page.locator('#resume').click();await expect(page.locator('#number')).toContainText('I2');
 await page.locator('#phase0').click();await page.locator('#check2').click();
 await expect(page.locator('#check5')).not.toBeChecked();await expect(page.locator('#count')).toHaveText('2 de 6');
});
test('Painel · ronda, cópia de segurança, recuperação de notas e vista móvel',async({page})=>{
 page.on('dialog',d=>d.accept());
 await page.setViewportSize({width:375,height:820});await page.goto(dashboard);
 await page.locator('#phase3').click();await page.locator('#step3').click();
 await page.locator('#c').fill('C003');await page.locator('#b').fill('B02');await page.locator('#apply').click();
 await expect(page.locator('#body')).toHaveValue(/C003.*B02/);
 await page.locator('#noteTitle').click();await page.locator('#notes').fill('Rever QA-26');
 const downloaded=page.waitForEvent('download');await page.locator('#export').click();
 const file=await (await downloaded).path();
 await page.locator('#reset').click();await page.locator('#upload').setInputFiles(file);
 await expect(page.locator('#notes')).toHaveValue('Rever QA-26');
 await expect(page.locator('#c')).toHaveValue('C003');
 const files=['windows','auditoria'].map(tipo=>{
  const r=JSON.parse(readFileSync(resolve(root,'qa/relatorios/modelo-'+tipo+'.json'),'utf8'));
  r.execucao='Teste';r.concluidoEm='2020-03-04T10:00:00.000Z';
  const id=tipo==='windows'?'W02':'A01';
  r.itens[id].estado='passou';r.itens[id].prova='Ensaio sintético';
  if(tipo==='auditoria')r.itens.A01.valor=33;
  return {name:tipo+'.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(r))};
 });
 const {agregarEtapa}=require('../relatorios/publicar.cjs');
 for(let i=1;i<=6;i++){
  const tipo='I'+i;
  const r=agregarEtapa(null,{formato:'grs.etapa.v1',tipo,etapa:1,agente:'Claude Code',ciclo:null,ronda:null,versao:'A',prova:'<img src=x>',testes:{passaram:1,falharam:0,bloqueados:0,pendentes:0},execucao:'teste-'+i,concluidoEm:'2020-03-04T10:00:00.000Z',resultado:'concluido'});
  files.push({name:tipo+'.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(r))});
 }
 await page.locator('#reportInput').setInputFiles(files);
 await expect(page.locator('#summary')).toContainText('6 de 36');
 await expect(page.locator('#syncTotal')).toContainText('6 de 6');
 await expect(page.locator('#evidenceI1 img')).toHaveCount(0);
 await page.locator('#journal > summary').click();
 await expect(page.locator('#histTrail > .jEntry')).toHaveCount(1);
 await expect(page.locator('#histA')).toBeDisabled();
 await page.locator('#globalHistory > summary').click();
 await expect(page.locator('#globalNow')).toContainText('6/36');
 await expect(page.locator('#histTrail img')).toHaveCount(0);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await expect(page.locator('#evidenceI1')).toContainText('<img src=x>');
 await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async t=>{window.generatedCopy=t}}}));
 const item=files.find(f=>f.name==='I4.json');
 let report=JSON.parse(item.buffer.toString());
 const addStep=(etapa,resultado,estado)=>{
  report=agregarEtapa(report,{...report.etapas[0],etapa,resultado,execucao:'auto-'+etapa,concluidoEm:'2020-03-04T10:0'+etapa+':00.000Z',agente:etapa===3?'Codex':'Claude Code',ciclo:etapa>=3?'C003':null,ronda:etapa===4?'B01':null,versao:etapa===4?'B':'A',ambito:'QA-26',problemas:estado?[{id:'CX-I4-C003-001',estado,gravidade:'alta',titulo:'Ensaio <img src=x>',prova:'Prova local'}]:[]});
 };
 const loadSummary=()=>page.locator('#reportInput').setInputFiles({...item,buffer:Buffer.from(JSON.stringify(report))});
 addStep(2,'concluido');addStep(3,'correcoes','aberto');await loadSummary();
 await expect(page.locator('#autoLabel')).toHaveText('Copiar para Claude Code');
 await page.locator('#autoView').click();
 await expect(page.locator('#autoBody')).toHaveValue(/CX-I4-C003-001/);
 await expect(page.locator('#nextPrompt img')).toHaveCount(0);
 await page.locator('#autoCopy').click();
 expect(await page.evaluate(()=>window.generatedCopy)).toBe(await page.locator('#autoBody').inputValue());
 await expect(page.locator('#check3')).not.toBeChecked();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 addStep(4,'candidato','corrigido');await loadSummary();
 await expect(page.locator('#autoLabel')).toHaveText('Copiar para Codex');
 await expect(page.locator('#autoPreview')).toBeHidden();
 await page.locator('#autoView').click();await page.locator('#autoCopy').click();
 expect(await page.evaluate(()=>window.generatedCopy)).toContain('03_REVALIDACAO_B01.md');
 await expect(page.locator('#check4')).not.toBeChecked();


 await expect(page.locator('#preCount')).toHaveText('1 / 28');
 await expect(page.locator('#winCount')).toHaveText('1 / 12');
 await page.reload();await expect(page.locator('#notes')).toHaveValue('Rever QA-26');
 await page.locator('#jumpWindows').click();await expect(page.locator('#winCheck1')).toBeChecked();
 await page.locator('#jumpAudit').click();await expect(page.locator('#crit0')).toBeChecked();
 await expect(page.locator('#preResult')).toHaveValue('pending');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});

test('Painel · copiar e colar com a área de transferência do navegador',async({page})=>{
 await page.goto(dashboard);
 await page.bringToFront();
 // A área de transferência desta sessão é substituída pelo conteúdo de teste.
 await page.evaluate(()=>{
  const t=document.createElement('textarea');t.id='pasteProbe';t.setAttribute('aria-label','Verificação de colagem');document.body.append(t);
 });
 for(const mode of ['environment','audit','full','short']){
  if(mode==='short'||mode==='full')await page.locator('#'+mode).click();
  const expected=await page.locator(mode==='environment'?'#envBody':mode==='audit'?'#preBody':'#body').inputValue();
  const paste=page.locator('#pasteProbe');
  await paste.fill('');
  await page.locator(mode==='environment'?'#envCopy':mode==='audit'?'#preCopy':'#copy').click();
  await expect(page.locator('#toast')).toContainText(mode==='environment'?'verificação copiada':mode==='audit'?'auditoria copiada':'Texto copiado');
  await paste.focus();await page.keyboard.press(process.platform==='darwin'?'Meta+v':'Control+v');
  await expect(paste).toHaveValue(expected);
 }
 await expect(page.locator('#pct')).toHaveText('0%');
});
test('Painel · permissão de cópia recusada e seleção manual',async({page})=>{
 await page.addInitScript(()=>{
  Object.defineProperty(navigator,'clipboard',{value:{writeText:async()=>{throw Error('recusada')}}});
  document.execCommand=()=>false;
 });
 await page.goto(dashboard);await page.locator('#copy').click();
 await expect(page.locator('#toast')).toContainText('Ctrl+C');
 for(const k of ['copy','select']){
  await page.locator('#'+k).click();
  await expect(page.locator('#body')).toBeFocused();
  expect(await page.locator('#body').evaluate(t=>t.selectionStart===0&&t.selectionEnd===t.value.length)).toBe(true);
 }
});
test('Painel · fechar e reabrir no mesmo contexto, navegar com o teclado',async({context})=>{
 const tab=await context.newPage();await tab.goto(dashboard);
 await tab.locator('#phase2').click();await tab.locator('#check0').focus();await tab.keyboard.press('Space');
 await expect(tab.locator('#check0')).toBeFocused();await expect(tab.locator('#check0')).toBeChecked();
 await tab.locator('#noteTitle').click();await tab.locator('#notes').fill('Rever QA-15');await tab.locator('#short').click();
 await tab.close();
 const p=await context.newPage();await p.goto(dashboard);
 await expect(p.locator('#number')).toContainText('I3');await expect(p.locator('#check0')).toBeChecked();
 await expect(p.locator('#notes')).toHaveValue('Rever QA-15');await expect(p.locator('#short')).toHaveAttribute('aria-pressed','true');
 await p.locator('#resume').click();await expect(p.locator('#number')).toContainText('I1');
});
test('Painel · impedir perda de progresso entre separadores',async({context,page})=>{
 await page.goto(dashboard);const second=await context.newPage();await second.goto(dashboard);
 await page.locator('#check0').click();await second.locator('#phase3').click();
 await expect(second.locator('#storageAlert')).toContainText('Outro separador');
 await second.reload();await expect(second.locator('#check0')).toBeChecked();
});
test('Painel · quota de armazenamento esgotada mantém a exportação',async({page})=>{
 await page.addInitScript(()=>{Storage.prototype.setItem=()=>{throw Error('quota')}});
 await page.goto(dashboard);await page.locator('#check0').click();
 await expect(page.locator('#storageAlert')).toBeVisible();
 const result=page.waitForEvent('download');await page.locator('#export').click();
 const saved=JSON.parse(readFileSync(await (await result).path(),'utf8'));
 expect(saved.items[0].status[0]).toBe(1);
});
for(const [width,height] of [[320,740],[375,812],[768,1024],[1366,768],[1920,1080]]){
 test('Painel · inspeção visual '+width+' × '+height,async({page},info)=>{
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.setViewportSize({width,height});await page.goto(dashboard);
  const review=async label=>{
   await page.evaluate(()=>document.fonts.ready);
   await info.attach(label+'-'+width,{body:await page.screenshot({fullPage:true,animations:'disabled'}),contentType:'image/png'});
   const issues=await page.evaluate(()=>{
    const problems=[];
    if(document.documentElement.scrollWidth>innerWidth+1)problems.push('deslocamento horizontal');
    for(const node of document.querySelectorAll('button,input,textarea,.filebar,.phase,.step,.card,summary')){
     const r=node.getBoundingClientRect();if(!r.width||!r.height)continue;
     const name=node.id||node.className||node.nodeName;
     if(r.left< -1||r.right>innerWidth+1)problems.push('fora da janela '+name);
     if(node.matches('button,.phase,.step,.card,.filebar')&&node.scrollWidth>node.clientWidth+2)problems.push('conteúdo cortado '+name);
    }
    const a=document.querySelector('#panel').getBoundingClientRect(),b=document.querySelector('aside section').getBoundingClientRect();
    if(Math.min(a.bottom,b.bottom)>Math.max(a.top,b.top)+1&&Math.min(a.right,b.right)>Math.max(a.left,b.left)+1)problems.push('sobreposição das áreas');
    return problems;
   });
   expect(issues).toEqual([]);
  };
  await review('arranque');
  for(const sec of ['winGuide','winChecks','winShell','envText','realText','realChecklist','svView','spChecklist','spHistory']){
   const toggle=page.locator('#'+sec+' summary');await toggle.click();await review(sec);await toggle.click();
  }
  await page.locator('#preDetails summary').click();
  await page.locator('#crit0').check();await review('auditoria-inicial');
  await page.locator('#preDetails summary').click();
  await page.locator('#phase5').click();await page.locator('#step4').click();await page.locator('#short').click();
  await review('revalidacao');await page.locator('#guide').click();await expect(page.locator('#help')).toBeVisible();
  await page.locator('#close').click();await expect(page.locator('#help')).toBeHidden();expect(errors).toEqual([]);
 });
}
