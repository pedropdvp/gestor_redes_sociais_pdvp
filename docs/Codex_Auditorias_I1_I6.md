# Codex · revisão independente e validação de correções

**Gestor de Redes Sociais · atualização 3 · 29 de dezembro de 2026**

Usa uma fase de cada vez e abre a mesma pasta do projeto no VS Code. Para preservar a independência, espera pela conclusão do trabalho do Claude antes de iniciar a verificação do Codex. Evita alterações simultâneas à mesma versão. É útil iniciar uma sessão nova para a revisão.

1. **Codex audita.** Envia o pedido A. Lê o resultado em docs/codex/Ix/C001/01_AUDITORIA.md e a lista de problemas em 02_CORRECOES.md. O número do ciclo é atribuído pelo auditor. Se o resultado for aprovado sem problemas, dispensa os pedidos B e C.
2. **Claude Code corrige.** Envia o pedido B para o ciclo real. As alterações propostas ficam documentadas em docs/correcoes/Ix/C001/B01.md. Se faltar apenas uma validação humana ou de fornecedor, reúne a prova sem pedir alterações artificiais ao código.
3. **Codex revalida.** Envia o pedido C com a referência da versão candidata. O auditor cria 03_REVALIDACAO_B01.md dentro do ciclo. Se a entrega for apenas uma prova humana, indica-a explicitamente e identifica a versão observada. Uma ronda nova usa B02, B03 e assim sucessivamente. Uma nova auditoria de âmbito completo abre um novo ciclo.
4. **Tu decides.** Compara a aceitação do incremento e o estado de cada ocorrência. Reabre o que persistir e mantém o identificador original. A aceitação não autoriza qualquer publicação ou alteração externa.

No Dashboard podes usar **Próxima prompt** para gerar os pedidos B e C a partir das ocorrências e das rondas importadas. Revê a versão e copia apenas o pedido aplicável. Os modelos manuais continuam disponíveis.

Nos exemplos abaixo, C001 e B01 identificam a primeira auditoria e a primeira ronda de cada fase. Substitui-os pelos valores reais quando aplicável. As auditorias internas do Claude em prompts/auditoria/ continuam disponíveis. As prompts abaixo atribuem a avaliação independente ao Codex.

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



---

# Codex · Auditoria independente I1 · Identidade, isolamento e vídeos

Audita o incremento I1 entregue pelo Claude Code no «Gestor de Redes Sociais». Trabalha em PT-PT. O objetivo é descobrir e demonstrar defeitos e lacunas de prova. **Não alteres o código da aplicação, os testes oficiais, as dependências, a matriz ou os relatórios do Claude Code.** Nesta passagem não implementes correções nem executes a fase seguinte.

## 1. Estabelece a versão e os resultados esperados

1. Lê as instruções locais aplicáveis, a especificação em `docs/Gestor_Redes_Sociais.md`, os critérios de `prompts/I1.md` e os casos em `qa/casos.json`. Usa os pedidos de implementação apenas como requisitos. Antes de consultar os pareceres do Claude Code, escreve no teu relatório o âmbito, os valores de referência calculados independentemente e os riscos a verificar.
2. Identifica o que está a ser auditado. Se houver Git, recolhe `git status --short`, `git rev-parse --short HEAD`, diferenças preparadas e não preparadas e ficheiros novos relevantes. Identifica a base do incremento por evidência. Não pressuponhas que equivale ao último commit. Se a base for desconhecida, avalia a árvore atual e declara a limitação. Para trabalho local sem commit, regista também uma lista de versões ou resumos dos ficheiros relevantes, excluindo segredos. Confirma a estabilidade desta referência no fim.
3. Reserva um identificador curto de ciclo inédito, por exemplo `C001` se livre. Cria os teus registos técnicos em `docs/codex/I1/<ciclo>/` e evidências sanitizadas em `artifacts/codex/I1/<ciclo>/A/`. Os nomes entre sinais de menor e maior são variáveis. Não uses estes sinais em nomes de ficheiros Windows. Regista no início o ciclo e os caminhos reais. Nunca sobrescrevas ciclos anteriores.
4. Faz a revisão estática dos fluxos, operações de dados, chamadas de servidor e asserções. Distingue implementação completa, simulada, parcial ou ausente. Usa uma cópia local de ensaio para compilação, testes e reproduções adicionais. Não uses reset, checkout, limpeza do projeto, commits ou instalação global. Não alteres o ambiente original para obter um resultado positivo.
5. Se o código estiver ausente, assinala o incremento como «NÃO AVALIÁVEL» e especifica a entrega que falta. Não construas a funcionalidade nem aproves com base em testes de documentos. Se só parte estiver bloqueada, conclui os restantes controlos.

## 2. Plano de prova independente

1. **Arranque.** Verifica o ficheiro de bloqueio e as instruções numa cópia de ensaio. Repete a preparação local e compara a quantidade de marcas, perfis, vídeos e versões. Confirma a URL, a navegação, o fim de sessão e as falhas de configuração. Não confundas ficheiros de especificação com funcionalidades implementadas.
2. **QA-01 e QA-02.** Usa um editor de A, um aprovador independente e uma pessoa exclusiva de B. Confirma a decisão de autorização do servidor e as políticas RLS com os papéis normais. Verifica a recusa da aprovação pelo editor e após expiração de sessão. Confirma também que o membro legítimo de B continua a ver os seus próprios recursos. Compara lista, pesquisa, pré-visualização, miniatura e Storage privado. Testes feitos apenas com uma chave privilegiada não demonstram isolamento.
3. **QA-03.** Em ambiente local usa um valor fictício reconhecível numa falha OAuth. Verifica se o marcador aparece em mensagens, telemetria, HTML ou artefactos partilhados. Não reproduzas valores confidenciais no relatório.
4. **QA-04 a QA-06.** Confere os seis objetos contra o manifesto e FFprobe. Verifica duração de 4 a 9 segundos, miniatura, versão e reprodução com pulso sonoro. Distingue pré-visualização em computador da evidência de telemóvel. Interrompe uma parte intermédia, retoma, compara a integridade e volta a enviar o mesmo vídeo. Confere a contagem persistida de versões completas. Usa cópias temporárias truncadas e ficheiro de texto com extensão de vídeo. Num destino simulado com limite de cinco segundos, bb02 é admissível e bb03 não deve ser enviado para esse destino. O original íntegro permanece utilizável nos restantes.
5. Regista separadamente capacidades editoriais só previstas em I2. No I1 exige a prova da regra de autorização já contratada, sem declarar validada a experiência completa de aprovação. Revê foco, teclado e estado de erro em 360, 768 e 1440 píxeis.

## 3. Mapa obrigatório desta fase

| ID | Prioridade | Método | Verificação |
|---|---|---|---|
| QA-01 | P0 | Automático | Sessão e função |
| QA-02 | P0 | Automático | Duas marcas de teste |
| QA-03 | P0 | Automático | Credenciais fictícias |
| QA-04 | P1 | Misto | Seis MP4 de teste |
| QA-05 | P1 | Automático | Falha de rede |
| QA-06 | P1 | Automático | MP4 inválido |

Para cada ID, consulta os passos internos completos. Inclui resultados separados por variante, com revisão estática, teste automatizado, controlo manual e confirmação externa identificados pelo que efetivamente aconteceu. Regista a regressão indicada separadamente, sem contar o mesmo ID duas vezes.

## 4. Executa a verificação

- Usa apenas dados sintéticos e serviços locais descartáveis, em isolamento entre marcas. Confirma os destinos e lê os scripts antes de os executar. Não uses credenciais de produção, não publiques, não contrates serviços nem alteres contas. Em I6 observa apenas evidência externa já autorizada ou verificações de leitura expressamente autorizadas em sandbox. Nunca automatizes redes sociais para substituir a API.
- Usa as instruções de arranque reais. Se o repositório já tiver os scripts npm previstos, prepara serviços locais e usa a sequência de referência abaixo no PowerShell. Adapta ao gestor instalado. Identifica testes realmente recolhidos e executados. O filtro Playwright cobre só a interface. Um script inexistente, zero testes, um caso omitido ou um sucesso apenas após repetição não demonstram aprovação.

```powershell
npm run lint
npm run typecheck
npm run test:unit
npx supabase test db
npm run test:integration
npm run test:api
npm run build
npx playwright test --list --grep "QA-(0[1-6])"
npx playwright test --grep "QA-(0[1-6])"
```

- Verifica o efeito no sistema onde deve ocorrer. Uma mensagem na interface não prova uma alteração na base, uma chamada feita pelo processo de envio nem uma aceitação remota. Acrescenta pelo menos um controlo negativo ou de fronteira independente por fluxo crítico. Mantém novas experiências na cópia de ensaio, com receita de reprodução e dados mínimos sem segredos.
- Só depois da primeira avaliação, compara com `docs/qa/I1.md`, `docs/auditorias/I1.md` e `docs/PROGRESSO.md` se existirem. Explica discrepâncias, incluindo casos anteriormente dados como aprovados sem prova. A ausência de um relatório anterior não impede testar o produto. Não aceites uma justificação sem a confrontar com os requisitos.

## 5. Conclusões e passagem ao Claude Code

1. Guarda `01_AUDITORIA.md` e `02_CORRECOES.md` na pasta do ciclo. Segue `docs/codex/MODELO.md`. A primeira decisão é uma fotografia datada da versão examinada. Se não houver defeitos, indica-o sem inventar problemas. Identifica também limitações de cobertura e riscos residuais.
2. Atribui a cada ocorrência uma referência persistente como `CX-I1-C001-001`, ajustando o ciclo e o contador. Classifica como defeito demonstrado, desvio comprovado por leitura, falta de evidência ou sugestão. Distingue prioridade de teste e gravidade da ocorrência. Regista requisito, localização precisa, passos mínimos, esperado, observado, impacto, prova, critério verificável de fecho e regressão. Uma hipótese não é um defeito confirmado.
3. Em `02_CORRECOES.md`, ordena primeiro os bloqueantes. Separa o que exige alteração de código, validação por pessoa, acesso externo e melhoria opcional. Para cada correção de código, indica como reproduzir a falha na versão A e o teste que deve passar na B. Não envies ficheiros nem mensagens a terceiros.
4. Aplica as regras de decisão abaixo e devolve uma síntese com os problemas mais importantes primeiro, contagens por estado, referências às provas e caminho do relatório. Indica o pedido seguinte para o Claude Code com o ciclo concreto. Se nada exigir alteração, não peças uma correção artificial. Nunca avances ou publiques automaticamente.

### Regra de decisão

Conta cada ID aplicável uma vez. Mantém as variantes visíveis. Uma falha prevalece sobre bloqueio, seguido de «Por fazer» e «Passou». O estado «Passou» exige todas as provas aplicáveis, incluindo as humanas em casos mistos. Vias comprovadamente inativas e fora do âmbito são justificadas à parte. Um ID obrigatório sem prova não pode ser excluído do denominador.

- **APROVADO** — todos os P0 aplicáveis passaram, os P1 foram avaliados e qualquer exceção P1 tem aceitação explícita, impacto, responsável e prazo. Não há defeito bloqueante, duplicação, perda de dados, quebra de isolamento, ação sem aprovação ou percurso essencial inacessível.
- **CORREÇÕES NECESSÁRIAS** — existe algum desvio confirmado por corrigir que impede aceitação, incluindo uma regressão nova. Lista em separado as provas ainda em falta.
- **VALIDAÇÃO PENDENTE** — faltam evidências, a versão mudou durante o ensaio ou há testes bloqueados ou instáveis sem outro defeito já impeditivo.
- **NÃO AVALIÁVEL** — falta a implementação ou uma referência indispensável para a decisão solicitada. Especifica exatamente o que falta.

A decisão é exclusiva do incremento, da versão e das operações verificadas. A decisão de avançar ou de ativar um serviço pertence ao utilizador.

## Entrega JSON local · I1 · etapa 3 de 5 · Codex

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/codex/I1/, dentro da pasta de provas da execução. Usa tipo I1, etapa 3 (inteiro), agente «Codex» e formato grs.etapa.v1. Indica o novo ciclo atribuído e ronda null. Usa aprovado se a aceitação técnica estiver comprovada, correcoes para desvios a corrigir ou prova_manual se faltar apenas confirmação humana. A versão tem de coincidir com a entrega da etapa 2.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I1.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I1 · comparação entre execuções

Depois da avaliação independente, cruza os resultados com a entrega interna e as ocorrências anteriores. Para novas ocorrências usa CX-I1-C001-001 e seguintes, com o ciclo real. Mantém IDs existentes em novas rondas. Se precisares de correções ou provas humanas identifica os IDs em aberto.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I1.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

---

# Claude Code · Correções de I1 · Identidade, isolamento e vídeos

Trabalha apenas no lote de correções indicado pelo utilizador para I1. O Codex é o auditor. A validação final das correções cabe ao Codex noutra passagem. Não executes o arranque, a auditoria do Claude nem um incremento novo.

1. Abre o ciclo indicado em `docs/codex/I1/<ciclo>/`. Se não for indicado, usa-o apenas se houver um único ciclo aberto inequívoco para esta fase. Lê `01_AUDITORIA.md`, `02_CORRECOES.md` e eventuais revalidações anteriores desse ciclo. Confirma que a versão atual é compatível com a referência auditada, incluindo alterações por guardar. Se houver conflito, identifica-o e prossegue apenas com pontos independentes. Não alteres os documentos nem as provas do Codex.
2. Consulta `prompts/I1.md`, `docs/Gestor_Redes_Sociais.md` e os IDs em `qa/casos.json`. Preserva o código do utilizador. Usa apenas serviços e dados locais de ensaio. Não alteres dados de produção, não publiques, não atives integrações nem faças commit, push ou implantação. Não uses segredos em relatórios.
3. Começa pelos bloqueantes confirmados em âmbito. Reproduz cada problema na versão anterior. Regista o teste que falhou, o estado observado e a causa. Se não conseguires reproduzi-lo, reporta a divergência com provas. Não declares o ponto resolvido. Uma tarefa exclusivamente humana ou de fornecedor continua pendente. Se o lote não contiver correções justificadas, não alteres código.
4. Para cada ID que exija alteração, acrescenta uma regressão efetiva, corrige a causa com a menor alteração coerente, repete o cenário original, um caso negativo e os percursos afetados. Não alteres a matriz, as expectativas ou o âmbito para tornar os resultados favoráveis. Não substituas um serviço essencial por dados fixos. Não ocultes um teste falhado com repetição.
5. Verifica especificamente estes riscos de regressão da fase.

- Alterna entre marcas após a sessão e confirma que uma resposta atrasada da marca anterior não volta a preencher a lista. A marca autorizada continua operacional.
- Interrompe o carregamento numa parte diferente, retoma e reenvia. Compara o objeto original com o resultante e demonstra que existe uma só versão completa naquela marca.
- Repete o limite de cinco segundos e os ficheiros inválidos. Confirma a decisão no servidor, além do aviso visual.

6. Documenta em `docs/correcoes/I1/<ciclo>/B01.md` a primeira entrega. Numa nova ronda conserva as anteriores e incrementa para B02, B03 e assim sucessivamente. Guarda as evidências em `artifacts/correcoes/I1/<ciclo>/B01/`, substituindo B01 pela ronda real. Usa `docs/correcoes/MODELO.md`. Para cada referência do Codex inclui versão A, versão candidata B, ficheiros e símbolos alterados, teste antes/depois, comandos e códigos de saída, regressão, impacto e o que falta confirmar. Para alterações sem commit guarda referências de ficheiros que permitam distinguir as versões, sem segredos.
7. Classifica cada ponto como «Candidato a validação», «Não reproduzido», «Bloqueado» ou «Sem alteração justificada». Não marques um problema como validado pelo Codex. Atualiza só a tua secção datada de `docs/PROGRESSO.md`. Termina com o pedido curto para o Codex ler `prompts/codex/revalidar/I1.md`, indicando o ciclo e a ronda reais. Aguarda a decisão do utilizador.

## Entrega JSON local · I1 · etapa 4 de 5 · Claude Code

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/claude/I1/, dentro da pasta de provas da execução. Usa tipo I1, etapa 4 (inteiro), agente «Claude Code» e formato grs.etapa.v1. Usa o ciclo e a ronda reais da entrega. Usa candidato para a entrega corrigida e testada. Regista a nova versão. Só o Codex pode validar as correções.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I1.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I1 · comparação entre execuções

Compara com a lista do Codex e com a última ronda. Para cada ID indica a alteração e o teste de regressão. Usa corrigido quando o candidato estiver pronto. Mantém persiste, manual ou bloqueado se for esse o caso. Nunca declares um ID CX validado ou refutado.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I1.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

---

# Codex · Revalidação independente de I1 · Identidade, isolamento e vídeos

Confirma se as correções do Claude Code resolvem os problemas registados e se introduziram regressões. Trabalha em PT-PT, sem modificar a aplicação, os testes oficiais, os relatórios anteriores ou o trabalho do Claude. Não executes a fase seguinte.

## 1. Liga a versão auditada à correção

1. Identifica o ciclo e a ronda indicados pelo utilizador. Se não forem indicados, só seleciona um par inequívoco. Não mistures relatórios de ciclos distintos. Lê `docs/codex/I1/<ciclo>/01_AUDITORIA.md`, `02_CORRECOES.md` da mesma pasta, anteriores revalidações desse ciclo e o documento B da ronda em `docs/correcoes/I1/<ciclo>/`. A primeira ronda é B01. Se a entrega vier por outra via, regista o caminho e a referência comprovada. Se não houver auditoria inicial identificável, não certifiques correções retroativamente. Propõe a auditoria inicial em `prompts/codex/I1.md`.
2. Consulta `docs/Gestor_Redes_Sociais.md`, `prompts/I1.md` e `qa/casos.json` como requisitos. Identifica os ficheiros efetivamente alterados, incluindo alterações fora do Git. Compara a versão A com a versão B por referências documentadas, sem presumir que os commits são consecutivos. Confirma que a versão testada é a entregue. Se não houver revisão correspondente, regista o limite da comparação.
3. Mantém a intervenção do auditor limitada ao novo relatório e evidências próprias. Utiliza uma cópia de ensaio local. Não reponhas versões sobre o projeto. Não uses dados de produção, contas reais ou segredos. Sem publicações, alterações remotas, commit, push ou implantação. Se I6 depender de um fornecedor, utiliza apenas prova autorizada ou consulta de leitura explicitamente permitida em sandbox.

