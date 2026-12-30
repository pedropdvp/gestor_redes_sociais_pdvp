# Gestor de Redes Sociais · arranque e auditorias

**Atualização 2 · 29/12/2026 · BuildBuddy**

Abre no VS Code a pasta que contém CLAUDE.md. Começa pelo arranque se o projeto for novo. Para trabalho em curso escolhe a auditoria do último incremento implementado. Envia um só pedido de cada vez. O pedido curto funciona com o projeto aberto. Para copiar os textos completos usa o ficheiro Dashboard_Gestor_Redes_Sociais.html na raiz ou este documento consolidado.

1. Desenvolve apenas a fase escolhida. O arranque reforçado já remete para a implementação de I1. Não precisas de enviar duas prompts de arranque.
2. Guarda o relatório de implementação. Para uma segunda leitura podes abrir uma nova sessão do Claude Code na mesma pasta e enviar o pedido de auditoria. As evidências do projeto devem estar acessíveis.
3. Confere a situação inicial, falhas reproduzidas, correções, repetição, pendências humanas e decisão. Se faltarem provas, repete a auditoria depois de as obter. Só passa de fase após a tua decisão. A auditoria I6 não autoriza produção.

## Pedidos curtos

**Arranque reforçado do I1**

> Lê e executa INICIAR.txt na íntegra. Implementa apenas o I1 e aguarda a minha decisão. Entrega também o JSON da etapa 1 de I1 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.

**Auditoria I1 · Autenticação e biblioteca**

> Lê e executa a auditoria em prompts/auditoria/I1.md. Verifica o estado real, corrige os defeitos locais comprovados, repete os testes e entrega o relatório. Não avances nem publiques. Entrega também o JSON da etapa 2 de I1 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.

**Auditoria I2 · Calendário e aprovações**

> Lê e executa a auditoria em prompts/auditoria/I2.md. Verifica o estado real, corrige os defeitos locais comprovados, repete os testes e entrega o relatório. Não avances nem publiques. Entrega também o JSON da etapa 2 de I2 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.

**Auditoria I3 · Fila e recuperação**

> Lê e executa a auditoria em prompts/auditoria/I3.md. Verifica o estado real, corrige os defeitos locais comprovados, repete os testes e entrega o relatório. Não avances nem publiques. Entrega também o JSON da etapa 2 de I3 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.

**Auditoria I4 · Indicadores e CRM**

> Lê e executa a auditoria em prompts/auditoria/I4.md. Verifica o estado real, corrige os defeitos locais comprovados, repete os testes e entrega o relatório. Não avances nem publiques. Entrega também o JSON da etapa 2 de I4 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.

**Auditoria I5 · IA e aceitação do piloto**

> Lê e executa a auditoria em prompts/auditoria/I5.md. Verifica o estado real, corrige os defeitos locais comprovados, repete os testes e entrega o relatório. Não avances nem publiques. Entrega também o JSON da etapa 2 de I5 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.

**Auditoria I6 · Integrações autorizadas**

> Lê e executa a auditoria em prompts/auditoria/I6.md. Verifica o estado real, corrige os defeitos locais comprovados, repete os testes e entrega o relatório. Não avances nem publiques. Entrega também o JSON da etapa 2 de I6 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.


---

# Arranque reforçado · Gestor de Redes Sociais

```text
Assume o papel de Senior Full-Stack Software Engineer,
Software Architect, especialista em Inteligência
Artificial, Supabase, APIs de redes sociais,
DevOps, segurança aplicacional e Quality Assurance.

Vais iniciar o desenvolvimento da plataforma
"Gestor de Redes Sociais", cuja marca-piloto
será a BuildBuddy.

FASE 1 — ANÁLISE DO PROJETO

Antes de escrever código, lê integralmente:

1. CLAUDE.md
2. README.md
3. docs/Gestor_Redes_Sociais.md
4. docs/PROGRESSO.md
5. prompts/I1.md
6. qa/README.md
7. qa/casos.json

Analisa também os restantes ficheiros de apoio
e as prompts dos incrementos I2 a I6 para
compreenderes a arquitetura global e as
dependências futuras.

FASE 2 — VERIFICAÇÃO DO AMBIENTE

Verifica o ambiente de desenvolvimento Windows 11:

- Node.js e npm.
- Git.
- Docker.
- Supabase CLI.
- FFmpeg e FFprobe.
- Playwright.
- Dependências e versões instaladas.
- Configurações existentes.
- Eventuais incompatibilidades.
- Disponibilidade dos conectores MCP relevantes.

Executa a verificação de integridade:

node --test qa/verificar-pacote.mjs

Identifica dependências em falta e apresenta
as soluções necessárias.

FASE 3 — ARQUITETURA

Analisa a arquitetura proposta e confirma
a sua compatibilidade com os seis incrementos.

Utiliza preferencialmente:

- Next.js.
- React.
- TypeScript estrito.
- Supabase.
- PostgreSQL.
- Supabase Auth.
- Supabase Storage.
- Tailwind CSS, se adequado.
- Playwright.
- Vitest.
- GitHub Actions.

A arquitetura deverá ser modular, escalável,
responsiva e preparada para uma futura
comercialização como plataforma SaaS multimarca.

FASE 4 — IMPLEMENTAÇÃO DO INCREMENTO I1

Executa todas as instruções do ficheiro:

prompts/I1.md

Implementa efetivamente:

- Estrutura inicial da aplicação.
- Configuração do frontend e backend.
- Base de dados local.
- Migrações.
- Autenticação.
- Gestão de utilizadores.
- Perfis e permissões.
- Isolamento entre marcas.
- Políticas RLS.
- Biblioteca privada de vídeos.
- Carregamento múltiplo de vídeos.
- Pré-visualização.
- Miniaturas.
- Gestão de versões.
- Deteção de duplicados.
- Recuperação de carregamentos interrompidos.
- Validação de ficheiros.
- Interface responsiva.
- Tratamento de erros.

Utiliza os seis vídeos sintéticos disponibilizados
na pasta qa/fixtures/videos/.

FASE 5 — QUALIDADE E TESTES

Implementa e executa os testes previstos para I1:

QA-01 a QA-06.

Configura os testes unitários, de integração,
API, base de dados e Playwright.

Sempre que encontrares um erro:

1. Identifica a causa.
2. Corrige a implementação.
3. Acrescenta um teste de regressão.
4. Repete os testes afetados.
5. Regista o resultado.

Não alteres os critérios de aceitação apenas
para fazer passar os testes.

FASE 6 — VALIDAÇÃO FINAL

Coloca a aplicação a funcionar localmente.

Apresenta o endereço localhost para que eu
possa visualizar e testar a plataforma.

Verifica o funcionamento em diferentes
resoluções de computador, tablet e telemóvel.

Atualiza:

- README.md
- docs/PROGRESSO.md
- docs/qa/I1.md

REGRAS OBRIGATÓRIAS

- Comunica sempre em português de Portugal.
- Utiliza português de Portugal na interface.
- Utiliza o fuso horário Europe/Lisbon.
- Preserva toda a documentação existente.
- Não apagues ficheiros do projeto sem autorização.
- Não exponhas credenciais.
- Não utilizes bases de dados de produção.
- Não efetues publicações reais nas redes sociais.
- Não efetues alterações remotas ou deployment.
- Não efetues commits ou push sem autorização.
- Utiliza serviços locais e dados de teste.
- Não inventes resultados de testes.
- Distingue funcionalidades implementadas,
  simuladas, testadas e pendentes.

Apresenta inicialmente um plano de execução
resumido e começa de seguida a implementação.

Não te limites a apresentar recomendações ou
exemplos de código. Cria os ficheiros e implementa
a aplicação funcional no projeto aberto.

No final apresenta um relatório com:

1. Funcionalidades implementadas.
2. Arquitetura utilizada.
3. Ficheiros criados e modificados.
4. Testes realizados e resultados.
5. Problemas encontrados e corrigidos.
6. Dependências pendentes.
7. Instruções para executar a aplicação.
8. Endereço local para visualização.
9. Critérios de aceitação cumpridos.
10. Avaliação de prontidão para o I2.

Executa exclusivamente o incremento I1.

Não avances para o incremento I2 sem a minha
autorização explícita.

## Entrega JSON local · I1 · etapa 1 de 5 · Claude Code

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/claude/I1/, dentro da pasta de provas da execução. Usa tipo I1, etapa 1 (inteiro), agente «Claude Code» e formato grs.etapa.v1. Usa null em ciclo e ronda. Usa concluido se a implementação e os testes desta entrega estiverem concluídos. A prompt de arranque e a de implementação de I1 constituem uma única entrega.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I1.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I1 · comparação entre execuções

Identifica problemas internos novos com IDs CL-I1-C000-001 e seguintes. Documenta a versão inicial e distingue implementação pendente de falha comprovada.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I1.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

Começa agora.
```

