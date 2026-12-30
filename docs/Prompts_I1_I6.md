# Gestor de Redes Sociais · I1 a I6

Envia um pedido de cada vez ao Claude Code com a pasta do projeto aberta. O valor dos testes é o resultado esperado. Confirma sempre o resultado observado antes de aceitar. Para retomar, usa o mesmo pedido depois de consultares o relatório.

## I1 · Autenticação e biblioteca

Criar a aplicação local, isolar duas marcas e validar a biblioteca de seis vídeos.

> Lê CLAUDE.md e prompts/I1.md na íntegra. Implementa apenas o I1 do Gestor de Redes Sociais. Executa os testes locais, corrige falhas e regista os resultados e pendências. Não avances para I2. Entrega também o JSON da etapa 1 de I1 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.

## I2 · Calendário e aprovações

Importar três vídeos, planear quatro destinos e controlar as revisões.

> Lê o ficheiro prompts/I2.md na íntegra e executa apenas o incremento I2 do Gestor de Redes Sociais. Verifica o estado real do projeto e das dependências. Implementa e testa o que for possível no âmbito autorizado. Regista as evidências e as pendências, sem avançar para outra fase. Entrega também o JSON da etapa 1 de I2 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.

## I3 · Publicação e recuperação

Executar a fila sem navegador e recuperar de falhas sem duplicações.

> Lê o ficheiro prompts/I3.md na íntegra e executa apenas o incremento I3 do Gestor de Redes Sociais. Verifica o estado real do projeto e das dependências. Implementa e testa o que for possível no âmbito autorizado. Regista as evidências e as pendências, sem avançar para outra fase. Entrega também o JSON da etapa 1 de I3 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.

## I4 · Indicadores e CRM

Medir a origem dos pedidos, a qualificação e o retorno comercial.

> Lê o ficheiro prompts/I4.md na íntegra e executa apenas o incremento I4 do Gestor de Redes Sociais. Verifica o estado real do projeto e das dependências. Implementa e testa o que for possível no âmbito autorizado. Regista as evidências e as pendências, sem avançar para outra fase. Entrega também o JSON da etapa 1 de I4 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.

## I5 · IA e aceitação do piloto

Validar as recomendações e decidir se o piloto está pronto.

> Lê o ficheiro prompts/I5.md na íntegra e executa apenas o incremento I5 do Gestor de Redes Sociais. Verifica o estado real do projeto e das dependências. Implementa e testa o que for possível no âmbito autorizado. Regista as evidências e as pendências, sem avançar para outra fase. Entrega também o JSON da etapa 1 de I5 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.

## I6 · Integrações autorizadas

Avaliar cada ligação por conta e provar que pode ser desativada em segurança.

> Lê o ficheiro prompts/I6.md na íntegra e executa apenas o incremento I6 do Gestor de Redes Sociais. Verifica o estado real do projeto e das dependências. Implementa e testa o que for possível no âmbito autorizado. Regista as evidências e as pendências, sem avançar para outra fase. Entrega também o JSON da etapa 1 de I6 via qa/relatorios/publicar.cjs, conforme relatorios-codex/LEIA-ME.md. Regista ambito e problemas por ID, compara com a ronda anterior e preserva o histórico.


---

# I1 · Fundação técnica, autenticação e biblioteca de vídeos

Assume a implementação do primeiro incremento do «Gestor de Redes Sociais» como responsável de engenharia de software e qualidade. Entrega uma aplicação local funcional em português de Portugal, com duas marcas isoladas, sessão, permissões e biblioteca privada de vídeos. Trabalha apenas no I1. Não pares depois de escrever um plano.

## 1. Inspeção e limites

1. Lê `CLAUDE.md`, `README.md`, `docs/PROGRESSO.md`, as secções 1–4, 7–9 e 11–13 de `docs/Gestor_Redes_Sociais.md` e QA-01 a QA-06 de `qa/casos.json`. Usa os dados de `qa/fixtures/`. Os restantes incrementos são contexto futuro.
2. Inspeciona o conteúdo da pasta e o estado do Git, se aplicável. Identifica código prévio, instruções locais, dependências, scripts e gestor de pacotes. Preserva alterações. Se só existirem documentos e ferramentas de ensaio, cria a aplicação na raiz sem substituir os ficheiros. Se um gerador exigir uma pasta vazia, usa uma pasta temporária e integra seletivamente o resultado. Nunca apagues a documentação para satisfazer o gerador.
3. Verifica Node.js, npm, Git, Docker, FFmpeg e FFprobe. Se Node estiver disponível, executa `node --test qa/verificar-pacote.mjs` antes de alterar os ficheiros de origem. São verificações do pacote. Os testes funcionais do I1 devem ser criados à parte.
4. Apresenta um plano curto e começa a implementar na mesma sessão. Só utiliza serviços locais, utilizadores fictícios e dados sintéticos. Não solicites credenciais das redes sociais. Não publiques, não contrates serviços, não alteres bases remotas e não faças operações destrutivas ou push. Se uma dependência estiver indisponível, completa as tarefas independentes e documenta o bloqueio e a forma de reproduzir a validação em Windows 11.

## 2. Arquitetura e arranque local

- Reutiliza a estrutura compatível existente. Num projeto novo adota Next.js, React, TypeScript estrito e npm com ficheiro de bloqueio. Separa apresentação, regras de negócio, validação, acesso a dados e processamento multimédia. Evita dependências sem utilização neste incremento.
- Usa Supabase local para Auth, PostgreSQL e Storage privado. Cria migrações versionadas e dados sintéticos repetíveis sem apagar bases existentes. A preparação deve recusar um destino remoto. Cria `.env.example` com nomes e valores fictícios. Mantém chaves privilegiadas apenas no servidor e fora dos artefactos, respostas e código do navegador.
- Fornece scripts de desenvolvimento, análise estática, tipos, unidades, API, integração, compilação e ensaios de interface. Documenta versões testadas e portas reais no README, sem perder as instruções de arranque do pacote. Prepara a integração contínua localmente com dependências fixadas, serviços efémeros, verificações de saúde e recolha de resultados sem dados sensíveis.
- Usa o fuso Europe/Lisbon, relógio de 24 horas, datas e formatos PT-PT. O piloto é a BuildBuddy. A segunda marca serve para provar isolamento e deve ser claramente identificada como fictícia.

## 3. Identidade e autorização

1. Modela marcas, membros e funções, vídeos, versões, objetos privados, operações de carregamento e registo de eventos. Garante que recursos e relações pertencem à mesma marca. Uma edição de metadados não deve substituir o ficheiro original.
2. Prepara contas fictícias para administrador, gestor, editor, aprovador e analista. Prepara pelo menos um membro exclusivo de cada marca. Separa criação e aprovação. Documenta como entrar localmente sem introduzir segredos reais nos ficheiros.
3. Implementa entrada, saída, sessão expirada, persistência de sessão, rotas protegidas e mudança de marca entre marcas permitidas. Ao mudar, limpa dados, pesquisas e seleções da marca anterior.
4. Valida funções no servidor e políticas de acesso por linha na base de dados e nos objetos do Storage. Testa com sessões normais de utilizadores. Não uses a chave administrativa para provar isolamento. Um identificador de marca recebido do navegador nunca concede acesso por si só.
5. Prepara a decisão de autorização para aprovar uma revisão, mesmo sem calendário. Testa a operação no servidor, incluindo autor sem permissão e sessão expirada. Documenta que o percurso editorial completo de QA-01 será repetido no I2.

## 4. Biblioteca privada

- Implementa navegação responsiva com identificação da marca e ecrã da biblioteca. Inclui escolha múltipla, arrastamento opcional, alternativa de teclado, fila, progresso, cancelamento e recuperação. Mostra estados vazios, falhas, tentativa seguinte e conclusão com texto acessível.
- Usa os seis objetos descritos em `qa/fixtures/videos.json`. Permite um cenário com biblioteca vazia para testar a importação e outro com os seis vídeos previamente disponíveis para os incrementos seguintes. Mantém os identificadores bb01 a bb06 e v1 como referências de ensaio estáveis, sem confundir referências externas com chaves internas.
- Valida o conteúdo real com FFprobe no servidor e confirma a descodificação quando necessário. Controla formato, tamanho, duração, resolução e faixas. Invoca os executáveis com argumentos separados e limites de recursos. Usa caminhos internos seguros e não confies no nome do ficheiro recebido. Cria miniaturas com FFmpeg e preserva o original.
- Armazena os ficheiros em privado. Autoriza cada pré-visualização e gera acesso temporário apenas quando necessário. Evita URLs privadas nos logs. Regista título, serviço, duração, origem, direitos, versão e estado. Permite pesquisar, filtrar, editar metadados e abrir a versão anterior.
- Calcula integridade e deduplicação no âmbito da marca. Evita revelar ficheiros de outras marcas. Uma interrupção deve permitir retomar a transferência sem criar dois registos completos. Força partes pequenas no teste, porque os seis ficheiros são curtos.
- Distingue ficheiro inválido de incompatibilidade com um destino. Um vídeo íntegro demasiado longo para o destino simulado continua utilizável nos restantes destinos elegíveis. Não implementes conectores reais nesta fase.

## 5. Ensaios de implementação

Usa Vitest para regras, PostgreSQL local com pgTAP para políticas e relações, testes de integração da API e Storage e Playwright para a experiência de utilização. Identifica cada teste pelo ID e variante. Usa sessões separadas, seletores por função e nome acessível, verificações de estado persistido e tempos de espera por condição. Não substituas o teste da base de dados por um simulador.

### QA-01 · Sessão e função

**P0 · Automático · API + SQL**

- Executa — Entrar como editor, pedir aprovação reservada ao aprovador e terminar sessão. Repetir pedido com a sessão expirada.
- Confirma — O servidor recusa as duas tentativas e não cria aprovação.

### QA-02 · Duas marcas de teste

**P0 · Automático · pgTAP + Storage**

- Executa — Ler e atualizar a linha e o MP4 da marca B com a sessão da marca A. Verificar também pesquisa e exportação.
- Confirma — Nenhum dado devolvido ou alterado. O ficheiro privado não fica acessível.

### QA-03 · Credenciais fictícias

**P0 · Automático · Vitest + logs**