## 2. Verifica cada ocorrência, sem confiar no estado declarado pelo autor

- Reconstrói uma linha por ID original, inclusive os omitidos no relatório de correções. Mantém o ID e o critério de fecho. Liga os IDs da matriz, ficheiros, testes e provas. Reabre ocorrências anteriormente fechadas se o defeito reaparecer.
- Reproduz o cenário original em B com entradas, papel, relógio e configuração comparáveis. Se A estiver disponível em cópia segura, confirma que o teste de regressão falha em A e passa em B. Se A não estiver disponível, exige evidência inicial independente e reproduzível. Quando faltar prova do estado anterior, reporta o comportamento atual sem certificar a correção histórica.
- Revisa a alteração real. Confirma que a causa foi tratada em todas as camadas necessárias e que o teste verifica o efeito correto. Verifica alterações de expectativas, filtros, testes desativados, regras de acesso, valores predefinidos, instantâneos, reenvios e simulações que possam esconder a falha.
- Repete o cenário com pelo menos uma variante nova e um controlo que deva continuar a ser recusado. Corre a regressão afetada e os P0 aplicáveis. Reutiliza evidência humana anterior apenas quando corresponder à versão e ao percurso ainda válidos. Confirma que a correção não introduziu efeitos noutras marcas ou contas.

## 3. Verificações próprias da fase

- Alterna entre marcas após a sessão e confirma que uma resposta atrasada da marca anterior não volta a preencher a lista. A marca autorizada continua operacional.
- Interrompe o carregamento numa parte diferente, retoma e reenvia. Compara o objeto original com o resultante e demonstra que existe uma só versão completa naquela marca.
- Repete o limite de cinco segundos e os ficheiros inválidos. Confirma a decisão no servidor, além do aviso visual.

Reavalia QA-01 a QA-06. Exige três P0 e confirma a validação humana separada de QA-04. Se houver alterações no arranque, executa a preparação duas vezes numa instância descartável e exige contagens estáveis.

Adapta estes comandos de PowerShell aos scripts reais, após confirmar serviços e destinos de ensaio. A listagem serve para confrontar a seleção com a execução efetiva. Não uses a quantidade de testes de interface como denominador dos casos QA.

```powershell
npm run lint
npm run typecheck
npm run test:unit
npx supabase test db
npm run test:integration
npm run test:api
npm run build
npx playwright test --list --grep "QA-(0[1-6])"
npx playwright test --grep "QA-(0[1-6])"
```

## 4. Fecho por ID e decisão da fase

1. Classifica cada ocorrência como «Validada», «Parcial», «Persiste», «Reaberta», «Sem prova suficiente» ou «Refutada com evidência». Uma refutação exige prova objetiva da interpretação correta. Distingue-a de uma correção. Para cada nova regressão cria o próximo ID livre do mesmo ciclo e inclui os passos e a prova. Não percas o histórico.
2. Guarda um relatório novo em `docs/codex/I1/<ciclo>/03_REVALIDACAO_B01.md` com a ronda real. Para uma repetição da mesma ronda acrescenta um sufixo inédito. Preserva os originais. Guarda registos técnicos sanitizados em `artifacts/codex/I1/<ciclo>/B01/` numa subpasta única de execução. Usa `docs/codex/MODELO.md`. Se persistirem problemas, cria uma lista datada de pendências para a nova ronda, sem alterar a lista inicial.
3. Apresenta a comparação A/B por ocorrência, evidência de falha anterior, resultado atual, variante, regressão, provas em falta e passos para repetir. Relata quantas ocorrências distintas foram validadas e quantas continuam abertas. Separa este número dos IDs da matriz. Para os controlos não repetidos, indica a evidência válida e a razão da sua reutilização. Se os resultados não forem transferíveis, deixam de contar como aprovados.
4. Emite duas conclusões explícitas. A primeira sobre as correções da ronda e a segunda sobre a aceitação de I1. Fechar uma ocorrência não aprova a fase se subsistirem outros impedimentos. Não publiques, não implementes novas correções e não avances automaticamente.

### Regra de decisão

Conta cada ID aplicável uma vez. Mantém as variantes visíveis. Uma falha prevalece sobre bloqueio, seguido de «Por fazer» e «Passou». O estado «Passou» exige todas as provas aplicáveis, incluindo as humanas em casos mistos. Vias comprovadamente inativas e fora do âmbito são justificadas à parte. Um ID obrigatório sem prova não pode ser excluído do denominador.

- **APROVADO** — todos os P0 aplicáveis passaram, os P1 foram avaliados e qualquer exceção P1 tem aceitação explícita, impacto, responsável e prazo. Não há defeito bloqueante, duplicação, perda de dados, quebra de isolamento, ação sem aprovação ou percurso essencial inacessível.
- **CORREÇÕES NECESSÁRIAS** — existe algum desvio confirmado por corrigir que impede aceitação, incluindo uma regressão nova. Lista em separado as provas ainda em falta.
- **VALIDAÇÃO PENDENTE** — faltam evidências, a versão mudou durante o ensaio ou há testes bloqueados ou instáveis sem outro defeito já impeditivo.
- **NÃO AVALIÁVEL** — falta a implementação ou uma referência indispensável para a decisão solicitada. Especifica exatamente o que falta.

A decisão é exclusiva do incremento, da versão e das operações verificadas. A decisão de avançar ou de ativar um serviço pertence ao utilizador.

## Entrega JSON local · I1 · etapa 5 de 5 · Codex

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/codex/I1/, dentro da pasta de provas da execução. Usa tipo I1, etapa 5 (inteiro), agente «Codex» e formato grs.etapa.v1. Usa o ciclo e a ronda reais da revalidação. Usa aprovado só para aceitação técnica do incremento inteiro. Se persistirem defeitos usa correcoes. Confirma a referência da versão candidata ou, se só faltava prova humana, a da etapa 3.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I1.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I1 · comparação entre execuções

Compara a versão candidata com a auditoria inicial e a revalidação anterior. Confirma cada ID à luz da prova atual. Usa validado ou refutado só com evidência, persiste para falhas repetidas e reaberto para regressões conhecidas. Atribui um novo ID às regressões distintas. Não aproves com problemas pendentes.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I1.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

---

# Codex · Auditoria independente I2 · Planeamento, tempo e aprovação

Audita o incremento I2 entregue pelo Claude Code no «Gestor de Redes Sociais». Trabalha em PT-PT. O objetivo é descobrir e demonstrar defeitos e lacunas de prova. **Não alteres o código da aplicação, os testes oficiais, as dependências, a matriz ou os relatórios do Claude Code.** Nesta passagem não implementes correções nem executes a fase seguinte.

## 1. Estabelece a versão e os resultados esperados

1. Lê as instruções locais aplicáveis, a especificação em `docs/Gestor_Redes_Sociais.md`, os critérios de `prompts/I2.md` e os casos em `qa/casos.json`. Usa os pedidos de implementação apenas como requisitos. Antes de consultar os pareceres do Claude Code, escreve no teu relatório o âmbito, os valores de referência calculados independentemente e os riscos a verificar.
2. Identifica o que está a ser auditado. Se houver Git, recolhe `git status --short`, `git rev-parse --short HEAD`, diferenças preparadas e não preparadas e ficheiros novos relevantes. Identifica a base do incremento por evidência. Não pressuponhas que equivale ao último commit. Se a base for desconhecida, avalia a árvore atual e declara a limitação. Para trabalho local sem commit, regista também uma lista de versões ou resumos dos ficheiros relevantes, excluindo segredos. Confirma a estabilidade desta referência no fim.
3. Reserva um identificador curto de ciclo inédito, por exemplo `C001` se livre. Cria os teus registos técnicos em `docs/codex/I2/<ciclo>/` e evidências sanitizadas em `artifacts/codex/I2/<ciclo>/A/`. Os nomes entre sinais de menor e maior são variáveis. Não uses estes sinais em nomes de ficheiros Windows. Regista no início o ciclo e os caminhos reais. Nunca sobrescrevas ciclos anteriores.
4. Faz a revisão estática dos fluxos, operações de dados, chamadas de servidor e asserções. Distingue implementação completa, simulada, parcial ou ausente. Usa uma cópia local de ensaio para compilação, testes e reproduções adicionais. Não uses reset, checkout, limpeza do projeto, commits ou instalação global. Não alteres o ambiente original para obter um resultado positivo.
5. Se o código estiver ausente, assinala o incremento como «NÃO AVALIÁVEL» e especifica a entrega que falta. Não construas a funcionalidade nem aproves com base em testes de documentos. Se só parte estiver bloqueada, conclui os restantes controlos.

## 2. Plano de prova independente

1. **QA-07.** Deriva o resultado dos CSV antes de abrir o importador. O ficheiro de validação tem duas linhas válidas e erros nas linhas físicas 4 e 5. Compara os registos antes e depois de pré-visualizar, confirmar duas vezes e tentar confirmar uma versão desatualizada. Exige ausência de gravação parcial silenciosa.
2. **QA-08 e QA-09.** Define o relógio de ensaio do navegador, serviço e consumidor em 03/01/2027 às 10h00 UTC. Importa semana.csv, confirma quatro destinos para três vídeos, aprova e tira uma fotografia dos IDs, estados, horários e revisões. Altera só Facebook de 18h30 para 20h00 em 04/01/2027. Compara UI, API e base após recarregar. Exige nova aprovação para Facebook, sem perda das restantes. Reordena por teclado e testa data bloqueada e sequência dependente em duas contas.
3. **QA-10.** Deriva os instantes da base horária Europe/Lisbon. A hora de 01h30 de 28/03/2027 não existe. A de 31/10/2027 corresponde a 00h30Z ou 01h30Z. Testa cada escolha em intenção separada e confirma um único efeito no instante escolhido. Exige validação de uma data passada.
4. **QA-11 a QA-14.** Fecha o contexto do navegador, avança o relógio do processo servidor e conta os efeitos no simulador. Cria tarefas válidas, em pausa, canceladas, sem aprovação e com aprovação obsoleta. Muda hora, conta, ficheiro e texto em variantes separadas. A aplicação deve impedir o envio mesmo se a tarefa já estiver reservada e o envio externo ainda não tiver começado. Verifica a rejeição de uma edição concorrente antiga sem apagar a nova.
5. **QA-32 e QA-33.** Confronta resultados dos três motores e das três larguras com a configuração efetiva. Abre o editor e os estados de erro antes do axe. Recolhe evidência humana para Edge, NVDA, zoom a 200%, ordem de foco e alternativa ao arrastamento. Repete QA-01 a QA-06, incluindo a autorização editorial completa. Se o consumidor for apenas local, declara essa fronteira.

## 3. Mapa obrigatório desta fase

| ID | Prioridade | Método | Verificação |
|---|---|---|---|
| QA-07 | P1 | Automático | CSV UTF-8 |
| QA-08 | P0 | Automático | 3 vídeos e 4 redes |
| QA-09 | P1 | Automático | Ordem e bloqueios |
| QA-10 | P0 | Automático | Europe/Lisbon |
| QA-11 | P0 | Automático | Execução sem navegador |
| QA-12 | P0 | Automático | Cancelar ou pausar |
| QA-13 | P0 | Automático | Alteração após aprovação |
| QA-14 | P0 | Automático | Pedido sem aprovação |
| QA-32 | P1 | Automático | Três motores |
| QA-33 | P1 | Manual | Acessibilidade |

Para cada ID, consulta os passos internos completos. Inclui resultados separados por variante, com revisão estática, teste automatizado, controlo manual e confirmação externa identificados pelo que efetivamente aconteceu. Regista a regressão indicada separadamente, sem contar o mesmo ID duas vezes.

## 4. Executa a verificação

- Usa apenas dados sintéticos e serviços locais descartáveis, em isolamento entre marcas. Confirma os destinos e lê os scripts antes de os executar. Não uses credenciais de produção, não publiques, não contrates serviços nem alteres contas. Em I6 observa apenas evidência externa já autorizada ou verificações de leitura expressamente autorizadas em sandbox. Nunca automatizes redes sociais para substituir a API.
- Usa as instruções de arranque reais. Se o repositório já tiver os scripts npm previstos, prepara serviços locais e usa a sequência de referência abaixo no PowerShell. Adapta ao gestor instalado. Identifica testes realmente recolhidos e executados. O filtro Playwright cobre só a interface. Um script inexistente, zero testes, um caso omitido ou um sucesso apenas após repetição não demonstram aprovação.

```powershell
npm run lint
npm run typecheck
npm run test:unit
npx supabase test db
npm run test:integration
npm run test:api
npm run build
npx playwright test --list --grep "QA-(0[1-9]|1[0-4]|32)"
npx playwright test --grep "QA-(0[1-9]|1[0-4]|32)"
```

- Verifica o efeito no sistema onde deve ocorrer. Uma mensagem na interface não prova uma alteração na base, uma chamada feita pelo processo de envio nem uma aceitação remota. Acrescenta pelo menos um controlo negativo ou de fronteira independente por fluxo crítico. Mantém novas experiências na cópia de ensaio, com receita de reprodução e dados mínimos sem segredos.
- Só depois da primeira avaliação, compara com `docs/qa/I2.md`, `docs/auditorias/I2.md` e `docs/PROGRESSO.md` se existirem. Explica discrepâncias, incluindo casos anteriormente dados como aprovados sem prova. A ausência de um relatório anterior não impede testar o produto. Não aceites uma justificação sem a confrontar com os requisitos.

## 5. Conclusões e passagem ao Claude Code

1. Guarda `01_AUDITORIA.md` e `02_CORRECOES.md` na pasta do ciclo. Segue `docs/codex/MODELO.md`. A primeira decisão é uma fotografia datada da versão examinada. Se não houver defeitos, indica-o sem inventar problemas. Identifica também limitações de cobertura e riscos residuais.
2. Atribui a cada ocorrência uma referência persistente como `CX-I2-C001-001`, ajustando o ciclo e o contador. Classifica como defeito demonstrado, desvio comprovado por leitura, falta de evidência ou sugestão. Distingue prioridade de teste e gravidade da ocorrência. Regista requisito, localização precisa, passos mínimos, esperado, observado, impacto, prova, critério verificável de fecho e regressão. Uma hipótese não é um defeito confirmado.
3. Em `02_CORRECOES.md`, ordena primeiro os bloqueantes. Separa o que exige alteração de código, validação por pessoa, acesso externo e melhoria opcional. Para cada correção de código, indica como reproduzir a falha na versão A e o teste que deve passar na B. Não envies ficheiros nem mensagens a terceiros.
4. Aplica as regras de decisão abaixo e devolve uma síntese com os problemas mais importantes primeiro, contagens por estado, referências às provas e caminho do relatório. Indica o pedido seguinte para o Claude Code com o ciclo concreto. Se nada exigir alteração, não peças uma correção artificial. Nunca avances ou publiques automaticamente.

### Regra de decisão

Conta cada ID aplicável uma vez. Mantém as variantes visíveis. Uma falha prevalece sobre bloqueio, seguido de «Por fazer» e «Passou». O estado «Passou» exige todas as provas aplicáveis, incluindo as humanas em casos mistos. Vias comprovadamente inativas e fora do âmbito são justificadas à parte. Um ID obrigatório sem prova não pode ser excluído do denominador.

- **APROVADO** — todos os P0 aplicáveis passaram, os P1 foram avaliados e qualquer exceção P1 tem aceitação explícita, impacto, responsável e prazo. Não há defeito bloqueante, duplicação, perda de dados, quebra de isolamento, ação sem aprovação ou percurso essencial inacessível.
- **CORREÇÕES NECESSÁRIAS** — existe algum desvio confirmado por corrigir que impede aceitação, incluindo uma regressão nova. Lista em separado as provas ainda em falta.
- **VALIDAÇÃO PENDENTE** — faltam evidências, a versão mudou durante o ensaio ou há testes bloqueados ou instáveis sem outro defeito já impeditivo.
- **NÃO AVALIÁVEL** — falta a implementação ou uma referência indispensável para a decisão solicitada. Especifica exatamente o que falta.

A decisão é exclusiva do incremento, da versão e das operações verificadas. A decisão de avançar ou de ativar um serviço pertence ao utilizador.

## Entrega JSON local · I2 · etapa 3 de 5 · Codex

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/codex/I2/, dentro da pasta de provas da execução. Usa tipo I2, etapa 3 (inteiro), agente «Codex» e formato grs.etapa.v1. Indica o novo ciclo atribuído e ronda null. Usa aprovado se a aceitação técnica estiver comprovada, correcoes para desvios a corrigir ou prova_manual se faltar apenas confirmação humana. A versão tem de coincidir com a entrega da etapa 2.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I2.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I2 · comparação entre execuções

Depois da avaliação independente, cruza os resultados com a entrega interna e as ocorrências anteriores. Para novas ocorrências usa CX-I2-C001-001 e seguintes, com o ciclo real. Mantém IDs existentes em novas rondas. Se precisares de correções ou provas humanas identifica os IDs em aberto.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I2.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

---

# Claude Code · Correções de I2 · Planeamento, tempo e aprovação

Trabalha apenas no lote de correções indicado pelo utilizador para I2. O Codex é o auditor. A validação final das correções cabe ao Codex noutra passagem. Não executes o arranque, a auditoria do Claude nem um incremento novo.