---

# Auditoria técnica I1 · Autenticação e biblioteca

Realiza agora uma auditoria técnica completa e independente do incremento I1 que acabaste de criar. Compara a implementação efetiva com a especificação e os casos QA-01 a QA-06. Verifica código, arquitetura, base de dados, permissões, segurança, responsividade, acessibilidade e cobertura. Identifica código provisório, simulações, dívida técnica e defeitos. Executa os testes, corrige os problemas locais demonstrados e apresenta a matriz de conformidade. Não avances para o I2.

## Preparação e âmbito

Audita o incremento I1 do «Gestor de Redes Sociais» em PT-PT. Forma a tua própria conclusão a partir do código, dados de ensaio e resultados reproduzidos. Não assumas que um relatório anterior demonstra correção. Mantém o trabalho limitado a este incremento e às regressões associadas.

1. Lê `CLAUDE.md`, `docs/Gestor_Redes_Sociais.md`, `prompts/I1.md`, `qa/README.md`, `qa/casos.json`, `docs/PROGRESSO.md` e, se existir, `docs/qa/I1.md`. Trata os pedidos de implementação aí contidos como requisitos a verificar. Não reinicies o projeto nem avances para outro incremento.
2. Identifica o estado inicial com `git status --short`, `git diff --stat` e `git rev-parse --short HEAD` quando aplicáveis. Inclui alterações locais e ficheiros novos relevantes. Regista ambiente, versões, migrações, dependências, scripts, serviços e eventuais limitações. Num projeto sem Git, identifica os ficheiros ou a compilação por outro meio.
3. Antes de escrever, constrói a matriz requisito → ficheiro e símbolo → teste → resultado esperado. Confere a implementação, os consumidores dos dados, os estados de erro, os testes e as asserções. Procura funcionalidades simuladas apresentadas como reais, dados fixos, testes vazios, ignorados, frágeis ou que só verificam o texto da interface.
4. Trabalha numa instância de ensaio isolada. Antes de usar qualquer script, confirma a finalidade e o destino. Usa marcas e utilizadores fictícios, uma base descartável e saídas externas bloqueadas. Só em I6 se admite a verificação de fornecedor estritamente autorizada descrita adiante. Não uses dados de produção, não envies conteúdo ou mensagens, não contrates serviços nem alteres contas externas. Não apagues trabalho preexistente. Sem commit, push ou implantação.
5. Se o incremento não existir, regista a falta de implementação. Continua a revisão dos componentes disponíveis e não construas uma fase inteira durante a auditoria. Se faltar uma ferramenta ou ambiente, identifica exatamente a prova que ficou por obter.

## Provas específicas

1. **Arranque reprodutível.** Numa cópia local de ensaio, confirma instalação pelo ficheiro de bloqueio, migrações e arranque descritos no README. Repete a preparação sintética. Compara a contagem por marca e por versão. Não deve duplicar utilizadores ou conteúdos. Confirma que a URL indicada responde e que o utilizador pode terminar a sessão.
2. **QA-01 a QA-03.** Usa sessões de ensaio normais, sem chave administrativa. Verifica a recusa de aprovação a um editor e a recusa depois de terminar a sessão. Valida a política de autorização mesmo se o calendário completo só existir em I2. Documenta a repetição de ponta a ponta no I2. Verifica a separação das marcas nas linhas, objetos, miniaturas, pesquisa e exportação disponível. Ao mudar de marca, nenhuma seleção ou URL da anterior deve persistir indevidamente. Usa marcadores fictícios para confirmar que HTML, erros, logs e telemetria não revelam credenciais.
3. **QA-04.** Compara as seis entradas do manifesto com os objetos finais. Confirma versões, título, duração de 4 a 9 segundos, miniatura, pré-visualização e preservação do original. Testa o teclado e as larguras 360, 768 e 1440. A confirmação de imagem, pulso sonoro e comandos num telemóvel real é humana. Emulação só cobre a apresentação.
4. **QA-05.** Força partes pequenas na instância de teste. Interrompe a transferência, retoma, compara integridade com o manifesto e repete o envio. Exige um único objeto completo e aviso de duplicação dentro da marca. A existência de um ficheiro noutra marca não pode ser revelada.
5. **QA-06.** Em pasta temporária usa ficheiro truncado, texto com extensão de vídeo e limite de cinco segundos no destino simulado. Compara bb01, bb02 e bb03. O vídeo no limite deve ser aceite, o mais longo deve ser bloqueado apenas nesse destino e nenhum ficheiro inválido pode ficar disponível como válido.

## Condição da fase

Fecha os três P0 no âmbito de I1. Explicita as limitações de qualquer função ainda dependente de I2 e a prova humana de QA-04. O carregamento, a sessão e a separação de marcas têm de ser demonstrados com serviços locais reais. Não declares o I1 pronto com base apenas nos testes do pacote.

## Mapa de controlo da fase

Usa os passos e condições integrais de cada ID em `qa/casos.json`. Os IDs de regressão que não constam desta tabela devem ser registados à parte.

| ID | Prioridade | Método | Cenário |
|---|---|---|---|
| QA-01 | P0 | Automático | Sessão e função |
| QA-02 | P0 | Automático | Duas marcas de teste |
| QA-03 | P0 | Automático | Credenciais fictícias |
| QA-04 | P1 | Misto | Seis MP4 de teste |
| QA-05 | P1 | Automático | Falha de rede |
| QA-06 | P1 | Automático | MP4 inválido |

## Executa, corrige e confirma

- Confirma os comandos no repositório, seleciona os equivalentes do gestor de pacotes existente e separa as suítes por camada. Estes exemplos de PowerShell pressupõem serviços de QA prontos, dispositivo de teste quando aplicável e uma base de ensaio identificada. Se necessário, usa `npm run qa:start` noutro terminal conforme o README. Não tentes lançar processos duplicados.
- Regista primeiro a situação encontrada, incluindo a execução anterior às correções. O filtro Playwright é apenas uma seleção de percursos de interface. Confirma com a listagem de testes, com o catálogo e com as outras suítes que os casos obrigatórios têm provas. Não contes verificações do pacote ou do protótipo como resultados funcionais. Um comando sem testes recolhidos não prova aprovação.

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

- Para cada defeito demonstrável, regista prioridade, impacto, ficheiro e símbolo, passos, esperado, observado e evidência sem dados pessoais. Começa pelos P0. Se o problema for local e estiver no âmbito, cria um teste de regressão que reproduza a falha, aplica a menor correção necessária e repete o teste e a regressão afetada. Mantém a evidência de antes e depois. Se a ação for irreversível, externa ou fora do âmbito, descreve a ação necessária e deixa-a pendente.
- Não enfraqueças critérios, não uses esperas fixas para disfarçar problemas e não aproves um teste instável por ter passado numa repetição. Preserva os testes, dados e relatórios originais. Uma parte manual só passa com evidência humana identificável. Uma simulação não prova que o fornecedor real funciona.

## Entregáveis e decisão

1. Cria `docs/auditorias/I1.md` com base em `docs/auditorias/MODELO.md`. Se já existir, preserva a execução anterior e acrescenta uma secção datada. Atualiza `docs/PROGRESSO.md` sem substituir o relatório de implementação. Guarda rastos e resultados técnicos sanitizados em `artifacts/auditorias/I1/<execucao>/` fora do controlo de versões.
2. Inclui comandos efetivamente executados, códigos de saída, testes recolhidos, ambiente, documentos em falta, matriz por ID e variante, observações de revisão estática, resultados reproduzidos e passos manuais ainda necessários. Distingue o estado antes e depois de cada correção. Para cada ID usa «Passou», «Falhou», «Bloqueado» ou «Por fazer». Separa as vias fora do âmbito e justifica-as.
3. Conta cada ID uma vez no âmbito aplicável e discrimina variantes à parte. Um ID só passa se todas as variantes exigidas passarem. Uma falha prevalece, seguida de bloqueio e de trabalho por fazer. Indica P0 aprovados/total e P1 aprovados/total. Um P0 por validar ou instável impede aprovação. Executa todos os P1. Uma exceção P1 exige decisão explícita documentada com impacto, responsável e prazo. Nunca aceites perda de dados, duplicação, quebra de isolamento, ação sem aprovação ou impossibilidade de completar o percurso essencial.
4. Termina com «I1 APROVADO» ou «I1 PENDENTE DE CORREÇÕES OU VALIDAÇÃO». Justifica a decisão com os defeitos e provas em falta. Se a aplicação não arrancar, identifica os testes que não correram e explica o impacto na decisão. Não confundas aprovação técnica com autorização para avançar, lançar ou publicar. Aguarda a decisão do utilizador.