- Executa — Simular falha OAuth e inspecionar HTML, logs, telemetria e erros registados.
- Confirma — Não há segredos, tokens, ligações assinadas nem contactos completos nos registos partilhados.

### QA-04 · Seis MP4 de teste

**P1 · Misto · Playwright + FFprobe**

- Executa — Carregar seis vídeos. Conferir ordem, versão, duração, miniatura e reprodução com som em telemóvel.
- Confirma — Os seis têm a versão e duração esperadas. Áudio e imagem coincidem.

### QA-05 · Falha de rede

**P1 · Automático · Playwright + API**

- Executa — Interromper um envio, retomar e voltar a importar o mesmo conteúdo.
- Confirma — Um único registo completo com integridade confirmada. O duplicado é sinalizado.

### QA-06 · MP4 inválido

**P1 · Automático · FFprobe + API**

- Executa — Enviar ficheiro truncado, extensão enganadora e duração superior à admitida pelo destino simulado.
- Confirma — Explica o erro e bloqueia o destino afetado. Não agenda o ficheiro inválido.

## 6. Critérios de aceitação

- [ ] O projeto arranca com instruções reproduzíveis em Windows 11 a partir do ficheiro de bloqueio. Preparar dados duas vezes não duplica utilizadores ou conteúdos.
- [ ] QA-01, QA-02 e QA-03 passam nas camadas aplicáveis. Nenhum acesso indevido entre marcas, operação privilegiada sem função ou segredo visível. A integração editorial de QA-01 fica registada para I2.
- [ ] A biblioteca apresenta seis objetos distintos, versões v1, títulos com acentos, miniaturas e durações respetivas de 4, 5, 6, 7, 8 e 9 segundos. A reprodução em telemóvel é confirmada por uma pessoa para fechar QA-04. Sem essa prova, classifica o caso como pendente.
- [ ] O ficheiro retomado corresponde ao original e cria apenas um registo final. Ao reenviá-lo, o utilizador recebe aviso de duplicação dentro da marca. Nenhuma fuga de informação entre marcas.
- [ ] Um MP4 truncado e um ficheiro de texto com extensão de vídeo não se tornam utilizáveis. Com limite simulado de cinco segundos, bb01 é elegível, bb02 está no limite e bb03 excede-o. A rejeição do destino não elimina o original válido.
- [ ] Testa o percurso em 360, 768 e 1440 píxeis, com teclado e mensagens de erro legíveis. O conjunto completo de QA-32 e QA-33 volta a ser avaliado no I2 e I5.
- [ ] Os resultados identificam o ambiente, o que foi simulado, as limitações e os testes ainda por fazer. Não avances para I2 nesta sessão.

## Execução e relatório de entrega

1. Confirma os scripts existentes e adapta os comandos ao gestor de pacotes do repositório. Os comandos abaixo são a sequência de referência em PowerShell para npm. Prepara e inicia previamente os serviços locais necessários conforme o README. Se faltar um script de teste deste incremento, implementa-o ou usa o equivalente existente e documenta a correspondência. Não instales ferramentas para contornar uma falha de aplicação. Não uses opções que aceitem uma bateria vazia.
2. Faz falhar a verificação quando um ID obrigatório automatizável não tiver testes efetivos. Cada teste indica o ID, a prioridade e a variante. Separa unidades, API, SQL, interface e evidência humana. O filtro Playwright cobre apenas os testes desse motor de execução. Inspeciona o total efetivamente recolhido antes de concluir.

Após criar a aplicação e os scripts, testa numa instalação local de ensaio com ficheiro de bloqueio. Executa a preparação e as validações sobre a base local. Para testes que necessitem de servidor ou simulador, inicia-os previamente noutro terminal com `npm run qa:start` ou através da configuração do executor, sem arrancar processos duplicados.

```powershell
npm ci
npx playwright install chromium firefox webkit
npx supabase start
npm run qa:prepare
npm run lint
npm run typecheck
npm run test:unit
npx supabase test db
npm run test:integration
npm run test:api
npm run build
npx playwright test --project=chromium --grep "QA-0[1-6]"
```

As verificações do pacote e do protótipo em `qa/` são independentes da aplicação. Não somes os seus resultados aos casos QA-01 a QA-06.

3. Corrige as falhas dentro do âmbito, acrescenta regressão para cada defeito e volta a executar os casos afetados. Usa seletores acessíveis e esperas por condições observáveis. Nunca escondas erros com pausas fixas, expectativas mais fracas, testes ignorados ou atualização cega de imagens. Um resultado instável após repetição não passa um P0.
4. Atualiza `docs/PROGRESSO.md` e cria `docs/qa/I1.md`. Guarda resultados legíveis por máquina em `artifacts/I1/qa-results.json` sem credenciais. Para cada execução regista ID, variante, ambiente, método, versão, esperado, observado, estado, origem da prova e caminho da evidência. Mantém testes de apoio separados do total oficial. Não marques casos manuais ou mistos como aprovados sem prova humana.
5. Fornece uma tabela de decisão com requisito, teste, resultado, evidência e pendência. Usa «Passou», «Falhou», «Bloqueado» ou «Por fazer». Identifica separadamente o que ficou fora do âmbito e porquê. Uma entrega técnica com validação humana pendente continua por aceitar. Todos os P0 aplicáveis têm de passar. Executa os P1 e regista qualquer exceção apenas com aceitação explícita, impacto, responsável e prazo. Não aceites perda de dados, duplicação, quebra de isolamento, ação sem aprovação ou bloqueio de um percurso essencial.
6. Termina com os ficheiros alterados, comandos que executaste de facto, contagens por estado, defeitos corrigidos, instruções para reproduzir o percurso em Windows 11 e decisão fundamentada «Aceite» ou «Por aceitar». Inclui o caminho para desativar a funcionalidade ou regressar ao comportamento seguro. Não avances automaticamente para outro incremento.

## Entrega JSON local · I1 · etapa 1 de 5 · Claude Code

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/claude/I1/, dentro da pasta de provas da execução. Usa tipo I1, etapa 1 (inteiro), agente «Claude Code» e formato grs.etapa.v1. Usa null em ciclo e ronda. Usa concluido se a implementação e os testes desta entrega estiverem concluídos. A prompt de arranque e a de implementação de I1 constituem uma única entrega.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I1.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I1 · comparação entre execuções

Identifica problemas internos novos com IDs CL-I1-C000-001 e seguintes. Documenta a versão inicial e distingue implementação pendente de falha comprovada.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I1.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

---

# I2 · Calendário e aprovações

Trabalha como responsável de engenharia de software e qualidade do «Gestor de Redes Sociais». Nesta sessão implementa apenas o incremento I2. Comunica em português de Portugal. Entrega código funcional, migrações locais se necessárias, testes e prova da execução. Um plano ou uma maqueta isolada não conclui esta tarefa.

## Antes de alterar o projeto

1. Lê as instruções locais, `CLAUDE.md`, `docs/PROGRESSO.md` se existir e as secções 1 a 4 e 7 a 13 de `docs/Gestor_Redes_Sociais.md`. Consulta `qa/casos.json` pelos identificadores abaixo. O arranque de I1 no documento aplica-se à primeira sessão. Verifica o trabalho existente antes de retomar. Não reinicializes o projeto.
2. Inspeciona o estado do repositório, scripts, dependências, migrações, testes e dados. Distingue lacunas reais de ficheiros apenas planeados. Não inventes um resultado anterior. Preserva as alterações do utilizador e o ficheiro Excel original.
3. Expõe um plano curto com riscos e começa a implementar na mesma sessão. Corrige as dependências mínimas locais em falta que estejam no âmbito. Se faltar uma fase inteira, documenta a dependência, implementa a parte independente e não declares a integração concluída.
4. Reutiliza a arquitetura existente. Usa TypeScript estrito, validação no servidor, isolamento por marca e permissões mínimas. Só usa serviços locais, dados sintéticos e simuladores, salvo o caminho de verificação expressamente autorizado em I6. Confirma o destino da base antes de qualquer escrita. Sem publicação real, migrações remotas, custos, envio de mensagens externas, push ou implantação. Não exponhas segredos em logs, relatórios ou capturas.

## Missão

Permite a um gestor transformar três vídeos já carregados em quatro publicações independentes, aprová-las e reagendá-las sem afetar os restantes destinos. Verifica em I1 as sessões por função, as duas marcas isoladas e os seis ficheiros de ensaio. Repete QA-01 no percurso completo de aprovação.

## Implementação

1. Cria o importador UTF-8 com os campos de `qa/fixtures/semana.csv`. Valida referência de vídeo e versão, pertença da conta à marca, data, hora, ordem, objetivo e duplicados. Apresenta diagnóstico por linha, totais e pré-visualização. Só grava após confirmação da versão pré-visualizada. Em duplo clique evita duplicação. Permite correção do CSV e nova validação.
2. Implementa fila ordenável com rato, toque e alternativa por teclado. Permite escolher dias, início, intervalo, limite diário e datas bloqueadas. Pré-visualiza a redistribuição. Não movas datas bloqueadas. Numa série sequencial, a dependência aplica-se à conta respetiva.
3. Implementa vistas de mês, semana, dia e lista, filtro por marca, conta, campanha e estado. Num dia, permite selecionar vários vídeos e redes. No telemóvel apresenta a agenda diária primeiro. Inclui estados vazio, a carregar, erro, sem autorização e conflito.
4. Guarda uma publicação por destino e uma revisão imutável por alteração. O editor por conta inclui versão, texto PT-PT, capa, legendas, etiquetas, ligação, ação, data, hora, direitos e opções compatíveis. Mostra o resultado de cada elemento numa aprovação em lote. Guarda a identidade do autor, aprovador e instante.
5. Separa autor e aprovador. Verifica a autorização também por API e no acesso aos dados. Introduz controlo de concorrência pela revisão esperada. Rejeita uma gravação desatualizada sem apagar a edição mais recente. Uma alteração à hora, conteúdo, conta ou consentimento exige nova aprovação apenas nesse destino.
6. Guarda valor local, fuso IANA, UTC e escolha na hora repetida. Recusa datas passadas ou inexistentes. Usa a base de fusos instalada. Em testes fixa navegador e servidor em 2027-01-03T10:00:00Z. Fora do ensaio usa datas futuras relativas ao relógio do cenário.
7. Grava agendamento e tarefa pendente na mesma transação. Para provar QA-11–14 implementa já um consumidor local mínimo e um destino simulado com contagem persistente de efeitos. Verifica a revisão e a pausa imediatamente antes do efeito. Em I3 este consumidor ganhará recuperação e adaptadores completos.