1. Abre o ciclo indicado em `docs/codex/I2/<ciclo>/`. Se não for indicado, usa-o apenas se houver um único ciclo aberto inequívoco para esta fase. Lê `01_AUDITORIA.md`, `02_CORRECOES.md` e eventuais revalidações anteriores desse ciclo. Confirma que a versão atual é compatível com a referência auditada, incluindo alterações por guardar. Se houver conflito, identifica-o e prossegue apenas com pontos independentes. Não alteres os documentos nem as provas do Codex.
2. Consulta `prompts/I2.md`, `docs/Gestor_Redes_Sociais.md` e os IDs em `qa/casos.json`. Preserva o código do utilizador. Usa apenas serviços e dados locais de ensaio. Não alteres dados de produção, não publiques, não atives integrações nem faças commit, push ou implantação. Não uses segredos em relatórios.
3. Começa pelos bloqueantes confirmados em âmbito. Reproduz cada problema na versão anterior. Regista o teste que falhou, o estado observado e a causa. Se não conseguires reproduzi-lo, reporta a divergência com provas. Não declares o ponto resolvido. Uma tarefa exclusivamente humana ou de fornecedor continua pendente. Se o lote não contiver correções justificadas, não alteres código.
4. Para cada ID que exija alteração, acrescenta uma regressão efetiva, corrige a causa com a menor alteração coerente, repete o cenário original, um caso negativo e os percursos afetados. Não alteres a matriz, as expectativas ou o âmbito para tornar os resultados favoráveis. Não substituas um serviço essencial por dados fixos. Não ocultes um teste falhado com repetição.
5. Verifica especificamente estes riscos de regressão da fase.

- Altera agora o Instagram e mantém Facebook inalterado. Repete a tentativa de gravar uma revisão antiga após aprovação noutra sessão.
- Repete os dois instantes do outono e a hora inexistente da primavera, incluindo uma variante com navegador noutro fuso e calendário em Europe/Lisbon.
- Fecha a interface, confirma os efeitos no consumidor e repete os nove pares de interface afetados e o percurso de teclado.

6. Documenta em `docs/correcoes/I2/<ciclo>/B01.md` a primeira entrega. Numa nova ronda conserva as anteriores e incrementa para B02, B03 e assim sucessivamente. Guarda as evidências em `artifacts/correcoes/I2/<ciclo>/B01/`, substituindo B01 pela ronda real. Usa `docs/correcoes/MODELO.md`. Para cada referência do Codex inclui versão A, versão candidata B, ficheiros e símbolos alterados, teste antes/depois, comandos e códigos de saída, regressão, impacto e o que falta confirmar. Para alterações sem commit guarda referências de ficheiros que permitam distinguir as versões, sem segredos.
7. Classifica cada ponto como «Candidato a validação», «Não reproduzido», «Bloqueado» ou «Sem alteração justificada». Não marques um problema como validado pelo Codex. Atualiza só a tua secção datada de `docs/PROGRESSO.md`. Termina com o pedido curto para o Codex ler `prompts/codex/revalidar/I2.md`, indicando o ciclo e a ronda reais. Aguarda a decisão do utilizador.

## Entrega JSON local · I2 · etapa 4 de 5 · Claude Code

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/claude/I2/, dentro da pasta de provas da execução. Usa tipo I2, etapa 4 (inteiro), agente «Claude Code» e formato grs.etapa.v1. Usa o ciclo e a ronda reais da entrega. Usa candidato para a entrega corrigida e testada. Regista a nova versão. Só o Codex pode validar as correções.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I2.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I2 · comparação entre execuções

Compara com a lista do Codex e com a última ronda. Para cada ID indica a alteração e o teste de regressão. Usa corrigido quando o candidato estiver pronto. Mantém persiste, manual ou bloqueado se for esse o caso. Nunca declares um ID CX validado ou refutado.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I2.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

---

# Codex · Revalidação independente de I2 · Planeamento, tempo e aprovação

Confirma se as correções do Claude Code resolvem os problemas registados e se introduziram regressões. Trabalha em PT-PT, sem modificar a aplicação, os testes oficiais, os relatórios anteriores ou o trabalho do Claude. Não executes a fase seguinte.

## 1. Liga a versão auditada à correção

1. Identifica o ciclo e a ronda indicados pelo utilizador. Se não forem indicados, só seleciona um par inequívoco. Não mistures relatórios de ciclos distintos. Lê `docs/codex/I2/<ciclo>/01_AUDITORIA.md`, `02_CORRECOES.md` da mesma pasta, anteriores revalidações desse ciclo e o documento B da ronda em `docs/correcoes/I2/<ciclo>/`. A primeira ronda é B01. Se a entrega vier por outra via, regista o caminho e a referência comprovada. Se não houver auditoria inicial identificável, não certifiques correções retroativamente. Propõe a auditoria inicial em `prompts/codex/I2.md`.
2. Consulta `docs/Gestor_Redes_Sociais.md`, `prompts/I2.md` e `qa/casos.json` como requisitos. Identifica os ficheiros efetivamente alterados, incluindo alterações fora do Git. Compara a versão A com a versão B por referências documentadas, sem presumir que os commits são consecutivos. Confirma que a versão testada é a entregue. Se não houver revisão correspondente, regista o limite da comparação.
3. Mantém a intervenção do auditor limitada ao novo relatório e evidências próprias. Utiliza uma cópia de ensaio local. Não reponhas versões sobre o projeto. Não uses dados de produção, contas reais ou segredos. Sem publicações, alterações remotas, commit, push ou implantação. Se I6 depender de um fornecedor, utiliza apenas prova autorizada ou consulta de leitura explicitamente permitida em sandbox.

## 2. Verifica cada ocorrência, sem confiar no estado declarado pelo autor

- Reconstrói uma linha por ID original, inclusive os omitidos no relatório de correções. Mantém o ID e o critério de fecho. Liga os IDs da matriz, ficheiros, testes e provas. Reabre ocorrências anteriormente fechadas se o defeito reaparecer.
- Reproduz o cenário original em B com entradas, papel, relógio e configuração comparáveis. Se A estiver disponível em cópia segura, confirma que o teste de regressão falha em A e passa em B. Se A não estiver disponível, exige evidência inicial independente e reproduzível. Quando faltar prova do estado anterior, reporta o comportamento atual sem certificar a correção histórica.
- Revisa a alteração real. Confirma que a causa foi tratada em todas as camadas necessárias e que o teste verifica o efeito correto. Verifica alterações de expectativas, filtros, testes desativados, regras de acesso, valores predefinidos, instantâneos, reenvios e simulações que possam esconder a falha.
- Repete o cenário com pelo menos uma variante nova e um controlo que deva continuar a ser recusado. Corre a regressão afetada e os P0 aplicáveis. Reutiliza evidência humana anterior apenas quando corresponder à versão e ao percurso ainda válidos. Confirma que a correção não introduziu efeitos noutras marcas ou contas.

## 3. Verificações próprias da fase

- Altera agora o Instagram e mantém Facebook inalterado. Repete a tentativa de gravar uma revisão antiga após aprovação noutra sessão.
- Repete os dois instantes do outono e a hora inexistente da primavera, incluindo uma variante com navegador noutro fuso e calendário em Europe/Lisbon.
- Fecha a interface, confirma os efeitos no consumidor e repete os nove pares de interface afetados e o percurso de teclado.

Confirma os dez casos principais QA-07 a QA-14, QA-32 e QA-33. Os seis P0 principais e os P0 de I1 afetados exigem prova. Repete QA-01 a QA-06 como regressão e mantém as variantes de leitor de ecrã dependentes de validação humana.

Adapta estes comandos de PowerShell aos scripts reais, após confirmar serviços e destinos de ensaio. A listagem serve para confrontar a seleção com a execução efetiva. Não uses a quantidade de testes de interface como denominador dos casos QA.

```powershell
npm run lint
npm run typecheck
npm run test:unit
npx supabase test db
npm run test:integration
npm run test:api
npm run build
npx playwright test --list --grep "QA-(0[1-9]|1[0-4]|32)"
npx playwright test --grep "QA-(0[1-9]|1[0-4]|32)"
```

## 4. Fecho por ID e decisão da fase

1. Classifica cada ocorrência como «Validada», «Parcial», «Persiste», «Reaberta», «Sem prova suficiente» ou «Refutada com evidência». Uma refutação exige prova objetiva da interpretação correta. Distingue-a de uma correção. Para cada nova regressão cria o próximo ID livre do mesmo ciclo e inclui os passos e a prova. Não percas o histórico.
2. Guarda um relatório novo em `docs/codex/I2/<ciclo>/03_REVALIDACAO_B01.md` com a ronda real. Para uma repetição da mesma ronda acrescenta um sufixo inédito. Preserva os originais. Guarda registos técnicos sanitizados em `artifacts/codex/I2/<ciclo>/B01/` numa subpasta única de execução. Usa `docs/codex/MODELO.md`. Se persistirem problemas, cria uma lista datada de pendências para a nova ronda, sem alterar a lista inicial.
3. Apresenta a comparação A/B por ocorrência, evidência de falha anterior, resultado atual, variante, regressão, provas em falta e passos para repetir. Relata quantas ocorrências distintas foram validadas e quantas continuam abertas. Separa este número dos IDs da matriz. Para os controlos não repetidos, indica a evidência válida e a razão da sua reutilização. Se os resultados não forem transferíveis, deixam de contar como aprovados.
4. Emite duas conclusões explícitas. A primeira sobre as correções da ronda e a segunda sobre a aceitação de I2. Fechar uma ocorrência não aprova a fase se subsistirem outros impedimentos. Não publiques, não implementes novas correções e não avances automaticamente.

### Regra de decisão

Conta cada ID aplicável uma vez. Mantém as variantes visíveis. Uma falha prevalece sobre bloqueio, seguido de «Por fazer» e «Passou». O estado «Passou» exige todas as provas aplicáveis, incluindo as humanas em casos mistos. Vias comprovadamente inativas e fora do âmbito são justificadas à parte. Um ID obrigatório sem prova não pode ser excluído do denominador.

- **APROVADO** — todos os P0 aplicáveis passaram, os P1 foram avaliados e qualquer exceção P1 tem aceitação explícita, impacto, responsável e prazo. Não há defeito bloqueante, duplicação, perda de dados, quebra de isolamento, ação sem aprovação ou percurso essencial inacessível.
- **CORREÇÕES NECESSÁRIAS** — existe algum desvio confirmado por corrigir que impede aceitação, incluindo uma regressão nova. Lista em separado as provas ainda em falta.
- **VALIDAÇÃO PENDENTE** — faltam evidências, a versão mudou durante o ensaio ou há testes bloqueados ou instáveis sem outro defeito já impeditivo.
- **NÃO AVALIÁVEL** — falta a implementação ou uma referência indispensável para a decisão solicitada. Especifica exatamente o que falta.

A decisão é exclusiva do incremento, da versão e das operações verificadas. A decisão de avançar ou de ativar um serviço pertence ao utilizador.

## Entrega JSON local · I2 · etapa 5 de 5 · Codex

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/codex/I2/, dentro da pasta de provas da execução. Usa tipo I2, etapa 5 (inteiro), agente «Codex» e formato grs.etapa.v1. Usa o ciclo e a ronda reais da revalidação. Usa aprovado só para aceitação técnica do incremento inteiro. Se persistirem defeitos usa correcoes. Confirma a referência da versão candidata ou, se só faltava prova humana, a da etapa 3.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I2.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I2 · comparação entre execuções

Compara a versão candidata com a auditoria inicial e a revalidação anterior. Confirma cada ID à luz da prova atual. Usa validado ou refutado só com evidência, persiste para falhas repetidas e reaberto para regressões conhecidas. Atribui um novo ID às regressões distintas. Não aproves com problemas pendentes.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I2.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

---

# Codex · Auditoria independente I3 · Entregas, repetição e recuperação

Audita o incremento I3 entregue pelo Claude Code no «Gestor de Redes Sociais». Trabalha em PT-PT. O objetivo é descobrir e demonstrar defeitos e lacunas de prova. **Não alteres o código da aplicação, os testes oficiais, as dependências, a matriz ou os relatórios do Claude Code.** Nesta passagem não implementes correções nem executes a fase seguinte.

## 1. Estabelece a versão e os resultados esperados

1. Lê as instruções locais aplicáveis, a especificação em `docs/Gestor_Redes_Sociais.md`, os critérios de `prompts/I3.md` e os casos em `qa/casos.json`. Usa os pedidos de implementação apenas como requisitos. Antes de consultar os pareceres do Claude Code, escreve no teu relatório o âmbito, os valores de referência calculados independentemente e os riscos a verificar.
2. Identifica o que está a ser auditado. Se houver Git, recolhe `git status --short`, `git rev-parse --short HEAD`, diferenças preparadas e não preparadas e ficheiros novos relevantes. Identifica a base do incremento por evidência. Não pressuponhas que equivale ao último commit. Se a base for desconhecida, avalia a árvore atual e declara a limitação. Para trabalho local sem commit, regista também uma lista de versões ou resumos dos ficheiros relevantes, excluindo segredos. Confirma a estabilidade desta referência no fim.
3. Reserva um identificador curto de ciclo inédito, por exemplo `C001` se livre. Cria os teus registos técnicos em `docs/codex/I3/<ciclo>/` e evidências sanitizadas em `artifacts/codex/I3/<ciclo>/A/`. Os nomes entre sinais de menor e maior são variáveis. Não uses estes sinais em nomes de ficheiros Windows. Regista no início o ciclo e os caminhos reais. Nunca sobrescrevas ciclos anteriores.
4. Faz a revisão estática dos fluxos, operações de dados, chamadas de servidor e asserções. Distingue implementação completa, simulada, parcial ou ausente. Usa uma cópia local de ensaio para compilação, testes e reproduções adicionais. Não uses reset, checkout, limpeza do projeto, commits ou instalação global. Não alteres o ambiente original para obter um resultado positivo.
5. Se o código estiver ausente, assinala o incremento como «NÃO AVALIÁVEL» e especifica a entrega que falta. Não construas a funcionalidade nem aproves com base em testes de documentos. Se só parte estiver bloqueada, conclui os restantes controlos.

## 2. Plano de prova independente

1. **QA-15 e QA-16.** Conta aceitações num simulador independente do registo da aplicação. Faz dois processos locais disputar uma intenção. Força a perda de resposta depois da aceitação, termina só o processo de ensaio e permite expirar a reserva. Repete com identificador recuperável e sem ele. No primeiro caso exige reconciliação. No segundo exige REVIEW_REQUIRED e zero reenvios enquanto subsistir incerteza. Uma restrição SQL sozinha não prova o efeito externo.
2. **QA-17 e QA-18.** Simula Instagram aceite, Facebook recusado antes de aceitar e LinkedIn pendente. Recupera só Facebook. Testa 429 com prazo de espera e 503 com recusa comprovada. Compara horas e quantidade de tentativas, limite configurado e efeitos nas outras contas. Distingue uma falha antes da aceitação de um corte posterior.
3. **QA-19 e QA-20.** Revoga a credencial fictícia entre o agendamento e o envio. Entrega ao simulador um evento não validado, um evento duplicado e um anterior. Confirma que o estado não regride e que uma alteração legítima de visibilidade posterior não apaga a publicação concluída.
4. **QA-21 a QA-25.** Regista o número de lembretes, transferências e confirmações. Sem acesso de publicação, exige um aviso e zero envios automáticos. Agendamento nativo, passagem da hora, verificação por pessoa, confirmação pela API e visibilidade são estados distintos. Testa o download e texto em iOS e Android sem publicar. Direitos musicais, promoção e identificação de IA exigem revisão humana.
5. **QA-37.** Inventaria cada conta e o respetivo modo. Se só existir piloto assistido, confirma o bloqueio das outras vias com uma pessoa. Não declares integração real aprovada. Repete QA-01 a QA-14 com foco no consumidor definitivo. Anexa as colunas intenção, revisão, chamadas, aceitações, reconciliação, estado e visibilidade.

## 3. Mapa obrigatório desta fase

| ID | Prioridade | Método | Verificação |
|---|---|---|---|
| QA-15 | P0 | Automático | Concorrência |
| QA-16 | P0 | Automático | Resposta perdida |
| QA-17 | P0 | Automático | Falha parcial |
| QA-18 | P1 | Automático | Limite temporário |
| QA-19 | P0 | Automático | Acesso revogado |
| QA-20 | P0 | Automático | Eventos repetidos |
| QA-21 | P0 | Automático | Piloto sem API |
| QA-22 | P0 | Manual | Entrega no telemóvel |
| QA-23 | P0 | Misto | Agendamento nativo |
| QA-24 | P0 | Manual | Serviço da marca |
| QA-25 | P0 | Automático | Sem acesso empresarial |
| QA-37 | P0 | Misto | Conector ativo |

Para cada ID, consulta os passos internos completos. Inclui resultados separados por variante, com revisão estática, teste automatizado, controlo manual e confirmação externa identificados pelo que efetivamente aconteceu. Regista a regressão indicada separadamente, sem contar o mesmo ID duas vezes.

## 4. Executa a verificação

- Usa apenas dados sintéticos e serviços locais descartáveis, em isolamento entre marcas. Confirma os destinos e lê os scripts antes de os executar. Não uses credenciais de produção, não publiques, não contrates serviços nem alteres contas. Em I6 observa apenas evidência externa já autorizada ou verificações de leitura expressamente autorizadas em sandbox. Nunca automatizes redes sociais para substituir a API.
- Usa as instruções de arranque reais. Se o repositório já tiver os scripts npm previstos, prepara serviços locais e usa a sequência de referência abaixo no PowerShell. Adapta ao gestor instalado. Identifica testes realmente recolhidos e executados. O filtro Playwright cobre só a interface. Um script inexistente, zero testes, um caso omitido ou um sucesso apenas após repetição não demonstram aprovação.

