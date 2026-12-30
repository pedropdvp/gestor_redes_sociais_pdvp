// Executa a partir da raiz com node qa/validar-dashboard.cjs
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),tools=path.join(root,'artifacts','ferramentas-painel');
const win=process.platform==='win32',flags=process.argv.slice(2);
const install=flags.includes('--instalar'),logic=flags.includes('--logica'),list=flags.includes('--listar');
process.chdir(root);
function run(file,args,opts={}){
 const x=spawnSync(file,args,{stdio:'inherit',...opts});
 if(x.error)console.error(x.error.message);
 if(x.status!==0)process.exit(x.status||1);
}
function getPackage(){
 try{return require.resolve('playwright/package.json',{paths:[tools,root]})}catch{return null}
}
if(!getPackage()&&install){
 fs.mkdirSync(tools,{recursive:true});
 const args=['install','--prefix','.','--ignore-scripts','--no-save','--no-package-lock','--no-fund','--no-audit','playwright@1'];
 if(win)run('cmd.exe',['/d','/c','npm',...args],{cwd:tools});
 else run('npm',args,{cwd:tools});
}
const pkg=getPackage();
if(!pkg){console.error('Falta o Playwright. Executa node qa/validar-dashboard.cjs --instalar');process.exit(2)}
const cli=path.join(path.dirname(pkg),'cli.js');
const env={...process.env,NODE_PATH:[path.dirname(path.dirname(pkg)),process.env.NODE_PATH].filter(Boolean).join(path.delimiter)};
console.log('Playwright',JSON.parse(fs.readFileSync(pkg,'utf8')).version);
const edge=win&&[process.env['ProgramFiles(x86)'],process.env.ProgramFiles,process.env.LOCALAPPDATA].filter(Boolean).some(d=>fs.existsSync(path.join(d,'Microsoft','Edge','Application','msedge.exe')));
if(!logic&&!list){
 if(edge&&!flags.includes('--chromium')){env.GRS_EDGE='1';console.log('Motor Chromium no Microsoft Edge instalado.')}
 else{env.GRS_EDGE='0';if(install)run(process.execPath,[cli,'install','chromium'],{env})}
 console.log('O teste de colagem substitui o texto da área de transferência da sessão de teste.');
}
run(process.execPath,[cli,'test','--config','qa/prototipo/playwright.config.cjs',...(logic?['--project','logica']:[]),...(list?['--list']:[])],{env});
if(!list)console.log('Relatório em artifacts/relatorio-painel/index.html');
