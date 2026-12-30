// Testes da entrega e dos dados sintéticos. Não requerem a aplicação nem acesso à rede.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';

const base = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const data = p => readFileSync(resolve(base,p));
const text = p => data(p).toString('utf8');
const read = p => JSON.parse(text(p));
const cases = read('qa/casos.json');
const videos = read('qa/fixtures/videos.json');
const dashboard = JSON.parse(text('Dashboard_Gestor_Redes_Sociais.html').match(/id="data">([\s\S]*?)<\/script>/)[1]);
const viewer = Object.fromEntries(dashboard.phases.map(p=>[p.id,p.steps[0]]));
const sha = p => createHash('sha256').update(data(p)).digest('hex');
// Leitor limitado aos três CSV de teste, que não contêm campos entre aspas.
function csv(p) {
 const [header,...lines] = text('qa/fixtures/'+p+'.csv').trimEnd().split(/\r?\n/);
 const fields=header.split(',');
 return lines.map(line=>{
   const values=line.split(',');
   assert.equal(values.length,fields.length);
   return Object.fromEntries(fields.map((f,i)=>[f,values[i]]));
 });
}
test('01 · Documentos de entrada, matriz, plano PDF e protótipo',()=>{
 const files=['CLAUDE.md','README.md','INICIAR.txt','docs/Gestor_Redes_Sociais.md','docs/PROGRESSO.md','docs/plano/Plano_Videos_Redes_Sociais.html','prompts/LEIA-ME.md','docs/qa/MODELO.md'];
 for(const f of files) assert.ok(existsSync(resolve(base,f)) && text(f).length>90,f);
 assert.equal(data('docs/plano/Plano_Videos_Redes_Sociais.pdf').subarray(0,5).toString(),'%PDF-');
 assert.equal(data('qa/Plano_Testes_Redes_Sociais_TikTok.xlsx').subarray(0,2).toString(),'PK');
});
test('02 · Seis prompts iguais nas versões individual, consolidada e HTML',()=>{
 assert.deepEqual(Object.keys(viewer),['I1','I2','I3','I4','I5','I6']);
 const norm=s=>s.replaceAll('\r\n','\n');
 const full=norm(text('docs/Prompts_I1_I6.md'));
 for(const [id,p] of Object.entries(viewer)){
   const prompt=norm(text('prompts/'+id+'.md'));
   assert.equal(prompt===norm(p.body),true,id+' difere do HTML');
   assert.ok(full.includes(prompt),id+' difere do documento consolidado');
   assert.match(prompt,/Critérios de aceitação/);
   assert.ok(prompt.includes('docs/qa/'+id+'.md'));
   assert.ok(p.short.includes('prompts/'+id+'.md'));
 }
 assert.ok(viewer.I1.short.includes('prompts/I1.md'));
});
test('03 · IDs únicos e totais da matriz de referência',()=>{
 assert.deepEqual(cases.map(c=>c.id),Array.from({length:48},(_,i)=>'QA-'+String(i+1).padStart(2,'0')));
 const pilot=cases.filter(c=>c.scope==='Piloto');
 assert.equal(pilot.length,37);
 assert.equal(pilot.filter(c=>c.priority==='P0').length,24);
 assert.deepEqual(['Automático','Misto','Manual'].map(k=>cases.filter(c=>c.method===k).length),[34,10,4]);
});
test('04 · Os 48 guiões estão ligados às fases corretas',()=>{
 const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
 const phase=[[1,2,3,4,5,6],[...range(7,14),32,33],[...range(15,25),37],range(26,28),range(29,36),range(37,48)];
 assert.equal(new Set(phase.flat()).size,48);
 for (const [i,ids] of phase.entries()){
   const prompt=viewer['I'+(i+1)].body;
   const headers=Array.from(prompt.matchAll(/^### QA-(\d{2})/gm),m=>Number(m[1]));
   assert.deepEqual(headers,ids);
   for(const n of ids){
     const c=cases[n-1];
     assert.ok(prompt.includes(c.expected) && prompt.includes(c.steps),c.id);
   }
 }
});
test('05 · Seis MP4 completos, distintos e com integridade confirmada',()=>{
 assert.equal(videos.length,6);assert.equal(new Set(videos.map(v=>v.sha256)).size,6);
 for(const [i,v] of videos.entries()){
  const p='qa/fixtures/'+v.file;
  assert.equal(sha(p),v.sha256,p);
  assert.equal(data(p).subarray(4,8).toString(),'ftyp');
  assert.equal(v.duration_s,i+4);
 }
});
test('06 · Agenda de referência com três vídeos e quatro destinos',()=>{
 const rows=csv('semana');
 assert.equal(rows.length,4);assert.equal(new Set(rows.map(r=>r.video_id)).size,3);
 assert.deepEqual(rows.map(r=>r.conta),['instagram_bb','facebook_bb','tiktok_bb','linkedin_bb']);
 for(const r of rows)assert.ok(videos.some(v=>v.video_id===r.video_id&&v.version===r.versao));
 assert.deepEqual(rows.map(r=>r.data_local+' '+r.hora),['2027-01-04 18:30','2027-01-04 18:30','2027-01-06 19:00','2027-01-08 09:00']);
});
test('07 · CSV de validação com dois erros intencionais nas linhas 4 e 5',()=>{
 const errors=[];
 csv('validacao').forEach((r,i)=>{
   const date=new Date(r.data_local+'T00:00:00Z');
   if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0,10)!==r.data_local) errors.push([i+2,'data']);
   if (!videos.some(v=>v.video_id===r.video_id))errors.push([i+2,'vídeo']);
 });
 assert.deepEqual(errors,[[4,'data'],[5,'vídeo']]);
});
test('08 · Dados analíticos, taxas combinadas, zero e ausência',()=>{
 const [a,b,c,d]=csv('metricas');
 const ratio=r=>Number(r.impressions)>0 && r.link_clicks!==''?100*Number(r.link_clicks)/Number(r.impressions):null;
 assert.equal(ratio(a),0.8);assert.equal(ratio(b),1.5);
 assert.equal(1000*b.qualified_requests/b.impressions,0.9);
 assert.equal((100*(+a.link_clicks + +b.link_clicks)/(+a.impressions + +b.impressions)).toFixed(4),'1.0333');
 assert.equal(c.impressions,'0');assert.equal(d.impressions,'');
 assert.equal(ratio(c),null);assert.equal(ratio(d),null);
});
test('09 · Relógio de Lisboa e instantes de transição usados em QA-10',()=>{
 const formatter = new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Lisbon',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
 const hhmm=stamp=>formatter.format(new Date(stamp));
 assert.equal(hhmm('2027-03-28T00:59:00Z'),'00:59');
 assert.equal(hhmm('2027-03-28T01:00:00Z'),'02:00');
 assert.equal(hhmm('2027-10-31T00:30:00Z'),'01:30');
 assert.equal(hhmm('2027-10-31T01:30:00Z'),'01:30');
});