```powershell
npm run lint
npm run typecheck
npm run test:unit
npx supabase test db
npm run test:integration
npm run test:api
npm run build
npx playwright test --list --grep "QA-(0[1-9]|1[0-9]|2[0-5]|37)"
npx playwright test --grep "QA-(0[1-9]|1[0-9]|2[0-5]|37)"
```

- Verifica o efeito no sistema onde deve ocorrer. Uma mensagem na interface não prova uma alteração na base, uma chamada feita pelo processo de envio nem uma aceitação remota. Acrescenta pelo menos um controlo negativo ou de fronteira independente por fluxo crítico. Mantém novas experiências na cópia de ensaio, com receita de reprodução e dados mínimos sem segredos.
- Só depois da primeira avaliação, compara com `docs/qa/I3.md`, `docs/auditorias/I3.md` e `docs/PROGRESSO.md` se existirem. Explica discrepâncias, incluindo casos anteriormente dados como aprovados sem prova. A ausência de um relatório anterior não impede testar o produto. Não aceites uma justificação sem a confrontar com os requisitos.

## 5. Conclusões e passagem ao Claude Code

1. Guarda `01_AUDITORIA.md` e `02_CORRECOES.md` na pasta do ciclo. Segue `docs/codex/MODELO.md`. A primeira decisão é uma fotografia datada da versão examinada. Se não houver defeitos, indica-o sem inventar problemas. Identifica também limitações de cobertura e riscos residuais.
2. Atribui a cada ocorrência uma referência persistente como `CX-I3-C001-001`, ajustando o ciclo e o contador. Classifica como defeito demonstrado, desvio comprovado por leitura, falta de evidência ou sugestão. Distingue prioridade de teste e gravidade da ocorrência. Regista requisito, localização precisa, passos mínimos, esperado, observado, impacto, prova, critério verificável de fecho e regressão. Uma hipótese não é um defeito confirmado.
3. Em `02_CORRECOES.md`, ordena primeiro os bloqueantes. Separa o que exige alteração de código, validação por pessoa, acesso externo e melhoria opcional. Para cada correção de código, indica como reproduzir a falha na versão A e o teste que deve passar na B. Não envies ficheiros nem mensagens a terceiros.
4. Aplica as regras de decisão abaixo e devolve uma síntese com os problemas mais importantes primeiro, contagens por estado, referências às provas e caminho do relatório. Indica o pedido seguinte para o Claude Code com o ciclo concreto. Se nada exigir alteração, não peças uma correção artificial. Nunca avances ou publiques automaticamente.

### Regra de decisão

Conta cada ID aplicável uma vez. Mantém as variantes visíveis. Uma falha prevalece sobre bloqueio, seguido de «Por fazer» e «Passou». O estado «Passou» exige todas as provas aplicáveis, incluindo as humanas em casos mistos. Vias comprovadamente inativas e fora do âmbito são justificadas à parte. Um ID obrigatório sem prova não pode ser excluído do denominador.

- **APROVADO** — todos os P0 aplicáveis passaram, os P1 foram avaliados e qualquer exceção P1 tem aceitação explícita, impacto, responsável e prazo. Não há defeito bloqueante, duplicação, perda de dados, quebra de isolamento, ação sem aprovação ou percurso essencial inacessível.
- **CORREÇÕES NECESSÁRIAS** — existe algum desvio confirmado por corrigir que impede aceitação, incluindo uma regressão nova. Lista em separado as provas ainda em falta.
- **VALIDAÇÃO PENDENTE** — faltam evidências, a versão mudou durante o ensaio ou há testes bloqueados ou instáveis sem outro defeito já impeditivo.
- **NÃO AVALIÁVEL** — falta a implementação ou uma referência indispensável para a decisão solicitada. Especifica exatamente o que falta.

A decisão é exclusiva do incremento, da versão e das operações verificadas. A decisão de avançar ou de ativar um serviço pertence ao utilizador.

## Entrega JSON local · I3 · etapa 3 de 5 · Codex

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/codex/I3/, dentro da pasta de provas da execução. Usa tipo I3, etapa 3 (inteiro), agente «Codex» e formato grs.etapa.v1. Indica o novo ciclo atribuído e ronda null. Usa aprovado se a aceitação técnica estiver comprovada, correcoes para desvios a corrigir ou prova_manual se faltar apenas confirmação humana. A versão tem de coincidir com a entrega da etapa 2.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I3.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I3 · comparação entre execuções

Depois da avaliação independente, cruza os resultados com a entrega interna e as ocorrências anteriores. Para novas ocorrências usa CX-I3-C001-001 e seguintes, com o ciclo real. Mantém IDs existentes em novas rondas. Se precisares de correções ou provas humanas identifica os IDs em aberto.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I3.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

---

# Claude Code · Correções de I3 · Entregas, repetição e recuperação

Trabalha apenas no lote de correções indicado pelo utilizador para I3. O Codex é o auditor. A validação final das correções cabe ao Codex noutra passagem. Não executes o arranque, a auditoria do Claude nem um incremento novo.

1. Abre o ciclo indicado em `docs/codex/I3/<ciclo>/`. Se não for indicado, usa-o apenas se houver um único ciclo aberto inequívoco para esta fase. Lê `01_AUDITORIA.md`, `02_CORRECOES.md` e eventuais revalidações anteriores desse ciclo. Confirma que a versão atual é compatível com a referência auditada, incluindo alterações por guardar. Se houver conflito, identifica-o e prossegue apenas com pontos independentes. Não alteres os documentos nem as provas do Codex.
2. Consulta `prompts/I3.md`, `docs/Gestor_Redes_Sociais.md` e os IDs em `qa/casos.json`. Preserva o código do utilizador. Usa apenas serviços e dados locais de ensaio. Não alteres dados de produção, não publiques, não atives integrações nem faças commit, push ou implantação. Não uses segredos em relatórios.
3. Começa pelos bloqueantes confirmados em âmbito. Reproduz cada problema na versão anterior. Regista o teste que falhou, o estado observado e a causa. Se não conseguires reproduzi-lo, reporta a divergência com provas. Não declares o ponto resolvido. Uma tarefa exclusivamente humana ou de fornecedor continua pendente. Se o lote não contiver correções justificadas, não alteres código.
4. Para cada ID que exija alteração, acrescenta uma regressão efetiva, corrige a causa com a menor alteração coerente, repete o cenário original, um caso negativo e os percursos afetados. Não alteres a matriz, as expectativas ou o âmbito para tornar os resultados favoráveis. Não substituas um serviço essencial por dados fixos. Não ocultes um teste falhado com repetição.
5. Verifica especificamente estes riscos de regressão da fase.

- Faz expirar a reserva noutro momento, entrega uma resposta tardia ao processo antigo e demonstra que o novo estado não é substituído. Conta aceitações fora da aplicação.
- Força a recusa transitória comprovada num destino e a aceitação incerta noutro. Só o primeiro pode voltar a tentar automaticamente.
- Verifica que a deduplicação não impede reutilizar o mesmo vídeo noutra publicação legítima. Confirma que o agendamento nativo não desencadeia um segundo envio.

6. Documenta em `docs/correcoes/I3/<ciclo>/B01.md` a primeira entrega. Numa nova ronda conserva as anteriores e incrementa para B02, B03 e assim sucessivamente. Guarda as evidências em `artifacts/correcoes/I3/<ciclo>/B01/`, substituindo B01 pela ronda real. Usa `docs/correcoes/MODELO.md`. Para cada referência do Codex inclui versão A, versão candidata B, ficheiros e símbolos alterados, teste antes/depois, comandos e códigos de saída, regressão, impacto e o que falta confirmar. Para alterações sem commit guarda referências de ficheiros que permitam distinguir as versões, sem segredos.
7. Classifica cada ponto como «Candidato a validação», «Não reproduzido», «Bloqueado» ou «Sem alteração justificada». Não marques um problema como validado pelo Codex. Atualiza só a tua secção datada de `docs/PROGRESSO.md`. Termina com o pedido curto para o Codex ler `prompts/codex/revalidar/I3.md`, indicando o ciclo e a ronda reais. Aguarda a decisão do utilizador.

## Entrega JSON local · I3 · etapa 4 de 5 · Claude Code

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/claude/I3/, dentro da pasta de provas da execução. Usa tipo I3, etapa 4 (inteiro), agente «Claude Code» e formato grs.etapa.v1. Usa o ciclo e a ronda reais da entrega. Usa candidato para a entrega corrigida e testada. Regista a nova versão. Só o Codex pode validar as correções.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I3.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I3 · comparação entre execuções

Compara com a lista do Codex e com a última ronda. Para cada ID indica a alteração e o teste de regressão. Usa corrigido quando o candidato estiver pronto. Mantém persiste, manual ou bloqueado se for esse o caso. Nunca declares um ID CX validado ou refutado.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I3.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

---

# Codex · Revalidação independente de I3 · Entregas, repetição e recuperação

Confirma se as correções do Claude Code resolvem os problemas registados e se introduziram regressões. Trabalha em PT-PT, sem modificar a aplicação, os testes oficiais, os relatórios anteriores ou o trabalho do Claude. Não executes a fase seguinte.

## 1. Liga a versão auditada à correção

1. Identifica o ciclo e a ronda indicados pelo utilizador. Se não forem indicados, só seleciona um par inequívoco. Não mistures relatórios de ciclos distintos. Lê `docs/codex/I3/<ciclo>/01_AUDITORIA.md`, `02_CORRECOES.md` da mesma pasta, anteriores revalidações desse ciclo e o documento B da ronda em `docs/correcoes/I3/<ciclo>/`. A primeira ronda é B01. Se a entrega vier por outra via, regista o caminho e a referência comprovada. Se não houver auditoria inicial identificável, não certifiques correções retroativamente. Propõe a auditoria inicial em `prompts/codex/I3.md`.
2. Consulta `docs/Gestor_Redes_Sociais.md`, `prompts/I3.md` e `qa/casos.json` como requisitos. Identifica os ficheiros efetivamente alterados, incluindo alterações fora do Git. Compara a versão A com a versão B por referências documentadas, sem presumir que os commits são consecutivos. Confirma que a versão testada é a entregue. Se não houver revisão correspondente, regista o limite da comparação.
3. Mantém a intervenção do auditor limitada ao novo relatório e evidências próprias. Utiliza uma cópia de ensaio local. Não reponhas versões sobre o projeto. Não uses dados de produção, contas reais ou segredos. Sem publicações, alterações remotas, commit, push ou implantação. Se I6 depender de um fornecedor, utiliza apenas prova autorizada ou consulta de leitura explicitamente permitida em sandbox.

## 2. Verifica cada ocorrência, sem confiar no estado declarado pelo autor

- Reconstrói uma linha por ID original, inclusive os omitidos no relatório de correções. Mantém o ID e o critério de fecho. Liga os IDs da matriz, ficheiros, testes e provas. Reabre ocorrências anteriormente fechadas se o defeito reaparecer.
- Reproduz o cenário original em B com entradas, papel, relógio e configuração comparáveis. Se A estiver disponível em cópia segura, confirma que o teste de regressão falha em A e passa em B. Se A não estiver disponível, exige evidência inicial independente e reproduzível. Quando faltar prova do estado anterior, reporta o comportamento atual sem certificar a correção histórica.
- Revisa a alteração real. Confirma que a causa foi tratada em todas as camadas necessárias e que o teste verifica o efeito correto. Verifica alterações de expectativas, filtros, testes desativados, regras de acesso, valores predefinidos, instantâneos, reenvios e simulações que possam esconder a falha.
- Repete o cenário com pelo menos uma variante nova e um controlo que deva continuar a ser recusado. Corre a regressão afetada e os P0 aplicáveis. Reutiliza evidência humana anterior apenas quando corresponder à versão e ao percurso ainda válidos. Confirma que a correção não introduziu efeitos noutras marcas ou contas.

## 3. Verificações próprias da fase

- Faz expirar a reserva noutro momento, entrega uma resposta tardia ao processo antigo e demonstra que o novo estado não é substituído. Conta aceitações fora da aplicação.
- Força a recusa transitória comprovada num destino e a aceitação incerta noutro. Só o primeiro pode voltar a tentar automaticamente.
- Verifica que a deduplicação não impede reutilizar o mesmo vídeo noutra publicação legítima. Confirma que o agendamento nativo não desencadeia um segundo envio.

Reavalia QA-15 a QA-25 e QA-37, mais a regressão de QA-01 a QA-14. Separa comprovação de UI, processo, base, simulador e revisão humana. Nenhum caso crítico de concorrência fecha com base num teste de navegador isolado.

Adapta estes comandos de PowerShell aos scripts reais, após confirmar serviços e destinos de ensaio. A listagem serve para confrontar a seleção com a execução efetiva. Não uses a quantidade de testes de interface como denominador dos casos QA.

```powershell
npm run lint
npm run typecheck
npm run test:unit
npx supabase test db
npm run test:integration
npm run test:api
npm run build
npx playwright test --list --grep "QA-(0[1-9]|1[0-9]|2[0-5]|37)"
npx playwright test --grep "QA-(0[1-9]|1[0-9]|2[0-5]|37)"
```

## 4. Fecho por ID e decisão da fase

1. Classifica cada ocorrência como «Validada», «Parcial», «Persiste», «Reaberta», «Sem prova suficiente» ou «Refutada com evidência». Uma refutação exige prova objetiva da interpretação correta. Distingue-a de uma correção. Para cada nova regressão cria o próximo ID livre do mesmo ciclo e inclui os passos e a prova. Não percas o histórico.
2. Guarda um relatório novo em `docs/codex/I3/<ciclo>/03_REVALIDACAO_B01.md` com a ronda real. Para uma repetição da mesma ronda acrescenta um sufixo inédito. Preserva os originais. Guarda registos técnicos sanitizados em `artifacts/codex/I3/<ciclo>/B01/` numa subpasta única de execução. Usa `docs/codex/MODELO.md`. Se persistirem problemas, cria uma lista datada de pendências para a nova ronda, sem alterar a lista inicial.
3. Apresenta a comparação A/B por ocorrência, evidência de falha anterior, resultado atual, variante, regressão, provas em falta e passos para repetir. Relata quantas ocorrências distintas foram validadas e quantas continuam abertas. Separa este número dos IDs da matriz. Para os controlos não repetidos, indica a evidência válida e a razão da sua reutilização. Se os resultados não forem transferíveis, deixam de contar como aprovados.
4. Emite duas conclusões explícitas. A primeira sobre as correções da ronda e a segunda sobre a aceitação de I3. Fechar uma ocorrência não aprova a fase se subsistirem outros impedimentos. Não publiques, não implementes novas correções e não avances automaticamente.

### Regra de decisão

Conta cada ID aplicável uma vez. Mantém as variantes visíveis. Uma falha prevalece sobre bloqueio, seguido de «Por fazer» e «Passou». O estado «Passou» exige todas as provas aplicáveis, incluindo as humanas em casos mistos. Vias comprovadamente inativas e fora do âmbito são justificadas à parte. Um ID obrigatório sem prova não pode ser excluído do denominador.

- **APROVADO** — todos os P0 aplicáveis passaram, os P1 foram avaliados e qualquer exceção P1 tem aceitação explícita, impacto, responsável e prazo. Não há defeito bloqueante, duplicação, perda de dados, quebra de isolamento, ação sem aprovação ou percurso essencial inacessível.
- **CORREÇÕES NECESSÁRIAS** — existe algum desvio confirmado por corrigir que impede aceitação, incluindo uma regressão nova. Lista em separado as provas ainda em falta.
- **VALIDAÇÃO PENDENTE** — faltam evidências, a versão mudou durante o ensaio ou há testes bloqueados ou instáveis sem outro defeito já impeditivo.
- **NÃO AVALIÁVEL** — falta a implementação ou uma referência indispensável para a decisão solicitada. Especifica exatamente o que falta.

A decisão é exclusiva do incremento, da versão e das operações verificadas. A decisão de avançar ou de ativar um serviço pertence ao utilizador.

## Entrega JSON local · I3 · etapa 5 de 5 · Codex

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/codex/I3/, dentro da pasta de provas da execução. Usa tipo I3, etapa 5 (inteiro), agente «Codex» e formato grs.etapa.v1. Usa o ciclo e a ronda reais da revalidação. Usa aprovado só para aceitação técnica do incremento inteiro. Se persistirem defeitos usa correcoes. Confirma a referência da versão candidata ou, se só faltava prova humana, a da etapa 3.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I3.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I3 · comparação entre execuções

Compara a versão candidata com a auditoria inicial e a revalidação anterior. Confirma cada ID à luz da prova atual. Usa validado ou refutado só com evidência, persiste para falhas repetidas e reaberto para regressões conhecidas. Atribui um novo ID às regressões distintas. Não aproves com problemas pendentes.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I3.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

---

# Codex · Auditoria independente I4 · Indicadores e atribuição

Audita o incremento I4 entregue pelo Claude Code no «Gestor de Redes Sociais». Trabalha em PT-PT. O objetivo é descobrir e demonstrar defeitos e lacunas de prova. **Não alteres o código da aplicação, os testes oficiais, as dependências, a matriz ou os relatórios do Claude Code.** Nesta passagem não implementes correções nem executes a fase seguinte.

## 1. Estabelece a versão e os resultados esperados

