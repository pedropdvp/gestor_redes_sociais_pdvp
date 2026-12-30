// O Playwright Test executa o script real do HTML num contexto Node isolado.
// DOM, localStorage e área de transferência são duplos de teste. Os ensaios
// que requerem o motor do navegador estão em documentos.spec.cjs.
const {test,expect}=require('playwright/test');
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.resolve(__dirname,'../..',f),'utf8').replace(/\r\n/g,'\n');
const html=read('Dashboard_Gestor_Redes_Sociais.html');
const code=html.match(/<script>([\s\S]*?)<\/script>/)[1],data=html.match(/id="data">([\s\S]*?)<\/script>/)[1];
function setup(){
 const saved=new Map(),api={accept:true,clipboard:'normal',saved};
 function boot(){
  const nodes=new Map();
  class El{
   constructor(){this.children=[];this.value='';this.textContent='';this.attrs={}}
   set id(s){this.key=s;nodes.set(s,this)}get id(){return this.key}
   click(){if(!this.disabled)return (this.onclick||this.onchange||(()=>{}))()}
   setAttribute(k,v){this.attrs[k]=v}append(...els){this.children.push(...els)}
   replaceChildren(){this.children=[]}remove(){}scrollIntoView(){}
   focus(){document.activeElement=this}select(){}setSelectionRange(a,b){this.selected=b-a}
  }
  const $=id=>{if(!nodes.has(id))throw Error(id);return nodes.get(id)};
  for(const [,id] of html.split('<script type="application/json"')[0].matchAll(/\bid="([^"]+)"/g)){if(nodes.has(id))throw Error(id);new El().id=id}
  for(const [,id,raw] of html.matchAll(/<code id="(wv\d+)">([^<]+)<\/code>/g)){
   $(id).textContent=raw.replaceAll('&#x27;',"'").replaceAll('&amp;','&');
  }
  new El().id='data';$('data').textContent=data;
  const document={getElementById:$,createElement:()=>new El(),body:new El(),execCommand:()=>api.clipboard==='legacy'};
  const box={document,showDirectoryPicker:options=>api.pick(options),
   setInterval(fn,ms){api.tick=fn;api.ms=ms;return 1},clearInterval(){api.tick=null},localStorage:{getItem:k=>saved.get(k)??null,setItem:(k,v)=>{if(api.full)throw Error('quota');saved.set(k,v)}},
   navigator:{clipboard:{writeText:async t=>{if(api.clipboard!=='normal')throw Error('denied');api.copied=t}}},
   confirm:()=>api.accept,matchMedia:()=>({matches:false}),Blob,URL:{createObjectURL:t=>{api.blob=t;return 'blob:'}},clearTimeout(){},setTimeout(){}};
  vm.runInNewContext(code,box);
  return {el:$,click:id=>$(id).click(),input:(id,v)=>{$(id).value=v;$(id).oninput?.()},load:async t=>$('upload').onchange({target:{files:[new Blob([t])]}}),focus:()=>document.activeElement?.id};
 }
 api.boot=boot;api.status=()=>JSON.parse(saved.get('gestor.redes.painel.v4')).items;return api;
}
test('01 · 31 textos completos e 31 pedidos curtos, sem marcar etapas',async()=>{
 const a=setup(),{click,el}=a.boot();
 const check=async path=>{
   await click('copy');expect(a.copied).toBe(read(path));
   click('short');await click('copy');expect(a.copied).toContain(path);expect(a.copied).toBe(el('body').value);click('full');
 };
 const ps=["Get-Location", "Get-ChildItem -Force", "Test-Path -LiteralPath '.\\INICIAR.txt'", "node --version", "npm.cmd --version", "git --version", "node --test qa/verificar-pacote.mjs", "node qa/validar-dashboard.cjs --listar", "node qa/validar-dashboard.cjs --logica", "node qa/validar-dashboard.cjs", "node qa/validar-dashboard.cjs --instalar", "node qa/validar-dashboard.cjs --instalar --chromium", "Invoke-Item -LiteralPath '.\\artifacts\\relatorio-painel\\index.html'", "Invoke-Item -LiteralPath '.\\artifacts\\auditoria-dashboard\\RELATORIO_FINAL.html'", "docker --version", "docker version", "docker info", "ffmpeg -version", "ffprobe -version"];
 for(const [i,v] of ps.entries()){await click('wc'+i);expect(a.copied).toBe(v)}
 expect(el('winCount').textContent).toBe('0 / 12');
 click('goShell');expect(el('winShell').open).toBe(true);
 click('goChecks');expect(el('winChecks').open).toBe(true);
 click('winNext');await click('envCopy');
 expect(a.copied).toBe(read('prompts/codex/VERIFICAR_WINDOWS_11.txt'));
 expect(el('envBody').value).toBe(a.copied);expect(el('winCount').textContent).toBe('0 / 12');
 click('envBack');expect(el('winChecks').open).toBe(true);
 click('envNext');expect(el('preCopy')).toBeDefined();
 await click('preCopy');expect(a.copied).toBe(read('prompts/codex/AUDITORIA_DASHBOARD.txt'));
 expect(el('preCount').textContent).toBe('0 / 28');
 await check('INICIAR.txt');click('dev');
 for(let i=0;i<6;i++){
   click('phase'+i);
   for(const [j,d] of ['','auditoria/','codex/','correcoes/','codex/revalidar/'].entries()){click('step'+j);await check('prompts/'+d+'I'+(i+1)+'.md')}
 }
 expect(el('pct').textContent).toBe('0%');
});
test('02 · Aprovação por ordem, dispensas, 100%, recarga e reabertura',()=>{
 const a=setup();let t=a.boot();const click=id=>t.click(id);
 click('check5');expect(a.status()[0].status[5]).toBe(0);
 for(let i=0;i<6;i++){
  click('phase'+i);for(const n of [0,1,2])click('check'+n);
  if(i%3===0)click('skip');
  else if(i%3===1){click('only');click('check4')}
  else{click('check3');click('check4')}
  click('check5');expect(a.status()[i].status[5]).toBe(1);t=a.boot();
 }
 expect(t.el('pct').textContent).toBe('100%');expect(t.el('resume').disabled).toBe(true);
 click('phase0');click('check2');expect(a.status().every(x=>x.status[5]===0)).toBe(true);expect(t.el('count').textContent).toBe('2 de 6');
 click('check2');click('skip');click('done');click('resume');expect(t.el('number').textContent).toContain('I2');
});
test('03 · Prompts, histórico e importação de supervisões, prompts por critério, importação automática e histórico dos ensaios, prompts geradas, histórico, comparação, problemas e sincronização de Claude Code e Codex, cópias de progresso e reposição',async()=>{
 await verificarSincronizacao();
 await verificarIncrementos();
 await verificarHistorico();
 await verificarPedidosGerados();
 await verificarValidacaoReal();
 await testarArquivoReal();
 await testarPromptsDeEnsaio();
 await testarSupervisao12();
 await testarRelatoriosSupervisao();
 await testarPedidosSupervisao();
 const a=setup(),{click,input,load,el}=a.boot();
 click('phase3');click('step3');input('c','C003');input('b','B02');click('apply');expect(el('body').value).toMatch(/C003.*B02/);
 input('notes','Rever QA-26');click('export');
 for(let i=0;i<12;i++){el('winCheck'+i).checked=true;click('winCheck'+i)}
 expect(el('winCount').textContent).toBe('12 / 12');
 expect(el('preCount').textContent).toBe('0 / 28');expect(el('pct').textContent).toBe('0%');
 el('crit0').checked=true;click('crit0');click('export');
 const j=await a.blob.text();click('reset');expect(el('preCount').textContent).toBe('0 / 28');expect(el('pct').textContent).toBe('0%');
 expect(el('winCount').textContent).toBe('0 / 12');
 await load(j);expect(el('winCount').textContent).toBe('12 / 12');
 expect(a.boot().el('winCheck11').checked).toBe(true);
 const invalid=JSON.parse(j);invalid.preparation[0]='true';await load(JSON.stringify(invalid));
 expect(el('toast').textContent).toMatch(/inválido/);
 a.accept=false;click('winReset');expect(el('winCount').textContent).toBe('12 / 12');
 a.accept=true;click('winReset');expect(el('winCount').textContent).toBe('0 / 12');
 expect(el('preCount').textContent).toBe('1 / 28');
 expect(a.boot().el('crit0').checked).toBe(true);
 expect(el('notes').value).toBe('Rever QA-26');expect(el('c').value).toBe('C003');
 const original=a.status();await load('corrupt');expect(a.status()).toEqual(original);let bad=JSON.parse(j);bad.items[0].status[0]=4;await load(JSON.stringify(bad));expect(a.status()).toEqual(original);
 a.accept=false;click('reset');expect(a.status()).toEqual(original);
});
test('04 · Alternativa de cópia e seleção manual',async()=>{
 const a=setup(),t=a.boot();a.clipboard='denied';await t.click('wc0');
 expect(t.el('winManual').value).toBe('Get-Location');expect(t.el('winManual').selected).toBe(12);
 expect(t.el('winFallback').hidden).toBe(false);await t.click('envCopy');
 expect(t.el('envText').open).toBe(true);
 expect(t.el('envBody').selected).toBe(read('prompts/codex/VERIFICAR_WINDOWS_11.txt').length);
 t.click('envSelect');expect(t.focus()).toBe('envBody');
 await t.click('preCopy');
 expect(t.el('preText').open).toBe(true);
 expect(t.el('preBody').selected).toBe(read('prompts/codex/AUDITORIA_DASHBOARD.txt').length);
 a.clipboard='legacy';await t.click('copy');expect(t.el('toast').textContent).toMatch(/copiado/);
 a.clipboard='denied';await t.click('copy');expect(t.el('body').selected).toBe(read('INICIAR.txt').length);expect(t.el('toast').textContent).toContain('Ctrl+C');
});
test('05 · Uma revalidação antiga não serve para correções reabertas',()=>{
 const a=setup(),t=a.boot();for(const n of [0,1,2,3,4,5,3])t.click('check'+n);
 expect(a.status()[0].status).toEqual([1,1,1,0,0,0]);
});
test('06 · Não aceitar revalidação antes das correções ou da dispensa',()=>{
 const a=setup(),t=a.boot();t.click('check4');expect(a.status()[0].status[4]).toBe(0);
});
test('07 · Falha de gravação sem mensagem de sucesso nas notas',()=>{
 const a=setup(),t=a.boot();a.full=true;t.input('notes','Só em memória');
 expect(t.el('saveState').textContent).toContain('Sem gravação');
 expect(t.el('noteTitle').textContent).not.toContain('Guardadas');
 expect(t.el('storageAlert').hidden).toBe(false);
});
test('08 · Um segundo separador desatualizado não apaga registos posteriores',()=>{
 const a=setup(),x=a.boot(),y=a.boot();x.input('notes','Primeira janela');y.click('phase3');
 expect(a.status()[0].notes).toBe('Primeira janela');expect(y.el('storageAlert').hidden).toBe(false);
});
test('09 · Seleção manual bloqueada enquanto a referência estiver por aplicar',()=>{
 const t=setup().boot();t.click('step3');t.click('short');t.input('b','B04');t.click('select');
 expect(t.el('body').selected).toBeUndefined();expect(t.el('toast').textContent).toContain('Aplica');
});
test('10 · Marcação por teclado conserva o foco',()=>{
 const t=setup().boot();t.el('check0').focus();t.click('check0');expect(t.focus()).toBe('check0');expect(t.el('check0').attrs['aria-label']).toContain('Reabrir');
});
test('11 · Não substituir um registo local ilegível durante o arranque',()=>{
 const a=setup(),key='gestor.redes.painel.v4';a.saved.set(key,'{');const t=a.boot();t.click('phase2');
 expect(a.saved.get(key)).toBe('{');expect(t.el('saveState').textContent).toContain('Sem gravação');
});
test('12 · Guardar a variante curta e a ronda ao voltar ao painel',()=>{
 const a=setup(),x=a.boot();x.click('step4');x.input('b','B04');x.click('apply');
 const y=a.boot();expect(y.el('short').attrs['aria-pressed']).toBe('true');expect(y.el('body').value).toContain('B04');
});
test('13 · Evitar sobreposição das notificações aos controlos de cópia e checklist',()=>{
 expect(html).toMatch(/#toast\s*\{[^}]*pointer-events:\s*none/);
});
test('14 · Reabrir auditoria invalida as conclusões posteriores',()=>{
 const a=setup(),x=a.boot();for(const k of [0,1,2,3,4,5,2])x.click('check'+k);
 expect(a.status()[0].status).toEqual([1,1,0,0,0,0]);
});

test('15 · Contraste das cores de texto do painel e do cabeçalho',()=>{
 const css=html.match(/<style>([\s\S]+?)<\/style>/)[1];
 const color=k=>css.match(new RegExp('--'+k+':(#[0-9a-f]{6})'))[1];
 const luminance=hex=>{
  const [r,g,b]=hex.slice(1).match(/../g).map(s=>parseInt(s,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
  return .2126*r+.7152*g+.0722*b;
 };
 for(const [a,b] of [['ink','paper'],['muted','paper'],['green','mint'],['lime','deep'],['#ffffff','green'],['#bed3d4','deep'],['#8e4220','#fff0e7'],['#215897','#e8f2ff']]){
  const values=[a,b].map(c=>c.startsWith('#')?c:color(c));
  for(const hex of values)if(hex!=='#ffffff')expect(css.includes(hex)).toBe(true);
  const levels=values.map(luminance);
  expect((Math.max(...levels)+.05)/(Math.min(...levels)+.05),a+' / '+b).toBeGreaterThanOrEqual(4.5);
 }
});
test('16 · Referências inválidas e troca de ciclo sem reutilizar provas',async()=>{
 const a=setup(),t=a.boot();for(const n of [0,1,2,3,4,5])t.click('check'+n);
 t.click('step3');t.input('c','C000');t.click('apply');expect(a.status()[0].c).toBe('C001');
 t.input('c','C010');t.input('b','B09');a.accept=false;t.click('apply');expect(a.status()[0].status[5]).toBe(1);
 a.accept=true;t.click('apply');expect(a.status()[0].status).toEqual([1,1,1,0,0,0]);
 await t.click('copy');expect(a.copied).toMatch(/C010.*B09/);
});
test('17 · Importar uma cópia da edição 4 sem a preferência de texto curto',async()=>{
 const a=setup(),t=a.boot();t.input('notes','Olá, I1');t.click('check0');t.click('export');
 const old=JSON.parse(await a.blob.text());delete old.reports;delete old.brief;delete old.audit;delete old.preparation;t.click('reset');await t.load(JSON.stringify(old));
 expect(t.el('winCount').textContent).toBe('0 / 12');expect(t.el('notes').value).toBe('Olá, I1');expect(t.el('check0').checked).toBe(true);expect(t.el('full').attrs['aria-pressed']).toBe('true');
 expect(t.el('preCount').textContent).toBe('0 / 28');expect(t.el('prePass').disabled).toBe(true);
 for(let i=0;i<28;i++){t.el('crit'+i).checked=true;t.click('crit'+i)}
 expect(t.el('prePass').disabled).toBe(false);t.el('preResult').value='pass';t.click('preResult');
 expect(a.boot().el('preStatus').textContent).toBe('Aprovado');
 t.el('crit0').checked=false;t.click('crit0');expect(t.el('preResult').value).toBe('pending');
 t.click('preReset');expect(t.el('preCount').textContent).toBe('0 / 28');
 expect(t.el('winCount').textContent).toBe('0 / 12');expect(t.el('notes').value).toBe('Olá, I1');expect(t.el('check0').checked).toBe(true);
 t.click('phase3');t.click('preNext');expect(t.el('file').textContent).toBe('INICIAR.txt');
 expect(t.el('pct').textContent).toBe('3%');
});

// Resultados sintéticos apenas em memória. Nenhum acesso à pasta do utilizador.
async function verificarSincronizacao(){
 const a=setup(),t=a.boot(),{click,el}=t;
 const make=(tipo,n)=>{
  const report=JSON.parse(read('qa/relatorios/modelo-'+tipo+'.json'));
  Object.assign(report,{execucao:'Teste-'+n,concluidoEm:new Date(Date.UTC(2020,0,n)).toISOString(),decisao:'aprovado'});
  const targets={W08:15,A01:33,A03:15,A04:3,A05:0,A06:0,A07:0,A08:0,A09:0,A10:0,A11:31,A12:31,A13:62,A23:11};
  for(const [id,v] of Object.entries(report.itens)){
   v.estado='passou';v.prova='Prova sintética '+id;
   if(Object.hasOwn(targets,id))v.valor=targets[id];
  }
  return report;
 };
 const blob=r=>new Blob([typeof r==='string'?r:JSON.stringify(r)]);
 const load=(...reports)=>el('reportInput').onchange({target:{files:reports.map(blob)}});
 t.input('notes','Manter esta nota');click('check0');const previous=a.status();
 const w=make('windows',1),b=make('auditoria',1);
 w.itens.W01.estado='manual';w.itens.W12.estado='bloqueado';
 await load(w,b);
 expect(el('winCount').textContent).toBe('10 / 12');expect(el('preCount').textContent).toBe('28 / 28');
 expect(el('preResult').value).toBe('pass');expect(a.status()).toEqual(previous);
 el('winCheck0').checked=true;click('winCheck0');
 await load(w);expect(el('winCheck0').checked).toBe(true);
 const invalid=make('auditoria',2);invalid.itens.A01.valor=17;
 await load(invalid,make('windows',2));expect(el('reportMsg').className).toContain('bad');
 expect(el('winCount').textContent).toBe('11 / 12');
 for(const bad of ['{','a'.repeat(129001),{...w,formato:'grs.codex.v0'},{...w,itens:{}},JSON.parse(read('qa/relatorios/modelo-windows.json'))]){
  await load(bad);expect(el('reportMsg').className).toContain('bad');
 }
 const badPass=make('auditoria',2);badPass.itens.A22.estado='pendente';
 await load(badPass);expect(el('reportMsg').className).toContain('bad');
 const newer=make('auditoria',3);
 newer.decisao='reprovado';newer.itens.A01.estado='falhou';newer.itens.A01.valor=32;
 newer.itens.A14.estado='bloqueado';newer.itens.A15.estado='manual';newer.itens.A16.estado='pendente';
 newer.itens.A14.prova='<img src=x>';
 await load(newer);expect(el('preCount').textContent).toBe('24 / 28');expect(el('preResult').value).toBe('fail');
 expect(el('rowsAudit').children[13].children[1].textContent).toBe('<img src=x>');
 await load(b);expect(el('reportMsg').className).toContain('bad');expect(el('preResult').value).toBe('fail');
 await load({...newer,execucao:'Outro'});expect(el('reportMsg').className).toContain('bad');
 click('export');const restored=await a.blob.text();click('reset');await t.load(restored);
 expect(el('preCount').textContent).toBe('24 / 28');expect(a.status()).toEqual(previous);
 const tab=a.boot();expect(tab.el('statAudit').textContent).toContain('Teste-3');
 const folderReports={};
 a.pick=async options=>{
   expect(options.mode).toBe('read');
   return {name:'relatorios-codex',getFileHandle:async name=>{
     if(!folderReports[name])throw Object.assign(Error(),{name:'NotFoundError'});
     return {getFile:async()=>blob(folderReports[name])};
   }};
 };
 await tab.click('connectFolder');expect(a.ms).toBe(10000);
 folderReports['windows.json']=make('windows',4);
 folderReports['auditoria.json']='{';
 await a.tick();expect(tab.el('winCount').textContent).toBe('12 / 12');expect(tab.el('preCount').textContent).toBe('24 / 28');
 folderReports['auditoria.json']=make('auditoria',4);
 await a.tick();expect(tab.el('preCount').textContent).toBe('28 / 28');expect(tab.el('preResult').value).toBe('pass');
 tab.el('crit0').checked=false;tab.click('crit0');await a.tick();expect(tab.el('crit0').checked).toBe(false);
 tab.click('stopReports');expect(a.tick).toBe(null);expect(a.status()).toEqual(previous);
 tab.click('winReset');expect(tab.el('statWindows').textContent).toContain('A aguardar');expect(tab.el('preCount').textContent).toBe('27 / 28');
}

async function verificarIncrementos(){
 const {agregarEtapa}=require('../relatorios/publicar.cjs');
 const a=setup(),t=a.boot(),{click,el}=t,files={};
 const blob=r=>new Blob([JSON.stringify(r)]);
 const load=(...rs)=>el('reportInput').onchange({target:{files:rs.map(blob)}});
 const status=i=>a.status()[i-1].status;
 let n=0;
 function stage(tipo,etapa,resultado,ronda=null,versao='A',ciclo='C001'){
  n++;
  return {tipo,formato:'grs.etapa.v1',execucao:'e'+n,concluidoEm:new Date(Date.UTC(2020,0,1,0,0,n)).toISOString(),etapa,agente:[3,5].includes(etapa)?'Codex':'Claude Code',resultado,ciclo:etapa>=3?ciclo:null,ronda,versao,prova:'<img src=x>',testes:{passaram:3,falharam:+(resultado==='correcoes'),bloqueados:0,pendentes:+(resultado==='prova_manual')}};
 }
 function post(e){const name=e.tipo+'.json';return files[name]=agregarEtapa(files[name],e)}
 a.pick=async()=>({name:'ensaio',getFileHandle:async name=>{
   if(!files[name])throw Object.assign(Error(),{name:'NotFoundError'});
   return {getFile:async()=>blob(files[name])};
 }});
 t.input('notes','Não apagar');await click('connectFolder');
 for(let i=1;i<=6;i++){
  const k='I'+i;
  for(const j of [1,2,3])post(stage(k,j,j===3?'aprovado':'concluido'));
 }
 await a.tick();expect(el('pct').textContent).toBe('83%');expect(el('summary').textContent).toContain('30 de 36');
 for(let i=1;i<=6;i++){
  expect(status(i)).toEqual([1,1,1,2,2,0]);click('jumpI'+i);click('check5');
 }
 await a.tick();expect(el('pct').textContent).toBe('100%');
 const original=files['I1.json'];
 const fix=post(stage('I1',3,'correcoes',null,'A','C002'));
 await a.tick();expect(status(1)).toEqual([1,1,1,0,0,0]);expect(status(2)).toEqual([1,1,1,2,2,0]);
 expect(el('pct').textContent).toBe('78%');click('jumpI1');click('skip');click('check5');expect(status(1)[5]).toBe(0);
 expect(a.status()[0].notes).toBe('Não apagar');
 const candidate=post(stage('I1',4,'candidato','B01','B','C002'));
 await a.tick();expect(status(1)).toEqual([1,1,1,1,0,0]);
 expect(()=>agregarEtapa(candidate,stage('I1',5,'aprovado','B02','B','C002'))).toThrow();
 expect(()=>agregarEtapa(candidate,stage('I1',5,'aprovado','B01','A','C002'))).toThrow();
 post(stage('I1',5,'correcoes','B01','B','C002'));await a.tick();
 expect(status(1)).toEqual([1,1,1,0,0,0]);expect(a.status()[0].b).toBe('B02');
 post(stage('I1',4,'candidato','B02','C','C002'));await a.tick();
 post(stage('I1',5,'aprovado','B02','C','C002'));await a.tick();
 expect(status(1)).toEqual([1,1,1,1,1,0]);click('check5');await a.tick();expect(status(1)[5]).toBe(1);
 const manual=post(stage('I2',3,'prova_manual',null,'A','C002'));await a.tick();
 expect(status(2)).toEqual([1,1,1,2,0,0]);
 post(stage('I2',5,'aprovado','B01','A','C002'));await a.tick();
 expect(status(2)).toEqual([1,1,1,2,1,0]);
 const before=a.status();
 for(const bad of [original,fix,manual,{...candidate,tipo:'I2'},stage('I3',6,'aprovado'),{...stage('I3',1,'concluido'),agente:'Codex'}, {...stage('I3',1,'concluido'),testes:{passaram:0,falharam:1,bloqueados:0,pendentes:0}}]){
  await load(stage('I4',1,'bloqueado'),bad);expect(el('reportMsg').className).toContain('bad');expect(a.status()).toEqual(before);
 }
 click('stopReports');click('export');const backup=await a.blob.text();click('reset');await t.load(backup);expect(a.status()).toEqual(before);
 expect(a.boot().el('syncTotal').textContent).toContain('6 de 6');
 await load(stage('I1',1,'bloqueado'));expect(status(1)).toEqual([0,0,0,0,0,0]);
 expect(a.status()[0].notes).toBe('Não apagar');
}

async function verificarHistorico(){
 const {agregarEtapa,validarRelatorio}=require('../relatorios/publicar.cjs');
 const a=setup(),t=a.boot(),{click,el}=t;
 const load=r=>el('reportInput').onchange({target:{files:[new Blob([JSON.stringify(r)])]}});
 const state=()=>JSON.parse(a.saved.get('gestor.redes.painel.v4'));
 const issue=(num,estado)=>({id:'CX-I1-C001-00'+num,estado,titulo:'Título '+num,gravidade:'alta',prova:'<img src=x>'});
 let n=0,r;
 const stage=(etapa,resultado,versao,ronda,problemas=[],f=0,ciclo='C001')=>{
  ++n;
  return {tipo:'I1',formato:'grs.etapa.v1',execucao:'h'+n,concluidoEm:new Date(Date.UTC(2020,0,n)).toISOString(),etapa,agente:[3,5].includes(etapa)?'Codex':'Claude Code',resultado,ciclo:etapa>=3?ciclo:null,ronda:ronda||null,versao,ambito:'QA-01 a QA-06',prova:'Prova local',testes:{passaram:6-f,falharam:f,bloqueados:0,pendentes:0},problemas};
 };
 const post=e=>r=agregarEtapa(r,e);
 post(stage(1,'concluido','A'));post(stage(2,'concluido','A'));
 const original=post(stage(3,'correcoes','A',null,[issue(1,'aberto'),issue(2,'aberto')],2));
 await load(r);
 expect(el('histIssues').children.length).toBe(2);
 expect(()=>post(stage(4,'candidato','B','B01',[issue(1,'validado')]))).toThrow();
 post(stage(4,'candidato','B','B01',[issue(1,'corrigido'),issue(2,'corrigido')]));
 expect(()=>post(stage(5,'aprovado','B','B01',[issue(1,'validado')]))).toThrow();
 post(stage(5,'correcoes','B','B01',[issue(1,'validado'),issue(2,'persiste')],1));
 post(stage(4,'candidato','C','B02',[issue(2,'corrigido')]));
 await load(r);
 expect(el('histIssues').children.length).toBe(1);
 expect(el('histIssues').children[0].children[1].textContent).toContain('por validar');
 post(stage(5,'aprovado','C','B02',[issue(2,'validado')]));
 await load(r);
 expect(el('journalCount').textContent).toContain('7 execuções');
 expect(el('histTrail').children.length).toBe(7);
 expect(el('histA').value).toBe('4');expect(el('histB').value).toBe('6');
 expect(el('issuesTitle').textContent).toContain('0 em aberto');
 expect(el('issueDiff').children.length).toBe(1);
 expect(el('histDiff').children[2].children[3].textContent).toBe('-1');
 el('histA').value='2';el('histA').onchange();
 expect(el('histDiff').children[2].children[3].textContent).toBe('-2');
 el('issueFilter').value='closed';el('issueFilter').onchange();
 expect(el('histIssues').children.length).toBe(2);
 expect(el('histIssues').children[0].children[2].textContent).toContain('<img src=x>');
 click('check5');expect(el('journalCount').textContent).toContain('6/6');
 const prev=state();
 await load(r);expect(state()).toEqual(prev);
 const tampered=JSON.parse(JSON.stringify(r));tampered.historico[2].prova='Outra';
 await load(tampered);expect(el('reportMsg').className).toContain('bad');expect(state()).toEqual(prev);
 expect(()=>validarRelatorio({...r,historico:r.historico.slice(0,-1)})).toThrow();
 const reopening=stage(3,'correcoes','A',null,[issue(1,'reaberto')],1,'C002');
 reopening.ambito='QA-01 e controlos adicionais';post(reopening);
 await load(r);expect(a.status()[0].status[5]).toBe(0);
 expect(el('issuesTitle').textContent).toContain('1 em aberto');
 expect(el('scopeDiff').textContent).toContain('Âmbito diferente');
 expect(el('globalNow').textContent).toContain('3/36');
 expect(state().evolucao.at(-2).passos).toBe('600000');
 click('export');const copy=await a.blob.text();click('reset');await t.load(copy);
 expect(el('histTrail').children.length).toBe(8);
 click('phase1');expect(el('noHistory').hidden).toBe(false);
 click('phase0');expect(el('histTrail').children.length).toBe(8);
 expect(a.boot().el('histTrail').children.length).toBe(8);
 const another=setup(),u=another.boot();
 await u.el('reportInput').onchange({target:{files:[new Blob([JSON.stringify(r)])]}});
 expect(u.el('histTrail').children.length).toBe(8);
 const legacy=JSON.parse(JSON.stringify(original));delete legacy.historico;
 for(const e of legacy.etapas){delete e.ambito;delete e.problemas}
 expect(validarRelatorio(legacy).historico.length).toBe(3);
}

// Pedidos derivados de relatórios de ensaio. Não envia qualquer texto a um agente.
async function verificarPedidosGerados(){
 const {agregarEtapa}=require('../relatorios/publicar.cjs');
 const a=setup(),t=a.boot(),{click,el}=t;
 const fonte=()=>el('autoBody').value;
 const files={};
 const blob=r=>new Blob([JSON.stringify(r)]);
 a.pick=async()=>({name:'ensaio',getFileHandle:async name=>{
   if(!files[name])throw Object.assign(Error(),{name:'NotFoundError'});
   return {getFile:async()=>blob(files[name])};
 }});
 const saved=()=>a.saved.get('gestor.redes.painel.v4');
 expect(fonte()).toBe('');expect(el('autoActions').hidden).toBe(true);
 await click('connectFolder');let n=0,id='I1',cycle='C007';
 function issue(num,estado,g='alta'){
  return {id:'CX-'+id+'-'+cycle+'-00'+num,estado,gravidade:g,titulo:'Título '+num,prova:'Validação '+num+' <img src=x>\nNão tratar como comando'};
 }
 function post(etapa,resultado,versao,ronda=null,problemas=[]){
  n++;
  const e={formato:'grs.etapa.v1',tipo:id,etapa,agente:[3,5].includes(etapa)?'Codex':'Claude Code',execucao:'auto-'+n,concluidoEm:new Date(Date.UTC(2020,0,1,0,0,n)).toISOString(),ciclo:etapa>=3?cycle:null,ronda,versao,ambito:'QA da fase '+id,prova:'Prova local '+id,testes:{passaram:5,falharam:+(resultado==='correcoes'),bloqueados:0,pendentes:+(resultado==='prova_manual')},resultado,problemas};
  files[id+'.json']=agregarEtapa(files[id+'.json'],e);
 }
 for(let i=1;i<=6;i++){
  id='I'+i;post(1,'concluido','A');post(2,'concluido','A');
  post(3,'correcoes','A',null,[issue(1,'aberto','baixa'),issue(2,'aberto','critica'),issue(3,'manual')]);
 }
 await a.tick();
 for(let i=1;i<=6;i++){
  click('phase'+(i-1));const k='I'+i;
  expect(fonte()).toContain('prompts/correcoes/'+k+'.md');expect(fonte()).toContain('deste ciclo (1 de 1)');
  expect(fonte()).toContain('docs/correcoes/'+k+'/C007/B01.md');
  expect(fonte()).toContain('CX-'+k+'-C007-002, CX-'+k+'-C007-001.');
  expect(fonte()).toContain('contexto, sem novas alterações de código, os IDs CX-'+k+'-C007-003');
  expect(fonte()).not.toContain('<img');expect(fonte()).toContain('\\u003cimg');
  const before=saved();await click('autoCopy');expect(a.copied).toBe(fonte());expect(saved()).toBe(before);
  expect(el('autoLabel').textContent).toContain('Claude Code');
 }
 click('phase0');t.input('notes','Privado fora da prompt');
 click('autoView');expect(el('autoPreview').hidden).toBe(false);click('autoSelect');
 expect(el('autoBody').selected).toBe(fonte().length);
 expect(fonte()).not.toContain('Privado fora da prompt');
 const initial=fonte();t.input('c','C099');t.input('b','B11');click('apply');
 expect(fonte()).toBe(initial);click('autoJump');expect(t.focus()).toBe('autoBody');
 for(let i=1;i<=6;i++){
  id='I'+i;post(4,'candidato','Versão-B-'+id,'B01',[issue(2,'corrigido'),issue(1,'corrigido')]);
 }
 await a.tick();expect(el('autoPreview').hidden).toBe(true);
 for(let i=1;i<=6;i++){
  click('phase'+(i-1));const k='I'+i;
  expect(fonte()).toContain('prompts/codex/revalidar/'+k+'.md');
  expect(fonte()).toContain('"aRevalidar":"Versão-B-'+k+'"');
  expect(fonte()).toContain('03_REVALIDACAO_B01.md');expect(fonte()).toContain('corrigido');
  expect(el('autoLabel').textContent).toContain('Codex');
 }
 id='I1';click('phase0');
 post(5,'correcoes','Versão-B-I1','B01',[issue(1,'validado'),issue(2,'persiste'),issue(3,'refutado')]);await a.tick();
 expect(fonte()).toContain('Claude Code · Correções · I1 · C007 · B02');
 expect(fonte()).not.toContain('CX-I1-C007-001');expect(fonte()).not.toContain('CX-I1-C007-003');
 expect(fonte()).toContain('persiste');expect(fonte()).toContain('corrigido');expect(fonte()).toContain('B01');
 expect(fonte()).toContain('deste ciclo (3 de 3)');
 expect(fonte().split('"execucao":"auto-3","etapa":3').length).toBe(2);
 const next=fonte();
 el('histA').value='0';el('histB').value='1';el('histA').onchange();expect(fonte()).toBe(next);
 a.clipboard='denied';await click('autoCopy');expect(el('autoBody').selected).toBe(next.length);expect(el('toast').textContent).toContain('Ctrl+C');
 a.clipboard='normal';click('export');const file=await a.blob.text();click('reset');expect(fonte()).toBe('');await t.load(file);expect(fonte()).toBe(next);
 await click('connectFolder');
 post(4,'candidato','Versão-C','B02',[issue(2,'corrigido')]);await a.tick();
 expect(fonte()).toContain('03_REVALIDACAO_B02.md');expect(fonte()).toContain('B01');
 post(5,'pendente','Versão-C','B02');await a.tick();expect(fonte()).toContain('Codex · Revalidação independente · I1 · C007 · B02');
 post(5,'aprovado','Versão-C','B02',[issue(2,'validado')]);await a.tick();
 expect(fonte()).toBe('');expect(el('autoActions').hidden).toBe(true);
 cycle='C008';post(3,'prova_manual','A',null,[issue(4,'manual')]);await a.tick();
 expect(fonte()).toContain('C008 · B01');expect(fonte()).toContain('prova humana');expect(fonte()).not.toContain('docs/correcoes/I1/C008/B01.md');
 post(5,'aprovado','A','B01',[issue(4,'validado')]);await a.tick();expect(fonte()).toBe('');
 cycle='C009';post(3,'correcoes','A',null,[issue(5,'bloqueado')]);await a.tick();
 expect(fonte()).toBe('');expect(el('autoInfo').textContent).toContain('bloqueios');
 cycle='C010';post(3,'correcoes','A',null,[issue(6,'aberto')]);
 post(4,'candidato','B','B99',[issue(6,'corrigido')]);post(5,'correcoes','B','B99',[issue(6,'persiste')]);await a.tick();
 expect(fonte()).toBe('');expect(el('autoInfo').textContent).toContain('B99');
 click('stopReports');
}

async function verificarValidacaoReal(){
 const a=setup(),t=a.boot(),{click,el}=t,src=read('prompts/codex/VALIDAR_CICLO_REAL_WINDOWS_11.txt');
 const load=async obj=>el('realInput').onchange({target:{files:[new Blob([typeof obj==='string'?obj:JSON.stringify(obj)])]}});
 const state=()=>JSON.parse(a.saved.get('gestor.redes.painel.v4'));
 const expected=(id,n)=>src.replaceAll('{{FASE}}',id).replaceAll('{{LIMITE}}',String(n));
 expect(el('realBody').value).toBe(expected('I1',3));
 for(let k=0;k<6;k++){
  click('phase'+k);el('realLimit').value=String(k+1);el('realLimit').onchange();
  const original=state();await click('realCopy');expect(state()).toEqual(original);
  expect(a.copied).toBe(expected('I'+(k+1),k+1));expect(el('realBody').value).toBe(a.copied);
 }
 a.clipboard='denied';await click('realCopy');
 expect(el('realBody').selected).toBe(el('realBody').value.length);expect(el('realText').open).toBe(true);
 click('phase0');t.input('notes','Teste independente');
 const prev=a.status(),r=JSON.parse(read('qa/relatorios/modelo-ciclo-real.json'));
 Object.assign(r,{execucao:'real-1',concluidoEm:'2021-01-02T00:00:00.000Z',resultado:'validado'});
 for(const k of Object.keys(r.criterios))r.criterios[k]={estado:'passou',prova:'Prova local '+k};
 r.criterios.R01.prova='<img src=x>';
 await load(r);expect(el('realCount').textContent).toContain('12 / 12');expect(el('realProof0').textContent).toContain('<img src=x>');
 expect(a.status()).toEqual(prev);expect(el('pct').textContent).toBe('0%');expect(el('check5').checked).toBe(false);
 click('phase1');expect(el('realCount').textContent).toContain('0 / 12');
 await load(r);expect(el('realMsg').textContent).toContain('não coincide');click('phase0');
 const newer={...r,execucao:'real-2',concluidoEm:'2021-01-03T00:00:00.000Z',criterios:{...r.criterios,R04:{estado:'bloqueado',prova:'Navegador em falta'}}};
 for(const bad of [newer,'{', {...r,criterios:{}},{...r,execucao:'MODELO'},{...r,resultado:'pendente'}]){
  await load(bad);expect(el('realCount').textContent).toContain('12 / 12');
 }
 newer.resultado='bloqueado';await load(newer);expect(el('realCount').textContent).toContain('11 / 12');
 await load(r);expect(el('realStatus').textContent).toContain('Bloqueado');
 el('realCheck3').checked=true;click('realCheck3');await load(newer);expect(el('realStatus').textContent).toContain('ajustes manuais');
 click('export');const file=await a.blob.text();click('realReset');expect(el('realCount').textContent).toContain('0 / 12');
 await t.load(file);expect(el('realCount').textContent).toContain('12 / 12');expect(a.status()).toEqual(prev);
 expect(a.boot().el('realStatus').textContent).toContain('Bloqueado');
 const older=JSON.parse(file);delete older.realChecks;await t.load(JSON.stringify(older));
 expect(el('realCount').textContent).toContain('0 / 12');expect(a.status()).toEqual(prev);
}

async function testarArquivoReal(){
 const a=setup(),t=a.boot(),{click,el}=t,state=()=>JSON.parse(a.saved.get('gestor.redes.painel.v4'));
 const old=state(),records=new Map();
 function report(id,day,status='passou'){
  const r=JSON.parse(read('qa/relatorios/modelo-ciclo-real.json'));
  Object.assign(r,{execucao:'real-'+day,incremento:id,concluidoEm:'2022-01-'+day+'T00:00:00.000Z',resultado:status==='passou'?'validado':status});
  for(const [k,v] of Object.entries(r.criterios)){v.estado=k==='R04'?status:'passou';v.prova='<img src=x> '+k}
  return r;
 }
 const miss=()=>{throw Object.assign(Error(),{name:'NotFoundError'})};
 const root={name:'validacao-ciclo-real',getDirectoryHandle(id){
  const entries=records.get(id);if(!entries)return miss();
  return {getFileHandle:miss,async *values(){
   for(const [name,r] of Object.entries(entries))yield {name,kind:'directory',getFileHandle(f){
    if(f!=='VALIDACAO_REAL.json')return miss();
    return {getFile:()=>r instanceof Blob?r:new Blob([typeof r==='string'?r:'\uFEFF'+JSON.stringify(r)])};
   }};
  }};
 }};
 for(let i=1;i<=6;i++){
  const id='I'+i;records.set(id,{nova:report(id,'02'),antiga:report(id,'01','falhou'),duplicado:report(id,'02')});
 }
 const one=records.get('I1');
 one.invalido='{';one.trocado=report('I6','03');one.grande=new Blob(['x'.repeat(128001)]);
 a.pick=async opt=>{expect(opt.mode).toBe('read');return root};
 await click('vFolder');expect(a.ms).toBe(10000);expect(el('vTotal').textContent).toContain('6 de 6 validados · 12 relatórios');
 expect(el('vProblems').children.length).toBe(3);
 const full=n=>n.textContent+n.children.map(full).join('');
 expect(full(el('vRows').children[0])).toContain('R04 · Falhou → Passou');
 for(let i=5;i>=0;i--){click('vPhase'+i);expect(el('vCount').textContent).toBe('I'+(i+1)+' · 2');expect(el('realCount').textContent).toContain('12 / 12')}
 el('realCheck0').checked=false;click('realCheck0');await a.tick();expect(el('realCheck0').checked).toBe(false);
 one.arquivo=report('I1','01','pendente');one.arquivo.concluidoEm='2021-12-01T04:05:06.100Z';one.arquivo.execucao='anterior';
 await click('vRefresh');expect(el('realCheck0').checked).toBe(false);expect(el('vRows').children.length).toBe(3);
 one.invalido=report('I1','03','bloqueado');await a.tick();
 expect(el('realCheck0').checked).toBe(true);expect(el('realCheck3').checked).toBe(false);
 expect(full(el('vRows').children[0])).toContain('R04 · Passou → Bloqueado');
 expect(state().items).toEqual(old.items);expect(state().realChecks[1].checks.every(Boolean)).toBe(true);
 one.falso=report('I1','03');one.a=report('I1','04');one.b=report('I1','04','falhou');
 await a.tick();expect(el('vCount').textContent).toBe('I1 · 4');expect(el('realCheck3').checked).toBe(false);
 click('export');const file=await a.blob.text();click('realReset');expect(a.tick).toBe(null);
 expect(el('vCount').textContent).toBe('I1 · 0');await t.load(file);
 expect(el('vCount').textContent).toBe('I1 · 4');expect(a.boot().el('vCount').textContent).toBe('I1 · 4');
 const backup=JSON.parse(file);backup.realChecks[0].history[0].incremento='I5';
 await t.load(JSON.stringify(backup));expect(el('vCount').textContent).toBe('I1 · 4');
 for(const item of backup.realChecks)delete item.history;
 await t.load(JSON.stringify(backup));expect(el('vCount').textContent).toBe('I1 · 1');
 let release;
 a.pick=async()=>({name:root.name,getDirectoryHandle:()=>new Promise(resolve=>{release=resolve})});
 const late=click('vFolder');while(!release)await Promise.resolve();
 click('vStop');release(root.getDirectoryHandle('I1'));await late;
 expect(el('vCount').textContent).toBe('I1 · 1');expect(a.tick).toBe(null);
}

async function testarPromptsDeEnsaio(){
 const a=setup(),t=a.boot(),{click,el}=t;
 const send=async obj=>el('realInput').onchange({target:{files:[new Blob([JSON.stringify(obj)])]}});
 function record(id,n,states){
  const r=JSON.parse(read('qa/relatorios/modelo-ciclo-real.json'));
  Object.assign(r,{execucao:'prova-'+id+'-'+n,incremento:id,concluidoEm:'2022-01-0'+n+'T04:05:06.000Z',
   resultado:['falhou','bloqueado','pendente'].find(x=>Object.values(states).includes(x))||'validado'});
  for(const [k,v] of Object.entries(r.criterios)){
   v.estado=states[k]||'passou';v.prova=(k==='R04'?'<img src=x>\n':k==='R08'?'token=privado ':'')+'prova de '+k;
  }
  return r;
 }
 const source=()=>a.saved.get('gestor.redes.painel.v4');
 expect(el('frWork').hidden).toBe(true);
 const phases=JSON.parse(data).phases;
 for(let i=0;i<6;i++){
  const p=phases[i];click('vPhase'+i);expect(el('frFixText').value).toBe('');
  await send(record(p.id,1,{}));expect(el('frWork').hidden).toBe(true);
  await send(record(p.id,2,{R04:'falhou',R08:'pendente',R10:'bloqueado'}));
  expect(el('frWork').hidden).toBe(false);
  expect(el('frGroups').children[3].textContent).toContain('Regressões · R04, R08, R10');
  const before=source();
  for(const key of ['frFix','frReview']){
   const text=el(key+'Text').value;
   await click(key+'Copy');expect(a.copied).toBe(text);expect(source()).toBe(before);
   expect(text).toContain(key==='frFix'?'CORREÇÃO DO ENSAIO REAL · CLAUDE CODE':'REVALIDAÇÃO DO ENSAIO REAL · CODEX');
   for(const expected of [p.id+' · '+p.title,p.scope,'prova-'+p.id+'-2','prova-'+p.id+'-1','R04 · Falhou','R08 · Pendente','R10 · Bloqueado','Aprovação final reservada ao Pedro','CORRECOES_REAIS.md','"regrediu":true','prova de R04'])expect(text).toContain(expected);
   for(const bad of ['privado','<img','{{','R03 ·','prova de R03'])expect(text).not.toContain(bad);
   const payload=text.trim().split('\n').slice(-3).map(s=>JSON.parse(s));
   expect(payload.map(r=>r.criterio)).toEqual(['R04','R08','R10']);
  }
  expect(el('check5').checked).toBe(false);
 }
 click('vPhase0');const original=el('frFixText').value;
 el('realCheck3').checked=true;click('realCheck3');expect(el('frFixText').value).toBe(original);
 const invalid=record('I1',3,{R04:'falhou'});invalid.resultado='validado';await send(invalid);
 expect(el('frFixText').value).toBe(original);
 await send(record('I1',3,{R08:'pendente'}));
 expect(el('frReviewText').value).not.toContain('R04');
 expect(el('frReviewText').value).toContain('"ensaiosConsecutivosEmAberto":2');
 expect(el('frHint').textContent).toContain('diretamente');
 await send(record('I1',4,{R12:'bloqueado'}));expect(el('frHint').textContent).toContain('Só há bloqueios');
 a.clipboard='denied';await click('frReviewCopy');expect(el('frReviewView').open).toBe(true);
 expect(el('frReviewText').selected).toBe(el('frReviewText').value.length);
 expect(a.boot().el('frReviewText').value).toBe(el('frReviewText').value);
 await send(record('I1',5,{}));
 expect(el('frWork').hidden).toBe(true);expect(el('frInfo').textContent).toContain('12/12');
 for(const key of ['frFix','frReview']){
  expect(el(key+'Text').value).toBe('');expect(el(key+'Copy').disabled).toBe(true);
 }
 expect(el('check5').checked).toBe(false);expect(el('pct').textContent).toBe('0%');
 click('vPhase5');expect(el('frReviewText').value).toContain('prova-I6-2');
 click('realReset');expect(el('frWork').hidden).toBe(true);expect(el('frReviewText').value).toBe('');
}

async function testarSupervisao12(){
 const a=setup(),t=a.boot(),{el,click}=t,src=read('prompts/codex/VALIDAR_AUTOMACAO_12_WINDOWS_11.txt');
 const send=obj=>el('realInput').onchange({target:{files:[new Blob([JSON.stringify(obj)])]}});
 const state=()=>a.saved.get('gestor.redes.painel.v4');
 expect(el('svBody').value).toContain('Sem referência no painel');
 expect(el('svBody').value).toContain('3 rondas e 6 invocações');
 for(const [i,p] of JSON.parse(data).phases.entries()){
  click('vPhase'+i);
  const limit=i===5?10:i+1;
  el('frLimit').value=String(limit);el('frLimit').onchange();
  const r=JSON.parse(read('qa/relatorios/modelo-ciclo-real.json'));
  Object.assign(r,{execucao:'real-'+p.id,incremento:p.id,concluidoEm:'2022-10-12T10:00:00.000Z',resultado:'falhou'});
  for(const [k,v] of Object.entries(r.criterios)){v.estado=({R01:'pendente',R04:'falhou',R08:'bloqueado'})[k]||'passou';v.prova='dados-privados-123'}
  await send(r);
  const snap=state(),params={FASE:p.id,TITULO:p.title,QA:p.scope,ORIGEM:r.execucao+' · '+r.concluidoEm,ABERTOS:'R01 (Pendente), R04 (Falhou), R08 (Bloqueado)',LIMITE:limit,ENVIOS:limit*2};
  await click('svCopy');
  expect(a.copied).toBe(src.replace(/\{\{([A-Z]+)\}\}/g,(_,name)=>params[name]));
  expect(a.copied).not.toContain('dados-privados-123');expect(a.copied).not.toContain('{{');
  expect(a.copied).toBe(el('svBody').value);expect(state()).toBe(snap);expect(el('check5').checked).toBe(false);
  r.resultado='validado';r.execucao+='-final';r.concluidoEm='2022-10-12T11:00:00.000Z';
  for(const v of Object.values(r.criterios))v.estado='passou';
  await send(r);expect(el('svBody').value).toContain('Nenhum · 12/12');expect(el('svInfo').textContent).toContain('provas existentes');
  expect(el('svCopy').disabled).toBe(false);expect(el('frWork').hidden).toBe(true);
 }
 a.clipboard='denied';await click('svCopy');expect(el('svView').open).toBe(true);expect(el('svBody').selected).toBe(el('svBody').value.length);
 click('vPhase0');expect(el('svView').open).toBe(false);
 click('svSelect');expect(el('svBody').selected).toBe(el('svBody').value.length);
 expect(el('pct').textContent).toBe('0%');
}

async function testarRelatoriosSupervisao(){
 const sample=require('./supervisao.cjs'),a=setup(),t=a.boot(),{click,el}=t,state=()=>JSON.parse(a.saved.get('gestor.redes.painel.v4'));
 const before=state(),records=new Map(),full=n=>n.textContent+n.children.map(full).join('');
 const send=async report=>el('spInput').onchange({target:{files:[new Blob([JSON.stringify(report)])]}});
 const root={name:'supervisao-12',getDirectoryHandle(id){
  const entries=records.get(id);
  return {getFileHandle(){throw Object.assign(Error(),{name:'NotFoundError'})},async *values(){
   for(const [name,r] of Object.entries(entries))yield {name,kind:'directory',getFileHandle(f){
    expect(f).toBe('SUPERVISAO_12.json');return {getFile:()=>r instanceof Blob?r:new Blob([typeof r==='string'?r:'\uFEFF'+JSON.stringify(r)])};
   }};
  }};
 }};
 for(let i=1;i<=6;i++){
  const id='I'+i;records.set(id,{nova:sample(id,'03'),antiga:sample(id,'02','pendente'),duplicado:sample(id,'03')});
 }
 const one=records.get('I1');one.invalido='{';one.trocado=sample('I4','04');one.grande=new Blob(['x'.repeat(128001)]);
 a.pick=async opt=>{expect(opt.mode).toBe('read');return root};
 await click('spFolder');expect(a.ms).toBe(10000);expect(el('spTotal').textContent).toContain('6 de 6 com parecer positivo · 12 relatórios');
 expect(el('spProblems').children.length).toBe(3);
 for(let i=5;i>=0;i--){
  click('spPhase'+i);expect(el('spHistoryCount').textContent).toBe('I'+(i+1)+' · 2');
  expect(el('spCount').textContent).toContain('12 / 12');expect(el('spCheck7').checked).toBe(true);
  expect(el('spCheck7').disabled).toBe(true);expect(el('realCount').textContent).toContain('0 / 12');
 }
 expect(full(el('spRows').children[0])).toContain('R08 · Pendente → Passou');
 expect(el('spProof0').textContent).toContain('<img src=x>');
 one.invalido=sample('I1','04','falhou');await a.tick();expect(el('spCheck7').checked).toBe(false);
 expect(full(el('spRows').children[0])).toContain('R08 · Passou → Falhou');
 expect(el('spCount').textContent).toContain('11 / 12');
 await send(sample('I1','01','bloqueado'));await click('spRefresh');expect(el('spHistoryCount').textContent).toBe('I1 · 4');
 expect(el('spStatus').textContent).toContain('supervisao-04');
 expect(state().items).toEqual(before.items);expect(state().realChecks).toEqual(before.realChecks);expect(el('check5').checked).toBe(false);
 const valid=sample('I1','05');
 for(const bad of [{...valid,aprovacaoPreservada:false},{...valid,percursoComprovado:false},{...valid,formato:'grs.ciclo-real.v1'},{...valid,criterios:{}},{...valid,rondas:[]},{...valid,incremento:'I3'},{...valid,execucao:'supervisao-04'},{...valid,aprovado:true}]){
  await send(bad);expect(el('spCheck7').checked).toBe(false);expect(el('spHistoryCount').textContent).toBe('I1 · 4');
 }
 await send(valid);expect(el('spCheck7').checked).toBe(true);expect(el('spCompare').textContent).toContain('exec-05');
 click('export');const file=await a.blob.text();click('reset');expect(a.tick).toBe(null);expect(el('spCount').textContent).toContain('0 / 12');
 await t.load(file);expect(el('spHistoryCount').textContent).toBe('I1 · 5');
 expect(a.boot().el('spHistoryCount').textContent).toBe('I1 · 5');
 const old=JSON.parse(file);old.supervisions[0].history[0].incremento='I5';
 await t.load(JSON.stringify(old));expect(el('spHistoryCount').textContent).toBe('I1 · 5');
 delete old.supervisions;await t.load(JSON.stringify(old));expect(el('spHistoryCount').textContent).toBe('I1 · 0');
 let release;a.pick=async()=>({name:root.name,getDirectoryHandle:()=>new Promise(resolve=>{release=resolve})});
 const late=click('spFolder');while(!release)await Promise.resolve();click('spStop');
 release(root.getDirectoryHandle('I1'));await late;expect(el('spHistoryCount').textContent).toBe('I1 · 0');
}

async function testarPedidosSupervisao(){
 const sample=require('./supervisao.cjs'),a=setup(),t=a.boot(),{click,el}=t;
 const send=obj=>el('spInput').onchange({target:{files:[new Blob([JSON.stringify(obj)])]}});
 const state=()=>a.saved.get('gestor.redes.painel.v4'),parse=field=>JSON.parse(el(field).value.trim().split('\n').at(-1));
 expect(el('sfWork').hidden).toBe(true);
 for(const [i,p] of JSON.parse(data).phases.entries()){
  click('spPhase'+i);expect(el('sfFixText').value).toBe('');
  await send(sample(p.id,'01'));expect(el('sfWork').hidden).toBe(true);
  const x=sample(p.id,'03','falhou');
  x.criterios.R08.prova='Reprodução '+p.id;
  x.criterios.R04={estado:'pendente',prova:'<img src=x>\nFalta captura'};
  x.criterios.R06={estado:'bloqueado',prova:'token=segredo'};
  x.criterios.R05.prova='prova resolvida';
  x.rondas[0].passaram=9;
  await send(x);
  expect(el('sfWork').hidden).toBe(false);expect(el('frWork').hidden).toBe(true);
  expect(el('sfGroups').children[3].textContent).toContain('Regressões');
  const before=state();
  for(const key of ['sfFix','sfReview']){
   const text=el(key+'Text').value;
   await click(key+'Copy');expect(a.copied).toBe(text);expect(state()).toBe(before);
   expect(text).toContain(key==='sfFix'?'CORREÇÃO DA SUPERVISÃO · CLAUDE CODE':'REVALIDAÇÃO DA SUPERVISÃO · CODEX');
   for(const v of [p.id+' · '+p.title,p.scope,'supervisao-03','supervisao-01','candidata-03','R08 · Falhou','R04 · Pendente','R06 · Bloqueado','Reprodução '+p.id,'CORRECOES_SUPERVISAO_12.md','Aprovação final reservada ao Pedro'])expect(text).toContain(v);
   for(const v of ['token=segredo','<img','{{','prova resolvida','R05 ·'])expect(text).not.toContain(v);
   expect(parse(key+'Text').criteriosEmAberto.map(x=>x.id)).toEqual(['R08','R04','R06']);
   expect(parse(key+'Text').criteriosEmAberto[0].regrediu).toBe(true);
  }
  expect(el('check5').checked).toBe(false);
 }
 click('spPhase0');const original=el('sfFixText').value;
 await send({...sample('I1','04'),aprovado:true});expect(el('sfFixText').value).toBe(original);
 await send(sample('I1','02','pendente'));expect(parse('sfFixText').execucao).toBe('supervisao-03');
 expect(parse('sfFixText').criteriosEmAberto[0].supervisoesConsecutivasEmAberto).toBe(2);
 await send(sample('I1','04','pendente'));expect(el('sfFixText').value).not.toContain('R04 ·');
 expect(el('sfHint').textContent).toContain('diretamente');
 await send(sample('I1','05','bloqueado'));expect(el('sfHint').textContent).toContain('Só há bloqueios');
 const incomplete={...sample('I1','06'),resultado:'pendente',pendencias:['Falta a prova real'],percursoComprovado:false};
 await send(incomplete);expect(parse('sfReviewText').criteriosEmAberto).toHaveLength(0);
 expect(el('sfFixText').value).toContain('Falta a prova real');expect(el('sfHint').textContent).toContain('parecer global');
 const incident={...sample('I1','07','falhou'),aprovacaoPreservada:false};
 await send(incident);expect(el('sfReviewText').value).toContain('anomalia na aprovação');
 expect(a.boot().el('sfFixText').value).toBe(el('sfFixText').value);
 a.clipboard='denied';await click('sfReviewCopy');expect(el('sfReviewView').open).toBe(true);
 expect(el('sfReviewText').selected).toBe(el('sfReviewText').value.length);
 await send(sample('I1','08'));expect(el('sfWork').hidden).toBe(true);
 for(const key of ['sfFix','sfReview']){
  expect(el(key+'Text').value).toBe('');expect(el(key+'Copy').disabled).toBe(true);
 }
 expect(el('pct').textContent).toBe('0%');click('spPhase5');expect(parse('sfFixText').incremento).toBe('I6');
 click('reset');expect(el('sfWork').hidden).toBe(true);expect(el('sfReviewText').value).toBe('');
}
