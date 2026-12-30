# Ciclo automático de correções e revalidações

**Windows 11 e VS Code · 30 de dezembro de 2026**

Este modo usa uma tarefa do VS Code e as interfaces de linha de comandos (CLI) instaladas no computador. Não escreve nas janelas de conversa das extensões. Cada invocação recebe uma nova prompt pelo canal de entrada do processo. O trabalho anterior é recuperado dos ficheiros do projeto e dos relatórios. Tu inicias o ciclo para um único incremento e decides a aprovação no passo 6.

## 1. Preparar e testar sem usar as contas

1. Guarda uma cópia do teu trabalho e exporta o progresso do Dashboard anterior. Extrai o ZIP para uma pasta nova. Se já tens código, compara as alterações e integra a pasta `automacao`, as tarefas de `.vscode/tasks.json`, o HTML, as instruções, as prompts e os testes na pasta do projeto. Preserva o código, os dados, a configuração local, as provas e os JSON. Evita executar dois controladores na mesma pasta.
2. Em **Ficheiro → Abrir pasta**, abre a raiz que contém `CLAUDE.md`, `AGENTS.md` e `automacao`. Usa uma pasta de confiança e revê as tarefas. Abre o terminal PowerShell.
3. Usa Node.js 22 ou 24. Executa o ensaio local. Os 31 testes usam uma pasta temporária, relatórios sintéticos, um servidor local e processos substitutos. Não iniciam sessões reais de Claude Code ou Codex.

```powershell
node --version
node automacao/teste.cjs
```

Também podes escolher **Terminal → Executar tarefa → Gestor · Testar ciclo sem enviar prompts**. O ensaio funciona antes de desenvolver o I1. Os testes da aplicação só podem correr depois de implementares o incremento.

## 2. Preparar uma execução real

Confirma que as duas CLI estão disponíveis no mesmo terminal e autenticadas com as contas pretendidas. A instalação de uma extensão do VS Code, por si só, pode não disponibilizar o comando no PATH.

```powershell
Get-Command node, npm.cmd, claude, codex
claude --version
codex --version
claude auth status
codex login status
git status --short
```

Se faltar uma CLI, consulta as instruções oficiais no fim do documento. Se a conta não estiver ligada, inicia `claude` ou `codex` no terminal e segue o fluxo de autenticação do fornecedor. Fecha as sessões interativas antes do ensaio com agentes. O controlador procura os executáveis no PATH e, em Windows, também reconhece as instalações npm com os pontos de entrada JS esperados. Usa um projeto Git local de confiança. O controlador não inicializa o repositório, não faz commit nem muda de ramo.

Usa uma cópia local de ensaio. Confirma os destinos da aplicação, a base Supabase local, as dependências, os navegadores instalados, os dados de teste e os servidores requeridos. Revê os scripts npm e respetivos pre/post, as configurações de agentes, integrações e hooks. Estes comandos executam código com as permissões do teu utilizador. Não incluas segredos nem dados de produção. Os dois fornecedores podem receber prompts e contexto do projeto e contabilizar utilização. A tarefa não estabelece um limite monetário.

Conclui os passos 1 a 3 do incremento. O relatório deve estar em `relatorios-codex/I1.json` a `I6.json`, com o incremento correto e o detalhe dos problemas. A primeira execução precisa de uma auditoria com defeitos corrigíveis ou de uma versão candidata. As provas humanas, bloqueios e relatórios sem detalhe devem ser tratados primeiro. Se o Codex já aprovou sem pendências, não é necessário iniciar um ciclo.

## 3. Ligar o Dashboard ao VS Code

1. Escolhe **Terminal → Executar tarefa → Gestor · Ciclo automático**. Em alternativa, no terminal integrado da raiz, executa o comando seguinte.

```powershell
node automacao/servidor.cjs
```

2. Mantém o terminal aberto. Usa Ctrl+clique no endereço privado apresentado. O servidor só escuta em `127.0.0.1:47531`. Cada arranque cria uma autorização aleatória. Não partilhes o link nem o incluas em capturas. Se a ligação expirar, abre o novo endereço do terminal.
3. O modo servido pelo VS Code e o HTML aberto diretamente têm armazenamento distinto. Na primeira utilização, usa **Restaurar progresso** para importar a cópia anterior e aguarda a sincronização. O servidor consulta a pasta desta instalação. Não precisas de a selecionar. O painel atualiza o estado de três em três segundos. A abertura direta do HTML continua disponível em modo manual.
4. Seleciona o incremento. Em **Próxima prompt** revê os IDs, o ciclo e as provas. No modo automático o controlador adapta a entrega final para receber o JSON em área de trabalho antes de o publicar. A tarefa só inicia ao clicares em **Iniciar I…** e confirmares. Seleciona entre 1 e 10 revalidações, por defeito 3. **Retomar** inicia um novo lote limitado a partir do último relatório válido.
5. Observa o estado no cartão **Ciclo automático**, a atividade, o histórico da fase e a saída do terminal. Fechar o separador não interrompe o processo. Não inicies outra tarefa nem edites os mesmos ficheiros durante o ciclo.
6. Quando aparecer **Aguarda aprovação**, abre as provas. Confirma a checklist e decide individualmente no passo 6. A aprovação dos incrementos anteriores continua a ser obrigatória. Não existe função de aprovação no servidor. O controlador não avança para outra fase nem publica conteúdos.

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