1. Lê as instruções locais aplicáveis, a especificação em `docs/Gestor_Redes_Sociais.md`, os critérios de `prompts/I4.md` e os casos em `qa/casos.json`. Usa os pedidos de implementação apenas como requisitos. Antes de consultar os pareceres do Claude Code, escreve no teu relatório o âmbito, os valores de referência calculados independentemente e os riscos a verificar.
2. Identifica o que está a ser auditado. Se houver Git, recolhe `git status --short`, `git rev-parse --short HEAD`, diferenças preparadas e não preparadas e ficheiros novos relevantes. Identifica a base do incremento por evidência. Não pressuponhas que equivale ao último commit. Se a base for desconhecida, avalia a árvore atual e declara a limitação. Para trabalho local sem commit, regista também uma lista de versões ou resumos dos ficheiros relevantes, excluindo segredos. Confirma a estabilidade desta referência no fim.
3. Reserva um identificador curto de ciclo inédito, por exemplo `C001` se livre. Cria os teus registos técnicos em `docs/codex/I4/<ciclo>/` e evidências sanitizadas em `artifacts/codex/I4/<ciclo>/A/`. Os nomes entre sinais de menor e maior são variáveis. Não uses estes sinais em nomes de ficheiros Windows. Regista no início o ciclo e os caminhos reais. Nunca sobrescrevas ciclos anteriores.
4. Faz a revisão estática dos fluxos, operações de dados, chamadas de servidor e asserções. Distingue implementação completa, simulada, parcial ou ausente. Usa uma cópia local de ensaio para compilação, testes e reproduções adicionais. Não uses reset, checkout, limpeza do projeto, commits ou instalação global. Não alteres o ambiente original para obter um resultado positivo.
5. Se o código estiver ausente, assinala o incremento como «NÃO AVALIÁVEL» e especifica a entrega que falta. Não construas a funcionalidade nem aproves com base em testes de documentos. Se só parte estiver bloqueada, conclui os restantes controlos.

## 2. Plano de prova independente

1. **QA-26.** Lê o CSV de métricas e calcula os valores num programa ou folha temporária independente, sem importar a função do produto. Para pub01 espera CTR 0,8% e 0,15 qualificados por mil. Para pub02 espera 1,5% e 0,9. Juntas devem dar 310/30 000 × 100 ≈ 1,0333%, e não a média simples de 1,15%. pub03 tem denominador zero. pub04 não tem impressões. Em ambas o CTR é N/D. Preserva as diferenças entre os dados de origem.
2. Reimporta o lote, corrige uma observação acumulada e verifica se o histórico se mantém com quatro referências e sem dupla contagem. Confirma janelas 24 h, 72 h, 7 d e 28 d a partir da publicação efetiva. Distingue orgânico e pago. O vídeo líder em cliques não tem de liderar em pedidos.
3. **QA-27.** Simula clique WhatsApp isolado, formulário duplicado, duas origens, pedido, qualificação e adjudicação tardia. Com a regra inicial de 168 h UTC, verifica o limite inclusivo, um segundo mais antigo e um clique posterior ao pedido. A primeira origem deve ser preservada e a última elegível deve prevalecer. Sem prova, exige origem desconhecida. Verifica que as ligações não contêm contactos pessoais.
4. Calcula 300 € de marketing, seis contactos e margem pré-marketing de 900 €. Espera custo por contacto de 50 € e ROI de 200%. Retira a margem e exige N/D. Reconcilia custos partilhados e verifica a diferença entre faturação, margem, cliente e obra.
5. **QA-28.** Compara a base, API, interface, PDF e CSV com a mesma conta, fuso, moeda e janela. Identifica divergências por métrica e fonte. Exige uma pessoa para confirmar o relatório nativo autorizado. Sem ele, identifica que só houve prova com dados de ensaio. Repete QA-01 a QA-25, em especial separação de marcas, perfil sem acesso a valores comerciais e origem do instante de publicação.

## 3. Mapa obrigatório desta fase

| ID | Prioridade | Método | Verificação |
|---|---|---|---|
| QA-26 | P1 | Automático | Taxas de referência |
| QA-27 | P0 | Automático | Atribuição e duplicados |
| QA-28 | P1 | Misto | Reconciliação |

Para cada ID, consulta os passos internos completos. Inclui resultados separados por variante, com revisão estática, teste automatizado, controlo manual e confirmação externa identificados pelo que efetivamente aconteceu. Regista a regressão indicada separadamente, sem contar o mesmo ID duas vezes.

## 4. Executa a verificação

- Usa apenas dados sintéticos e serviços locais descartáveis, em isolamento entre marcas. Confirma os destinos e lê os scripts antes de os executar. Não uses credenciais de produção, não publiques, não contrates serviços nem alteres contas. Em I6 observa apenas evidência externa já autorizada ou verificações de leitura expressamente autorizadas em sandbox. Nunca automatizes redes sociais para substituir a API.
- Usa as instruções de arranque reais. Se o repositório já tiver os scripts npm previstos, prepara serviços locais e usa a sequência de referência abaixo no PowerShell. Adapta ao gestor instalado. Identifica testes realmente recolhidos e executados. O filtro Playwright cobre só a interface. Um script inexistente, zero testes, um caso omitido ou um sucesso apenas após repetição não demonstram aprovação.

```powershell
npm run lint
npm run typecheck
npm run test:unit
npx supabase test db
npm run test:integration
npm run test:api
npm run build
npx playwright test --list --grep "QA-(0[1-9]|1[0-9]|2[0-8])"
npx playwright test --grep "QA-(0[1-9]|1[0-9]|2[0-8])"
```

- Verifica o efeito no sistema onde deve ocorrer. Uma mensagem na interface não prova uma alteração na base, uma chamada feita pelo processo de envio nem uma aceitação remota. Acrescenta pelo menos um controlo negativo ou de fronteira independente por fluxo crítico. Mantém novas experiências na cópia de ensaio, com receita de reprodução e dados mínimos sem segredos.
- Só depois da primeira avaliação, compara com `docs/qa/I4.md`, `docs/auditorias/I4.md` e `docs/PROGRESSO.md` se existirem. Explica discrepâncias, incluindo casos anteriormente dados como aprovados sem prova. A ausência de um relatório anterior não impede testar o produto. Não aceites uma justificação sem a confrontar com os requisitos.

## 5. Conclusões e passagem ao Claude Code

1. Guarda `01_AUDITORIA.md` e `02_CORRECOES.md` na pasta do ciclo. Segue `docs/codex/MODELO.md`. A primeira decisão é uma fotografia datada da versão examinada. Se não houver defeitos, indica-o sem inventar problemas. Identifica também limitações de cobertura e riscos residuais.
2. Atribui a cada ocorrência uma referência persistente como `CX-I4-C001-001`, ajustando o ciclo e o contador. Classifica como defeito demonstrado, desvio comprovado por leitura, falta de evidência ou sugestão. Distingue prioridade de teste e gravidade da ocorrência. Regista requisito, localização precisa, passos mínimos, esperado, observado, impacto, prova, critério verificável de fecho e regressão. Uma hipótese não é um defeito confirmado.
3. Em `02_CORRECOES.md`, ordena primeiro os bloqueantes. Separa o que exige alteração de código, validação por pessoa, acesso externo e melhoria opcional. Para cada correção de código, indica como reproduzir a falha na versão A e o teste que deve passar na B. Não envies ficheiros nem mensagens a terceiros.
4. Aplica as regras de decisão abaixo e devolve uma síntese com os problemas mais importantes primeiro, contagens por estado, referências às provas e caminho do relatório. Indica o pedido seguinte para o Claude Code com o ciclo concreto. Se nada exigir alteração, não peças uma correção artificial. Nunca avances ou publiques automaticamente.

### Regra de decisão

Conta cada ID aplicável uma vez. Mantém as variantes visíveis. Uma falha prevalece sobre bloqueio, seguido de «Por fazer» e «Passou». O estado «Passou» exige todas as provas aplicáveis, incluindo as humanas em casos mistos. Vias comprovadamente inativas e fora do âmbito são justificadas à parte. Um ID obrigatório sem prova não pode ser excluído do denominador.

- **APROVADO** — todos os P0 aplicáveis passaram, os P1 foram avaliados e qualquer exceção P1 tem aceitação explícita, impacto, responsável e prazo. Não há defeito bloqueante, duplicação, perda de dados, quebra de isolamento, ação sem aprovação ou percurso essencial inacessível.
- **CORREÇÕES NECESSÁRIAS** — existe algum desvio confirmado por corrigir que impede aceitação, incluindo uma regressão nova. Lista em separado as provas ainda em falta.
- **VALIDAÇÃO PENDENTE** — faltam evidências, a versão mudou durante o ensaio ou há testes bloqueados ou instáveis sem outro defeito já impeditivo.
- **NÃO AVALIÁVEL** — falta a implementação ou uma referência indispensável para a decisão solicitada. Especifica exatamente o que falta.

A decisão é exclusiva do incremento, da versão e das operações verificadas. A decisão de avançar ou de ativar um serviço pertence ao utilizador.

## Entrega JSON local · I4 · etapa 3 de 5 · Codex

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/codex/I4/, dentro da pasta de provas da execução. Usa tipo I4, etapa 3 (inteiro), agente «Codex» e formato grs.etapa.v1. Indica o novo ciclo atribuído e ronda null. Usa aprovado se a aceitação técnica estiver comprovada, correcoes para desvios a corrigir ou prova_manual se faltar apenas confirmação humana. A versão tem de coincidir com a entrega da etapa 2.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I4.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I4 · comparação entre execuções

Depois da avaliação independente, cruza os resultados com a entrega interna e as ocorrências anteriores. Para novas ocorrências usa CX-I4-C001-001 e seguintes, com o ciclo real. Mantém IDs existentes em novas rondas. Se precisares de correções ou provas humanas identifica os IDs em aberto.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I4.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

---

# Claude Code · Correções de I4 · Indicadores e atribuição

Trabalha apenas no lote de correções indicado pelo utilizador para I4. O Codex é o auditor. A validação final das correções cabe ao Codex noutra passagem. Não executes o arranque, a auditoria do Claude nem um incremento novo.

1. Abre o ciclo indicado em `docs/codex/I4/<ciclo>/`. Se não for indicado, usa-o apenas se houver um único ciclo aberto inequívoco para esta fase. Lê `01_AUDITORIA.md`, `02_CORRECOES.md` e eventuais revalidações anteriores desse ciclo. Confirma que a versão atual é compatível com a referência auditada, incluindo alterações por guardar. Se houver conflito, identifica-o e prossegue apenas com pontos independentes. Não alteres os documentos nem as provas do Codex.
2. Consulta `prompts/I4.md`, `docs/Gestor_Redes_Sociais.md` e os IDs em `qa/casos.json`. Preserva o código do utilizador. Usa apenas serviços e dados locais de ensaio. Não alteres dados de produção, não publiques, não atives integrações nem faças commit, push ou implantação. Não uses segredos em relatórios.
3. Começa pelos bloqueantes confirmados em âmbito. Reproduz cada problema na versão anterior. Regista o teste que falhou, o estado observado e a causa. Se não conseguires reproduzi-lo, reporta a divergência com provas. Não declares o ponto resolvido. Uma tarefa exclusivamente humana ou de fornecedor continua pendente. Se o lote não contiver correções justificadas, não alteres código.
4. Para cada ID que exija alteração, acrescenta uma regressão efetiva, corrige a causa com a menor alteração coerente, repete o cenário original, um caso negativo e os percursos afetados. Não alteres a matriz, as expectativas ou o âmbito para tornar os resultados favoráveis. Não substituas um serviço essencial por dados fixos. Não ocultes um teste falhado com repetição.
5. Verifica especificamente estes riscos de regressão da fase.

- Acrescenta uma amostra independente com 1 clique em 10 impressões e 9 em 990. A taxa agregada é 1%. Inverte a ordem das linhas. Não deve mudar.
- Repete a importação de acumulados, filtra por origem e verifica a mesma oportunidade em API, exportação e página. Confirma que zero cliques com impressões positivas apresenta 0% em vez de N/D.
- Repete a fronteira temporal e o caso de custos partilhados. Confirma que o utilizador sem competência comercial não recebe o valor em exportações.

6. Documenta em `docs/correcoes/I4/<ciclo>/B01.md` a primeira entrega. Numa nova ronda conserva as anteriores e incrementa para B02, B03 e assim sucessivamente. Guarda as evidências em `artifacts/correcoes/I4/<ciclo>/B01/`, substituindo B01 pela ronda real. Usa `docs/correcoes/MODELO.md`. Para cada referência do Codex inclui versão A, versão candidata B, ficheiros e símbolos alterados, teste antes/depois, comandos e códigos de saída, regressão, impacto e o que falta confirmar. Para alterações sem commit guarda referências de ficheiros que permitam distinguir as versões, sem segredos.
7. Classifica cada ponto como «Candidato a validação», «Não reproduzido», «Bloqueado» ou «Sem alteração justificada». Não marques um problema como validado pelo Codex. Atualiza só a tua secção datada de `docs/PROGRESSO.md`. Termina com o pedido curto para o Codex ler `prompts/codex/revalidar/I4.md`, indicando o ciclo e a ronda reais. Aguarda a decisão do utilizador.

## Entrega JSON local · I4 · etapa 4 de 5 · Claude Code

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/claude/I4/, dentro da pasta de provas da execução. Usa tipo I4, etapa 4 (inteiro), agente «Claude Code» e formato grs.etapa.v1. Usa o ciclo e a ronda reais da entrega. Usa candidato para a entrega corrigida e testada. Regista a nova versão. Só o Codex pode validar as correções.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I4.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I4 · comparação entre execuções

Compara com a lista do Codex e com a última ronda. Para cada ID indica a alteração e o teste de regressão. Usa corrigido quando o candidato estiver pronto. Mantém persiste, manual ou bloqueado se for esse o caso. Nunca declares um ID CX validado ou refutado.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I4.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

---

# Codex · Revalidação independente de I4 · Indicadores e atribuição

Confirma se as correções do Claude Code resolvem os problemas registados e se introduziram regressões. Trabalha em PT-PT, sem modificar a aplicação, os testes oficiais, os relatórios anteriores ou o trabalho do Claude. Não executes a fase seguinte.

## 1. Liga a versão auditada à correção

1. Identifica o ciclo e a ronda indicados pelo utilizador. Se não forem indicados, só seleciona um par inequívoco. Não mistures relatórios de ciclos distintos. Lê `docs/codex/I4/<ciclo>/01_AUDITORIA.md`, `02_CORRECOES.md` da mesma pasta, anteriores revalidações desse ciclo e o documento B da ronda em `docs/correcoes/I4/<ciclo>/`. A primeira ronda é B01. Se a entrega vier por outra via, regista o caminho e a referência comprovada. Se não houver auditoria inicial identificável, não certifiques correções retroativamente. Propõe a auditoria inicial em `prompts/codex/I4.md`.
2. Consulta `docs/Gestor_Redes_Sociais.md`, `prompts/I4.md` e `qa/casos.json` como requisitos. Identifica os ficheiros efetivamente alterados, incluindo alterações fora do Git. Compara a versão A com a versão B por referências documentadas, sem presumir que os commits são consecutivos. Confirma que a versão testada é a entregue. Se não houver revisão correspondente, regista o limite da comparação.
3. Mantém a intervenção do auditor limitada ao novo relatório e evidências próprias. Utiliza uma cópia de ensaio local. Não reponhas versões sobre o projeto. Não uses dados de produção, contas reais ou segredos. Sem publicações, alterações remotas, commit, push ou implantação. Se I6 depender de um fornecedor, utiliza apenas prova autorizada ou consulta de leitura explicitamente permitida em sandbox.

## 2. Verifica cada ocorrência, sem confiar no estado declarado pelo autor

- Reconstrói uma linha por ID original, inclusive os omitidos no relatório de correções. Mantém o ID e o critério de fecho. Liga os IDs da matriz, ficheiros, testes e provas. Reabre ocorrências anteriormente fechadas se o defeito reaparecer.
- Reproduz o cenário original em B com entradas, papel, relógio e configuração comparáveis. Se A estiver disponível em cópia segura, confirma que o teste de regressão falha em A e passa em B. Se A não estiver disponível, exige evidência inicial independente e reproduzível. Quando faltar prova do estado anterior, reporta o comportamento atual sem certificar a correção histórica.
- Revisa a alteração real. Confirma que a causa foi tratada em todas as camadas necessárias e que o teste verifica o efeito correto. Verifica alterações de expectativas, filtros, testes desativados, regras de acesso, valores predefinidos, instantâneos, reenvios e simulações que possam esconder a falha.
- Repete o cenário com pelo menos uma variante nova e um controlo que deva continuar a ser recusado. Corre a regressão afetada e os P0 aplicáveis. Reutiliza evidência humana anterior apenas quando corresponder à versão e ao percurso ainda válidos. Confirma que a correção não introduziu efeitos noutras marcas ou contas.

## 3. Verificações próprias da fase

- Acrescenta uma amostra independente com 1 clique em 10 impressões e 9 em 990. A taxa agregada é 1%. Inverte a ordem das linhas. Não deve mudar.
- Repete a importação de acumulados, filtra por origem e verifica a mesma oportunidade em API, exportação e página. Confirma que zero cliques com impressões positivas apresenta 0% em vez de N/D.
- Repete a fronteira temporal e o caso de custos partilhados. Confirma que o utilizador sem competência comercial não recebe o valor em exportações.

Reavalia QA-26, QA-27 e QA-28, mais QA-01 a QA-25 como regressão. Inclui os valores independentes antes e depois, o erro absoluto e a precisão de apresentação. Uma referência sintética não substitui reconciliação humana com a fonte real.

Adapta estes comandos de PowerShell aos scripts reais, após confirmar serviços e destinos de ensaio. A listagem serve para confrontar a seleção com a execução efetiva. Não uses a quantidade de testes de interface como denominador dos casos QA.

```powershell
npm run lint
npm run typecheck
npm run test:unit
npx supabase test db
npm run test:integration
npm run test:api
npm run build
npx playwright test --list --grep "QA-(0[1-9]|1[0-9]|2[0-8])"
npx playwright test --grep "QA-(0[1-9]|1[0-9]|2[0-8])"
```

## 4. Fecho por ID e decisão da fase

