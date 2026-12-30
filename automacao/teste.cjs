'use strict';
// Ensaios locais, sem invocar fornecedores ou usar as credenciais do utilizador.
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),vm=require('node:vm');
const {setTimeout:esperar}=require('node:timers/promises');
const {agregarEtapa,marcarEtapas}=require('../qa/relatorios/publicar.cjs');
const {criarMotor,relatorio}=require('./motor.cjs');
const {criarServidor}=require('./servidor.cjs');
const {ids,planoDaFase}=require('./pedido.cjs');
const {correr,argumentos,passouPW}=require('./executar.cjs');
const html='Dashboard_Gestor_Redes_Sociais.html',base=path.resolve(__dirname,'..');
function ambiente(t,fase='I1',modo='normal'){
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'gestor ciclo local '));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 fs.copyFileSync(path.join(base,html),path.join(root,html));fs.mkdirSync(path.join(root,'relatorios-codex'));
 let r;
 const numero=ids[fase].length;
 const ocorrencia=estado=>({id:'CX-'+fase+'-C001-001',estado,titulo:'Erro sintético',gravidade:'alta',prova:'Ensaio local'});
 const etapa=(j,resultado,execucao,problemas=[],ronda=null,versao='A')=>({
  formato:'grs.etapa.v1',tipo:fase,etapa:j,agente:[3,5].includes(j)?'Codex':'Claude Code',execucao,versao,ciclo:j>2?'C001':null,ronda,ambito:'Casos da fase',problemas,resultado,prova:'Ensaio sintético',
  concluidoEm:j<=3?'2020-03-0'+j+'T12:00:00.000Z':new Date().toISOString(),
  testes:{passaram:numero-Number(resultado==='correcoes'),falharam:Number(resultado==='correcoes'),bloqueados:0,pendentes:0}
 });
 for(let i=1;i<=3;i++)r=agregarEtapa(r,etapa(i,i===3?'correcoes':'concluido','e'+i,i===3?[ocorrencia(modo==='manual'?'manual':'aberto')]:[]));
 const filename=path.join(root,'relatorios-codex',fase+'.json');fs.writeFileSync(filename,JSON.stringify(r));
 const enviados=[];
 const exec={
  preparar(){},
  async testar(){return [{nome:'Playwright',ok:modo!=='falha'&&!(modo==='normal'&&enviados.length===1)}]},
  async enviar(p,texto,dir,signal){
   enviados.push(p.agente+' '+p.ronda);
   assert.ok(texto.includes('MODO AUTOMÁTICO'));assert.ok(texto.includes('CX-'+fase+'-C001-001'));
   const ref=texto.match(/e execucao (grs-[0-9a-f-]+)/)[1];
   if(modo==='parar')await esperar(2000,undefined,{signal});
   if(modo==='ausente')return;
   await esperar(8);
   const fix=p.etapa===4,pass=!fix&&modo!=='estavel'&&(modo!=='normal'||p.ronda==='B02');
   const e=etapa(p.etapa,fix?'candidato':pass?'aprovado':'correcoes',modo==='invalido'?'falso':ref,[ocorrencia(fix?'corrigido':pass?'validado':'persiste')],p.ronda,p.ronda);
   if(modo==='mudou')fs.writeFileSync(filename,JSON.stringify({...r,execucao:'outro'}));
   if(pass&&modo!=='provas')fs.writeFileSync(path.join(dir,'casos.json'),JSON.stringify(ids[fase].map(id=>({id,estado:'passou',prova:'Prova local '+id}))));
   fs.writeFileSync(path.join(dir,'etapa.json'),JSON.stringify(e));
  }
 };
 return {root,exec,motor:criarMotor(root,exec,ids),enviados,params:{fase,limite:3,execucao:'e3'}};
}
for(const k of Object.keys(ids))test(k+' · duas rondas, versões e aprovação humana pendente',async t=>{
 const {motor,params,enviados,root}=ambiente(t,k);
 await motor.iniciar(params);
 assert.equal(motor.status().estado,'Aguarda aprovação',motor.status().mensagem);
 assert.deepEqual(enviados,['Claude Code B01','Codex B01','Claude Code B02','Codex B02']);
 const result=relatorio(root,k);assert.equal(result.historico.length,7);
 assert.deepEqual(marcarEtapas(result),[1,1,1,1,1,0]);
 assert.ok(!planoDaFase(result).texto);
});
for(const tipo of ['falha','provas','invalido','ausente','mudou','estavel'])test('Interrupção · '+tipo,async t=>{
 const {motor,params,enviados,root}=ambiente(t,'I2',tipo);
 await motor.iniciar(params);assert.equal(motor.status().estado,'Em pausa');
 if(tipo!=='mudou')assert.notEqual(relatorio(root,'I2').etapas.at(-1).resultado,'aprovado');
 if(tipo==='estavel')assert.equal(enviados.length,4);
 if(tipo==='falha')assert.match(motor.status().mensagem,/aprovação técnica foi recusada/);
 if(tipo==='provas')assert.match(motor.status().mensagem,/casos.json/);
});
test('Bloqueio humano, execução antiga e limite inválido',t=>{
 const {motor,params,enviados}=ambiente(t,'I1','manual');
 assert.throws(()=>motor.iniciar(params),/prova humana|provas manuais/);
 assert.throws(()=>motor.iniciar({...params,execucao:'antiga'}),/mudou/);
 assert.throws(()=>motor.iniciar({...params,limite:11}));assert.deepEqual(enviados,[]);
});
test('Limite ajustável e um único ciclo',async t=>{
 const {motor,params,enviados}=ambiente(t);
 const finish=motor.iniciar({...params,limite:1});assert.throws(()=>motor.iniciar(params),/curso/);
 await finish;assert.equal(motor.status().estado,'Limite atingido');assert.equal(enviados.length,2);
});
test('Pausar, retomar e interromper',async t=>{
 const {motor,params,root}=ambiente(t);
 const end=motor.iniciar(params);motor.interromper(false);await end;
 assert.equal(motor.status().envios,1);
 await motor.iniciar({...params,execucao:relatorio(root,'I1').execucao});
 assert.equal(motor.status().estado,'Aguarda aprovação');
 const b=ambiente(t,'I1','parar');const stop=b.motor.iniciar(params);b.motor.interromper(true);await stop;
 assert.equal(b.motor.status().estado,'Interrompido');assert.equal(relatorio(b.root,'I1').execucao,'e3');
});
test('Entrada UTF-8 literal, saída de processos e estatísticas Playwright',async t=>{
 const {root}=ambiente(t),ctrl=new AbortController(),file=path.join(root,'ensaio.log');
 const input='Prova · ç · $variavel | "ensaio"\n*';
 const rc=await correr([process.execPath,'-e','process.stdin.pipe(process.stdout)'],root,file,ctrl.signal,input);
 assert.equal(rc,0);assert.equal(fs.readFileSync(file,'utf8'),input);
 assert.ok(argumentos({etapa:4},[]).includes('-p'));assert.ok(argumentos({etapa:5},[]).includes('workspace-write'));
 for(const fix of [{},{expected:0},{skipped:1},{unexpected:1},{flaky:1}]){
  fs.writeFileSync(file,JSON.stringify({stats:{expected:3,flaky:0,skipped:0,unexpected:0,...fix},errors:[]}));
  assert.equal(passouPW(file),!Object.keys(fix).length);
 }
});
test('Servidor local · autorização, origem e proibição de comandos livres',async t=>{
 const {root,exec,params}=ambiente(t);
 const {httpd,motor,token,projeto}=criarServidor(root,exec);
 await new Promise(resolve=>httpd.listen(0,'127.0.0.1',resolve));
 t.after(()=>httpd.close());
 const url='http://127.0.0.1:'+httpd.address().port;
 const post=(d,auth=token,origin=url)=>fetch(url+'/ciclo',{method:'POST',headers:{Origin:origin,Authorization:'Bearer '+auth,'Content-Type':'application/json'},body:JSON.stringify(d)});
 assert.equal((await fetch(url+'/'+projeto+'/')).status,200);
 assert.equal((await post({acao:'estado'},'ausente')).status,403);
 assert.equal((await post({acao:'estado'},token,'http://outro.invalid')).status,403);
 assert.equal((await post({acao:'iniciar',...params,comando:'teste'})).status,409);
 assert.equal((await post({acao:'aprovar'})).status,409);
 assert.equal((await post({acao:'iniciar',...params})).status,200);
 for(let i=0;i<200&&motor.status().ativo;i++)await esperar(10);
 const data=await (await post({acao:'estado'})).json();
 assert.equal(data.estado.estado,'Aguarda aprovação');
 assert.equal(data.relatorios[0].historico.length,7);
 assert.deepEqual(Object.keys(data.prontos),[]);
});
test('Processos de ensaio · entrada da prompt, comandos e ficheiros de saída',async t=>{
 const {root,params}=ambiente(t);
 const {criarExecutor}=require('./executar.cjs'),{filtros}=require('./pedido.cjs');
 const pkg={scripts:Object.fromEntries(['lint','typecheck','test:unit','test:api','test:integration','build'].map(k=>[k,'dummy']))};
 fs.writeFileSync(path.join(root,'package.json'),JSON.stringify(pkg));
 const play=path.join(root,'node_modules/playwright');fs.mkdirSync(play,{recursive:true});
 fs.writeFileSync(path.join(play,'cli.js'),"require('fs').writeFileSync(process.env.PLAYWRIGHT_JSON_OUTPUT_FILE,JSON.stringify({stats:{expected:6,skipped:0,flaky:0,unexpected:0},errors:[]}))");
 const tool=path.join(root,'duplo.cjs');
 function duplo(){
  const fs=require('node:fs'),path=require('node:path');
  const nome=process.argv[2];if(['npm','supabase'].includes(nome))return;
  const texto=fs.readFileSync(0,'utf8');
  const out=texto.match(/em (artifacts\/grs\/[a-zA-Z0-9/-]+\/etapa\.json)/)[1];
  const execucao=texto.match(/e execucao (grs-[0-9a-f-]+)/)[1];
  const fix=nome==='claude';
  if(!process.argv.includes(fix?'-p':'exec')||!texto.includes('CX-I1-C001-001'))throw Error('Prompt ausente');
  const etapa={formato:'grs.etapa.v1',tipo:'I1',etapa:fix?4:5,agente:fix?'Claude Code':'Codex',concluidoEm:new Date().toISOString(),execucao,ciclo:'C001',ronda:'B01',versao:'B',ambito:'QA-01 a QA-06',resultado:fix?'candidato':'aprovado',testes:{passaram:6,falharam:0,bloqueados:0,pendentes:0},prova:'Ensaio sintético',problemas:[{id:'CX-I1-C001-001',estado:fix?'corrigido':'validado',titulo:'Erro sintético',gravidade:'alta',prova:'Teste'}]};
  fs.writeFileSync(out,JSON.stringify(etapa));
  if(!fix)fs.writeFileSync(path.join(path.dirname(out),'casos.json'),JSON.stringify(Array.from({length:6},(_,i)=>({id:'QA-0'+(i+1),estado:'passou',prova:'Teste '+i}))));
 }
 fs.writeFileSync(tool,'('+duplo.toString()+')()');
 const cli=criarExecutor(root,filtros,nome=>[process.execPath,tool,nome]),m=criarMotor(root,cli,ids);
 await m.iniciar(params);assert.equal(m.status().estado,'Aguarda aprovação',m.status().mensagem);
 assert.equal(JSON.parse(fs.readFileSync(path.join(root,m.status().local,'02','controlos.json'))).length,8);
});
test('Dashboard · controlador, envio único, importação real I1–I6 e decisão manual',async t=>{
 const {root,exec}=ambiente(t);
 const {httpd,motor,token,projeto}=criarServidor(root,exec);
 await new Promise(resolve=>httpd.listen(0,'127.0.0.1',resolve));
 t.after(()=>httpd.close());
 const url='http://127.0.0.1:'+httpd.address().port;
 const page=fs.readFileSync(path.join(root,html),'utf8');
 const code=page.match(/<script>([\s\S]*?)<\/script>/)[1],data=page.match(/id="data">([\s\S]*?)<\/script>/)[1];
 const fixture=fs.readFileSync(path.join(base,'qa/prototipo/logica.spec.cjs'),'utf8');
 const setup=fixture.slice(fixture.indexOf('function setup(){'),fixture.indexOf("test('01 ·")).replace('const box={document,','const box={...extra,document,');
 const extra={location:{origin:'http://127.0.0.1:47531',pathname:'/'+projeto+'/',hash:'#'+token},sessionStorage:{setItem(){}},history:{replaceState(){}},AbortSignal,fetch:(route,opt)=>fetch(url+route,{...opt,headers:{...opt.headers,Origin:url}})};
 const ctx={html:page,code,data,extra,vm,Blob};
 const api=vm.runInNewContext(setup+'\nsetup()',ctx),ui=api.boot();
 for(let i=0;i<100&&ui.el('runStart').disabled;i++)await esperar(10);
 assert.equal(ui.el('runStart').disabled,false,ui.el('runError').textContent);
 ui.el('roundLimit').value='3';api.accept=false;await ui.click('runStart');assert.equal(motor.status().ativo,false);
 api.accept=true;await ui.click('runStart');
 for(let i=0;i<200&&motor.status().ativo;i++)await esperar(10);
 await api.tick();assert.equal(ui.el('runBadge').textContent,'Aguarda aprovação');
 assert.equal(ui.el('check5').checked,false);
 const reportDir=path.join(root,'artifacts','validacao-ciclo-real');
 const add=(id,day,status='passou',broken=false)=>{
  const dir=path.join(reportDir,id,'ensaio '+day);fs.mkdirSync(dir,{recursive:true});
  const sample=JSON.parse(fs.readFileSync(path.join(base,'qa/relatorios/modelo-ciclo-real.json'),'utf8'));
  Object.assign(sample,{incremento:id,execucao:'exec-'+day,concluidoEm:'2022-01-'+day+'T05:06:07.000Z',resultado:status==='passou'?'validado':status});
  for(const [k,v] of Object.entries(sample.criterios)){v.estado=k==='R08'?status:'passou';v.prova='Prova de teste'}
  fs.writeFileSync(path.join(dir,'VALIDACAO_REAL.json'),broken?'{':'\uFEFF'+JSON.stringify(sample));
 };
 for(let i=1;i<=6;i++)add('I'+i,'02');
 add('I1','01','pendente');add('I1','03','falhou',true);
 await api.tick();
 assert.match(ui.el('vTotal').textContent,/6 de 6 validados · 7 relatórios/);
 assert.equal(ui.el('vProblems').children.length,1);assert.equal(ui.el('vCount').textContent,'I1 · 2');
 assert.equal(ui.el('check5').checked,false);
 ui.click('vStop');add('I1','03','falhou');
 await api.tick();assert.equal(ui.el('vCount').textContent,'I1 · 2');
 await ui.click('vStop');assert.equal(ui.el('vCount').textContent,'I1 · 3');
 assert.equal(ui.el('vWarnings').hidden,true);assert.equal(ui.el('realCheck7').checked,false);
 assert.match(ui.el('frFixText').value,/R08 · Falhou/);
 assert.match(ui.el('frReviewText').value,/exec-03/);
 await api.tick();assert.equal(ui.el('vCount').textContent,'I1 · 3');
 assert.equal(ui.el('check5').checked,false);
 if(process.platform!=='win32'){
  fs.symlinkSync(path.join(reportDir,'I1','ensaio 03'),path.join(reportDir,'I1','atalho'));
  await api.tick();assert.equal(ui.el('vWarnings').hidden,false);assert.equal(ui.el('vCount').textContent,'I1 · 3');
 }
 ui.click('check5');assert.equal(ui.el('check5').checked,true);
 add('I1','04','bloqueado');await api.tick();assert.equal(ui.el('check5').checked,true);
 assert.equal(ui.el('vCount').textContent,'I1 · 4');
 assert.match(ui.el('frReviewText').value,/R08 · Bloqueado/);
 await ui.click('frFixCopy');assert.equal(ui.el('check5').checked,true);
 add('I1','05');await api.tick();
 assert.equal(ui.el('frWork').hidden,true);assert.equal(ui.el('frReviewText').value,'');
 assert.equal(ui.el('check5').checked,true);

 const example=require('../qa/prototipo/supervisao.cjs');
 const saveSuper=(id,day,status,broken=false)=>{
  const dir=path.join(root,'artifacts','supervisao-12',id,'supervisão '+day);
  fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(path.join(dir,'SUPERVISAO_12.json'),broken?'{':'\uFEFF'+JSON.stringify(example(id,day,status)));
 };
 for(let i=1;i<=6;i++)saveSuper('I'+i,'05');
 saveSuper('I1','06','falhou',true);
 await api.tick();assert.match(ui.el('spTotal').textContent,/6 de 6 com parecer positivo · 6 relatórios/);
 assert.equal(ui.el('spProblems').children.length,1);assert.equal(ui.el('spCompare').textContent,'');
 assert.equal(ui.el('check5').checked,true);
 ui.click('spStop');saveSuper('I1','06','falhou');await api.tick();
 assert.equal(ui.el('spHistoryCount').textContent,'I1 · 1');
 await ui.click('spStop');await api.tick();
 assert.equal(ui.el('spHistoryCount').textContent,'I1 · 2');
 assert.equal(ui.el('spWarnings').hidden,true);assert.equal(ui.el('spCheck7').checked,false);
 assert.equal(ui.el('realCheck7').checked,true);assert.match(ui.el('spCompare').textContent,/exec-05/);
 assert.equal(ui.el('check5').checked,true);assert.equal(motor.status().ativo,false);
 const preserved=JSON.stringify([...api.saved]);assert.ok(api.saved.size);
 assert.match(ui.el('sfHint').textContent,/versão/);
 for(const key of ['sfFix','sfReview']){
  await ui.click(key+'Copy');assert.match(api.copied,/supervisao-06/);assert.match(api.copied,/R08 · Falhou/);
  assert.match(api.copied,/divergência/);assert.equal(JSON.stringify([...api.saved]),preserved);
 }
 assert.equal(motor.status().ativo,false);
 saveSuper('I1','07');await api.tick();assert.equal(ui.el('sfWork').hidden,true);
 assert.equal(ui.el('sfReviewText').value,'');assert.equal(ui.el('check5').checked,true);
 assert.equal(ui.el('approved').textContent.includes('1 de 6'),true);
});


