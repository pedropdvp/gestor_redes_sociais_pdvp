# Gestor de Redes Sociais

**Pacote de arranque · 30/12/2026 · BuildBuddy · Windows 11 e VS Code**

Este projeto reúne a especificação, as instruções de desenvolvimento e os materiais de teste. A primeira tarefa do Claude Code é criar a aplicação local. Os valores de referência da futura plataforma continuam a ser resultados esperados.

**Dashboard 4.2 · 30/12/2026** — Os três ciclos de regressão passaram, incluindo 33 testes Playwright originais e 25 adicionais por ciclo. Consulta o [relatório com imagens](docs/auditorias/RELATORIO_FINAL.html), o [registo das alterações](CHANGELOG_DASHBOARD.md) e a [reprodução dos testes](docs/auditorias/DASHBOARD_TESTES_REGRESSAO.md). Os 48 casos da plataforma continuam fora desta aprovação.

## Primeira utilização

Abre a pasta extraída no VS Code. No Dashboard, envia primeiro ao Codex a verificação do Windows e depois a auditoria inicial. Se a auditoria passar, envia ao Claude Code o arranque do I1 disponível no painel. O ciclo até 12/12 entra em funcionamento após a primeira validação real do incremento. Para verificar o mecanismo local sem enviar prompts usa `node automacao/teste.cjs`. Consulta [o procedimento completo](automacao/LEIA-ME.md).

## Ciclo automático no VS Code

Após o desenvolvimento e a auditoria do incremento, abre **Terminal → Executar tarefa → Gestor · Ciclo automático** e segue o endereço privado do terminal. Seleciona o incremento, revê a prompt e confirma o início. O controlador alterna entre Claude Code e Codex através das ferramentas de linha de comandos e para antes do passo 6. Requer as duas ferramentas instaladas e autenticadas, a aplicação e serviços de teste locais. Pode consumir créditos e alterar ficheiros do projeto.

Antes do primeiro ciclo consulta o [guia de instalação, ensaio e utilização](automacao/LEIA-ME.md). Para testar sem contactar os agentes, executa `node automacao/teste.cjs`. Se abrires o HTML diretamente, continua disponível o modo manual descrito a seguir.

## Validar o ciclo com agentes reais

1. Escolhe no Dashboard o incremento implementado que queres verificar. Precisas de uma auditoria independente, de uma versão de ensaio e de uma ocorrência real reproduzível para demonstrar a sequência completa. O kit por si só permite executar os ensaios locais. Não substitui a aplicação implementada.
2. Junto de **Ciclo automático**, abre **Validar o ciclo com agentes reais**. Revê o limite total, por defeito três revalidações e até seis invocações de trabalho. Este limite aplica-se a todo o ensaio, incluindo reinícios. O controlador tem ainda limites próprios por lote. A sessão de supervisão pode consumir créditos adicionais.
3. Clica em **Copiar prompt de validação real**. Cola no Codex no VS Code com o projeto aberto. Ao enviar autorizas as chamadas reais e as correções locais descritas. Evita iniciar um segundo ciclo. Copiar, por si só, não faz chamadas. Se a cópia falhar, seleciona o texto e usa Ctrl+C.
4. No Dashboard da tarefa **Gestor · Ciclo automático**, deixa o terminal e a página abertos. O controlador procura os relatórios das seis fases a cada 3 segundos. Podes acompanhar as validações sem iniciar outro ciclo. Se abriste o HTML diretamente, usa **Ligar pasta de validações** e escolhe a pasta `artifacts/validacao-ciclo-real`. Em navegadores com o seletor de pastas, a leitura é automática a cada 10 segundos enquanto a página está aberta. Volta a autorizar a pasta quando reabrires o HTML. Em alternativa, escolhe a fase e usa **Importar VALIDACAO_REAL.json** na checklist.
5. Em **Validações reais · I1 a I6**, escolhe o incremento. Abre o histórico e compara as execuções, a evolução dos 12 critérios e as provas. Consulta `RELATORIO_CICLO_REAL.md` na pasta do ensaio. Usa **Exportar progresso** para guardar uma cópia com o histórico e os ajustes manuais.
6. O ensaio é independente da aprovação dos incrementos. Se estiver bloqueado, resolve a dependência indicada. Só aproves o passo 6 após rever a versão e as provas finais. Não uses relatórios do ensaio isolado para substituir o resumo de trabalho.