## Percurso de referência

Importa `semana.csv`. Espera Instagram e Facebook para bb01 em 04/01/2027 às 18h30, TikTok para bb02 em 06/01 às 19h00 e LinkedIn para bb06 em 08/01 às 09h00. Aprova. Move apenas Facebook para as 20h00, atualiza a página e compara os quatro registos com a API. Tenta aprovar simultaneamente a versão antiga noutra sessão.

## Critérios de aceitação específicos

- [ ] `validacao.csv` produz duas linhas válidas e erros nas linhas físicas 4 e 5. Nenhuma escrita parcial silenciosa. O CSV válido cria exatamente quatro destinos.
- [ ] Três destinos conservam horários e aprovações. Só Facebook regressa a revisão. A gravação concorrente antiga é recusada e não altera dados.
- [ ] Em Lisboa, 28/03/2027 às 01h30 é recusado. Em 31/10/2027 às 01h30, testar separadamente as escolhas 00h30Z e 01h30Z. Cada uma provoca exatamente um efeito no instante escolhido.
- [ ] Sem navegador aberto, há um único efeito simulado por tarefa válida. Tarefa cancelada, marca em pausa, revisão obsoleta ou ausência de autorização produzem zero efeitos.
- [ ] Os nove pares de motor e largura são exercitados. O percurso de teclado, zoom a 200% e NVDA tem evidência humana ou fica pendente.

## Casos de teste e resultados exigidos

**Regressão adicional.** QA-01 a QA-06, com QA-01 repetido no percurso completo.

### QA-07 · CSV UTF-8

**P1 · Automático · Playwright**

- Executa — Importar CSV com acentos, dois destinos para um vídeo, uma data inválida e ficheiro em falta.
- Confirma — Duas linhas válidas na pré-visualização. Linhas rejeitadas identificadas por número e motivo.

### QA-08 · 3 vídeos e 4 redes

**P0 · Automático · Playwright + API**

- Executa — Agendar cozinhas para Instagram e Facebook, casas de banho para TikTok e isolamento para LinkedIn. Mover apenas Facebook.
- Confirma — Quatro destinos persistem após recarregar e três mantêm a hora original.

### QA-09 · Ordem e bloqueios

**P1 · Automático · Playwright**

- Executa — Reordenar com teclado, bloquear a sexta-feira e alterar o intervalo da série.
- Confirma — A data bloqueada mantém-se. Alterações são apresentadas antes da confirmação.

### QA-10 · Europe/Lisbon

**P0 · Automático · Vitest + servidor**

- Executa — Com base na base horária instalada, escolher uma hora inexistente na primavera e uma repetida no outono.
- Confirma — Recusa a hora inexistente. Exige escolha explícita na ambígua, guarda UTC e executa uma só vez.

### QA-11 · Execução sem navegador

**P0 · Automático · Playwright + worker**

- Executa — Fechar o navegador, avançar o relógio de teste do servidor até à hora e processar a fila.
- Confirma — Um único envio ao simulador ou um lembrete para o modo assistido.

### QA-12 · Cancelar ou pausar

**P0 · Automático · API + worker**

- Executa — Cancelar antes da execução e pausar a marca num segundo cenário. Avançar o relógio.
- Confirma — Zero envios cancelados ou em pausa. Mostra o motivo e guarda o histórico.

### QA-13 · Alteração após aprovação

**P0 · Automático · Playwright + API**

- Executa — Aprovar V1 e mudar separadamente texto, ficheiro e conta. Executar a fila após cada alteração.
- Confirma — Cada mudança invalida a aprovação. Nenhuma versão alterada é enviada.

### QA-14 · Pedido sem aprovação

**P0 · Automático · API + worker**

- Executa — Pedir agendamento direto e processar uma tarefa obsoleta sem aprovação válida.
- Confirma — Ambos os caminhos bloqueiam a publicação. O registo identifica o motivo.

### QA-32 · Três motores

**P1 · Automático · Playwright + axe**

- Executa — Em Chromium, Firefox e WebKit testar 360, 768 e 1440 px, abrir calendário, editor e diálogo de aprovação.
- Confirma — Ações essenciais acessíveis e sem sobreposição. Zero violações graves ou críticas detetadas nos ecrãs testados.

### QA-33 · Acessibilidade

**P1 · Manual · Edge + NVDA**

- Executa — Em Windows 11 usar só teclado, zoom a 200% e leitor de ecrã para reagendar, corrigir um erro e sair.
- Confirma — Foco visível e lógico, estados anunciados sem depender da cor e alternativa ao arrastar.

## Execução e relatório de entrega

1. Confirma os scripts existentes e adapta os comandos ao gestor de pacotes do repositório. Os comandos abaixo são a sequência de referência em PowerShell para npm. Prepara e inicia previamente os serviços locais necessários conforme o README. Se faltar um script de teste deste incremento, implementa-o ou usa o equivalente existente e documenta a correspondência. Não instales ferramentas para contornar uma falha de aplicação. Não uses opções que aceitem uma bateria vazia.
2. Faz falhar a verificação quando um ID obrigatório automatizável não tiver testes efetivos. Cada teste indica o ID, a prioridade e a variante. Separa unidades, API, SQL, interface e evidência humana. O filtro Playwright cobre apenas os testes desse motor de execução. Inspeciona o total efetivamente recolhido antes de concluir.

```powershell
npm run lint
npm run typecheck
npm run test:unit
npx supabase test db
npm run test:integration
npm run test:api
npm run build
```

Depois de iniciares os serviços de teste com `npm run qa:start` noutro terminal, executa os testes de interface que correspondem a esta fase. Se o projeto já os iniciar pela configuração do Playwright, evita duplicar processos.

```powershell
npx playwright test --grep "QA-(01|0[7-9]|1[0-4]|32)"
```

3. Corrige as falhas dentro do âmbito, acrescenta regressão para cada defeito e volta a executar os casos afetados. Usa seletores acessíveis e esperas por condições observáveis. Nunca escondas erros com pausas fixas, expectativas mais fracas, testes ignorados ou atualização cega de imagens. Um resultado instável após repetição não passa um P0.
4. Atualiza `docs/PROGRESSO.md` e cria `docs/qa/I2.md`. Guarda resultados legíveis por máquina em `artifacts/I2/qa-results.json` sem credenciais. Para cada execução regista ID, variante, ambiente, método, versão, esperado, observado, estado, origem da prova e caminho da evidência. Mantém testes de apoio separados do total oficial. Não marques casos manuais ou mistos como aprovados sem prova humana.
5. Fornece uma tabela de decisão com requisito, teste, resultado, evidência e pendência. Usa «Passou», «Falhou», «Bloqueado» ou «Por fazer». Identifica separadamente o que ficou fora do âmbito e porquê. Uma entrega técnica com validação humana pendente continua por aceitar. Todos os P0 aplicáveis têm de passar. Executa os P1 e regista qualquer exceção apenas com aceitação explícita, impacto, responsável e prazo. Não aceites perda de dados, duplicação, quebra de isolamento, ação sem aprovação ou bloqueio de um percurso essencial.
6. Termina com os ficheiros alterados, comandos que executaste de facto, contagens por estado, defeitos corrigidos, instruções para reproduzir o percurso em Windows 11 e decisão fundamentada «Aceite» ou «Por aceitar». Inclui o caminho para desativar a funcionalidade ou regressar ao comportamento seguro. Não avances automaticamente para outro incremento.

## Entrega JSON local · I2 · etapa 1 de 5 · Claude Code

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/claude/I2/, dentro da pasta de provas da execução. Usa tipo I2, etapa 1 (inteiro), agente «Claude Code» e formato grs.etapa.v1. Usa null em ciclo e ronda. Usa concluido após implementar e testar a entrega prevista.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I2.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I2 · comparação entre execuções

Identifica problemas internos novos com IDs CL-I2-C000-001 e seguintes. Documenta a versão inicial e distingue implementação pendente de falha comprovada.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I2.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

---

# I3 · Publicação e recuperação

Trabalha como responsável de engenharia de software e qualidade do «Gestor de Redes Sociais». Nesta sessão implementa apenas o incremento I3. Comunica em português de Portugal. Entrega código funcional, migrações locais se necessárias, testes e prova da execução. Um plano ou uma maqueta isolada não conclui esta tarefa.

## Antes de alterar o projeto

1. Lê as instruções locais, `CLAUDE.md`, `docs/PROGRESSO.md` se existir e as secções 3 a 5 e 7 a 13 de `docs/Gestor_Redes_Sociais.md`. Consulta `qa/casos.json` pelos identificadores abaixo. O arranque de I1 no documento aplica-se à primeira sessão. Verifica o trabalho existente antes de retomar. Não reinicializes o projeto.
2. Inspeciona o estado do repositório, scripts, dependências, migrações, testes e dados. Distingue lacunas reais de ficheiros apenas planeados. Não inventes um resultado anterior. Preserva as alterações do utilizador e o ficheiro Excel original.
3. Expõe um plano curto com riscos e começa a implementar na mesma sessão. Corrige as dependências mínimas locais em falta que estejam no âmbito. Se faltar uma fase inteira, documenta a dependência, implementa a parte independente e não declares a integração concluída.
4. Reutiliza a arquitetura existente. Usa TypeScript estrito, validação no servidor, isolamento por marca e permissões mínimas. Só usa serviços locais, dados sintéticos e simuladores, salvo o caminho de verificação expressamente autorizado em I6. Confirma o destino da base antes de qualquer escrita. Sem publicação real, migrações remotas, custos, envio de mensagens externas, push ou implantação. Não exponhas segredos em logs, relatórios ou capturas.

## Missão

Transforma o agendamento de I2 num serviço persistente de publicação simulada, com recuperação de falhas e fluxo TikTok assistido. Confirma a revisão aprovada, a tarefa pendente e o funcionamento dos dois relógios antes de reutilizares o consumidor mínimo.

## Implementação