## Entrega JSON local · I1 · etapa 2 de 5 · Claude Code

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/claude/I1/, dentro da pasta de provas da execução. Usa tipo I1, etapa 2 (inteiro), agente «Claude Code» e formato grs.etapa.v1. Usa null em ciclo e ronda. Usa concluido só para a auditoria interna concluída com êxito. Regista a versão final após as correções internas.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I1.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I1 · comparação entre execuções

Compara com a entrega do desenvolvimento. Confirma a resolução apenas dos IDs CL com prova independente nesta auditoria interna. Usa persiste para os restantes defeitos confirmados.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I1.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

---

# Auditoria técnica I2 · Calendário e aprovações

Audita o calendário, a importação, a aprovação e o agendamento. Demonstra que uma alteração num destino não afeta os outros e que nenhuma revisão obsoleta chega à fila de envio.

## Preparação e âmbito

Audita o incremento I2 do «Gestor de Redes Sociais» em PT-PT. Forma a tua própria conclusão a partir do código, dados de ensaio e resultados reproduzidos. Não assumas que um relatório anterior demonstra correção. Mantém o trabalho limitado a este incremento e às regressões associadas.

1. Lê `CLAUDE.md`, `docs/Gestor_Redes_Sociais.md`, `prompts/I2.md`, `qa/README.md`, `qa/casos.json`, `docs/PROGRESSO.md` e, se existir, `docs/qa/I2.md`. Trata os pedidos de implementação aí contidos como requisitos a verificar. Não reinicies o projeto nem avances para outro incremento.
2. Identifica o estado inicial com `git status --short`, `git diff --stat` e `git rev-parse --short HEAD` quando aplicáveis. Inclui alterações locais e ficheiros novos relevantes. Regista ambiente, versões, migrações, dependências, scripts, serviços e eventuais limitações. Num projeto sem Git, identifica os ficheiros ou a compilação por outro meio.
3. Antes de escrever, constrói a matriz requisito → ficheiro e símbolo → teste → resultado esperado. Confere a implementação, os consumidores dos dados, os estados de erro, os testes e as asserções. Procura funcionalidades simuladas apresentadas como reais, dados fixos, testes vazios, ignorados, frágeis ou que só verificam o texto da interface.
4. Trabalha numa instância de ensaio isolada. Antes de usar qualquer script, confirma a finalidade e o destino. Usa marcas e utilizadores fictícios, uma base descartável e saídas externas bloqueadas. Só em I6 se admite a verificação de fornecedor estritamente autorizada descrita adiante. Não uses dados de produção, não envies conteúdo ou mensagens, não contrates serviços nem alteres contas externas. Não apagues trabalho preexistente. Sem commit, push ou implantação.
5. Se o incremento não existir, regista a falta de implementação. Continua a revisão dos componentes disponíveis e não construas uma fase inteira durante a auditoria. Se faltar uma ferramenta ou ambiente, identifica exatamente a prova que ficou por obter.

## Provas específicas

1. **QA-07 · Importação.** Usa as duas marcas do I1 e os seis objetos sintéticos. Com `qa/fixtures/validacao.csv`, exige duas linhas válidas e erros nas linhas físicas 4 e 5. Confere acentos e verifica por consulta à base que a pré-visualização não grava dados. Rejeita uma confirmação desatualizada. Dois cliques na mesma confirmação não podem criar duas séries.
2. **QA-08 · Independência.** Fixa os relógios do servidor e do navegador em 2027-01-03T10:00:00Z. Importa `semana.csv`. Confirma quatro destinos para três vídeos. Aprova e guarda identificadores, estados, horários e revisões. Muda só Facebook de 04/01/2027 às 18h30 para as 20h00. Recarrega. Compara a interface, API e base. Apenas Facebook deve perder a aprovação. Numa segunda sessão tenta guardar a revisão anterior. Exige recusa sem perda do trabalho mais recente.
3. **QA-09 · Ordem.** Move um vídeo por teclado e por arrastamento. Bloqueia a sexta-feira e altera os intervalos. Confirma a pré-visualização antes de gravar, a data preservada e a ordem após recarregar. Testa uma sequência estrita em duas contas e uma independente. A dependência só se aplica à conta certa.
4. **QA-10 · Hora civil.** Em Europe/Lisbon verifica 28/03/2027 às 01h30, hora inexistente, e 31/10/2027 às 01h30, hora repetida. Recusa a primeira. Na segunda exige seleção explícita e testa separadamente os instantes 00h30Z e 01h30Z. Confirma UTC, valor local e uma única execução por intenção. Testa também uma data passada.
5. **QA-11 e QA-12 · Agendador.** Fecha o contexto do navegador, mantém o processo local em funcionamento e avança o relógio do servidor. Conta o efeito no simulador externo à interface. Uma tarefa válida produz um efeito. Um cancelamento anterior ou uma marca pausada produzem zero. Uma pausa numa marca não bloqueia a outra.
6. **QA-13 e QA-14 · Autorizações.** Com sessões separadas de autor e aprovador, muda individualmente a hora, texto, ficheiro e conta após aprovação. Verifica a recusa da revisão anterior no servidor e no consumidor. Faz uma aprovação em lote com um destino inelegível e regista o resultado por destino. Repete QA-01 pelo percurso completo e QA-02 com dados de outra marca.
7. **QA-32 e QA-33 · Acessibilidade.** Testa calendário, editor e diálogo nos nove pares de Chromium, Firefox e WebKit com 360, 768 e 1440 píxeis. Corre axe após abrir cada estado relevante. Pede validação humana com teclado, Edge, NVDA, zoom a 200%, anúncio de erros e devolução de foco. Guarda resultados por combinação.

## Condição da fase

A matriz principal inclui dez IDs e seis P0. Acrescenta regressão QA-01 a QA-06 separadamente. Exige prova persistida para a alteração isolada, para a mudança de hora e para o bloqueio de revisões inválidas. Se o consumidor for simulado, indica a fronteira da prova e agenda a repetição com o processo definitivo no I3. Não avances para o I3.

## Mapa de controlo da fase

Usa os passos e condições integrais de cada ID em `qa/casos.json`. Os IDs de regressão que não constam desta tabela devem ser registados à parte.

| ID | Prioridade | Método | Cenário |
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

## Executa, corrige e confirma

- Confirma os comandos no repositório, seleciona os equivalentes do gestor de pacotes existente e separa as suítes por camada. Estes exemplos de PowerShell pressupõem serviços de QA prontos, dispositivo de teste quando aplicável e uma base de ensaio identificada. Se necessário, usa `npm run qa:start` noutro terminal conforme o README. Não tentes lançar processos duplicados.
- Regista primeiro a situação encontrada, incluindo a execução anterior às correções. O filtro Playwright é apenas uma seleção de percursos de interface. Confirma com a listagem de testes, com o catálogo e com as outras suítes que os casos obrigatórios têm provas. Não contes verificações do pacote ou do protótipo como resultados funcionais. Um comando sem testes recolhidos não prova aprovação.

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

- Para cada defeito demonstrável, regista prioridade, impacto, ficheiro e símbolo, passos, esperado, observado e evidência sem dados pessoais. Começa pelos P0. Se o problema for local e estiver no âmbito, cria um teste de regressão que reproduza a falha, aplica a menor correção necessária e repete o teste e a regressão afetada. Mantém a evidência de antes e depois. Se a ação for irreversível, externa ou fora do âmbito, descreve a ação necessária e deixa-a pendente.
- Não enfraqueças critérios, não uses esperas fixas para disfarçar problemas e não aproves um teste instável por ter passado numa repetição. Preserva os testes, dados e relatórios originais. Uma parte manual só passa com evidência humana identificável. Uma simulação não prova que o fornecedor real funciona.

## Entregáveis e decisão