O ficheiro `prompts/codex/VALIDAR_CICLO_REAL_WINDOWS_11.txt` contém o modelo. O Dashboard preenche a fase e o limite. Para utilização direta, indica os dois valores ao Codex. O modelo do relatório é `qa/relatorios/modelo-ciclo-real.json`. Não o importes sem resultados reais.

### Leitura dos relatórios de validação real

- O caminho habitual é `artifacts/validacao-ciclo-real/I3/20261230T100000Z-teste03/VALIDACAO_REAL.json`, substituindo I3 pelo incremento em causa e a pasta datada pela execução. Também se aceita o ficheiro diretamente sob cada pasta I1 a I6. Confirma que os resultados do ensaio isolado chegam à raiz aberta no VS Code. A pasta `relatorios-codex` continua reservada à preparação, à auditoria inicial e ao trabalho técnico.
- O importador verifica o formato `grs.ciclo-real.v1`, a correspondência entre pasta e incremento, a data UTC, o identificador, os 12 critérios com provas e a coerência do resultado. Um JSON ilegível, em conflito ou acima de 128 000 bytes origina um aviso. Corrige a origem e usa **Verificar agora**. Os outros relatórios válidos continuam a entrar. A leitura não invoca agentes nem altera os ficheiros.
- A data `concluidoEm` determina a ordem. Uma execução mais recente substitui as marcações pelos critérios com estado `passou`. Uma falha posterior reabre o critério. Os ajustes manuais continuam até chegar um relatório mais recente. Os cartões mostram sempre os números do relatório. Uma execução antiga apenas completa o histórico. Repetir o mesmo relatório não cria entradas. Cada nova execução deve ter ID e data únicos dentro da fase.
- A ausência posterior de um ficheiro não apaga registos guardados. Ao importar uma cópia de progresso anterior, o Dashboard aproveita o último relatório disponível como primeiro registo. Depois de repor ou restaurar o progresso, usa **Retomar leitura** no modo VS Code ou volta a ligar a pasta. A nova leitura recupera os relatórios ainda existentes no disco. Se o navegador avisar que esgotou o armazenamento, exporta o progresso antes de fechar a página.
- O resultado técnico não certifica a origem das provas. Confere a execução, a versão e os resultados antes de decidires. Os 36 passos, as notas e a tua aprovação final permanecem independentes das checklists de validação real.


### Pedir ao Codex que valide a automatização no Windows 11

Após a validação de base, escolhe a fase em **Validações reais · I1 a I6**. Em **Automatizar até 12/12**, define **Máximo de rondas**. Em **Supervisão do ciclo até 12/12 · Codex**, revê o texto e usa **Copiar prompt de supervisão 12/12**. Cola-o numa sessão dedicada do Codex no VS Code com a pasta do projeto aberta. O botão está disponível no HTML direto e no modo servido pelo VS Code. Copiar não inicia o ciclo. Ao enviar, autorizas o ensaio real, com os custos possíveis das contas configuradas. Deixa o supervisor acionar o botão de arranque. Não inicies um segundo lote.

O limite predefinido é de três rondas e até seis invocações de trabalho, acumuladas durante esta supervisão. O consumo da própria sessão do Codex é adicional. O supervisor verifica a origem no disco, testa o Dashboard e o controlador, observa os agentes reais, corrige os defeitos locais e repete os testes. Se a fase já tiver 12/12, deve conferir as provas disponíveis e a paragem sem forçar uma nova falha. Sem evidências suficientes, a validação continua por demonstrar.

O modelo fica em `prompts/codex/VALIDAR_AUTOMACAO_12_WINDOWS_11.txt`. O painel preenche os parâmetros. O supervisor entrega `RELATORIO_SUPERVISAO_12.md` e `SUPERVISAO_12.json` em `artifacts/supervisao-12/<incremento>/<execução>/`. Estes ficheiros documentam a auditoria do mecanismo. O resumo JSON alimenta a checklist e o histórico de supervisão. A tua decisão do passo 6 permanece separada.

### Consultar supervisões em I1 a I6