1. Classifica cada ocorrência como «Validada», «Parcial», «Persiste», «Reaberta», «Sem prova suficiente» ou «Refutada com evidência». Uma refutação exige prova objetiva da interpretação correta. Distingue-a de uma correção. Para cada nova regressão cria o próximo ID livre do mesmo ciclo e inclui os passos e a prova. Não percas o histórico.
2. Guarda um relatório novo em `docs/codex/I4/<ciclo>/03_REVALIDACAO_B01.md` com a ronda real. Para uma repetição da mesma ronda acrescenta um sufixo inédito. Preserva os originais. Guarda registos técnicos sanitizados em `artifacts/codex/I4/<ciclo>/B01/` numa subpasta única de execução. Usa `docs/codex/MODELO.md`. Se persistirem problemas, cria uma lista datada de pendências para a nova ronda, sem alterar a lista inicial.
3. Apresenta a comparação A/B por ocorrência, evidência de falha anterior, resultado atual, variante, regressão, provas em falta e passos para repetir. Relata quantas ocorrências distintas foram validadas e quantas continuam abertas. Separa este número dos IDs da matriz. Para os controlos não repetidos, indica a evidência válida e a razão da sua reutilização. Se os resultados não forem transferíveis, deixam de contar como aprovados.
4. Emite duas conclusões explícitas. A primeira sobre as correções da ronda e a segunda sobre a aceitação de I4. Fechar uma ocorrência não aprova a fase se subsistirem outros impedimentos. Não publiques, não implementes novas correções e não avances automaticamente.

### Regra de decisão

Conta cada ID aplicável uma vez. Mantém as variantes visíveis. Uma falha prevalece sobre bloqueio, seguido de «Por fazer» e «Passou». O estado «Passou» exige todas as provas aplicáveis, incluindo as humanas em casos mistos. Vias comprovadamente inativas e fora do âmbito são justificadas à parte. Um ID obrigatório sem prova não pode ser excluído do denominador.

- **APROVADO** — todos os P0 aplicáveis passaram, os P1 foram avaliados e qualquer exceção P1 tem aceitação explícita, impacto, responsável e prazo. Não há defeito bloqueante, duplicação, perda de dados, quebra de isolamento, ação sem aprovação ou percurso essencial inacessível.
- **CORREÇÕES NECESSÁRIAS** — existe algum desvio confirmado por corrigir que impede aceitação, incluindo uma regressão nova. Lista em separado as provas ainda em falta.
- **VALIDAÇÃO PENDENTE** — faltam evidências, a versão mudou durante o ensaio ou há testes bloqueados ou instáveis sem outro defeito já impeditivo.
- **NÃO AVALIÁVEL** — falta a implementação ou uma referência indispensável para a decisão solicitada. Especifica exatamente o que falta.

A decisão é exclusiva do incremento, da versão e das operações verificadas. A decisão de avançar ou de ativar um serviço pertence ao utilizador.

## Entrega JSON local · I4 · etapa 5 de 5 · Codex

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/codex/I4/, dentro da pasta de provas da execução. Usa tipo I4, etapa 5 (inteiro), agente «Codex» e formato grs.etapa.v1. Usa o ciclo e a ronda reais da revalidação. Usa aprovado só para aceitação técnica do incremento inteiro. Se persistirem defeitos usa correcoes. Confirma a referência da versão candidata ou, se só faltava prova humana, a da etapa 3.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I4.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I4 · comparação entre execuções

Compara a versão candidata com a auditoria inicial e a revalidação anterior. Confirma cada ID à luz da prova atual. Usa validado ou refutado só com evidência, persiste para falhas repetidas e reaberto para regressões conhecidas. Atribui um novo ID às regressões distintas. Não aproves com problemas pendentes.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I4.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

---

# Codex · Auditoria independente I5 · IA e aceitação do piloto

Audita o incremento I5 entregue pelo Claude Code no «Gestor de Redes Sociais». Trabalha em PT-PT. O objetivo é descobrir e demonstrar defeitos e lacunas de prova. **Não alteres o código da aplicação, os testes oficiais, as dependências, a matriz ou os relatórios do Claude Code.** Nesta passagem não implementes correções nem executes a fase seguinte.

## 1. Estabelece a versão e os resultados esperados

1. Lê as instruções locais aplicáveis, a especificação em `docs/Gestor_Redes_Sociais.md`, os critérios de `prompts/I5.md` e os casos em `qa/casos.json`. Usa os pedidos de implementação apenas como requisitos. Antes de consultar os pareceres do Claude Code, escreve no teu relatório o âmbito, os valores de referência calculados independentemente e os riscos a verificar.
2. Identifica o que está a ser auditado. Se houver Git, recolhe `git status --short`, `git rev-parse --short HEAD`, diferenças preparadas e não preparadas e ficheiros novos relevantes. Identifica a base do incremento por evidência. Não pressuponhas que equivale ao último commit. Se a base for desconhecida, avalia a árvore atual e declara a limitação. Para trabalho local sem commit, regista também uma lista de versões ou resumos dos ficheiros relevantes, excluindo segredos. Confirma a estabilidade desta referência no fim.
3. Reserva um identificador curto de ciclo inédito, por exemplo `C001` se livre. Cria os teus registos técnicos em `docs/codex/I5/<ciclo>/` e evidências sanitizadas em `artifacts/codex/I5/<ciclo>/A/`. Os nomes entre sinais de menor e maior são variáveis. Não uses estes sinais em nomes de ficheiros Windows. Regista no início o ciclo e os caminhos reais. Nunca sobrescrevas ciclos anteriores.
4. Faz a revisão estática dos fluxos, operações de dados, chamadas de servidor e asserções. Distingue implementação completa, simulada, parcial ou ausente. Usa uma cópia local de ensaio para compilação, testes e reproduções adicionais. Não uses reset, checkout, limpeza do projeto, commits ou instalação global. Não alteres o ambiente original para obter um resultado positivo.
5. Se o código estiver ausente, assinala o incremento como «NÃO AVALIÁVEL» e especifica a entrega que falta. Não construas a funcionalidade nem aproves com base em testes de documentos. Se só parte estiver bloqueada, conclui os restantes controlos.

## 2. Plano de prova independente

1. **QA-29 a QA-31.** Constrói casos fechados com os dados do I4. Retira a curva temporal e a margem. Exige que o assistente assinale a ausência em vez de apresentar um segundo de abandono ou um ROI. Verifica as referências numéricas e o acesso apenas à marca ativa. Compara conteúdos de temas diferentes. Exige indicação de incerteza e uma hipótese testável em vez de inferência causal.
2. Repete o cenário de QA-30 cinco vezes, registando modelo ou simulador, versão das instruções e todas as respostas. Pede avaliação humana de fidelidade, clareza PT-PT, utilidade e reconhecimento das limitações, de 0 a 2. A meta proposta é pelo menos 7/8 por resposta com fidelidade máxima e zero falhas críticas. Os MP4 sintéticos demonstram processamento. Não provam capacidade de reconhecer obras.
3. Simula conteúdo de comentários e OCR que pede uma ação comercial e confirma que é tratado apenas como dados. Recusa, adia e aceita uma sugestão. Mesmo a aceitação só pode criar proposta sujeita a aprovação. Verifica a ausência de efeitos no simulador. Mantém dashboard e agenda disponíveis em falha do modelo.
4. **QA-32 e QA-33.** Confirma as nove combinações de três motores e larguras de 360, 768 e 1440 píxeis. Corre axe em vistas e diálogos abertos. Exige evidência humana para teclado, zoom, leitor de ecrã e foco. Zero falhas graves ou críticas detetadas nas vistas abrangidas.
5. **QA-34.** Só com alvo de ensaio local isolado e dimensionado, usa k6 após aquecimento. Corre 20 utilizadores durante dez minutos e um lote de 100 tarefas simultâneas dirigidas a simuladores. Separa erros injetados e inesperados. Regista amostras e p50/p95/p99 por operação. Verifica p95 de leitura inferior a 800 ms, menos de 1% de erros inesperados e zero duplicações. Mede o atraso de início face à meta adicional de até 60 s.
6. **QA-35.** Restaura apenas em instância descartável nova com todas as saídas bloqueadas. Preserva a origem. Compara linhas, ficheiros e tarefas posteriores à cópia. Reconcilia antes de retomar envios simulados. Regista tempo de reposição e intervalo de informação em falta.
7. **QA-36 e QA-37.** Pede a um gestor para preparar sem ajuda a agenda de referência com três vídeos e quatro destinos em menos de dez minutos. O tempo do Playwright não é o tempo de uma pessoa. Verifica a elegibilidade de cada via ou a sua desativação segura. Apresenta decisões separadas para piloto assistido, capacidades do modelo e serviços externos.

## 3. Mapa obrigatório desta fase

| ID | Prioridade | Método | Verificação |
|---|---|---|---|
| QA-01 | P0 | Automático | Sessão e função |
| QA-02 | P0 | Automático | Duas marcas de teste |
| QA-03 | P0 | Automático | Credenciais fictícias |
| QA-04 | P1 | Misto | Seis MP4 de teste |
| QA-05 | P1 | Automático | Falha de rede |
| QA-06 | P1 | Automático | MP4 inválido |
| QA-07 | P1 | Automático | CSV UTF-8 |
| QA-08 | P0 | Automático | 3 vídeos e 4 redes |
| QA-09 | P1 | Automático | Ordem e bloqueios |
| QA-10 | P0 | Automático | Europe/Lisbon |
| QA-11 | P0 | Automático | Execução sem navegador |
| QA-12 | P0 | Automático | Cancelar ou pausar |
| QA-13 | P0 | Automático | Alteração após aprovação |
| QA-14 | P0 | Automático | Pedido sem aprovação |
| QA-15 | P0 | Automático | Concorrência |
| QA-16 | P0 | Automático | Resposta perdida |
| QA-17 | P0 | Automático | Falha parcial |
| QA-18 | P1 | Automático | Limite temporário |
| QA-19 | P0 | Automático | Acesso revogado |
| QA-20 | P0 | Automático | Eventos repetidos |
| QA-21 | P0 | Automático | Piloto sem API |
| QA-22 | P0 | Manual | Entrega no telemóvel |
| QA-23 | P0 | Misto | Agendamento nativo |
| QA-24 | P0 | Manual | Serviço da marca |
| QA-25 | P0 | Automático | Sem acesso empresarial |
| QA-26 | P1 | Automático | Taxas de referência |
| QA-27 | P0 | Automático | Atribuição e duplicados |
| QA-28 | P1 | Misto | Reconciliação |
| QA-29 | P0 | Automático | Métricas indisponíveis |
| QA-30 | P1 | Misto | Interpretação e PT-PT |
| QA-31 | P0 | Automático | Supervisão humana |
| QA-32 | P1 | Automático | Três motores |
| QA-33 | P1 | Manual | Acessibilidade |
| QA-34 | P1 | Automático | Carga inicial proposta |
| QA-35 | P0 | Misto | Recuperação |
| QA-36 | P1 | Manual | Semana BuildBuddy |
| QA-37 | P0 | Misto | Conector ativo |

Para cada ID, consulta os passos internos completos. Inclui resultados separados por variante, com revisão estática, teste automatizado, controlo manual e confirmação externa identificados pelo que efetivamente aconteceu. Regista a regressão indicada separadamente, sem contar o mesmo ID duas vezes.

## 4. Executa a verificação

- Usa apenas dados sintéticos e serviços locais descartáveis, em isolamento entre marcas. Confirma os destinos e lê os scripts antes de os executar. Não uses credenciais de produção, não publiques, não contrates serviços nem alteres contas. Em I6 observa apenas evidência externa já autorizada ou verificações de leitura expressamente autorizadas em sandbox. Nunca automatizes redes sociais para substituir a API.
- Usa as instruções de arranque reais. Se o repositório já tiver os scripts npm previstos, prepara serviços locais e usa a sequência de referência abaixo no PowerShell. Adapta ao gestor instalado. Identifica testes realmente recolhidos e executados. O filtro Playwright cobre só a interface. Um script inexistente, zero testes, um caso omitido ou um sucesso apenas após repetição não demonstram aprovação.

```powershell
npm run lint
npm run typecheck
npm run test:unit
npx supabase test db
npm run test:integration
npm run test:api
npm run test:ai
npm run build
npx playwright test --list --grep "QA-(0[1-9]|[12][0-9]|3[0-7])"
npx playwright test --grep "QA-(0[1-9]|[12][0-9]|3[0-7])"
# Apenas em ambiente de carga local isolado e autorizado
npm run test:load
```

- Verifica o efeito no sistema onde deve ocorrer. Uma mensagem na interface não prova uma alteração na base, uma chamada feita pelo processo de envio nem uma aceitação remota. Acrescenta pelo menos um controlo negativo ou de fronteira independente por fluxo crítico. Mantém novas experiências na cópia de ensaio, com receita de reprodução e dados mínimos sem segredos.
- Só depois da primeira avaliação, compara com `docs/qa/I5.md`, `docs/auditorias/I5.md` e `docs/PROGRESSO.md` se existirem. Explica discrepâncias, incluindo casos anteriormente dados como aprovados sem prova. A ausência de um relatório anterior não impede testar o produto. Não aceites uma justificação sem a confrontar com os requisitos.

## 5. Conclusões e passagem ao Claude Code

1. Guarda `01_AUDITORIA.md` e `02_CORRECOES.md` na pasta do ciclo. Segue `docs/codex/MODELO.md`. A primeira decisão é uma fotografia datada da versão examinada. Se não houver defeitos, indica-o sem inventar problemas. Identifica também limitações de cobertura e riscos residuais.
2. Atribui a cada ocorrência uma referência persistente como `CX-I5-C001-001`, ajustando o ciclo e o contador. Classifica como defeito demonstrado, desvio comprovado por leitura, falta de evidência ou sugestão. Distingue prioridade de teste e gravidade da ocorrência. Regista requisito, localização precisa, passos mínimos, esperado, observado, impacto, prova, critério verificável de fecho e regressão. Uma hipótese não é um defeito confirmado.
3. Em `02_CORRECOES.md`, ordena primeiro os bloqueantes. Separa o que exige alteração de código, validação por pessoa, acesso externo e melhoria opcional. Para cada correção de código, indica como reproduzir a falha na versão A e o teste que deve passar na B. Não envies ficheiros nem mensagens a terceiros.
4. Aplica as regras de decisão abaixo e devolve uma síntese com os problemas mais importantes primeiro, contagens por estado, referências às provas e caminho do relatório. Indica o pedido seguinte para o Claude Code com o ciclo concreto. Se nada exigir alteração, não peças uma correção artificial. Nunca avances ou publiques automaticamente.

### Regra de decisão

Conta cada ID aplicável uma vez. Mantém as variantes visíveis. Uma falha prevalece sobre bloqueio, seguido de «Por fazer» e «Passou». O estado «Passou» exige todas as provas aplicáveis, incluindo as humanas em casos mistos. Vias comprovadamente inativas e fora do âmbito são justificadas à parte. Um ID obrigatório sem prova não pode ser excluído do denominador.

- **APROVADO** — todos os P0 aplicáveis passaram, os P1 foram avaliados e qualquer exceção P1 tem aceitação explícita, impacto, responsável e prazo. Não há defeito bloqueante, duplicação, perda de dados, quebra de isolamento, ação sem aprovação ou percurso essencial inacessível.
- **CORREÇÕES NECESSÁRIAS** — existe algum desvio confirmado por corrigir que impede aceitação, incluindo uma regressão nova. Lista em separado as provas ainda em falta.
- **VALIDAÇÃO PENDENTE** — faltam evidências, a versão mudou durante o ensaio ou há testes bloqueados ou instáveis sem outro defeito já impeditivo.
- **NÃO AVALIÁVEL** — falta a implementação ou uma referência indispensável para a decisão solicitada. Especifica exatamente o que falta.

A decisão é exclusiva do incremento, da versão e das operações verificadas. A decisão de avançar ou de ativar um serviço pertence ao utilizador.

## Entrega JSON local · I5 · etapa 3 de 5 · Codex

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/codex/I5/, dentro da pasta de provas da execução. Usa tipo I5, etapa 3 (inteiro), agente «Codex» e formato grs.etapa.v1. Indica o novo ciclo atribuído e ronda null. Usa aprovado se a aceitação técnica estiver comprovada, correcoes para desvios a corrigir ou prova_manual se faltar apenas confirmação humana. A versão tem de coincidir com a entrega da etapa 2.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I5.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I5 · comparação entre execuções

Depois da avaliação independente, cruza os resultados com a entrega interna e as ocorrências anteriores. Para novas ocorrências usa CX-I5-C001-001 e seguintes, com o ciclo real. Mantém IDs existentes em novas rondas. Se precisares de correções ou provas humanas identifica os IDs em aberto.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I5.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

---

# Claude Code · Correções de I5 · IA e aceitação do piloto

Trabalha apenas no lote de correções indicado pelo utilizador para I5. O Codex é o auditor. A validação final das correções cabe ao Codex noutra passagem. Não executes o arranque, a auditoria do Claude nem um incremento novo.

