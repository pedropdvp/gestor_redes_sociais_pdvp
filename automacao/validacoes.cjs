'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
// A mesma validação também é feita no HTML, incluindo na importação local.
function campos(o,lista){
 const keys=lista.split(' ');
 return o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===keys.length&&keys.every(k=>Object.hasOwn(o,k));
}
const realCodes=["R01","R02","R03","R04","R05","R06","R07","R08","R09","R10","R11","R12"];
const realStates={passou:'Passou',falhou:'Falhou',pendente:'Pendente',bloqueado:'Bloqueado'};
function realReport(r,id){
 const fail=msg=>{throw Error(msg)};
 if(!campos(r,'formato incremento execucao concluidoEm resultado criterios')||r.formato!=='grs.ciclo-real.v1')fail('Usa o ficheiro VALIDACAO_REAL.json deste ensaio.');
 if(r.incremento!==id)fail('O incremento do relatório não coincide com o selecionado.');
 if(typeof r.execucao!=='string'||!/^[A-Za-z0-9._-]{1,60}$/.test(r.execucao)||r.execucao==='MODELO')fail('Identificador de execução inválido.');
 const t=r.concluidoEm;
 if(typeof t!=='string'||t.length!==24||!Number.isFinite(Date.parse(t))||new Date(t).toISOString()!==t||Date.parse(t)>Date.now()+300000)fail('Data UTC inválida.');
 if(!campos(r.criterios,realCodes.join(' ')))fail('É necessário apresentar os 12 critérios.');
 const criterios={};
 for(const k of realCodes){
  const v=r.criterios[k];
  if(!campos(v,'estado prova')||typeof v.estado!=='string'||!Object.hasOwn(realStates,v.estado)||typeof v.prova!=='string'||!v.prova.trim()||v.prova.length>400)fail(k+' · Estado ou prova em falta.');
  criterios[k]={estado:v.estado,prova:v.prova.trim()};
 }
 const states=realCodes.map(k=>criterios[k].estado);
 const result=['falhou','bloqueado','pendente'].find(x=>states.includes(x))||'validado';
 if(r.resultado!==result)fail('A decisão não corresponde aos 12 critérios.');
 return {formato:r.formato,incremento:id,execucao:r.execucao,concluidoEm:t,resultado:result,criterios};
}

function supervisionReport(r,id){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const fmt='grs.supervisao-12.v1';
 check(r?.formato===fmt&&campos(r,'formato incremento execucao iniciadoEm concluidoEm origem validacaoFinal versao resultado criterios testes chamadas rondas percursoComprovado aprovacaoPreservada correcoes pendencias provas'),'Modelo incompatível. Usa qa/relatorios/modelo-supervisao-12.json.');
 const ref=s=>typeof s==='string'&&/^[A-Za-z0-9._-]{1,60}$/.test(s)&&s!=='MODELO';
 const text=s=>typeof s==='string'&&s.trim().length>0&&s.length<=400;
 const nat=n=>Number.isSafeInteger(n)&&n>=0&&n<=10000000;
 const states=['falhou','bloqueado','pendente','validado'];
 check(states.includes(r.resultado),'Decisão de supervisão inválida.');
 const t=r.iniciadoEm;
 check(typeof t==='string'&&t.length===24&&Number.isFinite(Date.parse(t))&&new Date(t).toISOString()===t&&t<=r.concluidoEm,'Início da supervisão inválido.');
 check((r.origem===null||ref(r.origem))&&(r.validacaoFinal===null||ref(r.validacaoFinal))&&text(r.versao),'Origem, validação final ou versão inválida.');
 check(typeof r.aprovacaoPreservada==='boolean'&&typeof r.percursoComprovado==='boolean','Falta a verificação do percurso ou da decisão humana.');
 const criteria=r.criterios;
 check(campos(criteria,realCodes.join(' ')),'São necessários os 12 critérios R01 a R12.');
 const result=states.find(s=>realCodes.some(k=>criteria[k]?.estado===s))||'validado';
 const base=realReport({formato:'grs.ciclo-real.v1',incremento:r.incremento,execucao:r.execucao,concluidoEm:r.concluidoEm,criterios:criteria,resultado:result},id);
 const c=r.chamadas;
 check(campos(c,'limiteRondas claude codex simuladas')&&Object.values(c).every(nat)&&c.limiteRondas>=1&&c.limiteRondas<=10,'Contagens de chamadas inválidas.');
 const chamadas={limiteRondas:c.limiteRondas,claude:c.claude,codex:c.codex,simuladas:c.simuladas};
 check(campos(r.testes,'antes depois'),'Faltam as contagens dos testes.');
 const testes={};
 for(const k of ['antes','depois']){
  const m=r.testes[k];
  check(campos(m,'passaram falharam omitidos instaveis bloqueados')&&Object.values(m).every(nat),'Contagens de testes inválidas.');
  testes[k]={passaram:m.passaram,falharam:m.falharam,omitidos:m.omitidos,instaveis:m.instaveis,bloqueados:m.bloqueados};
 }
 check(Array.isArray(r.rondas)&&r.rondas.length<=100,'Histórico de rondas inválido.');
 const seen=new Set(),rondas=r.rondas.map(x=>{
  check(campos(x,'execucao passaram resultado')&&ref(x.execucao)&&!seen.has(x.execucao)&&nat(x.passaram)&&x.passaram<=12&&states.includes(x.resultado)&&(x.resultado==='validado')===(x.passaram===12),'Ronda inválida ou repetida.');
  seen.add(x.execucao);return {execucao:x.execucao,passaram:x.passaram,resultado:x.resultado};
 });
 for(const k of ['correcoes','pendencias','provas'])check(Array.isArray(r[k])&&r[k].length<=100&&r[k].every(text),'Lista inválida · '+k);
 const m=testes.depois;
 const exceeded=c.claude+c.codex>2*c.limiteRondas||c.codex>c.limiteRondas||c.claude>c.limiteRondas;
 if(!r.aprovacaoPreservada||exceeded||result==='falhou'||m.falharam||m.instaveis)
  check(r.resultado==='falhou','A decisão deve indicar a falha observada.');
 if(result==='bloqueado'||m.bloqueados)check(['falhou','bloqueado'].includes(r.resultado),'Há bloqueios por resolver.');
 if(r.resultado==='validado'){
  check(result==='validado'&&r.percursoComprovado&&r.aprovacaoPreservada&&r.origem&&r.validacaoFinal&&r.provas.length&&!r.pendencias.length&&m.passaram>=79&&!m.omitidos&&rondas.length&&rondas.at(-1).execucao===r.validacaoFinal&&rondas.at(-1).passaram===12,'Validação sem provas completas, testes suficientes ou ronda final de 12/12.');
 }else check(r.pendencias.length,'Indica a causa da decisão nas pendências.');
 return {...base,formato:fmt,iniciadoEm:t,origem:r.origem,validacaoFinal:r.validacaoFinal,versao:r.versao.trim(),resultado:r.resultado,testes,chamadas,rondas,percursoComprovado:r.percursoComprovado,aprovacaoPreservada:r.aprovacaoPreservada,correcoes:r.correcoes,pendencias:r.pendencias,provas:r.provas};
}