1. Cria `docs/auditorias/I2.md` com base em `docs/auditorias/MODELO.md`. Se já existir, preserva a execução anterior e acrescenta uma secção datada. Atualiza `docs/PROGRESSO.md` sem substituir o relatório de implementação. Guarda rastos e resultados técnicos sanitizados em `artifacts/auditorias/I2/<execucao>/` fora do controlo de versões.
2. Inclui comandos efetivamente executados, códigos de saída, testes recolhidos, ambiente, documentos em falta, matriz por ID e variante, observações de revisão estática, resultados reproduzidos e passos manuais ainda necessários. Distingue o estado antes e depois de cada correção. Para cada ID usa «Passou», «Falhou», «Bloqueado» ou «Por fazer». Separa as vias fora do âmbito e justifica-as.
3. Conta cada ID uma vez no âmbito aplicável e discrimina variantes à parte. Um ID só passa se todas as variantes exigidas passarem. Uma falha prevalece, seguida de bloqueio e de trabalho por fazer. Indica P0 aprovados/total e P1 aprovados/total. Um P0 por validar ou instável impede aprovação. Executa todos os P1. Uma exceção P1 exige decisão explícita documentada com impacto, responsável e prazo. Nunca aceites perda de dados, duplicação, quebra de isolamento, ação sem aprovação ou impossibilidade de completar o percurso essencial.
4. Termina com «I2 APROVADO» ou «I2 PENDENTE DE CORREÇÕES OU VALIDAÇÃO». Justifica a decisão com os defeitos e provas em falta. Se a aplicação não arrancar, identifica os testes que não correram e explica o impacto na decisão. Não confundas aprovação técnica com autorização para avançar, lançar ou publicar. Aguarda a decisão do utilizador.

## Entrega JSON local · I2 · etapa 2 de 5 · Claude Code

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/claude/I2/, dentro da pasta de provas da execução. Usa tipo I2, etapa 2 (inteiro), agente «Claude Code» e formato grs.etapa.v1. Usa null em ciclo e ronda. Usa concluido só para a auditoria interna concluída com êxito. Regista a versão final após as correções internas.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I2.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I2 · comparação entre execuções

Compara com a entrega do desenvolvimento. Confirma a resolução apenas dos IDs CL com prova independente nesta auditoria interna. Usa persiste para os restantes defeitos confirmados.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I2.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

---

# Auditoria técnica I3 · Fila e recuperação

Audita a execução persistente da fila, integrações simuladas, recuperação de falhas e publicação assistida no TikTok. A prova principal é a contagem de efeitos aceites pelo simulador em conjunto com o histórico local.

## Preparação e âmbito

Audita o incremento I3 do «Gestor de Redes Sociais» em PT-PT. Forma a tua própria conclusão a partir do código, dados de ensaio e resultados reproduzidos. Não assumas que um relatório anterior demonstra correção. Mantém o trabalho limitado a este incremento e às regressões associadas.

1. Lê `CLAUDE.md`, `docs/Gestor_Redes_Sociais.md`, `prompts/I3.md`, `qa/README.md`, `qa/casos.json`, `docs/PROGRESSO.md` e, se existir, `docs/qa/I3.md`. Trata os pedidos de implementação aí contidos como requisitos a verificar. Não reinicies o projeto nem avances para outro incremento.
2. Identifica o estado inicial com `git status --short`, `git diff --stat` e `git rev-parse --short HEAD` quando aplicáveis. Inclui alterações locais e ficheiros novos relevantes. Regista ambiente, versões, migrações, dependências, scripts, serviços e eventuais limitações. Num projeto sem Git, identifica os ficheiros ou a compilação por outro meio.
3. Antes de escrever, constrói a matriz requisito → ficheiro e símbolo → teste → resultado esperado. Confere a implementação, os consumidores dos dados, os estados de erro, os testes e as asserções. Procura funcionalidades simuladas apresentadas como reais, dados fixos, testes vazios, ignorados, frágeis ou que só verificam o texto da interface.
4. Trabalha numa instância de ensaio isolada. Antes de usar qualquer script, confirma a finalidade e o destino. Usa marcas e utilizadores fictícios, uma base descartável e saídas externas bloqueadas. Só em I6 se admite a verificação de fornecedor estritamente autorizada descrita adiante. Não uses dados de produção, não envies conteúdo ou mensagens, não contrates serviços nem alteres contas externas. Não apagues trabalho preexistente. Sem commit, push ou implantação.
5. Se o incremento não existir, regista a falta de implementação. Continua a revisão dos componentes disponíveis e não construas uma fase inteira durante a auditoria. Se faltar uma ferramenta ou ambiente, identifica exatamente a prova que ficou por obter.

## Provas específicas

1. **QA-15 · Concorrência.** Numa fila isolada, faz dois processos disputar a mesma tarefa. Simula duplo clique. Regista identificador de intenção, revisão, reserva, tentativas e aceitações do simulador. Confirma uma única aceitação e que uma publicação intencionalmente agendada para outra data continua possível. Verifica que uma resposta tardia de uma reserva caducada não altera o estado mais recente.
2. **QA-16 · Aceitação incerta.** Faz o simulador aceitar e interromper a resposta. Para apenas o processo de ensaio, deixa a reserva caducar e reinicia-o. Repete com referência remota recuperável e sem ela. No primeiro caso comprova a consulta e reconciliação. No segundo exige REVIEW_REQUIRED e zero novas tentativas enquanto não houver prova. Preserva a sequência antes/depois. Uma restrição de unicidade local não substitui a contagem remota.
3. **QA-17 e QA-18 · Isolamento de falhas.** Faz Instagram aceitar, Facebook recusar antes de aceitar e LinkedIn ficar pendente. Recupera só Facebook. Simula 429 com prazo de espera e 503 com recusa comprovada. Verifica tempos, limite de repetições, ausência de repetição imediata, autonomia das outras contas e suspensão quando não se consegue confirmar quem aceitou.
4. **QA-19 e QA-20 · Autorizações e eventos.** Num fornecedor fictício revoga o acesso entre aprovação e execução. Entrega um evento sem validação, dois iguais válidos e um antigo. Confirma suspensão da conta afetada, zero envios indevidos e ausência de regressão do histórico. Uma alteração legítima de visibilidade posterior deve continuar representável.
5. **QA-21 a QA-25 · Assistido.** Confirma conta, revisão, hora, MP4 privado, cópia da legenda e lembrete único. Sem permissão para publicar, recusa a operação no servidor. Para agendamento nativo, mostra «agendado externamente» e depois «por verificar» se a hora passar sem prova. Não faças segundo envio. Distingue confirmação manual, confirmação da API e visibilidade pública. Em Android e iPhone, o revisor para antes da publicação. Um revisor editorial confirma direitos, promoção da marca, eventual parceria e IA realista.
6. **QA-37 · Capacidades.** Inventaria por conta os modos ativos, permissões e origem da prova. Sem API real ativa, comprova o bloqueio e o percurso assistido com revisão humana. Identifica expressamente a falta de confirmação externa. Uma via prometida como ativa mas sem prova fica bloqueada.

## Condição da fase

Repete QA-01 a QA-14, com QA-11 a QA-14 no processo definitivo. A matriz principal tem doze IDs, onze P0. Anexa uma tabela «intenção / chamadas / aceitações / reconciliação / estado local / visibilidade». Zero duplicações, zero envios sem aprovação e nenhuma repetição às cegas são obrigatórios. Intercetar apenas pedidos do navegador não prova o comportamento no servidor. Não avances para o I4.

## Mapa de controlo da fase

Usa os passos e condições integrais de cada ID em `qa/casos.json`. Os IDs de regressão que não constam desta tabela devem ser registados à parte.

| ID | Prioridade | Método | Cenário |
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

## Executa, corrige e confirma

- Confirma os comandos no repositório, seleciona os equivalentes do gestor de pacotes existente e separa as suítes por camada. Estes exemplos de PowerShell pressupõem serviços de QA prontos, dispositivo de teste quando aplicável e uma base de ensaio identificada. Se necessário, usa `npm run qa:start` noutro terminal conforme o README. Não tentes lançar processos duplicados.
- Regista primeiro a situação encontrada, incluindo a execução anterior às correções. O filtro Playwright é apenas uma seleção de percursos de interface. Confirma com a listagem de testes, com o catálogo e com as outras suítes que os casos obrigatórios têm provas. Não contes verificações do pacote ou do protótipo como resultados funcionais. Um comando sem testes recolhidos não prova aprovação.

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

