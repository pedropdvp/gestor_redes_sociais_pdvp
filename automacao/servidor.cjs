'use strict';
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),crypto=require('node:crypto');
const {criarMotor,preparar,relatorio}=require('./motor.cjs');
const {criarExecutor}=require('./executar.cjs');
const {ids,filtros}=require('./pedido.cjs');
const raiz=path.resolve(__dirname,'..');
function criarServidor(root=raiz,executor=criarExecutor(root,filtros)){
 const html=fs.readFileSync(path.join(root,'Dashboard_Gestor_Redes_Sociais.html'));
 const validarPasta=require('./validacoes.cjs').criarLeitor(root);
 const lerSupervisoes=require('./validacoes.cjs').criarLeitor(root,true);
 const motor=require("./ciclo-real.cjs").unirMotores(root,criarMotor(root,executor,ids),executor),token=crypto.randomBytes(32).toString('hex');
 const projeto=crypto.createHash('sha256').update(fs.realpathSync(root)).digest('hex').slice(0,20);
 function leitura(since={}){
  const estado=motor.status(),relatorios=[],alertas=[],prontos={};
  for(const id of ['windows','auditoria',...Object.keys(ids)]){
   try{
    const r=relatorio(root,id);
    if(r.execucao!==since[id])relatorios.push(r);
    if(ids[id])try{preparar(r);prontos[id]=r.execucao}catch{}
   }catch(e){if(e.code!=='ENOENT')alertas.push(id+' · '+e.message)}
  }
  const validacoes=since.validacoes===false?null:validarPasta(since.validacoes);
  const supervisoes=since.supervisoes===false?null:lerSupervisoes(since.supervisoes);
  return {estado,relatorios,prontos,alertas,validacoes,supervisoes};
 }
 const httpd=http.createServer(async(req,res)=>{
  const host='127.0.0.1:'+httpd.address().port;
  const reply=(code,data)=>{
   res.writeHead(code,{'Content-Type':Buffer.isBuffer(data)?'text/html; charset=utf-8':'application/json; charset=utf-8','Cache-Control':'no-store','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'"});
   res.end(Buffer.isBuffer(data)?data:JSON.stringify(data));
  };
  if(req.headers.host!==host)return reply(403,{erro:'Host recusado.'});
  if(req.method==='GET'&&req.url==='/'+projeto+'/')return reply(200,html);
  if(req.url!=='/ciclo'||req.method!=='POST'||req.headers.origin!=='http://'+host||req.headers.authorization!=='Bearer '+token||req.headers['content-type']!=='application/json')return reply(403,{erro:'Ligação não autorizada. Abre o endereço atual apresentado no terminal.'});
  try{
   let raw='';req.setEncoding('utf8');
   for await(const part of req){raw+=part;if(raw.length>4096)return reply(413,{erro:'Pedido demasiado grande.'})}
   const d=JSON.parse(raw);
   if(!d||typeof d!=='object'||Object.keys(d).some(k=>!['acao','fase','execucao','limite','desde'].includes(k)))throw Error('Pedido inválido.');
   if(['iniciar','ensaio','retomarEnsaio'].includes(d.acao)){
    const fim=motor.iniciar(d);
    fim.catch(err=>console.error('Falha do controlador',err.message));
   }else if(d.acao==='pausar'||d.acao==='parar')motor.interromper(d.acao==='parar');
   else if(d.acao!=='estado')throw Error('Ação desconhecida.');
   reply(200,leitura(d.desde||{}));
  }catch(e){reply(409,{erro:e.message})}
 });
 return {httpd,motor,token,projeto};
}
if(require.main===module){
 const {httpd,token,projeto,motor}=criarServidor();
 httpd.once('error',e=>{console.error(e.code==='EADDRINUSE'?'A porta local 47531 já está ocupada. Verifica a tarefa aberta.':e.message);process.exitCode=1});
 httpd.listen(47531,'127.0.0.1',()=>{
  console.log('Gestor de Redes Sociais · ciclo local no VS Code');
  console.log('Abre o endereço privado com Ctrl+clique. Não o partilhes.');
  console.log('http://127.0.0.1:47531/'+projeto+'/#'+token);
  console.log('Mantém este terminal aberto. Ctrl+C termina o controlador.');
 });
 const fechar=()=>{if(motor.status().ativo)motor.interromper(true);httpd.close();httpd.closeIdleConnections()};
 process.on('SIGINT',fechar);process.on('SIGTERM',fechar);
}
module.exports={criarServidor};