1. Na tarefa **Gestor · Ciclo automático** do VS Code, abre o endereço privado do terminal. A leitura de `artifacts/supervisao-12` é automática a cada 3 segundos enquanto o Dashboard está aberto. Não precisas de iniciar um ciclo para consultar os resultados. No HTML aberto diretamente, em **Supervisões · I1 a I6**, escolhe **Ligar pasta de supervisões** e seleciona apenas `artifacts/supervisao-12`. A leitura é feita a cada 10 segundos em navegadores compatíveis. Autoriza novamente a pasta ao reabrir a página. Para um ficheiro individual, seleciona a fase e usa **Importar SUPERVISAO_12.json**.
2. Escolhe uma das seis fases e consulta a checklist R01 a R12. As marcações são de leitura e refletem os estados documentados pelo Codex. Uma regressão reabre o critério. A checklist do ensaio real usa `VALIDACAO_REAL.json` e continua independente. Se uma nova validação tiver outra referência, a supervisão anterior conserva a data e o resultado, com um aviso na fase.
3. Abre **Histórico das supervisões**. Cada entrada apresenta versão, execução, decisão, referências, testes antes e depois, rondas verificadas, chamadas reais e simuladas, correções, pendências e provas. As datas são apresentadas na hora de Lisboa. O parecer global pode continuar pendente mesmo com os 12 critérios marcados se faltar demonstrar o percurso real.
4. Usa **Exportar progresso** para guardar os históricos e as restantes checklists. Ao repor ou restaurar o progresso, a leitura fica suspensa até voltares a ligar a pasta ou escolheres **Retomar supervisões**. Pausar a leitura dos resumos não suspende os agentes. A importação não envia prompts, não autoriza chamadas, não modifica o passo 6 e não inicia fases.

O ficheiro deve respeitar `qa/relatorios/modelo-supervisao-12.json` e o contrato `grs.supervisao-12.v1`. Um exemplo de caminho é `artifacts/supervisao-12/I2/20261230T100000Z-a1/SUPERVISAO_12.json`. Também se aceita o ficheiro diretamente sob cada pasta de fase. A ordenação usa `concluidoEm`. Um novo ID e uma data distinta identificam cada execução na sua fase. Duplicados não se repetem e os registos antigos apenas completam o histórico. Um ficheiro malformado, acima de 128 000 bytes, de outra fase ou com decisão incoerente gera um aviso.

Relatórios antigos sem o modelo comum podem ser incompatíveis. Pede ao Codex para os converter a partir das provas originais e conservar os originais, sem iniciar o ciclo. Mantém as datas e resultados reais e não preenchas lacunas com êxitos presumidos. Se faltarem elementos essenciais para um registo fiel, conserva o original para revisão. O Dashboard verifica a estrutura e a coerência dos dados. Confere a origem e a suficiência das provas antes de decidires.



### Seguimento da supervisão

Escolhe o incremento em **Supervisões · I1 a I6**. Em **Seguimento da supervisão**, o Dashboard prepara dois pedidos a partir do último `SUPERVISAO_12.json` válido. O painel atualiza-os após a leitura da pasta, a importação manual, a troca de fase ou o restauro do progresso. Confirma o ID e a versão antes de os enviares.

1. **Copiar correção da supervisão** prepara o diagnóstico para o Claude Code. A entrega é `CORRECOES_SUPERVISAO_12.md` numa pasta inédita em `artifacts/correcoes-supervisao-12/<incremento>/`.
2. **Copiar revalidação da supervisão** prepara a verificação independente do Codex. Após verificar a versão e as provas, o Codex produz um novo resumo e um relatório Markdown em `artifacts/supervisao-12/<incremento>/<execução>/`. Se só faltava uma prova e já a tens, podes pedir diretamente a revalidação.
3. Confere a nova supervisão no histórico. Por exemplo, se R04 falhar e R08 ficar pendente, os dois serão incluídos. Quando R04 passar, apenas R08 permanece como tarefa. Uma decisão global ainda pendente com 12/12 gera um pedido de diagnóstico das provas em falta. Quando o parecer é validado, as duas prompts desaparecem para essa execução.

As prompts incluem os critérios em aberto, as regressões, o número de supervisões consecutivas em aberto e até três supervisões anteriores. Os excertos das listas de contexto são limitados a seis elementos por lista. Algumas referências sensíveis são omitidas. Revê os dados antes de os colares no VS Code. Se surgir um aviso de versões divergentes, confirma primeiro a origem. Não apliques à versão atual uma correção pensada para outra versão.

A geração é local e automática. Os botões apenas copiam o texto. O envio destas duas prompts é manual e não autoriza chamadas adicionais aos agentes subordinados. O ciclo até 12/12 continua a trabalhar com `VALIDACAO_REAL.json`. Uma supervisão nunca modifica os 36 passos ou a decisão do passo 6. Os modelos em `prompts/supervisao-12/` são preenchidos pelo painel com as ações por critério do catálogo `prompts/validacao-real/criterios.json`.

### Automatizar o ensaio até 12/12