// O ensaio real usa os adaptadores locais abaixo nos testes. Não usa contas.
const {unirMotores}=require('./ciclo-real.cjs'),{criarLeitor,realCodes}=require('./validacoes.cjs');
function ensaioTeste(t,fase='I1',mode='ok'){
 const {root,exec}=ambiente(t,fase);
 const report=(execucao,estado='falhou',n=0)=>({
  formato:'grs.ciclo-real.v1',execucao,incremento:fase,concluidoEm:n?new Date().toISOString():'2023-04-02T10:00:00.000Z',
  resultado:estado==='passou'?'validado':estado,criterios:Object.fromEntries(realCodes.map(k=>[k,{estado:k==='R04'||(k==='R08'&&(!n||mode==='estavel'))?estado:'passou',prova:'Prova local '+k}]))
 });
 const dir=path.join(root,'artifacts','validacao-ciclo-real',fase,'antes');fs.mkdirSync(dir,{recursive:true});
 const source=path.join(dir,'VALIDACAO_REAL.json');
 fs.writeFileSync(source,JSON.stringify(report('origem')));
 const enviados=[];let round=0;
 const read=criarLeitor(root);
 const req=()=>{const batch=read();return {acao:'ensaio',fase,limite:3,desde:{validacoes:batch.revision},execucao:batch.files.map(x=>x.report).sort((a,b)=>a.concluidoEm.localeCompare(b.concluidoEm)).at(-1).execucao}};
 exec.testarReal=async()=>['pacote','controlador','dashboard','playwright'].map(nome=>({nome,ok:mode!=='falso'||nome!=='dashboard'}));
 const legacy=exec.enviar;
 exec.enviar=async(p,text,work,signal)=>{
  if(!p.ensaio)return legacy(p,text,work,signal);
  enviados.push(p.agente);
  assert.ok(text.includes('ENSAIO AUTOMÁTICO DO DASHBOARD'));
  assert.ok(text.includes('Execução de origem · '+p.origem));
  assert.ok(text.includes('Aprovação final reservada ao Pedro'));
  assert.ok(text.includes('R04 · '));
  if(round&&mode==='ok')assert.ok(!text.includes('R08 · '));
  await esperar(10,undefined,{signal});
  if(p.etapa===4){
   fs.writeFileSync(path.join(work,'CORRECOES_REAIS.md'),p.origem+' corrigida');
   if(mode==='mudou')fs.writeFileSync(source,JSON.stringify(report('alheia')));
  }else{
   round++;
   const estado=mode==='estavel'?'falhou':mode==='bloqueio'?'bloqueado':mode==='ok'&&round===1?'pendente':'passou';
   const out=report(mode==='id'?'troca':p.ref,estado,round);
   assert.ok(text.includes('A nova execucao é '+p.ref));
   fs.writeFileSync(path.join(work,'RELATORIO_CICLO_REAL.md'),p.origem+' revista');
   fs.writeFileSync(path.join(work,'VALIDACAO_REAL.json'),JSON.stringify(out));
  }
 };
 return {root,exec,enviados,req,read,motor:unirMotores(root,criarMotor(root,exec,ids),exec)};
}
for(const fase of Object.keys(ids))test(fase+' · ensaio automático, duas rondas e decisão humana',async t=>{
 const {root,req,motor,read,enviados}=ensaioTeste(t,fase);
 const orig=relatorio(root,fase);
 const job=motor.iniciar(req());assert.throws(()=>motor.iniciar(req()));
 await job;const s=motor.status();assert.equal(s.estado,'Aguarda aprovação',s.mensagem);
 assert.deepEqual(enviados,['Claude Code','Codex','Claude Code','Codex']);
 assert.equal(s.rondas,2);assert.equal(s.ativo,false);
 assert.equal(read().files.length,3);assert.equal(read().files.filter(x=>x.report.resultado==='validado').length,1);
 assert.deepEqual(relatorio(root,fase),orig);assert.throws(()=>motor.iniciar(req()));
});
test('Ensaio · recusar versão antiga, limite inválido e aprovação contraditória',async t=>{
 const {motor,req,read}=ensaioTeste(t,'I1','falso');
 for(const change of [{limite:11},{limite:0},{execucao:'antiga'},{desde:{}},{fase:'I7'}])assert.throws(()=>motor.iniciar({...req(),...change}));
 await motor.iniciar(req());assert.match(motor.status().mensagem,/contradiz/);assert.equal(read().files.length,1);
});
test('Ensaio · troca de origem e saída com ID diferente',async t=>{
 for(const m of ['mudou','id']){
  const {motor,req,read}=ensaioTeste(t,'I1',m);
  await motor.iniciar(req());assert.equal(motor.status().estado,'Em pausa');assert.equal(read().files.length,1);
 }
});
test('Ensaio · limite, bloqueio e duas rondas sem melhoria',async t=>{
 for(const [m,limite,envios,estado] of [['ok',1,2,'Limite atingido'],['bloqueio',2,2,'Bloqueado'],['estavel',3,4,'Sem progresso']]){
  const {motor,req,enviados}=ensaioTeste(t,'I2',m);
  await motor.iniciar({...req(),limite});assert.equal(motor.status().estado,estado,motor.status().mensagem);
  assert.equal(enviados.length,envios);
 }
});
test('Ensaio · retoma sem repetir o Claude Code e cancelamento',async t=>{
 const {motor,req,enviados}=ensaioTeste(t);
 const job=motor.iniciar(req());motor.interromper(false);await job;
 assert.equal(motor.status().retomavel,true,motor.status().mensagem);
 await motor.iniciar({...req(),acao:'retomarEnsaio'});assert.equal(motor.status().estado,'Aguarda aprovação');
 assert.deepEqual(enviados,['Claude Code','Codex','Claude Code','Codex']);
 const b=ensaioTeste(t);const run=b.motor.iniciar(b.req());b.motor.interromper(true);await run;
 assert.equal(b.motor.status().estado,'Interrompido');assert.equal(b.enviados.length,1);
});
test('Ensaio · processos locais, comandos, transmissão UTF-8 e publicação',async t=>{
 const {root,req,read}=ensaioTeste(t);
 const pkg={scripts:Object.fromEntries(['lint','typecheck','test:unit','test:integration','test:api','build'].map(k=>[k,'local']))};
 fs.writeFileSync(path.join(root,'package.json'),JSON.stringify(pkg));
 for(const [f,line] of [['qa/verificar-pacote.mjs','console.log("# pass 15")'],['automacao/teste.cjs','console.log("ℹ pass 31")'],['qa/validar-dashboard.cjs','console.log("  33 passed (2s)")'],['node_modules/playwright/cli.js',"require('fs').writeFileSync(process.env.PLAYWRIGHT_JSON_OUTPUT_FILE,JSON.stringify({stats:{expected:6,skipped:0,flaky:0,unexpected:0},errors:[]}))"]]){
  const file=path.join(root,f);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,line);
 }
 function sim(){
  const fs=require('node:fs'),path=require('node:path'),agent=process.argv[2];if(['npm','supabase'].includes(agent))return;
  const text=fs.readFileSync(0,'utf8'),fix=agent==='claude';
  if(!text.includes('Aprovação final reservada ao Pedro')||!process.argv.includes(fix?'-p':'exec'))throw Error('Prompt inválida');
  const dir=text.match(/Entrega local obrigatória em (artifacts\/grs\/[a-zA-Z0-9/-]+)\//)[1];
  fs.writeFileSync(path.join(dir,fix?'CORRECOES_REAIS.md':'RELATORIO_CICLO_REAL.md'),'origem · teste');
  if(!fix){
   const r=JSON.parse(fs.readFileSync('artifacts/validacao-ciclo-real/I1/antes/VALIDACAO_REAL.json'));
   r.execucao=text.match(/A nova execucao é (real-[0-9a-f-]+)/)[1];r.concluidoEm=new Date().toISOString();
   r.resultado='validado';for(const c of Object.values(r.criterios))c.estado='passou';
   fs.writeFileSync(path.join(dir,'VALIDACAO_REAL.json'),JSON.stringify(r));
  }
 }
 const tool=path.join(root,'substituto.cjs');fs.writeFileSync(tool,'('+sim.toString()+')()');
 const cli=require('./executar.cjs').criarExecutor(root,require('./pedido.cjs').filtros,n=>[process.execPath,tool,n]);
 const motor=unirMotores(root,criarMotor(root,cli,ids),cli);
 await motor.iniciar(req());assert.equal(motor.status().estado,'Aguarda aprovação',motor.status().mensagem);
 assert.equal(read().files.length,2);
});