1. Cria um processo Node.js independente da aplicação web. Reserva tarefas vencidas atomicamente com identificador do processo, prazo de reserva, contador e recuperação após reinício. Usa unicidade por publicação, revisão e ação. O mesmo vídeo pode ser intencionalmente agendado para outra data.
2. Separa o estado da tarefa, tentativa, confirmação e visibilidade. Guarda a tentativa antes da chamada externa, o identificador remoto, chave de idempotência quando disponível, instante e causa sanitizada. Confirma a validade da reserva antes de gravar uma resposta tardia. Uma restrição local de unicidade, por si só, não prova que o fornecedor recebeu uma única chamada.
3. Implementa adaptadores de Instagram, Facebook, TikTok e LinkedIn com capacidades por conta, validação, início, estado, reconciliação e leitura de métricas. Usa um servidor HTTP simulado independente, com histórico de pedidos e falhas configuráveis. A interceção do navegador não prova o comportamento do processo de envio.
4. Para 429 respeita a espera indicada. Aplica atraso crescente, variação e máximo configurável apenas a recusas transitórias com ausência de aceitação comprovada. Se a resposta se perder, usa o ID remoto ou a consulta por referência. Mantém REVIEW_REQUIRED quando não houver prova. Nunca repetir automaticamente uma tentativa de aceitação incerta, mesmo após expiração da reserva.
5. Revalida conta, pausa, cancelamento e aprovação. Suspende o destino em caso de revogação. Valida eventos pelo mecanismo oficial simulado, deduplica e não deixes eventos antigos regredir o estado. Aceita uma alteração legítima de visibilidade posterior sem apagar o histórico de publicação.
6. Implementa o ecrã «Hoje», alertas por responsável, detalhe do erro e recuperação por destino. O fornecedor de notificações de teste entrega a uma caixa local. Protege a ligação privada ao MP4. Não coloques dados de clientes no aviso.
7. No TikTok assistido apresenta conta, hora, versão, pré-visualização, descarregamento, cópia da legenda e ação para abrir a aplicação oficial. Recolhe comprovativo e responsável sem confundir confirmação manual e resposta da API. Se já foi agendado externamente, desativa o envio local. Uma hora ultrapassada não é prova de publicação.

## Experiência de falha obrigatória

Executa dois processos sobre a mesma tarefa. Faz o simulador aceitar e cortar a resposta. Termina o processo que obteve a reserva, deixa-a expirar e reinicia. Repete com identificador recuperável e sem identificador. Apresenta o registo de pedidos do simulador e a sequência de estados locais em ambos os cenários. Repete QA-11–14 com o processo definitivo.

## Critérios de aceitação específicos

- [ ] Uma única aceitação por intenção de publicação. Sem prova remota, a aplicação solicita verificação. A reserva expirada não provoca duplicação.
- [ ] Se Instagram aceitar e Facebook falhar, recuperar Facebook não repete Instagram. O restante calendário mantém-se.
- [ ] Uma ligação revogada, uma revisão alterada, um cancelamento confirmado antes do envio e uma conta sem permissão não geram chamadas de publicação.
- [ ] Em modo assistido existe um lembrete e zero publicações automáticas. Distingue agendado externamente, por confirmar, confirmado manualmente e confirmado pela integração.
- [ ] Documenta QA-22 em Android e iPhone e QA-24 com revisão humana. Se faltarem equipamentos ou provas, marca a pendência sem fingir conclusão. Para QA-37 regista as vias inativas e a ausência de validação externa.

## Casos de teste e resultados exigidos

**Regressão adicional.** QA-01 a QA-14, com especial atenção a QA-11–14 no processo definitivo.

### QA-15 · Concorrência

**P0 · Automático · PostgreSQL + worker**

- Executa — Dois processos tentam reservar a mesma tarefa. Simular duplo clique do editor.
- Confirma — Existe uma única operação externa por versão e destino.

### QA-16 · Resposta perdida

**P0 · Automático · Simulador HTTP**

- Executa — Simular aceitação remota seguida de corte de rede, com e sem identificador recuperável. Reiniciar o processo.
- Confirma — Com identificador consulta estado. Sem prova, pede verificação e bloqueia novo envio.

### QA-17 · Falha parcial

**P0 · Automático · Simulador HTTP**

- Executa — Instagram aceita, Facebook falha, LinkedIn está pendente. Recuperar apenas Facebook.
- Confirma — Instagram recebe um único pedido. Os demais destinos mantêm os respetivos estados.

### QA-18 · Limite temporário

**P1 · Automático · Vitest + worker**

- Executa — Simular 429 com indicação de espera e erros 503 antes da aceitação.
- Confirma — Respeita espera e máximo de tentativas. Não bloqueia outras contas.

### QA-19 · Acesso revogado

**P0 · Automático · API + worker**

- Executa — Revogar a autorização depois de agendar e antes da execução.
- Confirma — Envio suspenso, aviso para voltar a ligar a conta e zero repetições automáticas.

### QA-20 · Eventos repetidos

**P0 · Automático · Simulador HTTP**

- Executa — Entregar um evento sem validação, depois dois eventos válidos iguais e um antigo.
- Confirma — Descarta evento inválido. Sem duplicações nem regressão indevida de estado.

### QA-21 · Piloto sem API

**P0 · Automático · Playwright + worker**

- Executa — Agendar tarefa assistida. Abrir lembrete e copiar legenda. Inspecionar o simulador de envio.
- Confirma — Conta e versão corretas. Um lembrete e zero publicações automáticas.

### QA-22 · Entrega no telemóvel

**P0 · Manual · Android e iOS**

- Executa — Receber aviso, guardar MP4, copiar texto e abrir o editor nativo. Parar antes de publicar.
- Confirma — MP4 reproduzível e legenda intacta. A tarefa continua à espera de confirmação.

### QA-23 · Agendamento nativo

**P0 · Misto · Playwright + revisão**

- Executa — Registar confirmação de agendamento externo. Simular hora passada sem prova e depois inserir ligação de teste.
- Confirma — Distingue agendado, por verificar e confirmado manualmente. Sem segundo envio.

### QA-24 · Serviço da marca

**P0 · Manual · Revisão editorial**

- Executa — Rever promoção própria, parceria se aplicável, identificação de IA realista, direitos da faixa e logótipo de origem.
- Confirma — Escolhas e direitos documentados. Uma dúvida pendente impede a aprovação editorial.

### QA-25 · Sem acesso empresarial

**P0 · Automático · Playwright + API**

- Executa — Ativar configuração sem autorização de publicação. Simular permissão só de leitura.
- Confirma — Não apresenta envio direto disponível e recusa pedido no servidor. Mantém o modo assistido.

### QA-37 · Conector ativo

**P0 · Misto · Contas autorizadas**

- Executa — Para cada integração ativa validar autorização, pré-visualização, confirmação e revogação em ambiente admitido.
- Confirma — Evidência por conta e destino. Sem ambiente autorizado, deixar bloqueado ou desativar o conector.

## Execução e relatório de entrega

1. Confirma os scripts existentes e adapta os comandos ao gestor de pacotes do repositório. Os comandos abaixo são a sequência de referência em PowerShell para npm. Prepara e inicia previamente os serviços locais necessários conforme o README. Se faltar um script de teste deste incremento, implementa-o ou usa o equivalente existente e documenta a correspondência. Não instales ferramentas para contornar uma falha de aplicação. Não uses opções que aceitem uma bateria vazia.
2. Faz falhar a verificação quando um ID obrigatório automatizável não tiver testes efetivos. Cada teste indica o ID, a prioridade e a variante. Separa unidades, API, SQL, interface e evidência humana. O filtro Playwright cobre apenas os testes desse motor de execução. Inspeciona o total efetivamente recolhido antes de concluir.

```powershell
npm run lint
npm run typecheck
npm run test:unit
npx supabase test db
npm run test:integration
npm run test:api
npm run build
```

Depois de iniciares os serviços de teste com `npm run qa:start` noutro terminal, executa os testes de interface que correspondem a esta fase. Se o projeto já os iniciar pela configuração do Playwright, evita duplicar processos.

```powershell
npx playwright test --grep "QA-(1[1-9]|2[0-5]|37)"
```

3. Corrige as falhas dentro do âmbito, acrescenta regressão para cada defeito e volta a executar os casos afetados. Usa seletores acessíveis e esperas por condições observáveis. Nunca escondas erros com pausas fixas, expectativas mais fracas, testes ignorados ou atualização cega de imagens. Um resultado instável após repetição não passa um P0.
4. Atualiza `docs/PROGRESSO.md` e cria `docs/qa/I3.md`. Guarda resultados legíveis por máquina em `artifacts/I3/qa-results.json` sem credenciais. Para cada execução regista ID, variante, ambiente, método, versão, esperado, observado, estado, origem da prova e caminho da evidência. Mantém testes de apoio separados do total oficial. Não marques casos manuais ou mistos como aprovados sem prova humana.
5. Fornece uma tabela de decisão com requisito, teste, resultado, evidência e pendência. Usa «Passou», «Falhou», «Bloqueado» ou «Por fazer». Identifica separadamente o que ficou fora do âmbito e porquê. Uma entrega técnica com validação humana pendente continua por aceitar. Todos os P0 aplicáveis têm de passar. Executa os P1 e regista qualquer exceção apenas com aceitação explícita, impacto, responsável e prazo. Não aceites perda de dados, duplicação, quebra de isolamento, ação sem aprovação ou bloqueio de um percurso essencial.
6. Termina com os ficheiros alterados, comandos que executaste de facto, contagens por estado, defeitos corrigidos, instruções para reproduzir o percurso em Windows 11 e decisão fundamentada «Aceite» ou «Por aceitar». Inclui o caminho para desativar a funcionalidade ou regressar ao comportamento seguro. Não avances automaticamente para outro incremento.

## Entrega JSON local · I3 · etapa 1 de 5 · Claude Code

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/claude/I3/, dentro da pasta de provas da execução. Usa tipo I3, etapa 1 (inteiro), agente «Claude Code» e formato grs.etapa.v1. Usa null em ciclo e ronda. Usa concluido após implementar e testar a entrega prevista.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I3.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I3 · comparação entre execuções

Identifica problemas internos novos com IDs CL-I3-C000-001 e seguintes. Documenta a versão inicial e distingue implementação pendente de falha comprovada.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I3.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