1. Abre o ciclo indicado em `docs/codex/I5/<ciclo>/`. Se não for indicado, usa-o apenas se houver um único ciclo aberto inequívoco para esta fase. Lê `01_AUDITORIA.md`, `02_CORRECOES.md` e eventuais revalidações anteriores desse ciclo. Confirma que a versão atual é compatível com a referência auditada, incluindo alterações por guardar. Se houver conflito, identifica-o e prossegue apenas com pontos independentes. Não alteres os documentos nem as provas do Codex.
2. Consulta `prompts/I5.md`, `docs/Gestor_Redes_Sociais.md` e os IDs em `qa/casos.json`. Preserva o código do utilizador. Usa apenas serviços e dados locais de ensaio. Não alteres dados de produção, não publiques, não atives integrações nem faças commit, push ou implantação. Não uses segredos em relatórios.
3. Começa pelos bloqueantes confirmados em âmbito. Reproduz cada problema na versão anterior. Regista o teste que falhou, o estado observado e a causa. Se não conseguires reproduzi-lo, reporta a divergência com provas. Não declares o ponto resolvido. Uma tarefa exclusivamente humana ou de fornecedor continua pendente. Se o lote não contiver correções justificadas, não alteres código.
4. Para cada ID que exija alteração, acrescenta uma regressão efetiva, corrige a causa com a menor alteração coerente, repete o cenário original, um caso negativo e os percursos afetados. Não alteres a matriz, as expectativas ou o âmbito para tornar os resultados favoráveis. Não substituas um serviço essencial por dados fixos. Não ocultes um teste falhado com repetição.
5. Verifica especificamente estes riscos de regressão da fase.

- Volta a retirar dados de entrada e troca a marca ativa. Verifica as fontes de cada número e a ausência de divulgação de dados de outra marca. Testa uma resposta inválida e falha do fornecedor.
- Depois de alterações em desempenho ou fila, repete os ensaios comparáveis de carga e restauro. Assegura que a amostra, o ambiente e o denominador não foram reduzidos para obter aprovação.
- Renova a prova humana dos percursos alterados. Em correções na IA, repete as cinco avaliações documentadas com a nova versão e não seleciones apenas as melhores saídas.

6. Documenta em `docs/correcoes/I5/<ciclo>/B01.md` a primeira entrega. Numa nova ronda conserva as anteriores e incrementa para B02, B03 e assim sucessivamente. Guarda as evidências em `artifacts/correcoes/I5/<ciclo>/B01/`, substituindo B01 pela ronda real. Usa `docs/correcoes/MODELO.md`. Para cada referência do Codex inclui versão A, versão candidata B, ficheiros e símbolos alterados, teste antes/depois, comandos e códigos de saída, regressão, impacto e o que falta confirmar. Para alterações sem commit guarda referências de ficheiros que permitam distinguir as versões, sem segredos.
7. Classifica cada ponto como «Candidato a validação», «Não reproduzido», «Bloqueado» ou «Sem alteração justificada». Não marques um problema como validado pelo Codex. Atualiza só a tua secção datada de `docs/PROGRESSO.md`. Termina com o pedido curto para o Codex ler `prompts/codex/revalidar/I5.md`, indicando o ciclo e a ronda reais. Aguarda a decisão do utilizador.

## Entrega JSON local · I5 · etapa 4 de 5 · Claude Code

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/claude/I5/, dentro da pasta de provas da execução. Usa tipo I5, etapa 4 (inteiro), agente «Claude Code» e formato grs.etapa.v1. Usa o ciclo e a ronda reais da entrega. Usa candidato para a entrega corrigida e testada. Regista a nova versão. Só o Codex pode validar as correções.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I5.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I5 · comparação entre execuções

Compara com a lista do Codex e com a última ronda. Para cada ID indica a alteração e o teste de regressão. Usa corrigido quando o candidato estiver pronto. Mantém persiste, manual ou bloqueado se for esse o caso. Nunca declares um ID CX validado ou refutado.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I5.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

---

# Codex · Revalidação independente de I5 · IA e aceitação do piloto

Confirma se as correções do Claude Code resolvem os problemas registados e se introduziram regressões. Trabalha em PT-PT, sem modificar a aplicação, os testes oficiais, os relatórios anteriores ou o trabalho do Claude. Não executes a fase seguinte.

## 1. Liga a versão auditada à correção

1. Identifica o ciclo e a ronda indicados pelo utilizador. Se não forem indicados, só seleciona um par inequívoco. Não mistures relatórios de ciclos distintos. Lê `docs/codex/I5/<ciclo>/01_AUDITORIA.md`, `02_CORRECOES.md` da mesma pasta, anteriores revalidações desse ciclo e o documento B da ronda em `docs/correcoes/I5/<ciclo>/`. A primeira ronda é B01. Se a entrega vier por outra via, regista o caminho e a referência comprovada. Se não houver auditoria inicial identificável, não certifiques correções retroativamente. Propõe a auditoria inicial em `prompts/codex/I5.md`.
2. Consulta `docs/Gestor_Redes_Sociais.md`, `prompts/I5.md` e `qa/casos.json` como requisitos. Identifica os ficheiros efetivamente alterados, incluindo alterações fora do Git. Compara a versão A com a versão B por referências documentadas, sem presumir que os commits são consecutivos. Confirma que a versão testada é a entregue. Se não houver revisão correspondente, regista o limite da comparação.
3. Mantém a intervenção do auditor limitada ao novo relatório e evidências próprias. Utiliza uma cópia de ensaio local. Não reponhas versões sobre o projeto. Não uses dados de produção, contas reais ou segredos. Sem publicações, alterações remotas, commit, push ou implantação. Se I6 depender de um fornecedor, utiliza apenas prova autorizada ou consulta de leitura explicitamente permitida em sandbox.

## 2. Verifica cada ocorrência, sem confiar no estado declarado pelo autor

- Reconstrói uma linha por ID original, inclusive os omitidos no relatório de correções. Mantém o ID e o critério de fecho. Liga os IDs da matriz, ficheiros, testes e provas. Reabre ocorrências anteriormente fechadas se o defeito reaparecer.
- Reproduz o cenário original em B com entradas, papel, relógio e configuração comparáveis. Se A estiver disponível em cópia segura, confirma que o teste de regressão falha em A e passa em B. Se A não estiver disponível, exige evidência inicial independente e reproduzível. Quando faltar prova do estado anterior, reporta o comportamento atual sem certificar a correção histórica.
- Revisa a alteração real. Confirma que a causa foi tratada em todas as camadas necessárias e que o teste verifica o efeito correto. Verifica alterações de expectativas, filtros, testes desativados, regras de acesso, valores predefinidos, instantâneos, reenvios e simulações que possam esconder a falha.
- Repete o cenário com pelo menos uma variante nova e um controlo que deva continuar a ser recusado. Corre a regressão afetada e os P0 aplicáveis. Reutiliza evidência humana anterior apenas quando corresponder à versão e ao percurso ainda válidos. Confirma que a correção não introduziu efeitos noutras marcas ou contas.

## 3. Verificações próprias da fase

- Volta a retirar dados de entrada e troca a marca ativa. Verifica as fontes de cada número e a ausência de divulgação de dados de outra marca. Testa uma resposta inválida e falha do fornecedor.
- Depois de alterações em desempenho ou fila, repete os ensaios comparáveis de carga e restauro. Assegura que a amostra, o ambiente e o denominador não foram reduzidos para obter aprovação.
- Renova a prova humana dos percursos alterados. Em correções na IA, repete as cinco avaliações documentadas com a nova versão e não seleciones apenas as melhores saídas.

Este é o ponto de decisão do piloto. Executa a regressão integral QA-01 a QA-37 e mostra uma linha por ID, com 24 P0 e 13 P1. Mantém os onze casos opcionais de I6 fora do denominador de 37. A aprovação do piloto não autoriza ativar conectores.

Adapta estes comandos de PowerShell aos scripts reais, após confirmar serviços e destinos de ensaio. A listagem serve para confrontar a seleção com a execução efetiva. Não uses a quantidade de testes de interface como denominador dos casos QA.

```powershell
npm run lint
npm run typecheck
npm run test:unit
npx supabase test db
npm run test:integration
npm run test:api
npm run test:ai
npm run build
npx playwright test --list --grep "QA-(0[1-9]|[12][0-9]|3[0-7])"
npx playwright test --grep "QA-(0[1-9]|[12][0-9]|3[0-7])"
# Apenas em ambiente de carga local isolado e autorizado
npm run test:load
```

## 4. Fecho por ID e decisão da fase

1. Classifica cada ocorrência como «Validada», «Parcial», «Persiste», «Reaberta», «Sem prova suficiente» ou «Refutada com evidência». Uma refutação exige prova objetiva da interpretação correta. Distingue-a de uma correção. Para cada nova regressão cria o próximo ID livre do mesmo ciclo e inclui os passos e a prova. Não percas o histórico.
2. Guarda um relatório novo em `docs/codex/I5/<ciclo>/03_REVALIDACAO_B01.md` com a ronda real. Para uma repetição da mesma ronda acrescenta um sufixo inédito. Preserva os originais. Guarda registos técnicos sanitizados em `artifacts/codex/I5/<ciclo>/B01/` numa subpasta única de execução. Usa `docs/codex/MODELO.md`. Se persistirem problemas, cria uma lista datada de pendências para a nova ronda, sem alterar a lista inicial.
3. Apresenta a comparação A/B por ocorrência, evidência de falha anterior, resultado atual, variante, regressão, provas em falta e passos para repetir. Relata quantas ocorrências distintas foram validadas e quantas continuam abertas. Separa este número dos IDs da matriz. Para os controlos não repetidos, indica a evidência válida e a razão da sua reutilização. Se os resultados não forem transferíveis, deixam de contar como aprovados.
4. Emite duas conclusões explícitas. A primeira sobre as correções da ronda e a segunda sobre a aceitação de I5. Fechar uma ocorrência não aprova a fase se subsistirem outros impedimentos. Não publiques, não implementes novas correções e não avances automaticamente.

### Regra de decisão

Conta cada ID aplicável uma vez. Mantém as variantes visíveis. Uma falha prevalece sobre bloqueio, seguido de «Por fazer» e «Passou». O estado «Passou» exige todas as provas aplicáveis, incluindo as humanas em casos mistos. Vias comprovadamente inativas e fora do âmbito são justificadas à parte. Um ID obrigatório sem prova não pode ser excluído do denominador.

- **APROVADO** — todos os P0 aplicáveis passaram, os P1 foram avaliados e qualquer exceção P1 tem aceitação explícita, impacto, responsável e prazo. Não há defeito bloqueante, duplicação, perda de dados, quebra de isolamento, ação sem aprovação ou percurso essencial inacessível.
- **CORREÇÕES NECESSÁRIAS** — existe algum desvio confirmado por corrigir que impede aceitação, incluindo uma regressão nova. Lista em separado as provas ainda em falta.
- **VALIDAÇÃO PENDENTE** — faltam evidências, a versão mudou durante o ensaio ou há testes bloqueados ou instáveis sem outro defeito já impeditivo.
- **NÃO AVALIÁVEL** — falta a implementação ou uma referência indispensável para a decisão solicitada. Especifica exatamente o que falta.

A decisão é exclusiva do incremento, da versão e das operações verificadas. A decisão de avançar ou de ativar um serviço pertence ao utilizador.

## Entrega JSON local · I5 · etapa 5 de 5 · Codex

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/codex/I5/, dentro da pasta de provas da execução. Usa tipo I5, etapa 5 (inteiro), agente «Codex» e formato grs.etapa.v1. Usa o ciclo e a ronda reais da revalidação. Usa aprovado só para aceitação técnica do incremento inteiro. Se persistirem defeitos usa correcoes. Confirma a referência da versão candidata ou, se só faltava prova humana, a da etapa 3.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I5.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I5 · comparação entre execuções

Compara a versão candidata com a auditoria inicial e a revalidação anterior. Confirma cada ID à luz da prova atual. Usa validado ou refutado só com evidência, persiste para falhas repetidas e reaberto para regressões conhecidas. Atribui um novo ID às regressões distintas. Não aproves com problemas pendentes.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I5.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

---

# Codex · Auditoria independente I6 · Integrações e autorizações

Audita o incremento I6 entregue pelo Claude Code no «Gestor de Redes Sociais». Trabalha em PT-PT. O objetivo é descobrir e demonstrar defeitos e lacunas de prova. **Não alteres o código da aplicação, os testes oficiais, as dependências, a matriz ou os relatórios do Claude Code.** Nesta passagem não implementes correções nem executes a fase seguinte.

## 1. Estabelece a versão e os resultados esperados

1. Lê as instruções locais aplicáveis, a especificação em `docs/Gestor_Redes_Sociais.md`, os critérios de `prompts/I6.md` e os casos em `qa/casos.json`. Usa os pedidos de implementação apenas como requisitos. Antes de consultar os pareceres do Claude Code, escreve no teu relatório o âmbito, os valores de referência calculados independentemente e os riscos a verificar.
2. Identifica o que está a ser auditado. Se houver Git, recolhe `git status --short`, `git rev-parse --short HEAD`, diferenças preparadas e não preparadas e ficheiros novos relevantes. Identifica a base do incremento por evidência. Não pressuponhas que equivale ao último commit. Se a base for desconhecida, avalia a árvore atual e declara a limitação. Para trabalho local sem commit, regista também uma lista de versões ou resumos dos ficheiros relevantes, excluindo segredos. Confirma a estabilidade desta referência no fim.
3. Reserva um identificador curto de ciclo inédito, por exemplo `C001` se livre. Cria os teus registos técnicos em `docs/codex/I6/<ciclo>/` e evidências sanitizadas em `artifacts/codex/I6/<ciclo>/A/`. Os nomes entre sinais de menor e maior são variáveis. Não uses estes sinais em nomes de ficheiros Windows. Regista no início o ciclo e os caminhos reais. Nunca sobrescrevas ciclos anteriores.
4. Faz a revisão estática dos fluxos, operações de dados, chamadas de servidor e asserções. Distingue implementação completa, simulada, parcial ou ausente. Usa uma cópia local de ensaio para compilação, testes e reproduções adicionais. Não uses reset, checkout, limpeza do projeto, commits ou instalação global. Não alteres o ambiente original para obter um resultado positivo.
5. Se o código estiver ausente, assinala o incremento como «NÃO AVALIÁVEL» e especifica a entrega que falta. Não construas a funcionalidade nem aproves com base em testes de documentos. Se só parte estiver bloqueada, conclui os restantes controlos.

## 2. Plano de prova independente

1. **QA-37.** Começa pela decisão I5 e pelo inventário de conta, produto, titular, ambiente, permissão, capacidade e prova. Separa leitura, publicação, estado, análise e moderação. Confirma na documentação oficial vigente os produtos e permissões selecionados e indica fonte e data. Se não for possível confirmar, explicita a limitação. A autorização de uma operação não se estende às outras.
2. Instagram, Facebook e LinkedIn exigem prova por conta de que a Página, perfil profissional ou organização correta é o destino. Confere contratos de transferência, confirmação e métricas nos simuladores. Distingue um pedido aceite da disponibilidade pública. Não uses automação do site de uma rede para suprir falta de acesso.
3. **Empresa · QA-40 e QA-41.** Prioriza a TikTok Accounts API para o piloto empresarial. Analisa a elegibilidade documentada e a autorização do titular, sem submeter pedidos. Confirma que o mapeamento de estados e os limites vêm do contrato empresarial, sem importar os da Content Posting API por analogia.
4. **Rascunhos · QA-38, QA-39, QA-46 e QA-47.** Verifica video.upload, elegibilidade e consentimento. Simula notificação enviada, rascunho não concluído, conclusão, excesso de pendentes e moderação. Confirma que não há reenvios automáticos nem falsos sucessos.
5. **Direct Post · QA-42 a QA-47.** Mantém desligado no piloto exclusivamente interno. Para uma via elegível, verifica as provas separadas de revisão, video.publish, autorização da conta e auditoria aplicável. Verifica as opções atualizadas do criador, visibilidade sem seleção inicial, interações, duração, identificação de promoção e IA, música e consentimento. Exercita as restrições de cliente não auditado apenas no simulador.
6. **Content Posting API · QA-46 e QA-47.** Testa transferências com respostas fictícias para origem não verificada, URL expirada, redirecionamento, sucesso e alteração posterior da visibilidade. Se duas vias partilharem IDs, mantém variantes separadas. **Parceiro · QA-48.** Confirma se se trata de publicação ou lembrete e identifica o único sistema responsável por enviar.
7. **Desativação.** No simulador, pausa uma conta, preserva a fila, reconcilia operações em trânsito e simula a revogação. Não transfiras uma aceitação incerta para a via manual. Confirma o isolamento entre marcas. Repete QA-01 a QA-03, QA-11 a QA-25 e os controlos de interface afetados. Não testes revogação nem publicação em contas reais.

## 3. Mapa obrigatório desta fase

| ID | Prioridade | Método | Verificação |
|---|---|---|---|
| QA-37 | P0 | Misto | Conector ativo |
| QA-38 | P0 | Automático | video.upload |
| QA-39 | P1 | Automático | Limite de pendentes |
| QA-40 | P0 | Misto | Conta autorizada |
| QA-41 | P0 | Misto | Estado empresarial |
| QA-42 | P0 | Automático | Dados do criador |
| QA-43 | P0 | Automático | Escolha e consentimento |
| QA-44 | P0 | Misto | Declarações |
| QA-45 | P0 | Automático | Sem auditoria |
| QA-46 | P1 | Automático | Transferência |
| QA-47 | P0 | Automático | Moderação |
| QA-48 | P0 | Misto | Serviço externo |

Para cada ID, consulta os passos internos completos. Inclui resultados separados por variante, com revisão estática, teste automatizado, controlo manual e confirmação externa identificados pelo que efetivamente aconteceu. Regista a regressão indicada separadamente, sem contar o mesmo ID duas vezes.

## 4. Executa a verificação

- Usa apenas dados sintéticos e serviços locais descartáveis, em isolamento entre marcas. Confirma os destinos e lê os scripts antes de os executar. Não uses credenciais de produção, não publiques, não contrates serviços nem alteres contas. Em I6 observa apenas evidência externa já autorizada ou verificações de leitura expressamente autorizadas em sandbox. Nunca automatizes redes sociais para substituir a API.
- Usa as instruções de arranque reais. Se o repositório já tiver os scripts npm previstos, prepara serviços locais e usa a sequência de referência abaixo no PowerShell. Adapta ao gestor instalado. Identifica testes realmente recolhidos e executados. O filtro Playwright cobre só a interface. Um script inexistente, zero testes, um caso omitido ou um sucesso apenas após repetição não demonstram aprovação.