1. Começa com uma cópia local de ensaio. Precisas da aplicação implementada, das ferramentas e scripts de teste do incremento, das duas CLI autenticadas e de um `VALIDACAO_REAL.json` válido na pasta da fase. Se estás a iniciar o projeto, segue primeiro a preparação do Windows, a auditoria do Dashboard, o desenvolvimento e a auditoria do incremento. A prompt de supervisão do Codex produz o primeiro relatório. O ZIP inicial não contém resultados aprovados.
2. No VS Code, abre **Terminal → Executar tarefa → Gestor · Ciclo automático**. Abre o endereço privado do terminal e mantém a tarefa ativa. Se restauraste o progresso, clica em **Retomar leitura**. Confirma que as execuções anteriores também estão na pasta monitorizada. O modo automático consulta os ficheiros locais. O HTML aberto diretamente permite rever e copiar os pedidos.
3. Seleciona o incremento em **Validações reais · I1 a I6**. Em **Automatizar até 12/12** escolhe o máximo de rondas do novo lote, de 1 a 10. O valor inicial é 3, até seis envios às contas configuradas. Revê as duas prompts e confirma **Iniciar I1 até 12/12** ou o botão equivalente da fase. A confirmação vale só para o lote selecionado. Os testes podem substituir o conteúdo da área de transferência. Protege os teus dados e usa uma sessão de ensaio.
4. Em cada ronda o Claude Code recebe os critérios em aberto. Entrega `CORRECOES_REAIS.md`. O controlador confirma a origem, executa os controlos do pacote, do próprio controlador, do Dashboard e da aplicação e envia ao Codex a versão candidata, as referências e os resultados. O Codex verifica os 12 critérios. O controlador valida a resposta e publica o novo JSON na pasta da fase. Se persistirem problemas, regenera os pedidos antes da ronda seguinte. O envio é feito às CLI pelo terminal, sem simular cliques nas extensões.
5. Acompanha o estado, o número de envios e o histórico no Dashboard. O controlador guarda os pedidos efetivos e registos privados em `artifacts/grs/ensaio-<fase>-<id>/`, a entrega em `artifacts/correcoes-ciclo-real/<fase>/<id>/` e a revalidação em `artifacts/validacao-ciclo-real/<fase>/<id>/`. A instrução final de entrega é adaptada pelo controlador. Os agentes só escrevem as saídas de auditoria na pasta temporária indicada. O controlador publica o resultado depois de o verificar.
6. Com 12/12 o ciclo termina em **Aguarda aprovação**. Revê as provas, a versão e os resultados técnicos do incremento antes de decidires o passo 6. Uma decisão manual anterior permanece intacta. A tarefa não inicia o incremento seguinte.

**Quando o ciclo para antes dos 12/12**

- **Pausar** espera pela conclusão do agente ou do comando em curso. **Retomar** continua no mesmo controlador, com o saldo do lote e a mesma entrega, se o projeto e a origem se mantiverem. Os testes interrompidos são repetidos. **Parar** tenta terminar o processo ativo. Revê alterações parciais. Fechar apenas o separador não cancela o lote.
- Ao atingir o limite, após duas rondas sem melhorar a melhor contagem, perante um bloqueio, alteração da origem, prova inválida ou falha da CLI, não há novos envios automáticos. Consulta as provas e o registo. Resolve a causa e confirma um novo lote se necessário. Um reinício do servidor não retoma chamadas pagas por si só.
- Os controlos e as instruções dos agentes têm de permanecer estáveis durante o lote. Se a intervenção necessária afetar o próprio Dashboard, controlador, testes oficiais ou configuração protegida, revê essa correção separadamente antes de reiniciar. Uma dependência humana ou uma autorização externa em falta nunca deve ser assinalada como satisfeita por simulação.
- O ciclo técnico das etapas 4 e 5 e o ciclo do ensaio real partilham a tarefa e os comandos de pausa e paragem. Só um pode estar ativo. O botão de pausa da leitura de ficheiros suspende exclusivamente a sincronização da vista.

### Alternativa manual para correção e revalidação do ensaio real