test('Dashboard · confirmação, alternância par a par e paragem a 12/12',async t=>{
 const {root,exec,enviados}=ensaioTeste(t);
 const {httpd,motor,token,projeto}=criarServidor(root,exec);
 await new Promise(resolve=>httpd.listen(0,'127.0.0.1',resolve));
 t.after(()=>httpd.close());
 const url='http://127.0.0.1:'+httpd.address().port;
 const page=fs.readFileSync(path.join(root,html),'utf8');
 const code=page.match(/<script>([\s\S]*?)<\/script>/)[1],data=page.match(/id="data">([\s\S]*?)<\/script>/)[1];
 const fixture=fs.readFileSync(path.join(base,'qa/prototipo/logica.spec.cjs'),'utf8');
 const setup=fixture.slice(fixture.indexOf('function setup(){'),fixture.indexOf("test('01 ·")).replace('const box={document,','const box={...extra,document,');
 const extra={location:{origin:'http://127.0.0.1:47531',pathname:'/'+projeto+'/',hash:'#'+token},sessionStorage:{setItem(){}},history:{replaceState(){}},AbortSignal,fetch:(route,opt)=>fetch(url+route,{...opt,headers:{...opt.headers,Origin:url}})};
 const ctx={html:page,code,data,extra,vm,Blob};
 const api=vm.runInNewContext(setup+'\nsetup()',ctx),ui=api.boot();
 for(let i=0;i<100&&ui.el('runStart').disabled;i++)await esperar(10);
 assert.equal(ui.el('runStart').disabled,false,ui.el('runError').textContent);

 assert.equal(ui.el('frStart').disabled,false,ui.el('frDetail').textContent);
 await ui.click('svCopy');assert.match(api.copied,/SUPERVISÃO DO CICLO ATÉ 12/);assert.equal(enviados.length,0);
 assert.match(api.copied,/origem · 2023-04-02/);
 api.accept=false;await ui.click('frStart');assert.equal(enviados.length,0);
 api.accept=true;await ui.click('frStart');assert.equal(ui.el('frStart').disabled,true);
 assert.equal(ui.el('svCopy').disabled,true);
 await ui.click('frPause');for(let i=0;i<200&&motor.status().ativo;i++)await esperar(10);
 await api.tick();assert.match(ui.el('frStart').textContent,/Retomar/);
 await ui.click('frStart');for(let i=0;i<200&&motor.status().ativo;i++)await esperar(10);
 await api.tick();
 assert.equal(ui.el('frBadge').textContent,'Aguarda aprovação',ui.el('frLive').textContent);
 assert.equal(enviados.length,4);assert.equal(ui.el('frStart').disabled,true);
 assert.equal(ui.el('svCopy').disabled,false);await ui.click('svCopy');
 assert.match(api.copied,/Nenhum · 12\/12/);assert.equal(enviados.length,4);
 assert.equal(ui.el('frWork').hidden,true);assert.match(ui.el('realCount').textContent,/12 . 12/);
 assert.equal(ui.el('check5').checked,false);
});