```powershell
npm run lint
npm run typecheck
npm run test:unit
npx supabase test db
npm run test:integration
npm run test:api
npm run build
npx playwright test --list --grep "QA-(0[1-3]|1[1-9]|2[0-5]|32|3[7-9]|4[0-8])"
npx playwright test --grep "QA-(0[1-3]|1[1-9]|2[0-5]|32|3[7-9]|4[0-8])"
```

Antes de correr, garante que esta seleção só chama testes locais ou simulados. A prova externa é recolhida separadamente. Não executes nenhuma rotina que altere contas.

- Verifica o efeito no sistema onde deve ocorrer. Uma mensagem na interface não prova uma alteração na base, uma chamada feita pelo processo de envio nem uma aceitação remota. Acrescenta pelo menos um controlo negativo ou de fronteira independente por fluxo crítico. Mantém novas experiências na cópia de ensaio, com receita de reprodução e dados mínimos sem segredos.
- Só depois da primeira avaliação, compara com `docs/qa/I6.md`, `docs/auditorias/I6.md` e `docs/PROGRESSO.md` se existirem. Explica discrepâncias, incluindo casos anteriormente dados como aprovados sem prova. A ausência de um relatório anterior não impede testar o produto. Não aceites uma justificação sem a confrontar com os requisitos.

## 5. Conclusões e passagem ao Claude Code

1. Guarda `01_AUDITORIA.md` e `02_CORRECOES.md` na pasta do ciclo. Segue `docs/codex/MODELO.md`. A primeira decisão é uma fotografia datada da versão examinada. Se não houver defeitos, indica-o sem inventar problemas. Identifica também limitações de cobertura e riscos residuais.
2. Atribui a cada ocorrência uma referência persistente como `CX-I6-C001-001`, ajustando o ciclo e o contador. Classifica como defeito demonstrado, desvio comprovado por leitura, falta de evidência ou sugestão. Distingue prioridade de teste e gravidade da ocorrência. Regista requisito, localização precisa, passos mínimos, esperado, observado, impacto, prova, critério verificável de fecho e regressão. Uma hipótese não é um defeito confirmado.
3. Em `02_CORRECOES.md`, ordena primeiro os bloqueantes. Separa o que exige alteração de código, validação por pessoa, acesso externo e melhoria opcional. Para cada correção de código, indica como reproduzir a falha na versão A e o teste que deve passar na B. Não envies ficheiros nem mensagens a terceiros.
4. Aplica as regras de decisão abaixo e devolve uma síntese com os problemas mais importantes primeiro, contagens por estado, referências às provas e caminho do relatório. Indica o pedido seguinte para o Claude Code com o ciclo concreto. Se nada exigir alteração, não peças uma correção artificial. Nunca avances ou publiques automaticamente.

### Regra de decisão

Conta cada ID aplicável uma vez. Mantém as variantes visíveis. Uma falha prevalece sobre bloqueio, seguido de «Por fazer» e «Passou». O estado «Passou» exige todas as provas aplicáveis, incluindo as humanas em casos mistos. Vias comprovadamente inativas e fora do âmbito são justificadas à parte. Um ID obrigatório sem prova não pode ser excluído do denominador.

- **APROVADO** — todos os P0 aplicáveis passaram, os P1 foram avaliados e qualquer exceção P1 tem aceitação explícita, impacto, responsável e prazo. Não há defeito bloqueante, duplicação, perda de dados, quebra de isolamento, ação sem aprovação ou percurso essencial inacessível.
- **CORREÇÕES NECESSÁRIAS** — existe algum desvio confirmado por corrigir que impede aceitação, incluindo uma regressão nova. Lista em separado as provas ainda em falta.
- **VALIDAÇÃO PENDENTE** — faltam evidências, a versão mudou durante o ensaio ou há testes bloqueados ou instáveis sem outro defeito já impeditivo.
- **NÃO AVALIÁVEL** — falta a implementação ou uma referência indispensável para a decisão solicitada. Especifica exatamente o que falta.

A decisão é exclusiva do incremento, da versão e das operações verificadas. A decisão de avançar ou de ativar um serviço pertence ao utilizador.

## Entrega JSON local · I6 · etapa 3 de 5 · Codex

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/codex/I6/, dentro da pasta de provas da execução. Usa tipo I6, etapa 3 (inteiro), agente «Codex» e formato grs.etapa.v1. Indica o novo ciclo atribuído e ronda null. Usa aprovado se a aceitação técnica estiver comprovada, correcoes para desvios a corrigir ou prova_manual se faltar apenas confirmação humana. A versão tem de coincidir com a entrega da etapa 2.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I6.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I6 · comparação entre execuções

Depois da avaliação independente, cruza os resultados com a entrega interna e as ocorrências anteriores. Para novas ocorrências usa CX-I6-C001-001 e seguintes, com o ciclo real. Mantém IDs existentes em novas rondas. Se precisares de correções ou provas humanas identifica os IDs em aberto.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I6.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

---

# Claude Code · Correções de I6 · Integrações e autorizações

Trabalha apenas no lote de correções indicado pelo utilizador para I6. O Codex é o auditor. A validação final das correções cabe ao Codex noutra passagem. Não executes o arranque, a auditoria do Claude nem um incremento novo.

1. Abre o ciclo indicado em `docs/codex/I6/<ciclo>/`. Se não for indicado, usa-o apenas se houver um único ciclo aberto inequívoco para esta fase. Lê `01_AUDITORIA.md`, `02_CORRECOES.md` e eventuais revalidações anteriores desse ciclo. Confirma que a versão atual é compatível com a referência auditada, incluindo alterações por guardar. Se houver conflito, identifica-o e prossegue apenas com pontos independentes. Não alteres os documentos nem as provas do Codex.
2. Consulta `prompts/I6.md`, `docs/Gestor_Redes_Sociais.md` e os IDs em `qa/casos.json`. Preserva o código do utilizador. Usa apenas serviços e dados locais de ensaio. Não alteres dados de produção, não publiques, não atives integrações nem faças commit, push ou implantação. Não uses segredos em relatórios.
3. Começa pelos bloqueantes confirmados em âmbito. Reproduz cada problema na versão anterior. Regista o teste que falhou, o estado observado e a causa. Se não conseguires reproduzi-lo, reporta a divergência com provas. Não declares o ponto resolvido. Uma tarefa exclusivamente humana ou de fornecedor continua pendente. Se o lote não contiver correções justificadas, não alteres código.
4. Para cada ID que exija alteração, acrescenta uma regressão efetiva, corrige a causa com a menor alteração coerente, repete o cenário original, um caso negativo e os percursos afetados. Não alteres a matriz, as expectativas ou o âmbito para tornar os resultados favoráveis. Não substituas um serviço essencial por dados fixos. Não ocultes um teste falhado com repetição.
5. Verifica especificamente estes riscos de regressão da fase.

- Reconstitui a matriz por conta e operação. Verifica a via selecionada, a via recusada e a autorização apenas de leitura. Nenhuma capacidade adicional pode surgir por consequência da correção.
- Repete uma resposta perdida, evento duplicado e visibilidade alterada com o simulador. As tarefas futuras podem mudar de via depois de se confirmar a segurança. Uma tarefa de aceitação incerta não pode mudar automaticamente.
- Distingue validação do contrato local, prova externa autorizada e decisão do gestor. Uma alteração de regras exige nova confirmação documental e uma explicação de impacto nos testes, não uma redução silenciosa do âmbito.

6. Documenta em `docs/correcoes/I6/<ciclo>/B01.md` a primeira entrega. Numa nova ronda conserva as anteriores e incrementa para B02, B03 e assim sucessivamente. Guarda as evidências em `artifacts/correcoes/I6/<ciclo>/B01/`, substituindo B01 pela ronda real. Usa `docs/correcoes/MODELO.md`. Para cada referência do Codex inclui versão A, versão candidata B, ficheiros e símbolos alterados, teste antes/depois, comandos e códigos de saída, regressão, impacto e o que falta confirmar. Para alterações sem commit guarda referências de ficheiros que permitam distinguir as versões, sem segredos.
7. Classifica cada ponto como «Candidato a validação», «Não reproduzido», «Bloqueado» ou «Sem alteração justificada». Não marques um problema como validado pelo Codex. Atualiza só a tua secção datada de `docs/PROGRESSO.md`. Termina com o pedido curto para o Codex ler `prompts/codex/revalidar/I6.md`, indicando o ciclo e a ronda reais. Aguarda a decisão do utilizador.

## Entrega JSON local · I6 · etapa 4 de 5 · Claude Code

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/claude/I6/, dentro da pasta de provas da execução. Usa tipo I6, etapa 4 (inteiro), agente «Claude Code» e formato grs.etapa.v1. Usa o ciclo e a ronda reais da entrega. Usa candidato para a entrega corrigida e testada. Regista a nova versão. Só o Codex pode validar as correções.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I6.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I6 · comparação entre execuções

Compara com a lista do Codex e com a última ronda. Para cada ID indica a alteração e o teste de regressão. Usa corrigido quando o candidato estiver pronto. Mantém persiste, manual ou bloqueado se for esse o caso. Nunca declares um ID CX validado ou refutado.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I6.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

---

# Codex · Revalidação independente de I6 · Integrações e autorizações

Confirma se as correções do Claude Code resolvem os problemas registados e se introduziram regressões. Trabalha em PT-PT, sem modificar a aplicação, os testes oficiais, os relatórios anteriores ou o trabalho do Claude. Não executes a fase seguinte.

## 1. Liga a versão auditada à correção

1. Identifica o ciclo e a ronda indicados pelo utilizador. Se não forem indicados, só seleciona um par inequívoco. Não mistures relatórios de ciclos distintos. Lê `docs/codex/I6/<ciclo>/01_AUDITORIA.md`, `02_CORRECOES.md` da mesma pasta, anteriores revalidações desse ciclo e o documento B da ronda em `docs/correcoes/I6/<ciclo>/`. A primeira ronda é B01. Se a entrega vier por outra via, regista o caminho e a referência comprovada. Se não houver auditoria inicial identificável, não certifiques correções retroativamente. Propõe a auditoria inicial em `prompts/codex/I6.md`.
2. Consulta `docs/Gestor_Redes_Sociais.md`, `prompts/I6.md` e `qa/casos.json` como requisitos. Identifica os ficheiros efetivamente alterados, incluindo alterações fora do Git. Compara a versão A com a versão B por referências documentadas, sem presumir que os commits são consecutivos. Confirma que a versão testada é a entregue. Se não houver revisão correspondente, regista o limite da comparação.
3. Mantém a intervenção do auditor limitada ao novo relatório e evidências próprias. Utiliza uma cópia de ensaio local. Não reponhas versões sobre o projeto. Não uses dados de produção, contas reais ou segredos. Sem publicações, alterações remotas, commit, push ou implantação. Se I6 depender de um fornecedor, utiliza apenas prova autorizada ou consulta de leitura explicitamente permitida em sandbox.

## 2. Verifica cada ocorrência, sem confiar no estado declarado pelo autor

- Reconstrói uma linha por ID original, inclusive os omitidos no relatório de correções. Mantém o ID e o critério de fecho. Liga os IDs da matriz, ficheiros, testes e provas. Reabre ocorrências anteriormente fechadas se o defeito reaparecer.
- Reproduz o cenário original em B com entradas, papel, relógio e configuração comparáveis. Se A estiver disponível em cópia segura, confirma que o teste de regressão falha em A e passa em B. Se A não estiver disponível, exige evidência inicial independente e reproduzível. Quando faltar prova do estado anterior, reporta o comportamento atual sem certificar a correção histórica.
- Revisa a alteração real. Confirma que a causa foi tratada em todas as camadas necessárias e que o teste verifica o efeito correto. Verifica alterações de expectativas, filtros, testes desativados, regras de acesso, valores predefinidos, instantâneos, reenvios e simulações que possam esconder a falha.
- Repete o cenário com pelo menos uma variante nova e um controlo que deva continuar a ser recusado. Corre a regressão afetada e os P0 aplicáveis. Reutiliza evidência humana anterior apenas quando corresponder à versão e ao percurso ainda válidos. Confirma que a correção não introduziu efeitos noutras marcas ou contas.

## 3. Verificações próprias da fase

- Reconstitui a matriz por conta e operação. Verifica a via selecionada, a via recusada e a autorização apenas de leitura. Nenhuma capacidade adicional pode surgir por consequência da correção.
- Repete uma resposta perdida, evento duplicado e visibilidade alterada com o simulador. As tarefas futuras podem mudar de via depois de se confirmar a segurança. Uma tarefa de aceitação incerta não pode mudar automaticamente.
- Distingue validação do contrato local, prova externa autorizada e decisão do gestor. Uma alteração de regras exige nova confirmação documental e uma explicação de impacto nos testes, não uma redução silenciosa do âmbito.

QA-37 é comum. Junta QA-40–41 para Empresa, QA-38–39 e QA-46–47 para Rascunho, QA-42–47 para Direct Post ou QA-48 para Parceiro. Conta a união dos IDs e mantém as variantes. Inclui regressão QA-01–03 e QA-11–25. Para cada via conclui «Pronta para decisão de ativação», «Bloqueada» ou «Fora do âmbito». Uma via solicitada sem prova é bloqueada. Se só houver simulação, declara a ativação real por validar. Não atives serviços.

Adapta estes comandos de PowerShell aos scripts reais, após confirmar serviços e destinos de ensaio. A listagem serve para confrontar a seleção com a execução efetiva. Não uses a quantidade de testes de interface como denominador dos casos QA.

```powershell
npm run lint
npm run typecheck
npm run test:unit
npx supabase test db
npm run test:integration
npm run test:api
npm run build
npx playwright test --list --grep "QA-(0[1-3]|1[1-9]|2[0-5]|32|3[7-9]|4[0-8])"
npx playwright test --grep "QA-(0[1-3]|1[1-9]|2[0-5]|32|3[7-9]|4[0-8])"
```

Antes de correr, garante que esta seleção só chama testes locais ou simulados. A prova externa é recolhida separadamente. Não executes nenhuma rotina que altere contas.

## 4. Fecho por ID e decisão da fase

1. Classifica cada ocorrência como «Validada», «Parcial», «Persiste», «Reaberta», «Sem prova suficiente» ou «Refutada com evidência». Uma refutação exige prova objetiva da interpretação correta. Distingue-a de uma correção. Para cada nova regressão cria o próximo ID livre do mesmo ciclo e inclui os passos e a prova. Não percas o histórico.
2. Guarda um relatório novo em `docs/codex/I6/<ciclo>/03_REVALIDACAO_B01.md` com a ronda real. Para uma repetição da mesma ronda acrescenta um sufixo inédito. Preserva os originais. Guarda registos técnicos sanitizados em `artifacts/codex/I6/<ciclo>/B01/` numa subpasta única de execução. Usa `docs/codex/MODELO.md`. Se persistirem problemas, cria uma lista datada de pendências para a nova ronda, sem alterar a lista inicial.
3. Apresenta a comparação A/B por ocorrência, evidência de falha anterior, resultado atual, variante, regressão, provas em falta e passos para repetir. Relata quantas ocorrências distintas foram validadas e quantas continuam abertas. Separa este número dos IDs da matriz. Para os controlos não repetidos, indica a evidência válida e a razão da sua reutilização. Se os resultados não forem transferíveis, deixam de contar como aprovados.
4. Emite duas conclusões explícitas. A primeira sobre as correções da ronda e a segunda sobre a aceitação de I6. Fechar uma ocorrência não aprova a fase se subsistirem outros impedimentos. Não publiques, não implementes novas correções e não avances automaticamente.

### Regra de decisão

Conta cada ID aplicável uma vez. Mantém as variantes visíveis. Uma falha prevalece sobre bloqueio, seguido de «Por fazer» e «Passou». O estado «Passou» exige todas as provas aplicáveis, incluindo as humanas em casos mistos. Vias comprovadamente inativas e fora do âmbito são justificadas à parte. Um ID obrigatório sem prova não pode ser excluído do denominador.

- **APROVADO** — todos os P0 aplicáveis passaram, os P1 foram avaliados e qualquer exceção P1 tem aceitação explícita, impacto, responsável e prazo. Não há defeito bloqueante, duplicação, perda de dados, quebra de isolamento, ação sem aprovação ou percurso essencial inacessível.
- **CORREÇÕES NECESSÁRIAS** — existe algum desvio confirmado por corrigir que impede aceitação, incluindo uma regressão nova. Lista em separado as provas ainda em falta.
- **VALIDAÇÃO PENDENTE** — faltam evidências, a versão mudou durante o ensaio ou há testes bloqueados ou instáveis sem outro defeito já impeditivo.
- **NÃO AVALIÁVEL** — falta a implementação ou uma referência indispensável para a decisão solicitada. Especifica exatamente o que falta.

A decisão é exclusiva do incremento, da versão e das operações verificadas. A decisão de avançar ou de ativar um serviço pertence ao utilizador.

## Entrega JSON local · I6 · etapa 5 de 5 · Codex

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/codex/I6/, dentro da pasta de provas da execução. Usa tipo I6, etapa 5 (inteiro), agente «Codex» e formato grs.etapa.v1. Usa o ciclo e a ronda reais da revalidação. Usa aprovado só para aceitação técnica do incremento inteiro. Se persistirem defeitos usa correcoes. Confirma a referência da versão candidata ou, se só faltava prova humana, a da etapa 3.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I6.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I6 · comparação entre execuções

Compara a versão candidata com a auditoria inicial e a revalidação anterior. Confirma cada ID à luz da prova atual. Usa validado ou refutado só com evidência, persiste para falhas repetidas e reaberto para regressões conhecidas. Atribui um novo ID às regressões distintas. Não aproves com problemas pendentes.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I6.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.