## 4. Como decorre uma ronda

| Momento | Ação |
|---|---|
| Defeitos em aberto | O controlador recompõe o pedido a partir do resumo em disco. O Claude Code recebe os IDs, a gravidade, o contexto e a ronda de correção. |
| Versão candidata | O controlador verifica o JSON, o identificador único, a versão e o ciclo. Executa os controlos locais da fase antes de invocar o Codex. |
| Verificação independente | O Codex recebe a versão candidata, o histórico, os resultados dos comandos e a lista dos casos QA a comprovar. Pode pedir correções mesmo com todos os comandos bem-sucedidos. |
| Problema que persiste | Uma decisão `correcoes` com IDs válidos alimenta o pedido seguinte. Se os próprios testes da correção falharem antes de existir candidato, o Claude Code pode repetir o trabalho no limite do lote. |
| Aprovação técnica | O controlador exige todos os controlos locais válidos, nenhuma ocorrência em aberto e uma prova do Codex para cada ID aplicável. O passo 6 fica pendente. |

As invocações usam `claude -p` com `acceptEdits` e uma lista explícita de comandos npm da fase, e `codex exec --sandbox workspace-write --ephemeral -`. O Codex precisa de escrever relatórios e provas. A tarefa verifica a estabilidade do código durante os testes e a auditoria. As configurações locais dos fornecedores continuam a aplicar-se. O processo não desativa as proteções para ultrapassar uma recusa. Se faltar uma permissão, revê a operação concreta e resolve-a manualmente.

### Controlos por fase

O executor usa `npm run lint`, `typecheck`, `test:unit`, `test:integration`, `test:api` e `build`, a verificação de base de dados `supabase test db` e o Playwright local com o filtro de regressão da respetiva prompt. Em I5 inclui `test:ai` e `test:load`. O Playwright corre sem novas tentativas e rejeita testes exclusivos, omissões, instabilidade, falhas e execução vazia. Os restantes comandos são avaliados pelo código de saída. O contrato pressupõe scripts que denunciam falhas corretamente. Um script em falta impede o arranque. A validação dos 33 testes do Dashboard é uma operação de preparação separada.

| Incremento | Casos que o Codex deve documentar |
|---|---|
| I1 | 6 · QA-01 a QA-06 |
| I2 | 10 · QA-07 a QA-14, QA-32 e QA-33 |
| I3 | 12 · QA-15 a QA-25 e QA-37 |
| I4 | 3 · QA-26 a QA-28 |
| I5 | 37 · QA-01 a QA-37 |
| I6 | 12 · QA-37 a QA-48 |

O controlador valida a presença de uma referência de prova por ID e a coerência dos resultados. A veracidade e a suficiência das provas, sobretudo as manuais, requerem revisão. Em I6 não autorizes ações reais em contas através deste ciclo.

## 5. Pausa, paragem e recuperação

- **Pausar após a etapa** deixa terminar o agente em curso. Durante os testes, a pausa é aplicada entre comandos.
- **Parar agora** tenta terminar a árvore do processo ativo. Ctrl+C no terminal termina o controlador. As alterações parciais no projeto podem permanecer. Revê o estado Git e os processos antes de retomar. Não há reposição automática.
- O ciclo pausa após duas revalidações sem redução do melhor número de pendências ou duas correções sem candidato por falhas de teste. Há no máximo duas invocações por ronda configurada no lote, 60 minutos por agente e 30 minutos por comando de ensaio. O limite é ajustável no próximo arranque.
- Uma ferramenta ausente, uma resposta inválida, a falta de provas, alterações imprevistas ou falhas de autenticação impedem a aprovação. Corrige a causa e confirma o resumo atual. Se o estado for pendente ou bloqueado, obtém as provas e atualiza o relatório pelo fluxo manual antes de reiniciar.
- A pasta `artifacts/grs` contém os pedidos, os registos de execução, as fontes JSON e as provas. Os registos podem conter dados sensíveis. Mantém-nos privados e fora do Git e de novos ZIP. A existência de um ficheiro `.lock` sinaliza uma publicação ou um agente em execução. Só remove um bloqueio residual após confirmares que a tarefa terminou e guardares os dados.
- Para voltar ao modo manual, interrompe a tarefa, exporta o progresso e abre o HTML diretamente. Restaura a cópia e liga a pasta de relatórios.

## Referências oficiais

- [Claude Code · interface de linha de comandos](https://code.claude.com/docs/en/cli-reference)
- [Codex · execução não interativa](https://developers.openai.com/codex/noninteractive/)
- [VS Code · tarefas](https://code.visualstudio.com/docs/debugtest/tasks)