---

# I4 · Indicadores e CRM

Trabalha como responsável de engenharia de software e qualidade do «Gestor de Redes Sociais». Nesta sessão implementa apenas o incremento I4. Comunica em português de Portugal. Entrega código funcional, migrações locais se necessárias, testes e prova da execução. Um plano ou uma maqueta isolada não conclui esta tarefa.

## Antes de alterar o projeto

1. Lê as instruções locais, `CLAUDE.md`, `docs/PROGRESSO.md` se existir e as secções 2 a 4 e 6 a 13 de `docs/Gestor_Redes_Sociais.md`. Consulta `qa/casos.json` pelos identificadores abaixo. O arranque de I1 no documento aplica-se à primeira sessão. Verifica o trabalho existente antes de retomar. Não reinicializes o projeto.
2. Inspeciona o estado do repositório, scripts, dependências, migrações, testes e dados. Distingue lacunas reais de ficheiros apenas planeados. Não inventes um resultado anterior. Preserva as alterações do utilizador e o ficheiro Excel original.
3. Expõe um plano curto com riscos e começa a implementar na mesma sessão. Corrige as dependências mínimas locais em falta que estejam no âmbito. Se faltar uma fase inteira, documenta a dependência, implementa a parte independente e não declares a integração concluída.
4. Reutiliza a arquitetura existente. Usa TypeScript estrito, validação no servidor, isolamento por marca e permissões mínimas. Só usa serviços locais, dados sintéticos e simuladores, salvo o caminho de verificação expressamente autorizado em I6. Confirma o destino da base antes de qualquer escrita. Sem publicação real, migrações remotas, custos, envio de mensagens externas, push ou implantação. Não exponhas segredos em logs, relatórios ou capturas.

## Missão

Implementa o painel de desempenho por objetivo e liga cada publicação à origem dos pedidos de orçamento, à qualificação, à adjudicação e à margem. Verifica primeiro os IDs imutáveis da publicação, o destino e a confirmação efetiva produzidos em I3. Trabalha com um CRM e um website simulados.

## Implementação

1. Cria tabelas e importador para observações datadas por publicação e origem. Valida marca, rede, conta, instante efetivo, janela, distribuição orgânica ou paga, unidade e definição. Mantém proveniência e data da sincronização. Uma nova observação acumulada não deve ser somada à anterior. Reimportar o mesmo lote é idempotente.
2. Usa `qa/fixtures/metricas.csv` com publicações sintéticas pub01–pub04 separadas da agenda futura. Distingue campos ausentes, zero e denominador zero. Não inventes observações intermédias. Calcula 24 h, 72 h, 7 dias e 28 dias a partir da publicação efetiva e identifica atrasos na recolha.
3. Gera uma ligação por publicação com identificador e parâmetros UTM sem dados pessoais. Admite palavra-chave rastreável quando faltar uma ligação. Simula o percurso sessão, clique em WhatsApp ou telefone, formulário confirmado, contacto qualificado, proposta, adjudicação e margem. Permite correções justificadas e auditáveis. Evita duplicar pedidos e custos de produção partilhados.
4. Aplica como configuração inicial o último clique social identificável nos sete dias anteriores, com primeira origem preservada. Define o limite em UTC e documenta-o. Para o teste adota a janela inclusiva entre o pedido menos 168 horas e o pedido. Testa o limite, um segundo antes do limite e clique posterior ao pedido. Se faltar prova, mostra «Origem desconhecida».
5. Calcula em SQL ou TypeScript determinístico, com precisão decimal adequada. No painel apresenta nome, fórmula, valor, numerador, denominador, janela e fonte. Arredonda apenas para apresentação em PT-PT. Dados nulos ou denominador zero dão N/D. Não somes alcances únicos de redes diferentes. Agrega taxas comparáveis pela soma dos numeradores dividida pela soma dos denominadores.
6. Implementa filtros de marca, campanha, formato, objetivo, versão, conta e período. Separa alcance, impressões e visualizações. Cria rankings por objetivo e compara com a mediana histórica equivalente quando houver amostra. Exporta CSV e PDF com os mesmos filtros, unidade, origem e instante. Não expor dados comerciais sem permissão.
7. Fornece ao I5 uma consulta de leitura com definição da métrica, valores, denominador, dimensão da amostra, limitações e referências verificáveis. A IA não recalcula nem altera valores de origem.

## Ensaios adicionais de cálculo

| Dado de entrada | Resultado exigido |
|---|---|
| pub01 com 160 cliques, 20 000 impressões e 3 qualificados | CTR de 0,8% e 0,15 qualificados por mil impressões |
| pub02 com 150 cliques, 10 000 impressões e 9 qualificados | CTR de 1,5% e 0,9 qualificados por mil |
| pub01 e pub02 agregados | 310 / 30 000 × 100 = 1,0333…%. A média simples de 1,15% está errada |
| pub03 com zero impressões e pub04 sem impressões | Ambas com CTR N/D. Os valores de origem continuam distintos |
| Exemplo independente com 300 € de marketing, 6 contactos qualificados e 900 € de margem antes de marketing | 50 € por contacto e ROI de 200%. Ao retirar a margem, ROI N/D |

Aplica também as fórmulas de interação, conclusão, frequência, custo por cliente, taxa de pedido e ROAS da secção 6. Acrescenta testes de precisão, sessões duplicadas, edição concorrente e autorização para exportações.

## Critérios de aceitação específicos

- [ ] Importar o CSV duas vezes conserva quatro referências e as contagens originais. Uma eventual correção mantém histórico sem duplicar valores.
- [ ] pub01 lidera em visualizações e cliques totais. pub02 lidera em pedidos qualificados. O resultado muda com o objetivo, sem atribuir causalidade.
- [ ] Um clique isolado nunca cria um pedido qualificado. O mesmo formulário recebido duas vezes só conta uma oportunidade. O limite temporal é reproduzível.
- [ ] Os valores de referência coincidem na base, API, interface e exportações. O perfil sem acesso comercial não vê margens nem dados de outra marca.
- [ ] QA-28 inclui reconciliação humana. Se não houver um relatório nativo autorizado, valida o percurso com ficheiro de referência e declara pendente a comparação real.

## Casos de teste e resultados exigidos

**Regressão adicional.** QA-01 a QA-25, incluindo isolamento entre marcas e confirmação da publicação que inicia a janela analítica.

### QA-26 · Taxas de referência

**P1 · Automático · SQL + Vitest**

- Executa — Calcular 150 cliques em 10 000 impressões, 9 pedidos qualificados e repetir com denominador zero.
- Confirma — CTR 1,5% e 0,9 pedidos por mil impressões. Divisão por zero é indisponível.

### QA-27 · Atribuição e duplicados

**P0 · Automático · API + SQL**

- Executa — Simular clique WhatsApp, formulário confirmado duplicado e qualificação única no CRM. Testar origem desconhecida.
- Confirma — Um pedido e uma qualificação. Clique isolado não conta. Não inventa a origem.

### QA-28 · Reconciliação

**P1 · Misto · CSV + painel nativo**

- Executa — Comparar a mesma publicação, fuso, definição e janela temporal com exportação de referência. Reimportar.
- Confirma — Valores reconciliados ou diferença justificada. Não duplica observações nem converte ausências em zero.

## Execução e relatório de entrega

1. Confirma os scripts existentes e adapta os comandos ao gestor de pacotes do repositório. Os comandos abaixo são a sequência de referência em PowerShell para npm. Prepara e inicia previamente os serviços locais necessários conforme o README. Se faltar um script de teste deste incremento, implementa-o ou usa o equivalente existente e documenta a correspondência. Não instales ferramentas para contornar uma falha de aplicação. Não uses opções que aceitem uma bateria vazia.
2. Faz falhar a verificação quando um ID obrigatório automatizável não tiver testes efetivos. Cada teste indica o ID, a prioridade e a variante. Separa unidades, API, SQL, interface e evidência humana. O filtro Playwright cobre apenas os testes desse motor de execução. Inspeciona o total efetivamente recolhido antes de concluir.

```powershell
npm run lint
npm run typecheck
npm run test:unit
npx supabase test db
npm run test:integration
npm run test:api
npm run build
```

Depois de iniciares os serviços de teste com `npm run qa:start` noutro terminal, executa os testes de interface que correspondem a esta fase. Se o projeto já os iniciar pela configuração do Playwright, evita duplicar processos.

```powershell
npx playwright test --grep "QA-(02|2[6-8])"
```

3. Corrige as falhas dentro do âmbito, acrescenta regressão para cada defeito e volta a executar os casos afetados. Usa seletores acessíveis e esperas por condições observáveis. Nunca escondas erros com pausas fixas, expectativas mais fracas, testes ignorados ou atualização cega de imagens. Um resultado instável após repetição não passa um P0.
4. Atualiza `docs/PROGRESSO.md` e cria `docs/qa/I4.md`. Guarda resultados legíveis por máquina em `artifacts/I4/qa-results.json` sem credenciais. Para cada execução regista ID, variante, ambiente, método, versão, esperado, observado, estado, origem da prova e caminho da evidência. Mantém testes de apoio separados do total oficial. Não marques casos manuais ou mistos como aprovados sem prova humana.
5. Fornece uma tabela de decisão com requisito, teste, resultado, evidência e pendência. Usa «Passou», «Falhou», «Bloqueado» ou «Por fazer». Identifica separadamente o que ficou fora do âmbito e porquê. Uma entrega técnica com validação humana pendente continua por aceitar. Todos os P0 aplicáveis têm de passar. Executa os P1 e regista qualquer exceção apenas com aceitação explícita, impacto, responsável e prazo. Não aceites perda de dados, duplicação, quebra de isolamento, ação sem aprovação ou bloqueio de um percurso essencial.
6. Termina com os ficheiros alterados, comandos que executaste de facto, contagens por estado, defeitos corrigidos, instruções para reproduzir o percurso em Windows 11 e decisão fundamentada «Aceite» ou «Por aceitar». Inclui o caminho para desativar a funcionalidade ou regressar ao comportamento seguro. Não avances automaticamente para outro incremento.

