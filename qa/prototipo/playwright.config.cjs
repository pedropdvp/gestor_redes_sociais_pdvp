const {defineConfig}=require('playwright/test');
module.exports=defineConfig({
  testDir:__dirname, outputDir:'../../artifacts/documentos',
  forbidOnly:true,retries:0,workers:1,timeout:60000,
  reporter:[['list'],['html',{outputFolder:'../../artifacts/relatorio-painel',open:'never'}]],
  use:{locale:'pt-PT',timezoneId:'Europe/Lisbon',trace:'retain-on-failure',screenshot:'only-on-failure'},
  projects:[
    {name:'logica',testMatch:'**/logica.spec.cjs'},
    {name:'chromium',testMatch:'**/documentos.spec.cjs',use:{browserName:'chromium',...(process.env.GRS_EDGE==='1'?{channel:'msedge'}:{})}}
  ]
});