- Para cada defeito demonstrável, regista prioridade, impacto, ficheiro e símbolo, passos, esperado, observado e evidência sem dados pessoais. Começa pelos P0. Se o problema for local e estiver no âmbito, cria um teste de regressão que reproduza a falha, aplica a menor correção necessária e repete o teste e a regressão afetada. Mantém a evidência de antes e depois. Se a ação for irreversível, externa ou fora do âmbito, descreve a ação necessária e deixa-a pendente.
- Não enfraqueças critérios, não uses esperas fixas para disfarçar problemas e não aproves um teste instável por ter passado numa repetição. Preserva os testes, dados e relatórios originais. Uma parte manual só passa com evidência humana identificável. Uma simulação não prova que o fornecedor real funciona.

## Entregáveis e decisão

1. Cria `docs/auditorias/I3.md` com base em `docs/auditorias/MODELO.md`. Se já existir, preserva a execução anterior e acrescenta uma secção datada. Atualiza `docs/PROGRESSO.md` sem substituir o relatório de implementação. Guarda rastos e resultados técnicos sanitizados em `artifacts/auditorias/I3/<execucao>/` fora do controlo de versões.
2. Inclui comandos efetivamente executados, códigos de saída, testes recolhidos, ambiente, documentos em falta, matriz por ID e variante, observações de revisão estática, resultados reproduzidos e passos manuais ainda necessários. Distingue o estado antes e depois de cada correção. Para cada ID usa «Passou», «Falhou», «Bloqueado» ou «Por fazer». Separa as vias fora do âmbito e justifica-as.
3. Conta cada ID uma vez no âmbito aplicável e discrimina variantes à parte. Um ID só passa se todas as variantes exigidas passarem. Uma falha prevalece, seguida de bloqueio e de trabalho por fazer. Indica P0 aprovados/total e P1 aprovados/total. Um P0 por validar ou instável impede aprovação. Executa todos os P1. Uma exceção P1 exige decisão explícita documentada com impacto, responsável e prazo. Nunca aceites perda de dados, duplicação, quebra de isolamento, ação sem aprovação ou impossibilidade de completar o percurso essencial.
4. Termina com «I3 APROVADO» ou «I3 PENDENTE DE CORREÇÕES OU VALIDAÇÃO». Justifica a decisão com os defeitos e provas em falta. Se a aplicação não arrancar, identifica os testes que não correram e explica o impacto na decisão. Não confundas aprovação técnica com autorização para avançar, lançar ou publicar. Aguarda a decisão do utilizador.

## Entrega JSON local · I3 · etapa 2 de 5 · Claude Code

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/claude/I3/, dentro da pasta de provas da execução. Usa tipo I3, etapa 2 (inteiro), agente «Claude Code» e formato grs.etapa.v1. Usa null em ciclo e ronda. Usa concluido só para a auditoria interna concluída com êxito. Regista a versão final após as correções internas.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I3.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I3 · comparação entre execuções

Compara com a entrega do desenvolvimento. Confirma a resolução apenas dos IDs CL com prova independente nesta auditoria interna. Usa persiste para os restantes defeitos confirmados.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I3.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

---

# Auditoria técnica I4 · Indicadores e CRM

Audita indicadores, origem dos pedidos, custos e CRM através de um cálculo independente. Confirma que as decisões comerciais mostradas ao utilizador decorrem dos eventos corretos, sem dados inventados nem contagem dupla.

## Preparação e âmbito

Audita o incremento I4 do «Gestor de Redes Sociais» em PT-PT. Forma a tua própria conclusão a partir do código, dados de ensaio e resultados reproduzidos. Não assumas que um relatório anterior demonstra correção. Mantém o trabalho limitado a este incremento e às regressões associadas.

1. Lê `CLAUDE.md`, `docs/Gestor_Redes_Sociais.md`, `prompts/I4.md`, `qa/README.md`, `qa/casos.json`, `docs/PROGRESSO.md` e, se existir, `docs/qa/I4.md`. Trata os pedidos de implementação aí contidos como requisitos a verificar. Não reinicies o projeto nem avances para outro incremento.
2. Identifica o estado inicial com `git status --short`, `git diff --stat` e `git rev-parse --short HEAD` quando aplicáveis. Inclui alterações locais e ficheiros novos relevantes. Regista ambiente, versões, migrações, dependências, scripts, serviços e eventuais limitações. Num projeto sem Git, identifica os ficheiros ou a compilação por outro meio.
3. Antes de escrever, constrói a matriz requisito → ficheiro e símbolo → teste → resultado esperado. Confere a implementação, os consumidores dos dados, os estados de erro, os testes e as asserções. Procura funcionalidades simuladas apresentadas como reais, dados fixos, testes vazios, ignorados, frágeis ou que só verificam o texto da interface.
4. Trabalha numa instância de ensaio isolada. Antes de usar qualquer script, confirma a finalidade e o destino. Usa marcas e utilizadores fictícios, uma base descartável e saídas externas bloqueadas. Só em I6 se admite a verificação de fornecedor estritamente autorizada descrita adiante. Não uses dados de produção, não envies conteúdo ou mensagens, não contrates serviços nem alteres contas externas. Não apagues trabalho preexistente. Sem commit, push ou implantação.
5. Se o incremento não existir, regista a falta de implementação. Continua a revisão dos componentes disponíveis e não construas uma fase inteira durante a auditoria. Se faltar uma ferramenta ou ambiente, identifica exatamente a prova que ficou por obter.

## Provas específicas

1. **QA-26 · Valores de controlo.** Carrega `qa/fixtures/metricas.csv` numa campanha sintética independente da agenda futura. Antes de consultar os valores da aplicação, calcula os resultados com uma pequena consulta ou folha de referência que não importe o código de cálculo do produto. Mostra fórmula, numerador, denominador, unidade, valor exato e arredondamento apresentado.
2. **Repetição e agregação.** Importa o lote duas vezes e compara as quatro referências. Introduz uma correção datada de um acumulado. Verifica o histórico sem soma de acumulados. Compara janelas de 24 h, 72 h, 7 e 28 dias a partir da publicação efetiva. Não inventes observações intermédias. Confere filtros por conta, formato, orgânico/pago, marca e campanha.
3. **QA-27 · Atribuição.** Simula clique no WhatsApp sem formulário, dois envios do mesmo formulário, dois cliques sociais, qualificação, proposta e adjudicação tardia. Exige uma só oportunidade, última origem válida com a primeira preservada, clique isolado sem qualificação e origem desconhecida quando faltar prova. Com a regra inicial de 168 h em UTC, testa exatamente o limite, um segundo mais antigo e um clique posterior ao pedido. Se a configuração tiver mudado, demonstra a regra aprovada e a diferença.
4. **Custos.** Distribui um custo partilhado entre dois destinos e reconcilia com o total original. Distingue cliente novo, contacto e obra. Confere taxas de interação, frequência, conclusão, pedidos, custo de aquisição, ROAS e ROI. Não confundas faturação e margem. Impede a leitura de informação comercial por um perfil sem permissão, incluindo exportações.
5. **QA-28 · Reconciliação.** Compara a mesma publicação e janela na base, API, interface, CSV e PDF. Confirma fonte, fuso, última atualização, filtros e rótulo do denominador. Pede validação humana com exportação nativa autorizada. Se só existir uma referência sintética, classifica a comparação externa como pendente. Confirma ainda que a consulta para o assistente preserva valores, âmbito e limitações.

## Resultados de referência

| Amostra | Verificação independente |
|---|---|
| pub01 | 160 / 20 000 × 100 = 0,8% de CTR e 0,15 qualificados por mil |
| pub02 | 150 / 10 000 × 100 = 1,5% de CTR e 0,9 qualificados por mil |
| Ambas | 310 / 30 000 × 100 ≈ 1,0333%. Reprova a média simples de 1,15% |
| pub03 e pub04 | CTR N/D nas duas. Distingue zero de ausência no valor de origem |
| 300 € de marketing, 6 contactos, margem pré-marketing de 900 € | 50 € por contacto e 200% de ROI. Sem margem, ROI N/D |

## Condição da fase

Confirma pub01 como líder em visualizações e cliques totais e pub02 em pedidos qualificados. Repete QA-01 a QA-25 com destaque para QA-02 e a confirmação que define a janela de análise. Apresenta discrepâncias por fonte e impacto. Diferenças sem explicação, acesso indevido ou uma duplicação comercial impedem o fecho do percurso afetado. Não avances para o I5.