1. Em **Validações reais · I1 a I6**, escolhe uma fase. A área **Correção e revalidação do ensaio real** usa o último `VALIDACAO_REAL.json` válido. Compara os estados dos três ensaios anteriores disponíveis e conta quantos ensaios consecutivos mantêm o critério em aberto. Uma regressão indica que o critério passou no ensaio imediatamente anterior e voltou a ficar em aberto.
2. Revê o incremento, a execução e as provas. O painel distingue falhas, pendências e bloqueios. O texto inclui apenas critérios ainda por resolver. Certos excertos potencialmente sensíveis são omitidos. Revê sempre o texto antes de o enviares. A geração é local, sem novas chamadas a fornecedores.
3. Usa **Copiar prompt de correção** e cola no Claude Code com a pasta do projeto aberta no VS Code. O Claude Code deve justificar as alterações e deixar `CORRECOES_REAIS.md` em `artifacts/correcoes-ciclo-real/<incremento>/<execução>/`. Enquanto houver apenas uma prova em falta, podes apresentá-la diretamente ao Codex. Resolve primeiro as dependências externas que impeçam a validação.
4. Quando a entrega estiver pronta, confirma que a referência ainda é atual e usa **Copiar prompt de revalidação**. O Codex revê a candidata de forma independente e grava um novo `VALIDACAO_REAL.json` e um relatório Markdown numa pasta inédita. Se o pedido já estiver ultrapassado, volta a copiar a versão atual. O envio destas prompts não autoriza chamadas adicionais aos agentes subordinados. Se forem necessárias, usa o procedimento de validação supervisionada com o limite pretendido.
5. O Dashboard lê o novo relatório e recalcula as prompts. Por exemplo, se R04 falhar e R08 ficar pendente, ambos entram nos dois pedidos com instruções próprias. Depois de R04 passar, só R08 permanece. Com 12/12 as duas prompts desaparecem. O histórico continua disponível.

Os ajustes manuais à checklist não modificam os dados de origem. Copiar ou selecionar o texto não executa ações no projeto. A secção **Próxima prompt** continua a usar os relatórios técnicos das etapas 4 e 5. A aprovação final do passo 6 permanece exclusivamente tua.

Os dois modelos em `prompts/validacao-real/` são preenchidos pelo Dashboard com o relatório selecionado. Em `criterios.json` o primeiro texto de cada par orienta o Claude Code e o segundo orienta o Codex. Usa o texto preenchido no painel.

## Pedidos automáticos e sincronização manual

1. Extrai a pasta completa, abre o Dashboard e clica em **Ligar pasta de relatórios**. Seleciona `relatorios-codex` dentro do projeto e permite a leitura. A ligação dura até desligares, restaurares uma cópia ou fechares/recarregares a página.
2. Usa as duas prompts atualizadas para o Codex gerar `windows.json` e `auditoria.json`. O painel lê os ficheiros ao ligar e a cada 10 segundos com a página aberta. Também podes escolher **Importar relatórios JSON**. Relatórios antigos em Markdown ou HTML precisam de ser convertidos pelo Codex com as provas existentes e o [guia de JSON](relatorios-codex/LEIA-ME.md).
3. Consulta **Resultados e provas**. Só «Passou» marca automaticamente. Os pontos manuais ficam ao teu cuidado. Os dois resultados iniciais são independentes dos 36 passos. **Restaurar progresso** serve para recuperar uma exportação completa.
4. Envia as prompts dos incrementos pela ordem do painel. Claude Code e Codex atualizam `I1.json` a `I6.json` na mesma pasta. Em **Incrementos I1 a I6**, consulta as provas. As cinco etapas técnicas contam para o progresso, incluindo as dispensas válidas. A sexta exige a tua aprovação por ordem. Cada novo resumo reabre a aprovação desta fase e das seguintes, preservando as notas.
5. Se já tens trabalho em curso, exporta primeiro o progresso, preserva a tua pasta de código e os relatórios originais. Restaura a cópia no novo painel antes de ligares a pasta. Para sincronizar uma fase antiga, regista as etapas por ordem com base em provas reais, como explicado no guia de JSON.

## Gerar as prompts de correção e revalidação

Em **Próxima prompt**, o Dashboard prepara o pedido adequado à última auditoria ou entrega do incremento selecionado. Clica em **Rever prompt** e confirma o ciclo, a ronda, as provas e os IDs. Copia o pedido para o agente indicado no VS Code, mantendo o projeto completo aberto. A entrega de uma versão candidata gera o pedido de revalidação para o Codex. Se o problema persistir, a ronda seguinte volta ao Claude Code. A aprovação final continua a ser tua.

Consulta o [guia de geração automática](relatorios-codex/LEIA-ME.md). A geração é local e não envia os dados. Ao atualizar um projeto em curso, preserva os teus relatórios e usa o HTML, as prompts e o publicador desta distribuição.

## Consultar o histórico

