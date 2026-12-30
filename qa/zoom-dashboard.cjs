// Mede o zoom do separador pela API nativa de Chromium num perfil descartável.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{chromium}=require('playwright');
const {pathToFileURL}=require('node:url'),assert=require('node:assert/strict');
const out=process.env.GRS_IMG||path.resolve('artifacts','zoom');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'grs-zoom-'));
const ext=path.join(dir,'ext');fs.mkdirSync(ext);fs.mkdirSync(out,{recursive:true});
fs.writeFileSync(path.join(ext,'manifest.json'),JSON.stringify({name:'Ensaio de zoom local',version:'1.0',manifest_version:3,background:{service_worker:'zoom.js'}}));
fs.writeFileSync(path.join(ext,'zoom.js'),'chrome.runtime.onInstalled.addListener(()=>{});');
(async()=>{
 let context;
 try{
  context=await chromium.launchPersistentContext(path.join(dir,'perfil'),{channel:'chromium',headless:true,chromiumSandbox:true,offline:true,viewport:null,ignoreDefaultArgs:['--disable-extensions'],args:['--window-size=1440,900','--load-extension='+ext]});
  const p=context.pages()[0],w=context.serviceWorkers()[0]||await context.waitForEvent('serviceworker',{timeout:5000});
  await p.goto(pathToFileURL(path.resolve('Dashboard_Gestor_Redes_Sociais.html')).href);
  const rows=[];
  for(const z of [1,1.25,1.5,2]){
   const zoom=await w.evaluate(async z=>{const [tab]=await chrome.tabs.query({active:true});await chrome.tabs.setZoom(tab.id,z);return chrome.tabs.getZoom(tab.id)},z);
   await p.waitForFunction(z=>Math.abs(window.devicePixelRatio/z-1)<0.02,z,{timeout:3500});
   const row=await p.evaluate(()=>({largura:innerWidth,altura:innerHeight,dpr:devicePixelRatio,excesso:document.documentElement.scrollWidth-innerWidth}));
   rows.push({...row,zoom});console.log(zoom,row);assert.ok(row.excesso<=1);assert.ok(Math.abs(zoom-z)<0.01);
   const cdp=await context.newCDPSession(p);
   const full=await cdp.send('Page.captureScreenshot',{format:'png',fromSurface:true});
   const png=Buffer.from(full.data,'base64');await cdp.detach();
   console.log('PNG',png.readUInt32BE(16),png.readUInt32BE(20));
   assert.ok(Math.abs(png.readUInt32BE(16)-row.largura*row.dpr)<3);
   fs.writeFileSync(path.join(out,'zoom-'+Math.round(z*100)+'.png'),png);
  }
  fs.writeFileSync(path.join(out,'zoom.txt'),JSON.stringify(rows,null,2))
 }finally{
  await context?.close();
  if(path.dirname(dir)===path.resolve(os.tmpdir())&&path.basename(dir).startsWith('grs-zoom-')&&!fs.lstatSync(dir).isSymbolicLink())fs.rmSync(dir,{recursive:true,force:true,maxRetries:3});
 }
})().catch(e=>{console.error(e);process.exitCode=1});