test('10 · Arranque reforçado coerente com a primeira fase',()=>{
 const page=text('Dashboard_Gestor_Redes_Sociais.html');
 assert.ok(page.indexOf('id="windows"')>=0&&page.indexOf('id="windows"')<page.indexOf('id="preflight"'));
 assert.equal((page.match(/id="winCheck\d+"/g)||[]).length,12);
 assert.equal((page.match(/id="wc\d+"/g)||[]).length,19);
 assert.equal((page.match(/id="wv\d+"/g)||[]).length,19);
 const envPath='prompts/codex/VERIFICAR_WINDOWS_11.txt';
 assert.ok(page.indexOf('id="windows"')<page.indexOf('id="environment"')&&page.indexOf('id="environment"')<page.indexOf('id="preflight"'));
 assert.equal(dashboard.environment.path,envPath);
 assert.equal(dashboard.environment.body,text(envPath).replace(/\r\n/g,'\n'));
 assert.ok(dashboard.environment.body.includes('RELATORIO_AMBIENTE.md')&&dashboard.environment.body.includes('PRONTO PARA AUDITORIA'));
 const audit=text('prompts/codex/AUDITORIA_DASHBOARD.txt').replace(/\r\n/g,'\n');
 assert.equal(dashboard.audit.body,audit);
 assert.equal(dashboard.audit.path,'prompts/codex/AUDITORIA_DASHBOARD.txt');
 assert.equal((audit.match(/^\[ \] /gm)||[]).length,28);
 assert.ok(audit.includes('17. INSTRUÇÃO FINAL DE EXECUÇÃO')&&audit.trim().endsWith('COMEÇA AGORA.'));
 const tools=text('qa/relatorios/publicar.cjs');
 assert.ok(page.includes(tools.slice(0,tools.indexOf('// Publicação local')).trim()));
 for(const [type,prompt,n] of [['windows',dashboard.environment,12],['auditoria',dashboard.audit,28]]){
  const example=read('qa/relatorios/modelo-'+type+'.json');
  assert.equal(example.formato,'grs.codex.v1');assert.equal(example.tipo,type);
  assert.equal(Object.keys(example.itens).length,n);
  assert.ok(prompt.body.includes('relatorios-codex/'+type+'.json'));
 }
 assert.equal(dashboard.prepLabels.length,12);
 for(const p of dashboard.phases)for(const [i,step] of p.steps.entries()){
  assert.ok(step.body.includes('relatorios-codex/'+p.id+'.json')&&step.body.includes('grs.etapa.v1'));
  assert.ok(step.body.includes('Histórico de '+p.id)&&step.short.includes('ambito e problemas'));
  assert.ok(step.short.includes('etapa '+(i+1)+' de '+p.id));
 }
 assert.equal(read('qa/relatorios/modelo-etapa.json').execucao,'MODELO');
 for(const name of ['autoView','autoCopy','autoBody','autoSelect','autoJump'])assert.ok(page.includes('id="'+name+'"'));
 assert.ok(page.includes('function planoDaFase(r)')&&audit.includes('Próxima prompt'));
 assert.ok(text('relatorios-codex/LEIA-ME.md').includes('Copiar para Claude Code'));
 const actions=read('.vscode/tasks.json').tasks;
 for(const f of ['servidor','teste'])assert.ok(actions.some(t=>t.command==='node'&&t.args[0]==='automacao/'+f+'.cjs'));
 const gen=text('automacao/pedido.cjs');
 assert.ok(page.includes(gen.slice(gen.indexOf('// Gerador local.'),gen.indexOf('module.exports=')).trim()));
 for(const name of ['runStart','runStop','runPause','roundLimit'])assert.ok(page.includes('id="'+name+'"'));
 assert.ok(audit.includes('node automacao/teste.cjs'));
 const cycle=text('automacao/ciclo-real.cjs');
 assert.ok(cycle.includes(page.slice(page.indexOf('function frProof('),page.indexOf('function frSync(')).trim()));
 const dataReal=JSON.parse(cycle.match(/^const D=(.*);$/m)[1]);
 assert.deepEqual(dataReal.follow,dashboard.follow);
 assert.deepEqual(dataReal.real.labels,dashboard.real.labels);
 assert.deepEqual(dataReal.phases,dashboard.phases.map(({id,title,scope})=>({id,title,scope})));
 for(const field of ['frStart','frLimit','frPause','frStop','frLive'])assert.ok(page.includes('id="'+field+'"'));
 const follow=dashboard.follow;
 for(const entry of [follow.fix,follow.review]){
  assert.equal(entry.body,text(entry.path).replaceAll('\r\n','\n'));
  for(const field of ['FASE','ORIGEM','DATA','IDS','TAREFAS','DADOS'])assert.ok(entry.body.includes('{{'+field+'}}'));
  assert.ok(entry.body.includes('Aprovação final reservada ao Pedro'));
 }
 assert.deepEqual(follow.actions,read('prompts/validacao-real/criterios.json'));
 assert.deepEqual(Object.keys(follow.actions),Object.keys(dashboard.real.labels));
 for(const actions of Object.values(follow.actions))assert.ok(actions.length===2&&actions.every(x=>typeof x==='string'&&x.length>40));
 for(const role of ['fix','review']){
  const entry=dashboard.supervisionFollow[role];
  assert.equal(entry.body,text(entry.path).replaceAll('\r\n','\n'));
  for(const field of ['FASE','EXECUCAO','DATA','IDS','TAREFAS','DADOS','CAUTELAS'])assert.ok(entry.body.includes('{{'+field+'}}'));
  assert.ok(entry.body.includes('Aprovação final reservada ao Pedro'));
  assert.ok(entry.body.includes('CORRECOES_SUPERVISAO_12.md'));
 }
 for(const field of ['sfFixCopy','sfReviewCopy','sfFixText','sfReviewText'])assert.ok(page.includes('id="'+field+'"'));
 const summary=read('qa/relatorios/modelo-supervisao-12.json');
 assert.equal(summary.formato,'grs.supervisao-12.v1');
 assert.deepEqual(Object.keys(summary.criterios),Object.keys(dashboard.real.labels));
 assert.ok(dashboard.supervision.body.includes('qa/relatorios/modelo-supervisao-12.json'));
 assert.ok(text('automacao/validacoes.cjs').includes(page.slice(page.indexOf('function supervisionReport('),page.indexOf('const vLabels=')).trim()));
 for(const key of ['spHistory','spChecklist','spFolder','spInput','spCount','spTotal'])assert.ok(page.includes('id="'+key+'"'));
 const sv=dashboard.supervision;
 assert.equal(sv.path,'prompts/codex/VALIDAR_AUTOMACAO_12_WINDOWS_11.txt');
 assert.equal(sv.body,text(sv.path).replaceAll('\r\n','\n'));
 for(const k of ['FASE','ORIGEM','ABERTOS','LIMITE','ENVIOS','TITULO','QA'])assert.ok(sv.body.includes('{{'+k+'}}'));
 for(const k of ['#frStart','VALIDACAO_REAL.json','Aprovação final reservada ao Pedro','SUPERVISAO_12.json','RELATORIO_SUPERVISAO_12.md','node automacao/teste.cjs','node qa/validar-dashboard.cjs'])assert.ok(sv.body.includes(k));
 assert.ok(page.indexOf('id="frRunner"')<page.indexOf('id="svCopy"')&&page.indexOf('id="svCopy"')<page.indexOf('id="frWork"'));
 const real=dashboard.real,model=read('qa/relatorios/modelo-ciclo-real.json');
 assert.equal(real.body,text(real.path).replaceAll('\r\n','\n'));
 assert.equal(real.path,'prompts/codex/VALIDAR_CICLO_REAL_WINDOWS_11.txt');
 assert.equal(Object.keys(real.labels).length,12);
 assert.deepEqual(Object.keys(real.labels),Object.keys(model.criterios));
 assert.ok(real.body.includes('{{FASE}}')&&real.body.includes('{{LIMITE}}'));
 for(const [code,label] of Object.entries(real.labels))assert.ok(real.body.includes(code+' · '+label));
 assert.ok(page.indexOf('id="runner"')<page.indexOf('id="realBox"')&&page.indexOf('id="realBox"')<page.indexOf('id="nextPrompt"'));
 const init=text('INICIAR.txt').trim();
 for(let i=1;i<=6;i++)assert.ok(init.includes('FASE '+i+' —'));
 for(const f of ['prompts/ARRANQUE_REFORCADO.md','docs/Arranque_e_Auditorias_I1_I6.md'])assert.ok(text(f).includes(init),f);
 assert.ok(init.includes('prompts/I1.md') && init.includes('QA-01 a QA-06') && init.includes('Não avances para o incremento I2'));
});
test('11 · As seis auditorias cobrem os 48 casos e mantêm os critérios da matriz',()=>{
 const seq=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
 const scopes=[seq(1,6),[...seq(7,14),32,33],[...seq(15,25),37],seq(26,28),seq(1,37),seq(37,48)];
 assert.equal(new Set(scopes.flat()).size,48);
 for(const [i,ids] of scopes.entries()){
   const id='I'+(i+1),s=text('prompts/auditoria/'+id+'.md');
   assert.ok(s.includes('docs/auditorias/'+id+'.md') && s.includes(id+' APROVADO') && s.includes(id+' PENDENTE'));
   assert.deepEqual(Array.from(s.matchAll(/^\| QA-(\d{2}) \|/gm),m=>Number(m[1])),ids);
   for(const n of ids){const c=cases[n-1];assert.ok(s.includes([c.id,c.priority,c.method,c.scenario].join(' | ')),c.id)}
 }
});
test('12 · O painel e o consolidado incluem o arranque e as seis auditorias internas',()=>{
 const doc=text('docs/Arranque_e_Auditorias_I1_I6.md');
 for(const [i,p] of [dashboard.init,...dashboard.phases.map(x=>x.steps[1])].entries()){
   const path=i===0?'INICIAR.txt':'prompts/auditoria/I'+i+'.md';
   assert.equal(path,p.path);assert.ok(doc.includes(text(path).trim()) && p.body===text(path),path);
   assert.ok(p.short.includes(path));
 }
});