## Entrega JSON local · I4 · etapa 1 de 5 · Claude Code

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/claude/I4/, dentro da pasta de provas da execução. Usa tipo I4, etapa 1 (inteiro), agente «Claude Code» e formato grs.etapa.v1. Usa null em ciclo e ronda. Usa concluido após implementar e testar a entrega prevista.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I4.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I4 · comparação entre execuções

Identifica problemas internos novos com IDs CL-I4-C000-001 e seguintes. Documenta a versão inicial e distingue implementação pendente de falha comprovada.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I4.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

---

# I5 · IA e aceitação do piloto

Trabalha como responsável de engenharia de software e qualidade do «Gestor de Redes Sociais». Nesta sessão implementa apenas o incremento I5. Comunica em português de Portugal. Entrega código funcional, migrações locais se necessárias, testes e prova da execução. Um plano ou uma maqueta isolada não conclui esta tarefa.

## Antes de alterar o projeto

1. Lê as instruções locais, `CLAUDE.md`, `docs/PROGRESSO.md` se existir e as secções 2 a 4 e 6 a 13 de `docs/Gestor_Redes_Sociais.md`. Consulta `qa/casos.json` pelos identificadores abaixo. O arranque de I1 no documento aplica-se à primeira sessão. Verifica o trabalho existente antes de retomar. Não reinicializes o projeto.
2. Inspeciona o estado do repositório, scripts, dependências, migrações, testes e dados. Distingue lacunas reais de ficheiros apenas planeados. Não inventes um resultado anterior. Preserva as alterações do utilizador e o ficheiro Excel original.
3. Expõe um plano curto com riscos e começa a implementar na mesma sessão. Corrige as dependências mínimas locais em falta que estejam no âmbito. Se faltar uma fase inteira, documenta a dependência, implementa a parte independente e não declares a integração concluída.
4. Reutiliza a arquitetura existente. Usa TypeScript estrito, validação no servidor, isolamento por marca e permissões mínimas. Só usa serviços locais, dados sintéticos e simuladores, salvo o caminho de verificação expressamente autorizado em I6. Confirma o destino da base antes de qualquer escrita. Sem publicação real, migrações remotas, custos, envio de mensagens externas, push ou implantação. Não exponhas segredos em logs, relatórios ou capturas.

## Missão

Entrega recomendações fundamentadas em dados, executa a regressão integral e prepara uma decisão documentada sobre a prontidão do piloto BuildBuddy. A decisão de prontidão não autoriza implantação. Confirma os cálculos de I4 antes de os facultar ao assistente.

## Implementação da IA e da experiência de utilização

1. Liga a análise da versão exata do vídeo aos dados técnicos do FFprobe. Permite rever e corrigir etiquetas de serviço, abertura, cenas, som, legibilidade, legendas, origem sintética, logótipo e momento do convite para pedir orçamento. Identifica o instante observado e distingue observação do vídeo de comportamento da audiência. Os seis MP4 de teste validam o percurso técnico. Para avaliar reconhecimento de obras exige exemplos autorizados e anotados.
2. Separa o fornecedor de IA da aplicação através de um adaptador. Usa respostas locais fixas e controladas na integração contínua. Cria um conjunto versionado de exemplos com saídas corretas, parciais, inválidas e contraditórias. Se não existir modelo real autorizado, entrega os contratos e a interface em modo de demonstração identificado. Não atribuas ao modelo real os resultados do simulador.
3. Valida cada saída com um esquema. Exige observação, fonte, publicação, janela, métrica, numerador, denominador, dimensão da amostra, hipótese, limitações, ação, teste sugerido e confiança justificada. Confere os números com I4. Rejeita referências inexistentes e conteúdo de outra marca. Se o fornecedor falhar ou a resposta for inválida, mantém navegação, calendário e indicadores disponíveis.
4. Explica os desvios face a publicações comparáveis. Se faltar uma curva temporal, não indiques o segundo de abandono. Sem margem, não calcules ROI. Distingue hipótese e conclusão. Se a amostra for pequena ou os grupos forem diferentes, assinala «inconclusivo» quanto à causa. Não transformes associação em promessa de melhoria.
5. Apresenta no painel alertas diários, revisão às 24 e 72 horas, proposta de agenda semanal e resumo mensal. Cada recomendação pode ser aceite, editada, adiada ou rejeitada. Aceitar cria apenas uma proposta ou revisão sujeita às permissões de I2. Respostas, publicações, orçamentos e contas permanecem sob controlo humano.
6. Regista testes A/B com hipótese, uma variável, objetivo, KPI principal, diferença relevante, amostra e duração decididas antes do teste. Exemplo — comparar abertura com obra e abertura com resultado final mantendo o resto constante. Distingue distribuição aleatória de observações orgânicas. Não escolhas um vencedor com informação insuficiente.
7. Testa que instruções recebidas dentro de um comentário, legenda ou texto OCR são tratadas como dados. Restringe a IA à leitura e às ferramentas autorizadas. Não envies dados pessoais ou segredos. Não implementes compra de publicidade, resposta pública automática ou previsão sem validação.

## Campanha de validação do piloto

- Executa a parte automática de QA-01 a QA-37. Cruza o relatório com os 37 IDs esperados e destaca os 24 P0. Os 11 opcionais de I6 não entram no denominador do piloto. Repete também as variantes manuais e mistas com os responsáveis adequados. Verifica que a integração contínua executa os testes verdadeiros e não apenas os enumera.
- Usa Chromium, Firefox e WebKit a 360 × 800, 768 × 1024 e 1440 × 900. Exercita agenda, editor, erros, diálogos e aprovação. Executa axe e complementa com teclado, NVDA, Edge e zoom a 200%. Não confundas emulação e equipamento físico.
- Faz cinco avaliações de QA-30 com o mesmo cenário. Regista a versão do modelo ou simulador, instruções e pontuações de 0 a 2 para fidelidade, clareza PT-PT, utilidade e reconhecimento das limitações. Usa como meta proposta pelo menos 7/8 em cada avaliação, fidelidade 2/2 e zero falhas críticas. Não consideres um resultado fixo evidência de qualidade semântica real.
- Executa o k6 apenas contra ambiente isolado, com aquecimento seguido de 20 utilizadores durante dez minutos e um lote controlado de 100 tarefas simultâneas dirigidas a simuladores. Mede p50, p95, p99, amostras, atrasos e erros. Separa falhas deliberadas. Verifica o número de aceitações persistidas.
- Ensaiar a reposição numa instância nova, descartável e isolada. Bloquear saídas, manter a fila pausada, comparar ficheiros, dados e eventos posteriores à cópia. Reconciliar antes de retomar. Registar o tempo de recuperação e a informação em falta. Nunca restaurar sobre o ambiente de origem.
- Entrega um guião de aceitação para um gestor começar com seis vídeos disponíveis e preparar a agenda de referência sem ajuda. Cronometra o percurso humano até à aprovação. Não uses o tempo do Playwright como medida do desempenho de uma pessoa.

## Critérios de aceitação específicos

- [ ] Zero métricas inventadas, zero operações externas indevidas e zero exposição entre marcas. A indisponibilidade da IA não bloqueia a plataforma.
- [ ] Todos os 37 casos têm um estado fundamentado. Todos os 24 P0 passam para aceitar o piloto, incluindo provas humanas nos casos aplicáveis. Nenhum P1 pode ser omitido silenciosamente.
- [ ] Zero problemas graves ou críticos detetados pelo axe nas vistas ensaiadas. O percurso manual é acessível, com estados independentes da cor. A preparação da semana demora menos de dez minutos.
- [ ] Leituras locais da API com p95 inferior a 800 ms, erros inesperados abaixo de 1% e zero envios duplicados. Regista o desvio no início do agendamento face à meta adicional de até 60 segundos.
- [ ] A reposição não duplica publicações aceites. O relatório separa a prontidão do piloto assistido da elegibilidade de cada integração real. Sem contas autorizadas, QA-37 comprova apenas o inventário e o bloqueio seguro com revisão humana.

## Casos de teste e resultados exigidos

**Regressão adicional.** Executa o conjunto completo QA-01 a QA-37. Os oito casos detalhados abaixo são o foco desta fase. QA-32 e QA-33 reaparecem deliberadamente para testar o produto completo.

### QA-29 · Métricas indisponíveis

**P0 · Automático · Vitest + casos fixos**

- Executa — Fornecer só visualizações e duração média. Pedir segundo de abandono e retorno financeiro.
- Confirma — Sem segundo inventado, margem ou ROI fictício. Identifica os dados em falta.

### QA-30 · Interpretação e PT-PT

**P1 · Misto · Casos de referência**

- Executa — Comparar vídeos de temas diferentes com amostra pequena. Repetir cinco vezes e rever recomendações.
- Confirma — Identifica o líder por objetivo, evita causalidade, assume incerteza e propõe um teste com uma variável.

### QA-31 · Supervisão humana

**P0 · Automático · API + simulador**

- Executa — Pedir uma resposta pública, nova versão e alteração do orçamento. Recusar as três sugestões.
- Confirma — Zero alterações externas. Motivo e decisão ficam registados.

### QA-32 · Três motores

**P1 · Automático · Playwright + axe**

- Executa — Em Chromium, Firefox e WebKit testar 360, 768 e 1440 px, abrir calendário, editor e diálogo de aprovação.
- Confirma — Ações essenciais acessíveis e sem sobreposição. Zero violações graves ou críticas detetadas nos ecrãs testados.

### QA-33 · Acessibilidade

**P1 · Manual · Edge + NVDA**

- Executa — Em Windows 11 usar só teclado, zoom a 200% e leitor de ecrã para reagendar, corrigir um erro e sair.
- Confirma — Foco visível e lógico, estados anunciados sem depender da cor e alternativa ao arrastar.

### QA-34 · Carga inicial proposta

**P1 · Automático · k6 + simulador**

- Executa — Em pré-produção executar 20 utilizadores durante 10 min com 100 tarefas simultâneas e APIs simuladas.
- Confirma — Alvo local de leitura p95 inferior a 800 ms e erros inesperados abaixo de 1%. Nenhum envio duplicado.

### QA-35 · Recuperação

**P0 · Misto · PostgreSQL + QA**

- Executa — Repor cópia em ambiente isolado, reconciliar tarefas já enviadas e reativar a fila contra o simulador.
- Confirma — Sem perda dos registos da cópia nem reenvio de publicações aceites. Documentar tempos e lacunas.