function criarLeitor(root,supervision=false){
 const filename=supervision?'SUPERVISAO_12.json':'VALIDACAO_REAL.json';
 const folderName=supervision?'supervisao-12':'validacao-ciclo-real';
 const validator=supervision?supervisionReport:realReport;
 let cache=new Map();
 return function procurar(previous){
  const files=[],errors=[],fresh=new Map(),hash=crypto.createHash('sha256');
  function folder(dir){
   const info=fs.lstatSync(dir,{throwIfNoEntry:false});
   if(!info)return false;
   if(!info.isDirectory()||info.isSymbolicLink())throw Error();
   return true;
  }
  function read(dir,id,name){
   const file=path.join(dir,filename);
   try{
    const s=fs.lstatSync(file,{throwIfNoEntry:false,bigint:true});
    if(!s)return;
    if(s.isSymbolicLink()||!s.isFile()||s.nlink!==1n||s.size>128000n){errors.push(name+' · Ficheiro irregular ou acima de 128 KB.');return}
    const stamp=[s.ino,s.ctimeNs,s.mtimeNs,s.size].join('.');
    let x=cache.get(file);
    if(!x||x.stamp!==stamp){
     const raw=fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'');
     const report=validator(JSON.parse(raw),id);
     x={stamp,item:{id,name,report},digest:crypto.createHash('sha256').update(JSON.stringify([name,report])).digest('hex')};
    }
    fresh.set(file,x);files.push(x.item);hash.update(x.digest);
   }catch(e){errors.push(name+' · '+(e instanceof SyntaxError||e.code?'Ficheiro ilegível ou incompleto.':e.message))}
  }
  try{
   const artifacts=path.join(root,'artifacts'),base=path.join(artifacts,folderName);
   if(folder(artifacts)&&folder(base)){
    for(const id of ['I1','I2','I3','I4','I5','I6']){
     try{
      const dir=path.join(base,id);
      if(!folder(dir))continue;
      read(dir,id,id);
      for(const entry of fs.readdirSync(dir,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name))){
       const name=id+'/'+entry.name;
       if(entry.isSymbolicLink()){errors.push(name+' · Ligação ignorada.');continue}
       if(!entry.isDirectory())continue;
       const run=path.join(dir,entry.name);
       try{if(folder(run))read(run,id,name)}catch{errors.push(name+' · Pasta indisponível.')}
      }
     }catch{errors.push(id+' · Pasta de relatórios indisponível ou inválida.')}
    }
   }
  }catch{errors.push('Não foi possível consultar a pasta de relatórios.')}
  cache=fresh;
  const revision=hash.update(JSON.stringify(errors)).digest('hex');
  return previous===revision?{revision}:{revision,files,errors};
 };
}
module.exports={criarLeitor,supervisionReport,realReport,realCodes,realStates};
