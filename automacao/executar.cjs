'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),{spawn,spawnSync}=require('node:child_process');
const win=process.platform==='win32';
function programa(nome){
 const bin={npm:'npm/bin/npm-cli.js',codex:'@openai/codex/bin/codex.js',claude:'@anthropic-ai/claude-code/cli.js'}[nome];
 const dirs=(process.env.PATH||'').split(path.delimiter).map(s=>s.replace(/^"|"$/g,'')).filter(d=>path.isAbsolute(d)&&!d.includes('node_modules'));
 if(nome==='npm')dirs.unshift(path.dirname(process.execPath));
 for(const dir of dirs){
  const nativo=path.join(dir,nome+(win?'.exe':''));
  if(fs.existsSync(nativo)&&fs.statSync(nativo).isFile())return [nativo];
  if(win&&bin){
   const file=path.join(dir,'node_modules',bin);
   if(fs.existsSync(file))return [process.execPath,file];
  }
 }
 throw Error('Não encontrei '+nome+' no PATH. Verifica a instalação e reinicia o VS Code.');
}
function argumentos(p,scripts){
 return p.etapa===4?['-p','--permission-mode','acceptEdits','--output-format','json','--allowedTools',...scripts.map(k=>'Bash(npm run '+k+')')]:
 ['exec','--sandbox','workspace-write','--ephemeral','-'];
}
function parar(child){
 if(!child.pid||child.exitCode!==null)return;
 if(win){
  const r=spawnSync(path.join(process.env.SystemRoot,'System32','taskkill.exe'),['/pid',String(child.pid),'/T','/F'],{windowsHide:true,timeout:15000});
  if(r.status!==0)child.kill();
 }else{try{process.kill(-child.pid,'SIGKILL')}catch{child.kill()}}
}
function correr(cmd,root,log,signal,stdin='',env={},min=30){
 signal.throwIfAborted();
 return new Promise((ok,fail)=>{
  const fd=fs.openSync(log,'wx',0o600);
  let child;
  try{
   child=spawn(cmd[0],cmd.slice(1),{cwd:root,env:{...process.env,...env},shell:false,windowsHide:true,detached:!win,stdio:['pipe',fd,fd]});
  }finally{fs.closeSync(fd)}
  let expired=false;
  const abort=()=>parar(child);
  const timer=setTimeout(()=>{expired=true;abort()},min*60000);
  signal.addEventListener('abort',abort,{once:true});
  child.stdin.on('error',()=>{});child.stdin.end(stdin,'utf8');
  child.on('error',fail);
  child.on('close',code=>{
   clearTimeout(timer);signal.removeEventListener('abort',abort);
   if(expired)return fail(Error('Tempo esgotado. Consulta '+path.basename(log)));
   if(signal.aborted)return fail(Error('Interrompido.'));
   if(code===null)return fail(Error('Processo encerrado sem código de saída.'));
   ok(code);
  });
 });
}
function scripts(fase){
 return ['lint','typecheck','test:unit','test:integration','test:api',...(fase==='I5'?['test:ai','test:load']:[]),'build'];
}
function local(root,nome,lookup){
 const files=nome==='playwright'?['node_modules/@playwright/test/cli.js','node_modules/playwright/cli.js']:['node_modules/supabase/bin/supabase'+(win?'.exe':'')];
 for(const f of files)if(fs.existsSync(path.join(root,f)))return nome==='playwright'?[process.execPath,path.join(root,f)]:[path.join(root,f)];
 if(nome==='supabase')return lookup('supabase');
 throw Error('Instala o Playwright do projeto e os respetivos navegadores.');
}
function plano(root,fase,filtro,lookup){
 const pkg=JSON.parse(fs.readFileSync(path.join(root,'package.json'),'utf8'));
 const list=scripts(fase),npm=lookup('npm');
 const missing=list.filter(k=>!pkg.scripts?.[k]);
 if(missing.length)throw Error('Faltam scripts em package.json · '+missing.join(', '));
 const jobs=list.map(k=>[k,[...npm,'run',k]]);
 jobs.splice(3,0,['base-dados',[...local(root,'supabase',lookup),'test','db']]);
 jobs.push(['playwright',[...local(root,'playwright'),'test','--forbid-only','--retries=0','--reporter=json','--grep',filtro]]);
 return jobs;
}
function passouPW(file){
 try{
  const {stats,errors}=JSON.parse(fs.readFileSync(file,'utf8'));
  return stats.expected>0&&stats.skipped===0&&stats.unexpected===0&&stats.flaky===0&&errors?.length===0;
 }catch{return false}
}
function impressao(root,soControlo=false){
 const h=crypto.createHash('sha256'),buf=Buffer.alloc(131072);
 const ignorar=new Set(['.git','artifacts','node_modules','.next','coverage','dist','build','.turbo','.cache','test-results','playwright-report','relatorios-codex','.temp','.branches','.auth','.vercel','out']);
 function add(rel){
  const abs=path.join(root,rel),s=fs.lstatSync(abs);
  if(s.isSymbolicLink()){h.update(rel+fs.readlinkSync(abs));return}
  if(s.isDirectory()){
   for(const f of fs.readdirSync(abs).sort()){
    if(ignorar.has(f)||f.endsWith('.tsbuildinfo')||f.endsWith('.log'))continue;
    if(!rel&&soControlo&&!['package.json','package-lock.json','qa','prompts','automacao','AGENTS.md','CLAUDE.md','Dashboard_Gestor_Redes_Sociais.html','.vscode','.claude','.codex'].includes(f))continue;
    if(rel==='qa'&&soControlo&&!['casos.json','relatorios','verificar-pacote.mjs','prototipo','fixtures','validar-dashboard.cjs'].includes(f))continue;
    if(!rel&&!soControlo&&f==='docs')continue;
    add(path.join(rel,f));
   }
  }else if(s.isFile()){
   h.update(rel+'\0');h.update(String(s.size)+'\0');
   const fd=fs.openSync(abs,'r');
   try{let n;while((n=fs.readSync(fd,buf,0,buf.length,null))>0)h.update(buf.subarray(0,n))}finally{fs.closeSync(fd)}
  }
 }
 add('');return h.digest('hex');
}
function criarExecutor(root,filtros,lookup=programa){
 let tools,fixo,jobs,assinatura;
 return {
  preparar(id){
   if(!fs.existsSync(path.join(root,'package.json')))throw Error('Falta a aplicação. Implementa o incremento antes de iniciar as correções.');
   tools={claude:lookup('claude'),codex:lookup('codex')};
   jobs=plano(root,id,filtros[id],lookup);fixo=impressao(root,true);
  },
  async testar(id,dir,signal,notify,pausa){
   const results=[];
   if(impressao(root,true)!==fixo)throw Error('Alteração dos controlos do projeto. Revê os ficheiros.');
   assinatura=impressao(root);
   for(const [name,cmd] of jobs){
    if(pausa())break;
    notify(id+' · '+name);
    const log=name.replace(':','-')+'.log',json=path.join(dir,'playwright.json');
    const code=await correr(cmd,root,path.join(dir,log),signal,'',{CI:'1',PLAYWRIGHT_JSON_OUTPUT_FILE:json,PLAYWRIGHT_HTML_OPEN:'never'},30);
    results.push({nome:name,codigo:code,ok:code===0&&(name!=='playwright'||passouPW(json)),log});
   }
   if(impressao(root)!==assinatura)throw Error('O código mudou durante os testes. Confirma a versão.');
   return results;
  },
  async testarReal(id,dir,signal,notify,pausa){
   const results=[],base=impressao(root);
   if(impressao(root,true)!==fixo)throw Error('Controlos alterados. Confirma a configuração.');
   for(const [nome,args,min] of [['pacote',['--test','qa/verificar-pacote.mjs'],15],['controlador',['automacao/teste.cjs'],31],['dashboard',['qa/validar-dashboard.cjs'],33]]){
    if(pausa())return results;
    notify(id+' · '+nome);
    const log=nome+'.log',output=path.join(dir,log);
    const codigo=await correr([process.execPath,...args],root,output,signal,'',{CI:'1',PLAYWRIGHT_HTML_OPEN:'never',FORCE_COLOR:'0'});
    const msg=fs.readFileSync(output,'utf8').replace(/\x1b\[[\d;]*m/g,'');
    const pw=nome==='dashboard';
    const total=Number((pw?msg.match(/^\s*(\d+) passed\b/m):msg.match(/\bpass\s+(\d+)/))?.[1]||0);
    const omisso=pw?/\b[1-9]\d* (flaky|skipped|failed|interrupted|did not run|timed out)\b/.test(msg):/\b(skipped|fail|cancelled|todo)\s+[1-9]/.test(msg);
    results.push({nome,codigo,ok:codigo===0&&total>=min&&!omisso,total,log});
   }
   if(impressao(root)!==base)throw Error('O projeto mudou durante os testes do painel.');
   return results.concat(await this.testar(id,dir,signal,notify,pausa));
  },
  async enviar(p,text,dir,signal){
   const fix=p.etapa===4;
   if(impressao(root,true)!==fixo||(!fix&&impressao(root)!==assinatura))throw Error('Os ficheiros mudaram. Revê a versão antes de continuar.');
   const cmd=[...(fix?tools.claude:tools.codex),...argumentos(p,scripts(p.id))];
   const code=await correr(cmd,root,path.join(dir,'agente.log'),signal,text,{},60);
   if(code!==0)throw Error(p.agente+' terminou com código '+code+'. Consulta agente.log na pasta desta execução.');
   if(impressao(root,true)!==fixo||(!fix&&impressao(root)!==assinatura))throw Error('Mudança nos controlos ou na versão auditada. Inspeciona o projeto antes de continuar.');
   if(p.ensaio)return;
   if(!fs.existsSync(path.join(dir,'etapa.json')))throw Error('O agente não entregou etapa.json. Confirma as permissões e consulta agente.log.');
  }
 };
}
module.exports={criarExecutor,argumentos,passouPW,correr,impressao,programa};