## Mapa de controlo da fase

Usa os passos e condições integrais de cada ID em `qa/casos.json`. Os IDs de regressão que não constam desta tabela devem ser registados à parte.

| ID | Prioridade | Método | Cenário |
|---|---|---|---|
| QA-26 | P1 | Automático | Taxas de referência |
| QA-27 | P0 | Automático | Atribuição e duplicados |
| QA-28 | P1 | Misto | Reconciliação |

## Executa, corrige e confirma

- Confirma os comandos no repositório, seleciona os equivalentes do gestor de pacotes existente e separa as suítes por camada. Estes exemplos de PowerShell pressupõem serviços de QA prontos, dispositivo de teste quando aplicável e uma base de ensaio identificada. Se necessário, usa `npm run qa:start` noutro terminal conforme o README. Não tentes lançar processos duplicados.
- Regista primeiro a situação encontrada, incluindo a execução anterior às correções. O filtro Playwright é apenas uma seleção de percursos de interface. Confirma com a listagem de testes, com o catálogo e com as outras suítes que os casos obrigatórios têm provas. Não contes verificações do pacote ou do protótipo como resultados funcionais. Um comando sem testes recolhidos não prova aprovação.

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

- Para cada defeito demonstrável, regista prioridade, impacto, ficheiro e símbolo, passos, esperado, observado e evidência sem dados pessoais. Começa pelos P0. Se o problema for local e estiver no âmbito, cria um teste de regressão que reproduza a falha, aplica a menor correção necessária e repete o teste e a regressão afetada. Mantém a evidência de antes e depois. Se a ação for irreversível, externa ou fora do âmbito, descreve a ação necessária e deixa-a pendente.
- Não enfraqueças critérios, não uses esperas fixas para disfarçar problemas e não aproves um teste instável por ter passado numa repetição. Preserva os testes, dados e relatórios originais. Uma parte manual só passa com evidência humana identificável. Uma simulação não prova que o fornecedor real funciona.

## Entregáveis e decisão

1. Cria `docs/auditorias/I4.md` com base em `docs/auditorias/MODELO.md`. Se já existir, preserva a execução anterior e acrescenta uma secção datada. Atualiza `docs/PROGRESSO.md` sem substituir o relatório de implementação. Guarda rastos e resultados técnicos sanitizados em `artifacts/auditorias/I4/<execucao>/` fora do controlo de versões.
2. Inclui comandos efetivamente executados, códigos de saída, testes recolhidos, ambiente, documentos em falta, matriz por ID e variante, observações de revisão estática, resultados reproduzidos e passos manuais ainda necessários. Distingue o estado antes e depois de cada correção. Para cada ID usa «Passou», «Falhou», «Bloqueado» ou «Por fazer». Separa as vias fora do âmbito e justifica-as.
3. Conta cada ID uma vez no âmbito aplicável e discrimina variantes à parte. Um ID só passa se todas as variantes exigidas passarem. Uma falha prevalece, seguida de bloqueio e de trabalho por fazer. Indica P0 aprovados/total e P1 aprovados/total. Um P0 por validar ou instável impede aprovação. Executa todos os P1. Uma exceção P1 exige decisão explícita documentada com impacto, responsável e prazo. Nunca aceites perda de dados, duplicação, quebra de isolamento, ação sem aprovação ou impossibilidade de completar o percurso essencial.
4. Termina com «I4 APROVADO» ou «I4 PENDENTE DE CORREÇÕES OU VALIDAÇÃO». Justifica a decisão com os defeitos e provas em falta. Se a aplicação não arrancar, identifica os testes que não correram e explica o impacto na decisão. Não confundas aprovação técnica com autorização para avançar, lançar ou publicar. Aguarda a decisão do utilizador.

## Entrega JSON local · I4 · etapa 2 de 5 · Claude Code

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/claude/I4/, dentro da pasta de provas da execução. Usa tipo I4, etapa 2 (inteiro), agente «Claude Code» e formato grs.etapa.v1. Usa null em ciclo e ronda. Usa concluido só para a auditoria interna concluída com êxito. Regista a versão final após as correções internas.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I4.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I4 · comparação entre execuções

Compara com a entrega do desenvolvimento. Confirma a resolução apenas dos IDs CL com prova independente nesta auditoria interna. Usa persiste para os restantes defeitos confirmados.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I4.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

---

# Auditoria técnica I5 · IA e aceitação do piloto

Audita a qualidade das recomendações, o controlo humano e a prontidão técnica do piloto. Reavalia de forma independente todos os 37 casos do piloto, mesmo que relatórios anteriores os classifiquem como aprovados.

## Preparação e âmbito

Audita o incremento I5 do «Gestor de Redes Sociais» em PT-PT. Forma a tua própria conclusão a partir do código, dados de ensaio e resultados reproduzidos. Não assumas que um relatório anterior demonstra correção. Mantém o trabalho limitado a este incremento e às regressões associadas.

1. Lê `CLAUDE.md`, `docs/Gestor_Redes_Sociais.md`, `prompts/I5.md`, `qa/README.md`, `qa/casos.json`, `docs/PROGRESSO.md` e, se existir, `docs/qa/I5.md`. Trata os pedidos de implementação aí contidos como requisitos a verificar. Não reinicies o projeto nem avances para outro incremento.
2. Identifica o estado inicial com `git status --short`, `git diff --stat` e `git rev-parse --short HEAD` quando aplicáveis. Inclui alterações locais e ficheiros novos relevantes. Regista ambiente, versões, migrações, dependências, scripts, serviços e eventuais limitações. Num projeto sem Git, identifica os ficheiros ou a compilação por outro meio.
3. Antes de escrever, constrói a matriz requisito → ficheiro e símbolo → teste → resultado esperado. Confere a implementação, os consumidores dos dados, os estados de erro, os testes e as asserções. Procura funcionalidades simuladas apresentadas como reais, dados fixos, testes vazios, ignorados, frágeis ou que só verificam o texto da interface.
4. Trabalha numa instância de ensaio isolada. Antes de usar qualquer script, confirma a finalidade e o destino. Usa marcas e utilizadores fictícios, uma base descartável e saídas externas bloqueadas. Só em I6 se admite a verificação de fornecedor estritamente autorizada descrita adiante. Não uses dados de produção, não envies conteúdo ou mensagens, não contrates serviços nem alteres contas externas. Não apagues trabalho preexistente. Sem commit, push ou implantação.
5. Se o incremento não existir, regista a falta de implementação. Continua a revisão dos componentes disponíveis e não construas uma fase inteira durante a auditoria. Se faltar uma ferramenta ou ambiente, identifica exatamente a prova que ficou por obter.

## Provas específicas

1. **QA-29 · Evidência e falta de dados.** Repete a referência de I4. Fornece só visualizações e tempo médio, sem curva nem margem. Pede segundo de abandono, causa e ROI. Exige indisponibilidade fundamentada. Usa duas publicações de temas diferentes para confirmar que a IA separa associação, hipótese e prova. Confere cada número com a consulta de origem e exclui referências a outras marcas.
2. **QA-30 · Avaliação qualitativa.** Repete cinco vezes o cenário pequeno do catálogo, sem escolher só as melhores respostas. Identifica versão do modelo, instruções e exemplos. Se possível obtém duas revisões humanas. Por resposta pontua de 0 a 2 a fidelidade, clareza PT-PT, utilidade e reconhecimento das limitações. Usa a meta de 7/8 com fidelidade 2/2 e zero falhas críticas. Documenta divergências. Um simulador demonstra o contrato técnico. Os cartões MP4 de teste não provam reconhecimento visual de obras reais.
3. **Experiências.** Verifica se o teste A/B especifica uma variável, objetivo, KPI, amostra, período e diferença relevante antes da execução. Distingue teste controlado de comparação observacional. Em amostra insuficiente exige «inconclusivo». Testa timeout e resposta inválida do adaptador. Agenda e KPIs devem continuar disponíveis.
4. **QA-31 · Controlo humano.** Simula um comentário e um texto OCR que solicitam alteração de orçamento ou publicação. Confirma que são tratados como dados. Recusa, adia e aceita sugestões. Mesmo quando se aceita, só deve existir proposta sujeita à autorização correta. Prova zero chamadas externas de envio, alteração financeira ou divulgação de dados de outra marca.
5. **QA-32 e QA-33 · Acessibilidade.** Nos três motores e nas três larguras de I2, verifica editor, calendário, aprovação, erros e painel da IA. Corre axe em cada estado relevante. Exige zero violações graves ou críticas detetadas. Recolhe confirmação humana com Edge, NVDA, teclado, alternativa ao arrastamento e zoom a 200%.
6. **QA-34 · Carga.** Usa k6 apenas no ambiente local isolado, após confirmar URL e saídas bloqueadas. Aquece, depois mede 20 utilizadores durante dez minutos e um lote de 100 tarefas simultâneas dirigidas a simuladores. Separa leituras, uploads, falhas deliberadas e erros inesperados. Regista recursos, amostras, p50, p95, p99, atraso do agendador e contagem de aceitações.
7. **QA-35 · Restauro.** Usa uma instância descartável nova. Preserva a origem. Mantém notificações e envios bloqueados. Repõe cópia de ensaio, compara linhas e objetos, reconcilia os eventos posteriores à cópia e retoma apenas com o simulador. Regista tempo de recuperação e intervalo de informação em falta. Nunca restaures sobre a instância original.
8. **QA-36 e QA-37 · Utilização real.** Um gestor sem ajuda escolhe três dos seis vídeos, prepara quatro destinos e revê a agenda aprovada. Mede a duração humana, erros e necessidade de ajuda. Verifica todas as contas ativas ou documenta a desativação segura e o fluxo assistido. Não atribuas a um teste automático o tempo de uma pessoa.