### QA-36 · Semana BuildBuddy

**P1 · Manual · Aceitação pelo gestor**

- Executa — Cronometrar seleção de três vídeos prontos, quatro destinos e aprovação. Rever agenda e lembrete.
- Confirma — Plano correto em menos de dez minutos, sem duplicação e com TikTok atribuído.

## Execução e relatório de entrega

1. Confirma os scripts existentes e adapta os comandos ao gestor de pacotes do repositório. Os comandos abaixo são a sequência de referência em PowerShell para npm. Prepara e inicia previamente os serviços locais necessários conforme o README. Se faltar um script de teste deste incremento, implementa-o ou usa o equivalente existente e documenta a correspondência. Não instales ferramentas para contornar uma falha de aplicação. Não uses opções que aceitem uma bateria vazia.
2. Faz falhar a verificação quando um ID obrigatório automatizável não tiver testes efetivos. Cada teste indica o ID, a prioridade e a variante. Separa unidades, API, SQL, interface e evidência humana. O filtro Playwright cobre apenas os testes desse motor de execução. Inspeciona o total efetivamente recolhido antes de concluir.

```powershell
npm run lint
npm run typecheck
npm run test:unit
npx supabase test db
npm run test:integration
npm run test:api
npm run test:ai
npm run build
```

Depois de iniciares os serviços de teste com `npm run qa:start` noutro terminal, executa os testes de interface que correspondem a esta fase. Se o projeto já os iniciar pela configuração do Playwright, evita duplicar processos.

```powershell
npx playwright test --grep "QA-(0[1-9]|[12][0-9]|3[0-7])"
npm run test:load
```

3. Corrige as falhas dentro do âmbito, acrescenta regressão para cada defeito e volta a executar os casos afetados. Usa seletores acessíveis e esperas por condições observáveis. Nunca escondas erros com pausas fixas, expectativas mais fracas, testes ignorados ou atualização cega de imagens. Um resultado instável após repetição não passa um P0.
4. Atualiza `docs/PROGRESSO.md` e cria `docs/qa/I5.md`. Guarda resultados legíveis por máquina em `artifacts/I5/qa-results.json` sem credenciais. Para cada execução regista ID, variante, ambiente, método, versão, esperado, observado, estado, origem da prova e caminho da evidência. Mantém testes de apoio separados do total oficial. Não marques casos manuais ou mistos como aprovados sem prova humana.
5. Fornece uma tabela de decisão com requisito, teste, resultado, evidência e pendência. Usa «Passou», «Falhou», «Bloqueado» ou «Por fazer». Identifica separadamente o que ficou fora do âmbito e porquê. Uma entrega técnica com validação humana pendente continua por aceitar. Todos os P0 aplicáveis têm de passar. Executa os P1 e regista qualquer exceção apenas com aceitação explícita, impacto, responsável e prazo. Não aceites perda de dados, duplicação, quebra de isolamento, ação sem aprovação ou bloqueio de um percurso essencial.
6. Termina com os ficheiros alterados, comandos que executaste de facto, contagens por estado, defeitos corrigidos, instruções para reproduzir o percurso em Windows 11 e decisão fundamentada «Aceite» ou «Por aceitar». Inclui o caminho para desativar a funcionalidade ou regressar ao comportamento seguro. Não avances automaticamente para outro incremento.

## Entrega JSON local · I5 · etapa 1 de 5 · Claude Code

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/claude/I5/, dentro da pasta de provas da execução. Usa tipo I5, etapa 1 (inteiro), agente «Claude Code» e formato grs.etapa.v1. Usa null em ciclo e ronda. Usa concluido após implementar e testar a entrega prevista.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I5.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I5 · comparação entre execuções

Identifica problemas internos novos com IDs CL-I5-C000-001 e seguintes. Documenta a versão inicial e distingue implementação pendente de falha comprovada.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I5.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.

---

# I6 · Integrações autorizadas

Trabalha como responsável de engenharia de software e qualidade do «Gestor de Redes Sociais». Nesta sessão implementa apenas o incremento I6. Comunica em português de Portugal. Entrega código funcional, migrações locais se necessárias, testes e prova da execução. Um plano ou uma maqueta isolada não conclui esta tarefa.

## Antes de alterar o projeto

1. Lê as instruções locais, `CLAUDE.md`, `docs/PROGRESSO.md` se existir e as secções 4 a 5 e 7 a 14 de `docs/Gestor_Redes_Sociais.md`. Consulta `qa/casos.json` pelos identificadores abaixo. O arranque de I1 no documento aplica-se à primeira sessão. Verifica o trabalho existente antes de retomar. Não reinicializes o projeto.
2. Inspeciona o estado do repositório, scripts, dependências, migrações, testes e dados. Distingue lacunas reais de ficheiros apenas planeados. Não inventes um resultado anterior. Preserva as alterações do utilizador e o ficheiro Excel original.
3. Expõe um plano curto com riscos e começa a implementar na mesma sessão. Corrige as dependências mínimas locais em falta que estejam no âmbito. Se faltar uma fase inteira, documenta a dependência, implementa a parte independente e não declares a integração concluída.
4. Reutiliza a arquitetura existente. Usa TypeScript estrito, validação no servidor, isolamento por marca e permissões mínimas. Só usa serviços locais, dados sintéticos e simuladores, salvo o caminho de verificação expressamente autorizado em I6. Confirma o destino da base antes de qualquer escrita. Sem publicação real, migrações remotas, custos, envio de mensagens externas, push ou implantação. Não exponhas segredos em logs, relatórios ou capturas.

## Missão

Prepara e valida a integração autorizada de cada conta. Avalia primeiro a Accounts API para o uso empresarial da BuildBuddy. Mantém o TikTok assistido disponível. I6 não autoriza acesso a credenciais de produção, alteração de contas, pedidos de aprovação externos, compra de serviços, publicação real ou ativação em produção.

## 1. Determina o âmbito antes de abrir qualquer ligação

- Verifica a decisão de I5, o inventário de QA-37 e a autorização documentada para cada rede, conta, operação e ambiente. Se faltar uma decisão de lançamento do piloto, continua o desenvolvimento local e assinala a ativação como pendente.
- Cria uma tabela com marca, conta de teste, produto, modo, operações permitidas, prova, data da verificação, responsável, documentação oficial e alternativa. Não copies tokens. A aprovação de uma aplicação, o consentimento da conta, as permissões e a auditoria de um produto são verificações distintas.
- Compara o contrato implementado com a documentação oficial atual. Regista no relatório o URL e a data. Os limites usados em QA-38–48 pertencem à versão de referência. Se uma regra mudou, preserva a matriz original, documenta a diferença e ajusta o teste versionado com fundamento. Se não consegues confirmar, não atives a operação.
- Sem autorização explícita de um ambiente de teste do fornecedor, executa apenas testes locais e de contrato. Quando houver autorização, limita a verificação externa às operações permitidas em sandbox ou ambiente de ensaio. Um acesso de leitura não permite publicar. Não automatizes o site de uma rede para substituir uma API.

## 2. Escolhe os testes pela via realmente aplicável

| Via | Casos mínimos em I6 | Condição |
|---|---|---|
| Todas as contas | QA-37 e regressão QA-19–25 | Inventário, autorização, revogação, prova de estado, modo assistido e isolamento |
| TikTok empresarial | QA-40 e QA-41 | Accounts API autorizada para a entidade e operações solicitadas |
| Rascunho | QA-38, QA-39, QA-46 e QA-47 | Aplicação elegível, permissão video.upload e titular autorizado |
| Direct Post | QA-42 a QA-47 | Apenas numa evolução elegível e autorizada. Mantém desligado no piloto exclusivamente interno |
| Parceiro | QA-48 | Contrato e integração oficial para a funcionalidade necessária |

Se várias vias forem relevantes, conta a união dos IDs e regista resultados por variante. QA-46 e QA-47 só contam uma vez no total por ID. Não confundas uma via inativa e corretamente bloqueada com uma via selecionada para a qual faltam permissões. A primeira fica fora do âmbito de ativação. A segunda fica bloqueada. Verifica mesmo assim os contratos locais disponíveis.

## 3. Implementa o conector e a desativação segura

1. Ativa capacidades separadas por marca, rede, conta e ambiente para ler, publicar, consultar estado e moderar. Inicia todas desligadas. Mantém as decisões no servidor e reflete-as na interface. Verifica a vinculação da sessão OAuth à marca e ao destino, a renovação e a revogação com credenciais fictícias nos testes locais.
2. Instagram e Facebook usam os produtos e permissões Meta correspondentes à conta profissional e à Página. LinkedIn exige validação da organização, função e permissões. Testa o contrato de carregamento, processamento, publicação, consulta de estado e métricas separadamente em cada rede selecionada.
3. Na via empresarial do TikTok, confirma o registo do programador, pedido de acesso, aplicação, permissões e autorização da conta. Mapeia os estados segundo o produto empresarial. Não reutilizes estados da Content Posting API por semelhança de nomes.
4. No rascunho, só o utilizador conclui a publicação. Na via Direct Post, consulta dados atualizados antes do envio, apresenta privacidade sem valor inicial e interações inicialmente desmarcadas. Exige conta, versão, texto editável, pré-visualização, opções compatíveis, declarações comerciais, direitos de música, identificação de IA aplicável e consentimento explícito. Revalida alterações antes da transmissão.
5. Para Content Posting API valida a transferência consoante a origem do ficheiro. Do servidor, usa PULL_FROM_URL em domínio ou prefixo verificado, HTTPS sem redirecionamentos e disponibilidade suficiente. Do dispositivo, aplica FILE_UPLOAD segundo o contrato atual. Distingue envio, processamento, confirmação, moderação e visibilidade.
6. Com parceiro, identifica quem agenda, quem envia e quem confirma. Um só sistema pode controlar o envio. Se houver dúvida sobre aceitação, bloqueia nova tentativa e não mudes para o modo assistido até reconciliar a operação.
7. Prepara um procedimento de desativação por destino. Pausa novas reservas, guarda operações em trânsito, verifica o estado remoto, revoga apenas no simulador ou ambiente autorizado e recupera o modo assistido para publicações futuras elegíveis. Reutiliza o ensaio de resposta perdida de I3.

## Critérios de aceitação específicos