Abre I1 a I6 e expande **Histórico de auditorias e correções** junto à checklist. Seleciona duas execuções, compara os resultados dos testes e vê as diferenças por ID. Filtra os problemas atuais por estado. Expande as execuções para consultar as provas e **Evolução do progresso global** para rever aprovações e reaberturas. Consulta o [guia de históricos e relatórios](relatorios-codex/LEIA-ME.md).

As novas prompts e o publicador guardam cada execução na mesma pasta. Exporta o progresso antes de atualizar. As versões antigas apenas permitem recuperar os resultados e as provas que ainda existirem.

## Começa aqui · Windows 11

Abre o [Dashboard](Dashboard_Gestor_Redes_Sociais.html) no navegador e expande **Guia passo a passo** na primeira secção. Os 18 passos acompanham a preparação, a auditoria inicial e o arranque do I1. Confirma os primeiros 8 pontos da checklist antes da auditoria e os 4 restantes para o desenvolvimento. Os 19 botões PowerShell copiam comandos individuais. Revê o texto antes de o executar no terminal do VS Code. O guia funciona offline. As ligações externas e a instalação de ferramentas podem exigir acesso à Internet.

O JSON guarda a preparação, a auditoria, os incrementos e as notas. Exporta antes de mudares de navegador ou substituíres o HTML. Uma cópia antiga mantém as marcações existentes e começa com a nova checklist vazia.

## Verificar o ambiente com o Codex

1. Na pasta extraída, abre uma sessão local do Codex no VS Code. No Dashboard, clica em **Verificação com o Codex** e **Copiar prompt de verificação**. Revê e envia a [prompt do Windows 11](prompts/codex/VERIFICAR_WINDOWS_11.txt). A cópia, por si só, não executa comandos.
2. O Codex procura dependências em falta e pode instalar ferramentas de teste isoladas. Alterações permanentes ao Windows exigem autorização. O diagnóstico verifica a integridade, lista os 33 testes e tenta abrir o HTML num navegador descartável. A auditoria completa vem a seguir.
3. Consulta o ficheiro `RELATORIO_AMBIENTE.md` na subpasta datada de `artifacts/ambiente-windows/`. Revê os pontos importados e confirma os manuais. Se o estado for **Preparação pendente**, resolve os bloqueios indicados e volta a verificar. Com **Pronto para auditoria**, escolhe **Ir para a auditoria**. As pendências exclusivas do I1 são tratadas separadamente.

## Antes do I1 · Auditoria do Dashboard pelo Codex

1. Extrai o ZIP e abre a pasta Gestor_Redes_Sociais no VS Code.
2. Abre o [Dashboard](Dashboard_Gestor_Redes_Sociais.html) no navegador e escolhe **Copiar prompt de auditoria**. Cola a [prompt integral](prompts/codex/AUDITORIA_DASHBOARD.txt) no Codex. Ao enviá-la, autorizas o trabalho local de testes e correções descrito no texto.
3. Abre **Checklist da auditoria**. Confirma os 28 critérios com as provas do relatório. Confirma a decisão importada do Codex. Copiar a prompt não executa a auditoria nem marca os critérios.
4. Depois da aprovação, usa **Abrir arranque do I1** e envia o arranque ao Claude Code. Se o desenvolvimento já começou, retoma o incremento em curso sem repetir o arranque.

A auditoria tem contador próprio. O acesso aos incrementos mantém-se livre. A distribuição contém 35 prompts de base e quatro modelos dinâmicos para os ensaios reais e as supervisões, incluindo a verificação do Windows, a auditoria do Dashboard e a validação do ciclo com agentes reais. Os 31 textos e 31 pedidos curtos da auditoria são os de I1 a I6.

## Verificar o Dashboard

Para preservar o progresso, exporta o JSON no painel anterior antes de substituir o HTML. Guarda a nova versão no mesmo caminho e usa o mesmo navegador. Se necessário, importa a cópia.

No Windows 11 com Node.js e npm, extrai o ZIP e abre **Validar_Dashboard.cmd**. Confirma a execução para usar o Edge local ou instalar as dependências em falta. Consulta o [relatório de validação e instruções](qa/VALIDACAO_DASHBOARD.md). A validação visual em navegador permanece pendente nesta entrega.

## Painel único

Abre [Dashboard_Gestor_Redes_Sociais.html](Dashboard_Gestor_Redes_Sociais.html) no navegador. Depois da auditoria, tens 31 prompts e uma checklist por incremento. O painel funciona sem ligação à Internet. Para conservar o progresso noutro navegador, exporta e importa o JSON. Lê o [guia de utilização](docs/ATUALIZACAO_4.md).

