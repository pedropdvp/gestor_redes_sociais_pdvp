// Validação partilhada pelo painel e pelo publicador local.
function validarRelatorio(r,expected){
 if(r?.formato==='grs.incremento.v1')return validarIncremento(r,expected);
 const check=(ok,message)=>{if(!ok)throw Error(message)};
 const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
 const exact=(x,fields)=>object(x)&&Object.keys(x).sort().join('|')===fields.slice().sort().join('|')&&fields.every(k=>Object.hasOwn(x,k));
 check(exact(r,['formato','tipo','execucao','concluidoEm','decisao','itens'])&&r.formato==='grs.codex.v1','Formato incompatível. Usa um relatório deste projeto.');
 const win=r.tipo==='windows';
 check((win||r.tipo==='auditoria')&&(!expected||expected===r.tipo),'Tipo de relatório inválido para este ficheiro.');
 check(typeof r.execucao==='string'&&/^[A-Za-z0-9._-]{1,60}$/.test(r.execucao)&&r.execucao!=='MODELO','Identificador de execução inválido.');
 const t=r.concluidoEm;
 check(typeof t==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(t)&&Number.isFinite(Date.parse(t))&&new Date(t).toISOString()===t&&Date.parse(t)<=Date.now()+300000,'Data inválida. Usa UTC com milissegundos e confirma o relógio.');
 check(['aprovado','pendente','reprovado'].includes(r.decisao),'Decisão inválida.');
 const keys=Array.from({length:win?12:28},(_,i)=>(win?'W':'A')+String(i+1).padStart(2,'0'));
 check(exact(r.itens,keys),'São necessários os '+keys.length+' critérios desta checklist, sem omissões.');
 const targets={W08:15,A01:33,A03:15,A04:3,A05:0,A06:0,A07:0,A08:0,A09:0,A10:0,A11:31,A12:31,A13:62,A23:11};
 const itens={};
 for(const k of keys){
  const v=r.itens[k],measured=Object.hasOwn(targets,k);
  check(exact(v,measured?['estado','prova','valor']:['estado','prova']),k+' · Campos incorretos.');
  check(['passou','falhou','bloqueado','pendente','manual'].includes(v.estado),k+' · Estado inválido.');
  check(typeof v.prova==='string'&&v.prova.length<=400&&v.prova.trim().length>0,k+' · Indica a prova ou o motivo (até 400 caracteres).');
  if(measured){
   check(v.valor===null||(Number.isSafeInteger(v.valor)&&v.valor>=0),k+' · Contagem inválida.');
   if(v.estado==='passou')check(v.valor!==null&&(['A04','A13','A23'].includes(k)?v.valor>=targets[k]:v.valor===targets[k]),k+' · Contagem incompatível com a aprovação.');
  }
  itens[k]={estado:v.estado,prova:v.prova.trim()};
  if(measured)itens[k].valor=v.valor;
 }
 if(r.decisao==='aprovado'){
  const required=win?['W02','W03','W04','W05','W06','W07','W08']:keys;
  check(required.every(k=>itens[k].estado==='passou')&&(!win||['passou','manual'].includes(itens.W01.estado)),'A decisão favorável contradiz os resultados.');
 }
 return {formato:r.formato,tipo:r.tipo,execucao:r.execucao,concluidoEm:t,decisao:r.decisao,itens};
}
// O formato de uma etapa é distinto do resumo cumulativo apresentado no painel.
function exigir(ok,msg){if(!ok)throw Error(msg)}
function campos(o,lista){
 const keys=lista.split(' ');
 return o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===keys.length&&keys.every(k=>Object.hasOwn(o,k));
}
function validarEtapa(v){
 const novo=v&&Object.hasOwn(v,'problemas');
 exigir(campos(v,'formato tipo etapa agente execucao concluidoEm ciclo ronda versao resultado testes prova'+(novo?' ambito problemas':''))&&v.formato==='grs.etapa.v1','Formato de etapa inválido.');
 const {formato,tipo,etapa,agente,execucao,concluidoEm,ciclo,ronda,versao,resultado,testes,prova}=v;
 const texto=(s,n)=>typeof s==='string'&&s.trim().length>0&&s.length<=n;
 exigir(typeof tipo==='string'&&/^I[1-6]$/.test(tipo)&&Number.isInteger(etapa)&&etapa>=1&&etapa<=5,'Incremento ou etapa inválidos.');
 exigir(agente===([3,5].includes(etapa)?'Codex':'Claude Code'),'Agente incorreto para a etapa '+etapa+'.');
 exigir(typeof execucao==='string'&&/^[A-Za-z0-9._-]{1,60}$/.test(execucao)&&execucao!=='MODELO','Indica uma execução real.');
 exigir(typeof concluidoEm==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(concluidoEm)&&Number.isFinite(Date.parse(concluidoEm))&&new Date(concluidoEm).toISOString()===concluidoEm&&Date.parse(concluidoEm)<=Date.now()+300000,'Data UTC inválida.');
 exigir(etapa<3?ciclo===null:typeof ciclo==='string'&&/^C(?!000)\d{3}$/.test(ciclo),'Ciclo inválido.');
 exigir(etapa<4?ronda===null:typeof ronda==='string'&&/^B(?!00)\d{2}$/.test(ronda),'Ronda inválida.');
 exigir(texto(versao,120)&&texto(prova,400),'Identifica a versão e a prova.');
 const options=[[],['concluido'],['concluido'],['aprovado','correcoes','prova_manual'],['candidato'],['aprovado','correcoes']];
 exigir([...options[etapa],'pendente','bloqueado'].includes(resultado),'Decisão incompatível com a etapa.');
 exigir(campos(testes,'passaram falharam bloqueados pendentes')&&Object.values(testes).every(n=>Number.isSafeInteger(n)&&n>=0&&n<=1000000),'Contagens de teste inválidas.');
 const {passaram,falharam,bloqueados,pendentes}=testes;
 if(['aprovado','concluido','candidato'].includes(resultado))exigir(passaram>0&&!falharam&&!bloqueados&&!pendentes,'Faltam testes aprovados ou existem pendências.');
 if(resultado==='prova_manual')exigir(!falharam&&!bloqueados&&pendentes>0,'Falta identificar a validação manual pendente.');
 return {formato,tipo,etapa,agente,execucao,concluidoEm,ciclo,ronda,versao:versao.trim(),resultado,testes:{passaram,falharam,bloqueados,pendentes},prova:prova.trim(),...(novo?detalheEtapa(v):{})};
}
function validarAtivo(r,expected){
 exigir(campos(r,'formato tipo execucao concluidoEm etapas')&&r.formato==='grs.incremento.v1'&&(!expected||expected===r.tipo)&&Array.isArray(r.etapas)&&r.etapas.length>0&&r.etapas.length<=5,'Resumo de incremento inválido.');
 const etapas=r.etapas.map(validarEtapa),ids=new Set();
 for(const [i,e] of etapas.entries()){
  const ant=etapas[i-1];
  exigir(e.tipo===r.tipo&&!ids.has(e.execucao)&&(!ant||ant.concluidoEm<e.concluidoEm),'Identificação, ordem ou data incoerente.');
  ids.add(e.execucao);
  exigir(e.etapa===i+1||(i===3&&e.etapa===5&&ant.resultado==='prova_manual'),'Publica as etapas por ordem, começando no desenvolvimento.');
  if(e.etapa===3)exigir(e.versao===ant.versao,'A auditoria deve referir a versão entregue na etapa 2.');
  if(e.etapa>=4)exigir(e.ciclo===etapas[2].ciclo,'Ciclo diferente da auditoria.');
  if(e.etapa===4)exigir(['correcoes','prova_manual'].includes(ant.resultado),'A auditoria não pediu correções.');
  if(e.etapa===5)exigir((ant.resultado==='prova_manual'||(ant.resultado==='candidato'&&ant.ronda===e.ronda))&&ant.versao===e.versao,'Confirma a versão, o candidato e a ronda antes de revalidar.');
 }
 const last=etapas.at(-1);
 exigir(r.execucao===last.execucao&&r.concluidoEm===last.concluidoEm,'O resumo não corresponde à última execução.');
 return {formato:r.formato,tipo:r.tipo,execucao:last.execucao,concluidoEm:last.concluidoEm,etapas};
}
function compararIncrementos(old,r){
 const latest=r.etapas.at(-1);
 exigir(r.concluidoEm>old.concluidoEm&&!old.etapas.some(e=>e.execucao===latest.execucao),'Execução anterior ou repetida.');
 for(const e of r.etapas){
  const ant=old.etapas.find(a=>a.etapa===e.etapa);
  if(e.concluidoEm<=old.concluidoEm||old.etapas.some(a=>a.execucao===e.execucao))
   exigir(JSON.stringify(ant)===JSON.stringify(e),'Histórico incompatível com o último relatório.');
 }
 const a=old.etapas[2],b=r.etapas[2];
 if(a&&b&&b.execucao!==a.execucao)exigir(b.ciclo>a.ciclo,'Usa um novo ciclo de auditoria.');
 const before=old.etapas.at(-1);
 if(a&&b&&a.execucao===b.execucao&&before.ronda&&latest.ronda){
  exigir(latest.ronda>=before.ronda,'Ronda desatualizada.');
  if(before.etapa===5&&r.etapas[3]?.execucao!==old.etapas[3]?.execucao&&r.etapas[3]?.etapa===4)
   exigir(latest.ronda>before.ronda,'Inicia uma nova ronda de correções.');
 }
}
function adicionarAtivo(old,input){
 const e=validarEtapa(input);
 if(old&&JSON.stringify(old.etapas.at(-1))===JSON.stringify(e))return old;
 const etapas=(old?.etapas||[]).filter(v=>v.etapa<e.etapa);
 etapas.push(e);
 const r=validarAtivo({formato:'grs.incremento.v1',tipo:e.tipo,execucao:e.execucao,concluidoEm:e.concluidoEm,etapas});
 if(old)compararIncrementos(old,r);
 return r;
}
function marcarEtapas(r){
 const a=[0,0,0,0,0,0];
 for(const e of r.etapas){
  const v=e.resultado;
  if(['pendente','bloqueado'].includes(v))continue;
  if(e.etapa<=2)a[e.etapa-1]=1;
  if(e.etapa===3){a[2]=1;if(v!=='correcoes')a[3]=2;if(v==='aprovado')a[4]=2}
  if(e.etapa===4)a[3]=1;
  if(e.etapa===5){if(v==='aprovado')a[4]=1;else a[3]=0}
 }
 return a;
}
// O histórico contém as fontes normalizadas. A sequência ativa é sempre recalculada.
const fechado=p=>['validado','refutado'].includes(p.estado);
function detalheEtapa(v){
 const {ambito,problemas}=v;
 exigir(typeof ambito==='string'&&ambito.trim()&&ambito.length<=160&&Array.isArray(problemas)&&problemas.length<=100,'Indica o âmbito e até 100 ocorrências por execução.');
 const ids=new Set();
 const lista=problemas.map(p=>{
  exigir(campos(p,'id titulo gravidade estado prova')&&typeof p.id==='string'&&/^(CX|CL)-I[1-6]-C\d{3}-\d{3}$/.test(p.id)&&p.id.split('-')[1]===v.tipo&&!ids.has(p.id),'ID de ocorrência repetido ou inválido para o incremento.');
  ids.add(p.id);
  exigir(typeof p.titulo==='string'&&p.titulo.trim()&&p.titulo.length<=160&&typeof p.prova==='string'&&p.prova.trim()&&p.prova.length<=240,'Falta o título ou a prova da ocorrência.');
  exigir(['critica','alta','media','baixa'].includes(p.gravidade)&&['aberto','bloqueado','manual','corrigido','persiste','reaberto','validado','refutado'].includes(p.estado),'Gravidade ou estado de ocorrência inválido.');
  if(fechado(p))exigir(v.agente==='Codex'||(v.etapa===2&&p.id.startsWith('CL-')),'Esta ocorrência requer confirmação do auditor competente.');
  return {id:p.id,titulo:p.titulo.trim(),gravidade:p.gravidade,estado:p.estado,prova:p.prova.trim()};
 });
 if(v.resultado==='correcoes')exigir(lista.some(p=>!fechado(p)),'Identifica o problema a corrigir.');
 if(v.resultado==='prova_manual')exigir(lista.some(p=>p.estado==='manual'),'Identifica a prova manual em falta.');
 return {ambito:ambito.trim(),problemas:lista};
}
function seguirProblemas(m,e){
 for(const p of e.problemas||[]){
  const prev=m.get(p.id);
  if(!prev){
   if(p.id.startsWith('CX-'))exigir(e.agente==='Codex'&&p.id.split('-')[2]===e.ciclo,'Um novo ID CX deve nascer no ciclo do Codex.');
   if(p.id.startsWith('CL-'))exigir(e.agente==='Claude Code','Um novo ID CL pertence ao Claude Code.');
  }
  m.set(p.id,{...p,execucao:e.execucao});
 }
 if(e.resultado==='aprovado')exigir([...m.values()].every(fechado),'Há problemas por validar. A omissão de uma ocorrência não a fecha.');
}
function validarIncremento(r,expected){
 const tem=Object.hasOwn(r,'historico');
 if(tem)exigir(campos(r,'formato tipo execucao concluidoEm etapas historico'),'Campos inválidos no histórico.');
 const {historico,...base}=r;
 const s=validarAtivo(base,expected);
 const eventos=tem?historico:s.etapas;
 exigir(Array.isArray(eventos)&&eventos.length&&eventos.length<=1500,'Histórico inválido ou com mais de 1500 execuções.');
 const ids=new Set(),m=new Map(),normal=[];
 let ativo;
 for(const raw of eventos){
  const e=validarEtapa(raw);
  exigir(!ids.has(e.execucao)&&e.tipo===s.tipo,'Execução repetida ou fase diferente no histórico.');
  ids.add(e.execucao);
  ativo=adicionarAtivo(ativo,e);
  seguirProblemas(m,e);normal.push(e);
 }
 exigir(JSON.stringify(ativo.etapas)===JSON.stringify(s.etapas),'O histórico não justifica a checklist atual.');
 return {...s,historico:normal};
}
function agregarEtapa(old,input){
 const e=validarEtapa(input);
 const anterior=old?validarIncremento(old,e.tipo):undefined;
 if(anterior&&JSON.stringify(anterior.etapas.at(-1))===JSON.stringify(e))return anterior;
 const ativo=adicionarAtivo(anterior,e);
 return validarIncremento({...ativo,historico:[...(anterior?.historico||[]),e]});
}
function unirHistoricos(old,r){
 const conhecidos=new Map(old.historico.map(e=>[e.execucao,e]));
 const novos=[];
 for(const e of r.historico){
  if(conhecidos.has(e.execucao)){
   exigir(JSON.stringify(conhecidos.get(e.execucao))===JSON.stringify(e),'Uma execução anterior foi alterada.');
  }else novos.push(e);
 }
 if(!novos.length&&r.execucao===old.execucao)return old;
 exigir(r.concluidoEm>old.concluidoEm,'Execução anterior ou em conflito.');
 const total=old.historico.concat(novos).sort((a,b)=>a.concluidoEm.localeCompare(b.concluidoEm));
 return validarIncremento({...r,historico:total});
}
// Publicação local dos dois agentes. A pasta monitorizada só recebe relatórios validados.
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../..');
function read(filename){
 if(fs.statSync(filename).size>1500000)throw Error('Relatório demasiado grande');
 return JSON.parse(fs.readFileSync(filename,'utf8').replace(/^\uFEFF/,''));
}
function main(){
 const args=process.argv.slice(2);
 if(!args[0]||args.length>2||(args[1]&&args[1]!=='--validar'))throw Error('Indica o ficheiro de entrada e opcionalmente --validar.');
 const input=read(args[0]),step=input?.formato==='grs.etapa.v1';
 if(input?.formato==='grs.incremento.v1')throw Error('O resumo pertence ao painel. Fornece o JSON da etapa.');
 if(fs.statSync(args[0]).size>128000)throw Error('Fonte maior que 128 KB.');
 const data=step?validarEtapa(input):validarRelatorio(input);
 const dir=path.join(root,'relatorios-codex');
 if(!args[1])fs.mkdirSync(dir,{recursive:true});
 if(fs.existsSync(dir)&&fs.realpathSync(dir)!==path.join(fs.realpathSync(root),'relatorios-codex'))throw Error('Pasta de destino redirecionada.');
 const out=path.join(dir,data.tipo+'.json'),lock=out+'.lock';
 if(!args[1])fs.closeSync(fs.openSync(lock,'wx'));
 try{
  let old;
  if(fs.existsSync(out)){
   if(fs.lstatSync(out).isSymbolicLink())throw Error('O destino é uma ligação simbólica.');
   old=validarRelatorio(read(out),data.tipo);
  }
  const r=step?agregarEtapa(old,data):data;
  if(JSON.stringify(old)===JSON.stringify(r)){console.log('Já publicado',r.execucao);return}
  if(old&&(old.concluidoEm>=r.concluidoEm||old.execucao===r.execucao))throw Error('Execução anterior ou em conflito. Preserva a existente e verifica as datas.');
  const payload=JSON.stringify(r,null,2)+'\n';
  exigir(Buffer.byteLength(payload)<=1500000,'Histórico superior a 1,5 MB. Preserva as fontes e o resumo antes de ampliar o limite.');
  if(args[1]){console.log('Formato válido',r.tipo,r.execucao);return}
  const temp=out+'.'+process.pid+'.'+Date.now()+'.tmp';
  fs.writeFileSync(temp,payload,{encoding:'utf8',flag:'wx'});
  try{fs.renameSync(temp,out)}finally{if(fs.existsSync(temp))fs.unlinkSync(temp)}
  console.log('Relatório publicado localmente em',out);
 }finally{if(!args[1])fs.unlinkSync(lock)}
}
if(require.main===module)try{main()}catch(e){console.error(e.message);process.exitCode=1}
module.exports={validarRelatorio,validarEtapa,agregarEtapa,marcarEtapas};