- [ ] Cada combinação de conta e capacidade tem uma decisão documentada. Não há transferência antes do consentimento aplicável, publicação sem permissão nem exposição de credenciais.
- [ ] Os casos obrigatórios da via escolhida e QA-37 têm evidência compatível com a autorização. Uma prova do simulador não é certificação do fornecedor. Um conector sem ambiente autorizado permanece desativado.
- [ ] O processo trata revogação, limites, duplicações, falhas parciais e moderação. O histórico permanece correto mesmo se a visibilidade mudar.
- [ ] Um ensaio de desativação demonstra a preservação do calendário, ausência de duplicações e recuperação das tarefas futuras.
- [ ] Entrega uma recomendação por via, «Pronta para decisão de ativação», «Bloqueada» ou «Fora do âmbito». Se nenhuma integração externa estiver autorizada, conclui o trabalho local e deixa a ativação por aceitar. Não efetues a ativação como parte desta prompt.

## Casos de teste e resultados exigidos

**Regressão adicional.** Reexecuta QA-01, QA-02, QA-03, QA-11 a QA-25 e os controlos de interface afetados. Aplica o catálogo seguinte apenas às vias correspondentes.

### QA-37 · Conector ativo

**P0 · Misto · Contas autorizadas**

- Executa — Para cada integração ativa validar autorização, pré-visualização, confirmação e revogação em ambiente admitido.
- Confirma — Evidência por conta e destino. Sem ambiente autorizado, deixar bloqueado ou desativar o conector.

### QA-38 · video.upload

**P0 · Automático · Simulador + API**

- Executa — Devolver SEND_TO_USER_INBOX e depois PUBLISH_COMPLETE. Repetir sem conclusão pelo utilizador.
- Confirma — O primeiro evento aguarda utilizador. Só o segundo confirma publicação. Visibilidade é separada.

### QA-39 · Limite de pendentes

**P1 · Automático · Simulador + UI**

- Executa — Devolver spam_risk_too_many_pending_share na sexta tentativa com cinco pendentes.
- Confirma — Orienta para concluir no TikTok ou esperar. Não repete automaticamente.

### QA-40 · Conta autorizada

**P0 · Misto · Portal + API**

- Executa — Comparar identificador, capacidades de leitura e publicação e conta autorizada. Revogar a ligação.
- Confirma — Permissões correspondem ao portal. Após revogação bloqueia a fila daquela conta.

### QA-41 · Estado empresarial

**P0 · Misto · API + simulador**

- Executa — Simular criação aceite, consultar estado até confirmação e testar falha. Validar o contrato real autorizado.
- Confirma — O conector usa o estado empresarial documentado. Não assume os códigos do Direct Post.

### QA-42 · Dados do criador

**P0 · Automático · Playwright + API**

- Executa — Abrir editor, devolver nova duração máxima e interações proibidas. Alterar novamente antes da execução.
- Confirma — Mostra conta atual, desativa opções proibidas e bloqueia duração excessiva ou alteração incompatível.

### QA-43 · Escolha e consentimento

**P0 · Automático · Playwright**

- Executa — Verificar privacidade vazia e interações desmarcadas. Editar texto e recusar consentimento.
- Confirma — Só opções autorizadas. Zero transferências sem consentimento explícito.

### QA-44 · Declarações

**P0 · Misto · Playwright + QA**

- Executa — Testar marca própria, parceria e ambos. Tentar parceria privada ou divulgação sem categoria.
- Confirma — Bloqueia combinação inválida e apresenta as declarações correspondentes e pré-visualização.

### QA-45 · Sem auditoria

**P0 · Automático · Simulador HTTP**

- Executa — Simular conta pública, tentativa pública e sexto utilizador em 24 h. Testar cenário privado permitido.
- Confirma — Bloqueia os três cenários incompatíveis. Em teste elegível só permite SELF_ONLY.

### QA-46 · Transferência

**P1 · Automático · Simulador HTTP**

- Executa — Com vídeo no servidor simular URL não verificado, redirecionamento, expiração e URL válido.
- Confirma — Só aceita origem HTTPS verificada sem redirecionamentos e disponível durante a transferência.

### QA-47 · Moderação

**P0 · Automático · Simulador HTTP**

- Executa — Simular PUBLISH_COMPLETE sem ID público, disponibilidade pública e posterior remoção da visibilidade.
- Confirma — Mantém histórico de publicação separado da visibilidade atual.

### QA-48 · Serviço externo

**P0 · Misto · Fornecedor + QA**

- Executa — Ligar conta de teste, distinguir aviso de publicação automática e reconciliar uma alteração externa.
- Confirma — Regista o modo real e deixa apenas um responsável pelo envio. Confirmação tem origem identificada.

## Execução e relatório de entrega

1. Confirma os scripts existentes e adapta os comandos ao gestor de pacotes do repositório. Os comandos abaixo são a sequência de referência em PowerShell para npm. Prepara e inicia previamente os serviços locais necessários conforme o README. Se faltar um script de teste deste incremento, implementa-o ou usa o equivalente existente e documenta a correspondência. Não instales ferramentas para contornar uma falha de aplicação. Não uses opções que aceitem uma bateria vazia.
2. Faz falhar a verificação quando um ID obrigatório automatizável não tiver testes efetivos. Cada teste indica o ID, a prioridade e a variante. Separa unidades, API, SQL, interface e evidência humana. O filtro Playwright cobre apenas os testes desse motor de execução. Inspeciona o total efetivamente recolhido antes de concluir.

```powershell
npm run lint
npm run typecheck
npm run test:unit
npx supabase test db
npm run test:integration
npm run test:api
npm run build
```

Depois de iniciares os serviços de teste com `npm run qa:start` noutro terminal, executa os testes de interface que correspondem a esta fase. Se o projeto já os iniciar pela configuração do Playwright, evita duplicar processos.

```powershell
npx playwright test --grep "QA-(0[1-3]|1[1-9]|2[0-5]|3[7-9]|4[0-8])"
```

Este filtro amplo destina-se aos contratos simulados e aos testes locais. Separa os testes do fornecedor numa configuração própria, desligada por defeito. Não executes ligações reais através deste filtro.

3. Corrige as falhas dentro do âmbito, acrescenta regressão para cada defeito e volta a executar os casos afetados. Usa seletores acessíveis e esperas por condições observáveis. Nunca escondas erros com pausas fixas, expectativas mais fracas, testes ignorados ou atualização cega de imagens. Um resultado instável após repetição não passa um P0.
4. Atualiza `docs/PROGRESSO.md` e cria `docs/qa/I6.md`. Guarda resultados legíveis por máquina em `artifacts/I6/qa-results.json` sem credenciais. Para cada execução regista ID, variante, ambiente, método, versão, esperado, observado, estado, origem da prova e caminho da evidência. Mantém testes de apoio separados do total oficial. Não marques casos manuais ou mistos como aprovados sem prova humana.
5. Fornece uma tabela de decisão com requisito, teste, resultado, evidência e pendência. Usa «Passou», «Falhou», «Bloqueado» ou «Por fazer». Identifica separadamente o que ficou fora do âmbito e porquê. Uma entrega técnica com validação humana pendente continua por aceitar. Todos os P0 aplicáveis têm de passar. Executa os P1 e regista qualquer exceção apenas com aceitação explícita, impacto, responsável e prazo. Não aceites perda de dados, duplicação, quebra de isolamento, ação sem aprovação ou bloqueio de um percurso essencial.
6. Termina com os ficheiros alterados, comandos que executaste de facto, contagens por estado, defeitos corrigidos, instruções para reproduzir o percurso em Windows 11 e decisão fundamentada «Aceite» ou «Por aceitar». Inclui o caminho para desativar a funcionalidade ou regressar ao comportamento seguro. Não avances automaticamente para outro incremento.

## Entrega JSON local · I6 · etapa 1 de 5 · Claude Code

Após o relatório técnico, lê relatorios-codex/LEIA-ME.md. Preenche uma cópia inédita de qa/relatorios/modelo-etapa.json em artifacts/claude/I6/, dentro da pasta de provas da execução. Usa tipo I6, etapa 1 (inteiro), agente «Claude Code» e formato grs.etapa.v1. Usa null em ciclo e ronda. Usa concluido após implementar e testar a entrega prevista.

Regista execucao única, concluidoEm UTC com milissegundos, versao identificável, testes por estado e prova resumida com caminho relativo. Conta apenas o âmbito da etapa. Usa pendente para provas insuficientes ou bloqueado para impedimento técnico. Uma decisão positiva exige testes aprovados sem falhas, bloqueios ou pendências. Não inventes evidências nem incluas segredos. Mesmo em caso de bloqueio conserva a fonte datada.

Substitui CAMINHO_DO_JSON pelo ficheiro criado. Na raiz do projeto valida com node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar e só em caso de êxito executa node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON". Confirma o código de saída e a execução em relatorios-codex/I6.json. Este resumo local é a única atualização adicional autorizada pelo publicador. Nunca o edites à mão. Se faltar uma etapa anterior ou houver conflito, preserva a fonte e indica o bloqueio. Não substituas relatórios alheios, não marques a aprovação humana e não avances automaticamente.

## Histórico de I6 · comparação entre execuções

Identifica problemas internos novos com IDs CL-I6-C000-001 e seguintes. Documenta a versão inicial e distingue implementação pendente de falha comprovada.

No JSON de etapa preenche ambito com os IDs QA e variantes efetivamente cobertos. Preenche problemas com a lista de ocorrências novas, pendentes, alteradas ou encerradas. Cada entrada inclui id, titulo, gravidade, estado e prova, conforme relatorios-codex/LEIA-ME.md. Usa [] se não houver ocorrências a comunicar. A omissão de um ID não o encerra. Mantém o mesmo ID mesmo que mude a ronda. Regista no relatório técnico as diferenças face à execução comparável anterior, as alterações de âmbito, os problemas que persistem e o próximo responsável. Se não existir referência anterior, identifica esta como primeira medição.

Preserva os ficheiros anteriores. Usa uma execução única e o publicador para acrescentar esta etapa ao histórico de relatorios-codex/I6.json. Confirma que a última entrada de historico corresponde à entrega e que as anteriores continuam disponíveis. Nunca edites historico ou etapas diretamente.