## Auditoria independente pelo Codex

Após o desenvolvimento do incremento pelo Claude Code, abre o [painel de auditoria independente](Dashboard_Gestor_Redes_Sociais.html) ou os [pedidos curtos](prompts/codex/LEIA-ME.md). No painel, escolhe o passo 3. Na tabela abaixo, começa pela coluna A. Se houver defeitos locais, pede as correções na coluna B. Depois pede ao Codex para validar a versão alterada na coluna C. Mantém apenas um agente a trabalhar no projeto de cada vez. Não é necessário enviar as 18 prompts.

| Fase | Âmbito | A · Codex | B · Claude Code | C · Codex |
|---|---|---|---|---|
| I1 | Identidade, isolamento e vídeos | [Auditar](prompts/codex/I1.md) | [Corrigir](prompts/correcoes/I1.md) | [Revalidar](prompts/codex/revalidar/I1.md) |
| I2 | Planeamento, tempo e aprovação | [Auditar](prompts/codex/I2.md) | [Corrigir](prompts/correcoes/I2.md) | [Revalidar](prompts/codex/revalidar/I2.md) |
| I3 | Entregas, repetição e recuperação | [Auditar](prompts/codex/I3.md) | [Corrigir](prompts/correcoes/I3.md) | [Revalidar](prompts/codex/revalidar/I3.md) |
| I4 | Indicadores e atribuição | [Auditar](prompts/codex/I4.md) | [Corrigir](prompts/correcoes/I4.md) | [Revalidar](prompts/codex/revalidar/I4.md) |
| I5 | IA e aceitação do piloto | [Auditar](prompts/codex/I5.md) | [Corrigir](prompts/correcoes/I5.md) | [Revalidar](prompts/codex/revalidar/I5.md) |
| I6 | Integrações e autorizações | [Auditar](prompts/codex/I6.md) | [Corrigir](prompts/correcoes/I6.md) | [Revalidar](prompts/codex/revalidar/I6.md) |

Para iniciar a auditoria independente do I1 após a implementação, envia ao Codex «Lê e executa prompts/codex/I1.md. Não alteres a aplicação.» Os caminhos das auditorias internas do Claude mantêm-se. Os registos do Codex ficam em docs/codex e as respostas do Claude em docs/correcoes.

[Consolidado com os 18 textos](docs/Codex_Auditorias_I1_I6.md) · [Instruções do Codex](AGENTS.md) · [Integração num projeto já iniciado](docs/ATUALIZACAO_3.md)

## Iniciar o desenvolvimento após a auditoria do Dashboard

1. Extrai o ZIP para uma pasta nova, por exemplo dentro de `C:\Projetos`. Não trabalhes diretamente no arquivo e não substituas um projeto já alterado.
2. No VS Code, abre a pasta **Gestor_Redes_Sociais** que contém este README e `CLAUDE.md`. Abre o Claude Code com essa pasta como raiz.
3. Envia o pedido abaixo ao Claude Code. A prompt reforçada integral está em [INICIAR.txt](INICIAR.txt) e em [Markdown](prompts/ARRANQUE_REFORCADO.md). Ela lê a especificação e chama a implementação do I1. Usa apenas uma das duas cópias.

> Lê e executa INICIAR.txt na íntegra. Implementa apenas o I1 e aguarda a minha decisão.

## Desenvolvimento e auditoria interna do Claude Code

Para um projeto iniciado, descompacta numa pasta nova e compara as diferenças. Mantém o teu código, as instruções locais, os dados, o histórico e os relatórios existentes. Copia a nova pasta de auditorias e o modelo que precisares. Não voltes a executar o arranque do I1 se já o concluíste.

- [Arranque e auditorias I1 a I6 em HTML](Dashboard_Gestor_Redes_Sociais.html) permite copiar o texto de cada fase. [Documento consolidado](docs/Arranque_e_Auditorias_I1_I6.md) e [pedidos curtos](prompts/auditoria/LEIA-ME.md).
- Após a implementação, envia a auditoria da mesma fase. Ela regista o estado inicial, corrige problemas locais demonstrados e repete os testes. Os resultados da implementação e da auditoria ficam em pastas diferentes.
- Exemplo para o primeiro incremento — «Lê e executa a auditoria em prompts/auditoria/I1.md. Não avances para o I2.»
- Se o relatório indicar pendências, valida as provas em falta. A aprovação técnica não inicia a fase seguinte nem autoriza publicação.

