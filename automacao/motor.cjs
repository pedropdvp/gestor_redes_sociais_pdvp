'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {validarRelatorio,validarEtapa,agregarEtapa}=require('../qa/relatorios/publicar.cjs');
const {planoDaFase}=require('./pedido.cjs');
function exigir(v,m){if(!v)throw Error(m)}
function ler(p,limite=1500000){
 const s=fs.lstatSync(p);exigir(s.isFile()&&s.size<=limite,'Ficheiro inválido ou demasiado grande.');
 return JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
}
function relatorio(root,id){
 exigir(/^(I[1-6]|windows|auditoria)$/.test(id),'Categoria desconhecida.');
 const dir=path.join(root,'relatorios-codex');
 exigir(!fs.lstatSync(dir).isSymbolicLink(),'Pasta de relatórios redirecionada.');
 return validarRelatorio(ler(path.join(dir,id+'.json')),id);
}
function guardar(root,old,r){
 const dest=path.join(root,'relatorios-codex',r.tipo+'.json'),tmp=dest+'.'+crypto.randomUUID()+'.tmp',lock=dest+'.lock';
 const body=JSON.stringify(r,null,2)+'\n';
 exigir(Buffer.byteLength(body)<=1500000,'Histórico demasiado grande.');
 fs.closeSync(fs.openSync(lock,'wx'));
 try{
  exigir(JSON.stringify(relatorio(root,r.tipo))===JSON.stringify(old),'O relatório mudou durante o trabalho. Revê o projeto.');
  fs.writeFileSync(tmp,body,{flag:'wx'});fs.renameSync(tmp,dest);
 }finally{if(fs.existsSync(tmp))fs.unlinkSync(tmp);fs.unlinkSync(lock)}
}
function verificarCasos(ids,casos){
 exigir(Array.isArray(casos)&&casos.length===ids.length&&ids.every(id=>casos.some(c=>c?.id===id&&c.estado==='passou'&&typeof c.prova==='string'&&c.prova.trim().length>0&&c.prova.length<=400)),'Falta uma prova por ID da matriz QA. A aprovação técnica foi recusada.');
}
function novaTentativa(e){
 return e.etapa===4&&e.resultado==='pendente'&&e.testes.falharam>0&&!e.testes.bloqueados&&!e.testes.pendentes&&e.problemas?.some(p=>['aberto','persiste','reaberto'].includes(p.estado));
}
function preparar(r){
 const p=planoDaFase(r);
 exigir(p.texto,p.aviso);
 exigir(r.etapas[0].resultado==='concluido'&&r.etapas[1]?.resultado==='concluido','Conclui o desenvolvimento e a auditoria interna.');
 exigir(!p.manual&&!p.abertos.some(v=>['manual','bloqueado'].includes(v.estado)),'Há uma prova humana ou um bloqueio por resolver.');
 exigir(r.etapas.slice(2).every(e=>e.problemas&&e.ambito)&&p.abertos.length,'Atualiza os relatórios com problemas e âmbito antes de automatizar.');
 exigir(!['bloqueado','pendente'].includes(p.atual.resultado)||novaTentativa(p.atual),'Conclui a verificação pendente ou desbloqueia a etapa antes de retomar.');
 return p;
}
function pedido(p,local,ref,ids,ensaios){
 const texto=p.texto.split('\nENTREGA DA ETAPA ')[0];
 return [
 'MODO AUTOMÁTICO DO DASHBOARD · SÓ UMA ETAPA',
 'A tarefa do VS Code é a única responsável por publicar o resultado. Neste modo, substitui as instruções de publicação manual pelas instruções de entrega no fim deste pedido. Não invoques o publicador nem alteres relatorios-codex, automacao, as instruções, os modelos, o Dashboard ou a configuração de testes. Não inicies outros agentes.',
 texto,'','ENTREGA LOCAL CONTROLADA',
 'Grava apenas a fonte desta execução em '+local+'/etapa.json, segundo qa/relatorios/modelo-etapa.json, com formato grs.etapa.v1, tipo '+p.id+', etapa '+p.etapa+', agente «'+p.agente+'», ciclo '+p.ciclo+', ronda '+p.ronda+' e execucao '+ref+'. Usa concluidoEm UTC com milissegundos, versao, ambito, testes, prova e problemas por ID. Mantém também o relatório técnico pedido. Não inventes provas.',
 p.etapa===4?'Regista a versão candidata real. Para obter a data UTC podes usar o relógio do sistema. Não invoques o publicador enquanto existir o bloqueio do controlador. Só declara candidato depois de corrigir e testar. Se não conseguires terminar, regista pendente ou bloqueado e o motivo. Nunca aproves uma correção.':
 'Conserva a versão exata da entrega. Verifica todo o âmbito e os casos mistos e manuais. As verificações independentes do controlador estão em '+local+'/controlos.json. Resultado dos comandos locais '+JSON.stringify(ensaios)+'. Confirma os resultados. Se existirem defeitos, usa correcoes com IDs e provas reproduzíveis. Se faltar uma prova ou serviço, usa pendente ou bloqueado. Não aproves com falhas, exclusões, tentativas instáveis ou dúvidas. Para aprovado, inclui em '+local+'/casos.json uma lista JSON de objetos com id, estado igual a passou e prova específica, um por cada ID da lista '+ids.join(', ')+'. Conta cada ID uma vez em testes.passaram. Não alteres o código da aplicação.',
 'Termina a tua execução sem publicar o JSON e sem decidir o passo 6.'];
}
function criarMotor(root,exec,idsPorFase){
 let job=null,last={ativo:false,fase:'',estado:'Pronto',mensagem:'Escolhe um incremento com relatório e revê a próxima prompt.',eventos:[]};
 const status=()=>JSON.parse(JSON.stringify(last));
 function registo(estado,mensagem){
  last.estado=estado;last.mensagem=mensagem;
  const line={hora:new Date().toISOString(),estado,mensagem};last.eventos.push(line);
  if(last.eventos.length>100)last.eventos.shift();
  if(job)fs.appendFileSync(job.log,JSON.stringify(line)+'\n');
  console.log(estado+' · '+mensagem);
 }
 function interromper(imediato){
  exigir(job,'Sem ciclo ativo.');
  job.pausa=true;
  if(imediato)job.ctrl.abort();
  registo(imediato?'A interromper':'A pausar',imediato?'A terminar o processo ativo. Revê alterações parciais.':'O processo em curso vai terminar. Não se inicia outro.');
 }
 function iniciar({fase,execucao,limite}){
  exigir(!job,'Já existe um ciclo em curso.');
  exigir(typeof fase==='string'&&/^I[1-6]$/.test(fase)&&Number.isInteger(limite)&&limite>=1&&limite<=10,'Escolhe I1 a I6 e 1 a 10 rondas.');
  const r=relatorio(root,fase);
  exigir(r.execucao===execucao,'O relatório mudou. Atualiza o painel.');
  preparar(r);exec.preparar(fase);
  const local='artifacts/grs/'+fase+'-'+crypto.randomUUID();
  const base=path.join(root,local);
  fs.mkdirSync(base,{recursive:true});
  exigir(fs.realpathSync(base)===path.join(fs.realpathSync(root),local),'Pasta de provas redirecionada.');
  const ctx=job={ctrl:new AbortController(),pausa:false,log:path.join(base,'eventos.jsonl')};
  last={ativo:true,estado:'A iniciar',mensagem:'',fase,limite,envios:0,rondas:0,local,eventos:[]};
  const fim=ciclo(ctx,r).catch(e=>registo(ctx.ctrl.signal.aborted?'Interrompido':'Em pausa',ctx.ctrl.signal.aborted?'Revê as alterações parciais antes de retomar.':e.message)).finally(()=>{last.ativo=false;job=null});
  ctx.fim=fim;return fim;
 }
 async function ciclo(ctx,r){
  const {fase,limite,local}=last,ids=idsPorFase[fase],signal=ctx.ctrl.signal;
  let tentativas=0,semMelhoria=0,melhor=planoDaFase(r).abertos.length;
  for(let n=1;n<=2*limite;n++){
   signal.throwIfAborted();
   if(ctx.pausa)return registo('Em pausa','Retoma a partir do último relatório válido.');
   const p=preparar(r),ref='grs-'+crypto.randomUUID(),sub=local+'/'+String(n).padStart(2,'0'),dir=path.join(root,sub);
   fs.mkdirSync(dir);
   last.ronda=p.ronda;last.agente=p.agente;
   const check=()=>exigir(JSON.stringify(relatorio(root,fase))===JSON.stringify(r),'O resumo de origem mudou durante a execução.');
   check();
   let controlos=[];
   if(p.etapa===5){
    registo('Testes',fase+' · '+p.ronda+' · A testar a versão candidata.');
    controlos=await exec.testar(fase,dir,signal,msg=>registo('Testes',msg),()=>ctx.pausa);
    signal.throwIfAborted();
    if(ctx.pausa)return registo('Em pausa','Testes interrompidos entre comandos. Repete a revalidação.');
    exigir(controlos.length>0,'Nenhum controlo executado.');
    fs.writeFileSync(path.join(dir,'controlos.json'),JSON.stringify(controlos,null,2),{flag:'wx'});
   }
   check();
   const texto=pedido(p,sub,ref,ids,controlos).join('\n');
   fs.writeFileSync(path.join(dir,'pedido.txt'),texto,{flag:'wx'});
   registo('Em execução',fase+' · '+p.ronda+' · '+p.agente+' · '+ref);
   last.envios++;
   const inicio=Date.now();
   const ocupado=path.join(root,'relatorios-codex',fase+'.json.lock');
   fs.writeFileSync(ocupado,ref,{flag:'wx'});
   try{await exec.enviar(p,texto,dir,signal)}
   finally{if(fs.existsSync(ocupado)&&fs.readFileSync(ocupado,'utf8')===ref)fs.unlinkSync(ocupado)}
   signal.throwIfAborted();check();
   const etapa=validarEtapa(ler(path.join(dir,'etapa.json'),128000));
   exigir(etapa.tipo===fase&&etapa.etapa===p.etapa&&etapa.ciclo===p.ciclo&&etapa.ronda===p.ronda&&etapa.execucao===ref&&etapa.problemas&&Date.parse(etapa.concluidoEm)>=inicio-3000,'Resposta incompatível com a etapa, data, execução ou ronda.');
   const novo=agregarEtapa(r,etapa);
   if(etapa.resultado==='aprovado'){
    exigir(etapa.etapa===5&&controlos.length>0&&controlos.every(c=>c.ok===true),'Há verificações em falta ou com falhas. A aprovação técnica foi recusada.');
    exigir(etapa.testes.passaram===ids.length,'A contagem não corresponde aos casos QA da fase.');
    verificarCasos(ids,ler(path.join(dir,'casos.json'),128000));
   }
   guardar(root,r,novo);r=novo;
   registo('Registado',p.agente+' · '+p.ronda+' · '+etapa.resultado);
   if(p.etapa===5)last.rondas++;
   if(novaTentativa(etapa)){
    if(++tentativas>=2)return registo('Em pausa','Duas correções consecutivas sem candidato. Revê os testes que falharam.');
   }else tentativas=0;
   if(etapa.resultado==='aprovado')return registo('Aguarda aprovação',fase+' · Controlos concluídos e '+ids.length+' casos confirmados pelo Codex. Revê as provas e decide o passo 6.');
   if(['pendente','bloqueado'].includes(etapa.resultado)&&!novaTentativa(etapa))return registo('Em pausa','O agente indicou '+etapa.resultado+'. Consulta a prova e resolve a pendência.');
   if(p.etapa===5){
    const restantes=planoDaFase(r).abertos?.length;
    if(restantes<melhor){semMelhoria=0;melhor=restantes}else semMelhoria++;
    if(semMelhoria>=2)return registo('Em pausa','Duas revalidações sem redução das pendências. Revê as causas antes de retomar.');
    if(last.rondas>=limite)break;
   }
   if(ctx.pausa)return registo('Em pausa','Etapa guardada. Podes retomar com o último relatório.');
  }
  registo('Limite atingido','Atingiste o limite escolhido. Revê o histórico antes de retomar.');
 }
 return {status,iniciar,interromper};
}
module.exports={criarMotor,preparar,relatorio,verificarCasos};
