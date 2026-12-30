# Codex · revisão independente e validação de correções

No modo automático iniciado pela tarefa do VS Code, o controlador invoca os agentes e publica cada fonte após validação. As instruções de copiar, enviar e publicar manualmente aplicam-se ao modo manual. Consulta `automacao/LEIA-ME.md` na raiz do projeto.

**Gestor de Redes Sociais · atualização 3 · 29 de dezembro de 2026**

Usa uma fase de cada vez e abre a mesma pasta do projeto no VS Code. Para preservar a independência, espera pela conclusão do trabalho do Claude antes de iniciar a verificação do Codex. Evita alterações simultâneas à mesma versão. É útil iniciar uma sessão nova para a revisão.

1. **Codex audita.** Envia o pedido A. Lê o resultado em docs/codex/Ix/C001/01_AUDITORIA.md e a lista de problemas em 02_CORRECOES.md. O número do ciclo é atribuído pelo auditor. Se o resultado for aprovado sem problemas, dispensa os pedidos B e C.
2. **Claude Code corrige.** Envia o pedido B para o ciclo real. As alterações propostas ficam documentadas em docs/correcoes/Ix/C001/B01.md. Se faltar apenas uma validação humana ou de fornecedor, reúne a prova sem pedir alterações artificiais ao código.
3. **Codex revalida.** Envia o pedido C com a referência da versão candidata. O auditor cria 03_REVALIDACAO_B01.md dentro do ciclo. Se a entrega for apenas uma prova humana, indica-a explicitamente e identifica a versão observada. Uma ronda nova usa B02, B03 e assim sucessivamente. Uma nova auditoria de âmbito completo abre um novo ciclo.
4. **Tu decides.** Compara a aceitação do incremento e o estado de cada ocorrência. Reabre o que persistir e mantém o identificador original. A aceitação não autoriza qualquer publicação ou alteração externa.

No Dashboard podes usar **Próxima prompt** para gerar os pedidos B e C a partir das ocorrências e das rondas importadas. Revê a versão e copia apenas o pedido aplicável. Os modelos manuais continuam disponíveis.

Nos exemplos abaixo, C001 e B01 identificam a primeira auditoria e a primeira ronda de cada fase. Substitui-os pelos valores reais quando aplicável. As auditorias internas do Claude em prompts/auditoria/ continuam disponíveis. As prompts abaixo atribuem a avaliação independente ao Codex.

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

## I1 · Identidade, isolamento e vídeos

**A · Codex audita**

> Lê e executa prompts/codex/I1.md. Faz a auditoria independente do I1, abre um novo ciclo e entrega as provas e o pedido de correções. Não alteres a aplicação. Entrega também o JSON da etapa 3 de I1 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.

**B · Claude Code corrige**

> Lê e executa prompts/correcoes/I1.md para o ciclo C001. Corrige os problemas demonstrados do I1, documenta a ronda B01 e deixa a decisão final ao Codex. Entrega também o JSON da etapa 4 de I1 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.

**C · Codex revalida**

> Lê e executa prompts/codex/revalidar/I1.md para o ciclo C001, ronda B01. Confirma cada correção de I1 com provas antes e depois. Não alteres a aplicação. Entrega também o JSON da etapa 5 de I1 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.


## I2 · Planeamento, tempo e aprovação

**A · Codex audita**

> Lê e executa prompts/codex/I2.md. Faz a auditoria independente do I2, abre um novo ciclo e entrega as provas e o pedido de correções. Não alteres a aplicação. Entrega também o JSON da etapa 3 de I2 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.

**B · Claude Code corrige**

> Lê e executa prompts/correcoes/I2.md para o ciclo C001. Corrige os problemas demonstrados do I2, documenta a ronda B01 e deixa a decisão final ao Codex. Entrega também o JSON da etapa 4 de I2 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.

**C · Codex revalida**

> Lê e executa prompts/codex/revalidar/I2.md para o ciclo C001, ronda B01. Confirma cada correção de I2 com provas antes e depois. Não alteres a aplicação. Entrega também o JSON da etapa 5 de I2 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.


## I3 · Entregas, repetição e recuperação

**A · Codex audita**

> Lê e executa prompts/codex/I3.md. Faz a auditoria independente do I3, abre um novo ciclo e entrega as provas e o pedido de correções. Não alteres a aplicação. Entrega também o JSON da etapa 3 de I3 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.

**B · Claude Code corrige**

> Lê e executa prompts/correcoes/I3.md para o ciclo C001. Corrige os problemas demonstrados do I3, documenta a ronda B01 e deixa a decisão final ao Codex. Entrega também o JSON da etapa 4 de I3 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.

**C · Codex revalida**

> Lê e executa prompts/codex/revalidar/I3.md para o ciclo C001, ronda B01. Confirma cada correção de I3 com provas antes e depois. Não alteres a aplicação. Entrega também o JSON da etapa 5 de I3 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.


## I4 · Indicadores e atribuição

**A · Codex audita**

> Lê e executa prompts/codex/I4.md. Faz a auditoria independente do I4, abre um novo ciclo e entrega as provas e o pedido de correções. Não alteres a aplicação. Entrega também o JSON da etapa 3 de I4 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.

**B · Claude Code corrige**

> Lê e executa prompts/correcoes/I4.md para o ciclo C001. Corrige os problemas demonstrados do I4, documenta a ronda B01 e deixa a decisão final ao Codex. Entrega também o JSON da etapa 4 de I4 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.

**C · Codex revalida**

> Lê e executa prompts/codex/revalidar/I4.md para o ciclo C001, ronda B01. Confirma cada correção de I4 com provas antes e depois. Não alteres a aplicação. Entrega também o JSON da etapa 5 de I4 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.


## I5 · IA e aceitação do piloto

**A · Codex audita**

> Lê e executa prompts/codex/I5.md. Faz a auditoria independente do I5, abre um novo ciclo e entrega as provas e o pedido de correções. Não alteres a aplicação. Entrega também o JSON da etapa 3 de I5 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.

**B · Claude Code corrige**

> Lê e executa prompts/correcoes/I5.md para o ciclo C001. Corrige os problemas demonstrados do I5, documenta a ronda B01 e deixa a decisão final ao Codex. Entrega também o JSON da etapa 4 de I5 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.

**C · Codex revalida**

> Lê e executa prompts/codex/revalidar/I5.md para o ciclo C001, ronda B01. Confirma cada correção de I5 com provas antes e depois. Não alteres a aplicação. Entrega também o JSON da etapa 5 de I5 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.


## I6 · Integrações e autorizações

**A · Codex audita**

> Lê e executa prompts/codex/I6.md. Faz a auditoria independente do I6, abre um novo ciclo e entrega as provas e o pedido de correções. Não alteres a aplicação. Entrega também o JSON da etapa 3 de I6 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.

**B · Claude Code corrige**

> Lê e executa prompts/correcoes/I6.md para o ciclo C001. Corrige os problemas demonstrados do I6, documenta a ronda B01 e deixa a decisão final ao Codex. Entrega também o JSON da etapa 4 de I6 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.

**C · Codex revalida**

> Lê e executa prompts/codex/revalidar/I6.md para o ciclo C001, ronda B01. Confirma cada correção de I6 com provas antes e depois. Não alteres a aplicação. Entrega também o JSON da etapa 5 de I6 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.