| Fase | Prompt de auditoria | Decisão a fundamentar |
|---|---|---|
| I1 | [Auditar I1](prompts/auditoria/I1.md) | Autenticação e biblioteca |
| I2 | [Auditar I2](prompts/auditoria/I2.md) | Calendário e aprovações |
| I3 | [Auditar I3](prompts/auditoria/I3.md) | Fila e recuperação |
| I4 | [Auditar I4](prompts/auditoria/I4.md) | Indicadores e CRM |
| I5 | [Auditar I5](prompts/auditoria/I5.md) | IA e aceitação do piloto |
| I6 | [Auditar I6](prompts/auditoria/I6.md) | Integrações autorizadas |

[Modelo de relatório de auditoria](docs/auditorias/MODELO.md) · [Lista de alterações](docs/ATUALIZACAO_2.md)

## Como confirmar a extração

Com Node.js disponível, abre o terminal PowerShell do VS Code na raiz do projeto e executa o comando seguinte. Também podes usar **Terminal → Executar Tarefa → Gestor · Verificar pacote e dados**.

```powershell
node --test qa/verificar-pacote.mjs
```

São quinze verificações independentes da aplicação. Não instalam dependências e não contactam redes sociais. Devem passar antes de editares os dados e documentos de referência. Se mudares uma prompt, sincroniza também o HTML e a versão consolidada ou atualiza a verificação de correspondência.

Para o desenvolvimento local, o Claude Code deverá verificar Node.js, npm, Git, Docker com contentores Linux para o Supabase local, FFmpeg e FFprobe. Não precisas de fornecer segredos ou criar contas externas para preparar o piloto simulado. Os comandos npm da especificação ficam disponíveis depois de o I1 criar a aplicação e os scripts.

## Qual é a fase seguinte?

| Fase | Entrega | Verificação principal |
|---|---|---|
| [I1](prompts/I1.md) | Autenticação, isolamento e biblioteca | QA-01 a QA-06 |
| [I2](prompts/I2.md) | Calendário, CSV e aprovação | QA-07 a QA-14, QA-32 e QA-33 |
| [I3](prompts/I3.md) | Fila, publicação simulada e TikTok assistido | QA-15 a QA-25 e QA-37 |
| [I4](prompts/I4.md) | Indicadores, atribuição e CRM | QA-26 a QA-28 |
| [I5](prompts/I5.md) | IA, carga, restauro e aceitação | Regressão dos 37 casos do piloto, incluindo 24 P0 |
| [I6](prompts/I6.md) | Integrações autorizadas | QA-37 e casos condicionais QA-38 a QA-48 |

Envia apenas um pedido de cada vez. Lê o relatório em `docs/qa/Ix.md` antes de aceitar o incremento. Um teste misto exige validação humana. Integrações reais, publicação e implantação requerem decisões próprias. Sem autorização mantém os conectores desligados.

## Índice

- [CLAUDE.md](CLAUDE.md) reúne as instruções permanentes. [PROGRESSO.md](docs/PROGRESSO.md) regista o estado de cada fase.
- [Pedidos curtos](prompts/LEIA-ME.md) e [prompts consolidadas](docs/Prompts_I1_I6.md). Para selecionar e copiar uma fase, abre [Dashboard_Gestor_Redes_Sociais.html](Dashboard_Gestor_Redes_Sociais.html) no navegador local. Se o navegador não permitir cópia automática, usa o texto manual ou os ficheiros Markdown.
- [Especificação funcional, técnica e de qualidade](docs/Gestor_Redes_Sociais.md) com o catálogo de testes.
- [Plano original em PDF](docs/plano/Plano_Videos_Redes_Sociais.pdf) e [protótipo HTML](docs/plano/Plano_Videos_Redes_Sociais.html). As interações no protótipo são simulações locais.
- [Guia de testes](qa/README.md), [matriz Excel](qa/Plano_Testes_Redes_Sociais_TikTok.xlsx), [casos JSON](qa/casos.json) e [modelo de relatório](docs/qa/MODELO.md).
- [Dados de vídeo](qa/fixtures/videos.json), [semana](qa/fixtures/semana.csv), [erros intencionais](qa/fixtures/validacao.csv) e [métricas](qa/fixtures/metricas.csv).
- `docs/historico/` preserva os textos do suplemento inicial I2–I6. Para trabalhar, usa sempre a pasta `prompts/` atual.
- `MANIFESTO.sha256` permite conferir os bytes originais de todos os ficheiros distribuídos, exceto o próprio manifesto. É uma referência da entrega inicial e não deve impedir a evolução do código.