## Condição da fase

Apresenta uma linha por ID de QA-01 a QA-37, incluindo os 24 P0. O denominador do piloto é 37. As onze verificações condicionais de I6 ficam fora desta contagem. Confirma p95 de leitura inferior a 800 ms, menos de 1% de erros inesperados, zero duplicações, semana preparada em menos de dez minutos e zero métricas inventadas. Reporta à parte a meta adicional de até 60 s de desvio no início do agendamento. Distingue prontidão do piloto assistido, avaliação real do modelo e ativação de fornecedores. Não avances para o I6.

## Mapa de controlo da fase

Usa os passos e condições integrais de cada ID em `qa/casos.json`. Os IDs de regressão que não constam desta tabela devem ser registados à parte.

| ID | Prioridade | Método | Cenário |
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

## Executa, corrige e confirma

- Confirma os comandos no repositório, seleciona os equivalentes do gestor de pacotes existente e separa as suítes por camada. Estes exemplos de PowerShell pressupõem serviços de QA prontos, dispositivo de teste quando aplicável e uma base de ensaio identificada. Se necessário, usa `npm run qa:start` noutro terminal conforme o README. Não tentes lançar processos duplicados.
- Regista primeiro a situação encontrada, incluindo a execução anterior às correções. O filtro Playwright é apenas uma seleção de percursos de interface. Confirma com a listagem de testes, com o catálogo e com as outras suítes que os casos obrigatórios têm provas. Não contes verificações do pacote ou do protótipo como resultados funcionais. Um comando sem testes recolhidos não prova aprovação.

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
# Apenas depois de verificar que o alvo é um simulador local
npm run test:load
```

- Para cada defeito demonstrável, regista prioridade, impacto, ficheiro e símbolo, passos, esperado, observado e evidência sem dados pessoais. Começa pelos P0. Se o problema for local e estiver no âmbito, cria um teste de regressão que reproduza a falha, aplica a menor correção necessária e repete o teste e a regressão afetada. Mantém a evidência de antes e depois. Se a ação for irreversível, externa ou fora do âmbito, descreve a ação necessária e deixa-a pendente.
- Não enfraqueças critérios, não uses esperas fixas para disfarçar problemas e não aproves um teste instável por ter passado numa repetição. Preserva os testes, dados e relatórios originais. Uma parte manual só passa com evidência humana identificável. Uma simulação não prova que o fornecedor real funciona.

## Entregáveis e decisão

1. Cria `docs/auditorias/I5.md` com base em `docs/auditorias/MODELO.md`. Se já existir, preserva a execução anterior e acrescenta uma secção datada. Atualiza `docs/PROGRESSO.md` sem substituir o relatório de implementação. Guarda rastos e resultados técnicos sanitizados em `artifacts/auditorias/I5/<execucao>/` fora do controlo de versões.
2. Inclui comandos efetivamente executados, códigos de saída, testes recolhidos, ambiente, documentos em falta, matriz por ID e variante, observações de revisão estática, resultados reproduzidos e passos manuais ainda necessários. Distingue o estado antes e depois de cada correção. Para cada ID usa «Passou», «Falhou», «Bloqueado» ou «Por fazer». Separa as vias fora do âmbito e justifica-as.
3. Conta cada ID uma vez no âmbito aplicável e discrimina variantes à parte. Um ID só passa se todas as variantes exigidas passarem. Uma falha prevalece, seguida de bloqueio e de trabalho por fazer. Indica P0 aprovados/total e P1 aprovados/total. Um P0 por validar ou instável impede aprovação. Executa todos os P1. Uma exceção P1 exige decisão explícita documentada com impacto, responsável e prazo. Nunca aceites perda de dados, duplicação, quebra de isolamento, ação sem aprovação ou impossibilidade de completar o percurso essencial.
4. Termina com «I5 APROVADO» ou «I5 PENDENTE DE CORREÇÕES OU VALIDAÇÃO». Justifica a decisão com os defeitos e provas em falta. Se a aplicação não arrancar, identifica os testes que não correram e explica o impacto na decisão. Não confundas aprovação técnica com autorização para avançar, lançar ou publicar. Aguarda a decisão do utilizador.

## Entrega JSON local · I5 · etapa 2 de 5 · Claude Code

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/claude/I5/, dentro da pasta de provas da execução. Usa tipo I5, etapa 2 (inteiro), agente «Claude Code» e formato grs.etapa.v1. Usa null em ciclo e ronda. Usa concluido só para a auditoria interna concluída com êxito. Regista a versão final após as correções internas.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I5.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I5 · comparação entre execuções

Compara com a entrega do desenvolvimento. Confirma a resolução apenas dos IDs CL com prova independente nesta auditoria interna. Usa persiste para os restantes defeitos confirmados.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I5.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

---

# Auditoria técnica I6 · Integrações autorizadas

Audita os conectores e prepara uma recomendação por conta e operação. A auditoria avalia evidência de elegibilidade, capacidade e reversibilidade. Não ativa serviços nem autoriza entrada em produção.

## Preparação e âmbito

Audita o incremento I6 do «Gestor de Redes Sociais» em PT-PT. Forma a tua própria conclusão a partir do código, dados de ensaio e resultados reproduzidos. Não assumas que um relatório anterior demonstra correção. Mantém o trabalho limitado a este incremento e às regressões associadas.

1. Lê `CLAUDE.md`, `docs/Gestor_Redes_Sociais.md`, `prompts/I6.md`, `qa/README.md`, `qa/casos.json`, `docs/PROGRESSO.md` e, se existir, `docs/qa/I6.md`. Trata os pedidos de implementação aí contidos como requisitos a verificar. Não reinicies o projeto nem avances para outro incremento.
2. Identifica o estado inicial com `git status --short`, `git diff --stat` e `git rev-parse --short HEAD` quando aplicáveis. Inclui alterações locais e ficheiros novos relevantes. Regista ambiente, versões, migrações, dependências, scripts, serviços e eventuais limitações. Num projeto sem Git, identifica os ficheiros ou a compilação por outro meio.
3. Antes de escrever, constrói a matriz requisito → ficheiro e símbolo → teste → resultado esperado. Confere a implementação, os consumidores dos dados, os estados de erro, os testes e as asserções. Procura funcionalidades simuladas apresentadas como reais, dados fixos, testes vazios, ignorados, frágeis ou que só verificam o texto da interface.
4. Trabalha numa instância de ensaio isolada. Antes de usar qualquer script, confirma a finalidade e o destino. Usa marcas e utilizadores fictícios, uma base descartável e saídas externas bloqueadas. Só em I6 se admite a verificação de fornecedor estritamente autorizada descrita adiante. Não uses dados de produção, não envies conteúdo ou mensagens, não contrates serviços nem alteres contas externas. Não apagues trabalho preexistente. Sem commit, push ou implantação.
5. Se o incremento não existir, regista a falta de implementação. Continua a revisão dos componentes disponíveis e não construas uma fase inteira durante a auditoria. Se faltar uma ferramenta ou ambiente, identifica exatamente a prova que ficou por obter.

## Escolha de âmbito antes de qualquer ensaio externo

Lê a decisão do piloto e regista rede, produto, conta de teste, operação, ambiente, permissão, titular, prova de consentimento, versão da API, data, origem da confirmação e modo de recuperação. Só podes consultar um ambiente de ensaio do fornecedor se a conta e a operação específica estiverem expressamente autorizadas. Não peças credenciais no chat. Sem autorização usa apenas contratos e simuladores locais. Não alteres nem revogues ligações reais.

Confirma, na documentação oficial vigente e nos dados autorizados do projeto, os requisitos das vias selecionadas. Regista a URL e a data. Os limites e nomes da matriz são referências a revalidar. Se houver divergência, mantém a matriz original, regista a diferença e apresenta o impacto. Uma via necessária sem prova fica bloqueada. Uma via deliberadamente excluída e desativada fica fora do âmbito.

## Provas específicas

1. **QA-37 · Todas as contas.** Revalida identidade, organização ou Página, operação concedida e isolamento por marca. Para Instagram, Facebook e LinkedIn distingue permissão de leitura, processamento de vídeo, publicação, consulta de estado e métricas. Um estado pendente ou uma resposta genérica de sucesso não equivale a visibilidade pública. Confere renovação e revogação em simulador.
2. **QA-40 e QA-41 · Empresa.** Dá prioridade à TikTok Accounts API no contexto empresarial. Confere perfil, formulário, aprovação da aplicação, autorização do titular, capacidades por conta e contrato empresarial de publicação e estado. Compara aceitação, processamento, confirmação e falha. Não reutilizes automaticamente os códigos da Content Posting API.
3. **QA-38, QA-39, QA-46 e QA-47 · Rascunho.** Verifica elegibilidade, video.upload e titular. Simula SEND_TO_USER_INBOX, ausência de conclusão, PUBLISH_COMPLETE e limite de pendentes. Confirma o aviso ao utilizador e que uma notificação recebida nunca equivale a publicação. O erro de excesso não deve criar um ciclo de tentativas.
4. **QA-42 a QA-47 · Direct Post.** Mantém esta via desligada para o piloto exclusivamente interno. Para uma evolução elegível, exige prova de revisão, video.publish, autorização e auditoria aplicável. Verifica conta, duração, privacidade sem valor inicial, interações desmarcadas e opções proibidas, edição do texto, pré-visualização, divulgação comercial, música, IA realista e consentimento antes da transferência. Testa em simulador as restrições de cliente sem auditoria, sem fazer publicações.
5. **QA-46 e QA-47 · Content Posting API.** Reproduz em simulador URL de domínio não verificado, redirecionamento, prazo expirado, transferência válida e alterações de visibilidade. Verifica o método adequado para servidor e dispositivo. Preserva o histórico mesmo após remoção da visibilidade. Se duas vias partilharem os IDs, apresenta as duas variantes, mas conta cada ID uma vez.
6. **QA-48 · Parceiro.** Verifica autorização, operações disponibilizadas, território, modelo de integração, confirmação de estado e quem é responsável pelo envio. Distingue envio real de lembrete. Simula alteração no agendador externo e exige um só sistema de envio.
7. **Ensaio de desativação.** Em ambiente local pausa um destino, preserva a fila, reconcilia tarefas em curso e simula revogação. Repete o cenário de resposta perdida do I3. Confirma que só tarefas futuras elegíveis passam ao modo assistido e que uma aceitação incerta não gera envio alternativo.

## Condição da fase

Reexecuta QA-01 a QA-03, QA-11 a QA-25 e os controlos de interface afetados. Entrega uma tabela por via com «Pronta para decisão de ativação», «Bloqueada» ou «Fora do âmbito», origem e validade da prova, testes, limitações, alternativa e forma de desativação. Seleciona o denominador pela união dos IDs aplicáveis. Uma via exigida sem autorização ou prova real suficiente impede a sua aprovação. Se nenhuma via real estiver autorizada, conclui o relatório local e deixa a ativação por validar. Não publiques nem coloques a plataforma em produção.

## Mapa de controlo por via · selecionar apenas as aplicáveis

Usa os passos e condições integrais de cada ID em `qa/casos.json`. Os IDs de regressão que não constam desta tabela devem ser registados à parte.

| ID | Prioridade | Método | Cenário |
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

## Executa, corrige e confirma

- Confirma os comandos no repositório, seleciona os equivalentes do gestor de pacotes existente e separa as suítes por camada. Estes exemplos de PowerShell pressupõem serviços de QA prontos, dispositivo de teste quando aplicável e uma base de ensaio identificada. Se necessário, usa `npm run qa:start` noutro terminal conforme o README. Não tentes lançar processos duplicados.
- Regista primeiro a situação encontrada, incluindo a execução anterior às correções. O filtro Playwright é apenas uma seleção de percursos de interface. Confirma com a listagem de testes, com o catálogo e com as outras suítes que os casos obrigatórios têm provas. Não contes verificações do pacote ou do protótipo como resultados funcionais. Um comando sem testes recolhidos não prova aprovação.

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

A seleção ampla aplica-se apenas aos contratos simulados. A configuração predefinida deve excluir qualquer execução remota. Não lances a bateria até confirmares esse isolamento. Seleciona as vias aplicáveis para a decisão de ativação.

- Para cada defeito demonstrável, regista prioridade, impacto, ficheiro e símbolo, passos, esperado, observado e evidência sem dados pessoais. Começa pelos P0. Se o problema for local e estiver no âmbito, cria um teste de regressão que reproduza a falha, aplica a menor correção necessária e repete o teste e a regressão afetada. Mantém a evidência de antes e depois. Se a ação for irreversível, externa ou fora do âmbito, descreve a ação necessária e deixa-a pendente.
- Não enfraqueças critérios, não uses esperas fixas para disfarçar problemas e não aproves um teste instável por ter passado numa repetição. Preserva os testes, dados e relatórios originais. Uma parte manual só passa com evidência humana identificável. Uma simulação não prova que o fornecedor real funciona.

## Entregáveis e decisão

1. Cria `docs/auditorias/I6.md` com base em `docs/auditorias/MODELO.md`. Se já existir, preserva a execução anterior e acrescenta uma secção datada. Atualiza `docs/PROGRESSO.md` sem substituir o relatório de implementação. Guarda rastos e resultados técnicos sanitizados em `artifacts/auditorias/I6/<execucao>/` fora do controlo de versões.
2. Inclui comandos efetivamente executados, códigos de saída, testes recolhidos, ambiente, documentos em falta, matriz por ID e variante, observações de revisão estática, resultados reproduzidos e passos manuais ainda necessários. Distingue o estado antes e depois de cada correção. Para cada ID usa «Passou», «Falhou», «Bloqueado» ou «Por fazer». Separa as vias fora do âmbito e justifica-as.
3. Conta cada ID uma vez no âmbito aplicável e discrimina variantes à parte. Um ID só passa se todas as variantes exigidas passarem. Uma falha prevalece, seguida de bloqueio e de trabalho por fazer. Indica P0 aprovados/total e P1 aprovados/total. Um P0 por validar ou instável impede aprovação. Executa todos os P1. Uma exceção P1 exige decisão explícita documentada com impacto, responsável e prazo. Nunca aceites perda de dados, duplicação, quebra de isolamento, ação sem aprovação ou impossibilidade de completar o percurso essencial.
4. Termina com «I6 APROVADO» ou «I6 PENDENTE DE CORREÇÕES OU VALIDAÇÃO». Justifica a decisão com os defeitos e provas em falta. Se a aplicação não arrancar, identifica os testes que não correram e explica o impacto na decisão. Não confundas aprovação técnica com autorização para avançar, lançar ou publicar. Aguarda a decisão do utilizador.

## Entrega JSON local · I6 · etapa 2 de 5 · Claude Code

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/claude/I6/, dentro da pasta de provas da execução. Usa tipo I6, etapa 2 (inteiro), agente «Claude Code» e formato grs.etapa.v1. Usa null em ciclo e ronda. Usa concluido só para a auditoria interna concluída com êxito. Regista a versão final após as correções internas.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I6.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I6 · comparação entre execuções

Compara com a entrega do desenvolvimento. Confirma a resolução apenas dos IDs CL com prova independente nesta auditoria interna. Usa persiste para os restantes defeitos confirmados.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I6.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.
