'use strict';
// Apenas para ensaios isolados. Nunca guardar estes dados nas pastas monitorizadas do utilizador.
module.exports=function exemplo(id,day,status='passou'){
 const s=JSON.parse(JSON.stringify(require('../relatorios/modelo-supervisao-12.json')));
 Object.assign(s,{incremento:id,execucao:'supervisao-'+day,origem:'base',validacaoFinal:'exec-'+day,versao:'candidata-'+day,
  iniciadoEm:'2022-01-'+day+'T05:04:03.000Z',concluidoEm:'2022-01-'+day+'T07:08:09.000Z',
  resultado:status==='passou'?'validado':status,percursoComprovado:true,aprovacaoPreservada:true,
  correcoes:['Teste de leitura'],pendencias:status==='passou'?[]:['A verificar'],provas:['teste-local.md']});
 for(const [k,v] of Object.entries(s.criterios)){v.estado=k==='R08'?status:'passou';v.prova=k==='R01'?'<img src=x>':'Prova local '+k}
 s.rondas=[{execucao:s.validacaoFinal,passaram:status==='passou'?12:11,resultado:s.resultado}];
 s.chamadas={limiteRondas:3,claude:1,codex:1,simuladas:4};
 s.testes.antes.passaram=84;s.testes.antes.falharam=1;s.testes.depois.passaram=status==='passou'?85:84;
 if(status==='falhou')s.testes.depois.falharam=1;
 return s;
};