test('13 · Papéis, referências e separação entre auditoria e correções',()=>{
 for(const f of ['AGENTS.md','docs/codex/MODELO.md','docs/correcoes/MODELO.md','prompts/codex/LEIA-ME.md'])assert.ok(text(f).length>300);
 for(let i=1;i<=6;i++){
  const id='I'+i,a=text('prompts/codex/'+id+'.md'),b=text('prompts/correcoes/'+id+'.md'),c=text('prompts/codex/revalidar/'+id+'.md');
  assert.ok(a.includes('docs/codex/'+id+'/')&&a.includes('01_AUDITORIA.md')&&a.includes('02_CORRECOES.md'));
  assert.ok(b.includes('docs/correcoes/'+id+'/')&&b.includes('Candidato a validação'));
  assert.ok(c.includes('03_REVALIDACAO_B01.md')&&c.includes('Sem prova suficiente')&&c.includes('Reaberta'));
  for(const s of [a,b,c])assert.doesNotMatch(s,/@(TITLE|I|TABLE|SPEC|FOCUS|COMMANDS|RETEST|RULE)/);
 }
});
test('14 · Cobertura de casos e prioridades nas auditorias do Codex',()=>{
 const seq=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
 const scopes=[seq(1,6),[...seq(7,14),32,33],[...seq(15,25),37],seq(26,28),seq(1,37),seq(37,48)];
 assert.equal(new Set(scopes.flat()).size,48);
 for(const [i,ids] of scopes.entries()){
  const s=text('prompts/codex/I'+(i+1)+'.md');
  assert.deepEqual([...s.matchAll(/^\| QA-(\d{2}) \|/gm)].map(m=>Number(m[1])),ids);
  for(const n of ids){const c=cases[n-1];assert.ok(s.includes([c.id,c.priority,c.method,c.scenario].join(' | ')),c.id)}
 }
});
test('15 · Ordem e correspondência das 18 prompts independentes, de correção e de revalidação',()=>{
 const doc=text('docs/Codex_Auditorias_I1_I6.md');
 assert.equal(dashboard.phases.length,6);
 for(const [i,phase] of dashboard.phases.entries()){
  assert.equal(phase.id,'I'+(i+1));assert.equal(phase.steps.length,5);
  for(const [j,folder] of ['codex','correcoes','codex/revalidar'].entries()){
   const path='prompts/'+folder+'/'+phase.id+'.md',p=phase.steps[j+2];
   assert.ok(doc.includes(text(path).trim())&&p.body===text(path)&&path===p.path&&p.short.includes(path),path);
  }
 }
});
