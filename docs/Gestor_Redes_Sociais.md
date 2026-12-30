# Gestor de Redes Sociais

**Especificação funcional, técnica e de qualidade para o Claude Code**  
Versão 1.0 · 29 de dezembro de 2026 · Piloto BuildBuddy · PT-PT · Europe/Lisbon

> Objetivo do piloto — um gestor prepara uma semana com três vídeos já disponíveis e quatro destinos em menos de dez minutos. A equipa sabe o que foi aprovado, o que foi publicado e quais os pedidos de orçamento que consegue atribuir a cada publicação.

Este documento define o trabalho a executar. Os 48 casos estão por executar. Os exemplos de dados são fictícios. A escolha de tecnologias, os limites de desempenho e a ordem de desenvolvimento são propostas iniciais. Regista qualquer adaptação e o respetivo motivo.

**Guia de leitura** · [Arranque](#arranque) · [Produto](#produto) · [Arquitetura](#arquitetura) · [Redes](#redes) · [Indicadores e IA](#dados) · [Testes](#testes) · [Playwright](#playwright) · [Aceitação](#manual) · [Lançamento](#ci) · [Comandos](#comandos) · [Catálogo integral](#catalogo) · [Fontes](#fontes)

<a id="arranque"></a>

## 1. Instrução inicial a entregar ao Claude Code

> Assume a implementação da plataforma «Gestor de Redes Sociais». Lê o documento e as instruções locais, verifica o estado do repositório, identifica o que já existe e apresenta um plano curto. Implementa de seguida o incremento I1 com código funcional e testes. Preserva o trabalho existente. Usa apenas dados de teste, serviços locais e integrações simuladas. Não publiques, não contrates serviços nem alteres ambientes remotos. Executa os testes viáveis e apresenta os resultados por ID, incluindo falhas e bloqueios. Deixa instruções reproduzíveis para Windows 11 e regista o próximo incremento em `docs/PROGRESSO.md`.

### Entrega da primeira sessão

- Inspecionar `git status` se existir repositório, estrutura, versões, gestor de pacotes, instruções e configurações. Reutilizar o que for compatível. Se a pasta só tiver os documentos de entrega, criar a aplicação sem apagar a pasta nem os dados de ensaio.
- Entregar arranque local, esquema e migrações locais, dados de demonstração repetíveis, autenticação, controlo por marca, navegação responsiva e biblioteca com carregamento privado, listagem e pré-visualização. Confirmar restrições tanto pela interface como diretamente no servidor.
- Implementar QA-01 a QA-06 na parte aplicável, incluindo testes de isolamento e uma avaliação humana pendente para QA-04. Para QA-01, validar a operação de aprovação na camada de autorização mesmo antes de existir o editor completo. Repetir de ponta a ponta em I2.
- Entregar `README.md`, `.env.example` sem segredos, ficheiro de dependências bloqueadas, migrações, dados de teste, testes, fluxo de integração contínua e registo dos resultados. Nenhuma credencial real é necessária para iniciar.
- Se o ambiente local não suportar a base de dados, implementar o contrato, migrações e testes que forem possíveis. Um simulador ajuda na interface, mas não prova isolamento de dados. Indicar explicitamente o que precisa do PostgreSQL real.

### Sequência proposta de implementação

| Incremento | Período indicativo | Resultado verificável | Casos principais |
|---|---|---|---|
| I1 | Semanas 1–3 | Duas marcas isoladas, seis MP4, retomada, duplicados e rejeições | QA-01–06 |
| I2 | Semanas 4–5 | Importar CSV, ordenar, editar por rede, aprovar e planear com relógio controlado | QA-07–14, 32–33 |
| I3 | Semanas 6–8 | Processo de envio persistente, conectores simulados, TikTok assistido, recuperação e notificações | QA-15–25, 37 |
| I4 | Semanas 9–10 | Importação de métricas, painel, atribuição e CRM simulado | QA-26–28 |
| I5 | Semanas 11–12 | Recomendações, comparação, acessibilidade, carga, restauro e aceitação | QA-29–36 e regressão QA-01–37 |
| I6 | Após autorização de cada via | Ativar apenas operações verificadas para a conta certa | QA-37 e casos condicionais QA-38–48 |

O prazo de 12 semanas pressupõe dois programadores a tempo inteiro, apoio parcial de design, dados e QA, e vídeos preparados. As aprovações externas têm prazos próprios. Rever o piloto após quatro semanas de utilização.

<a id="produto"></a>

## 2. Produto e percursos obrigatórios

Aplicação web responsiva instalável, utilizável em computador, tablet e telemóvel. A marca ativa deve estar visível em todos os ecrãs. Apresentar datas e dinheiro em PT-PT, horas no formato de 24 horas e estados acompanhados por texto. Em ecrãs pequenos, privilegiar a agenda do dia e as ações de adicionar, rever, aprovar e reagendar.

| ID | Ecrã | Comportamento observável |
|---|---|---|
| RF01 | Hoje | Mostrar próximas publicações, aprovações, falhas, tarefas manuais e última sincronização. Cada alerta conduz à causa e à ação possível. |
| RF02 | Biblioteca | Arrastar ficheiros ou escolher vários MP4. Mostrar progresso, miniatura, pré-visualização, duração, versões, direitos, marca, campanha, serviço e pesquisa. Preservar originais. |
| RF03 | Fila e importação | Reordenar por arrastamento ou teclado. Aceitar CSV UTF-8. Pré-visualizar erros por linha, datas, intervalo, dias permitidos, limite diário e bloqueios antes de gravar. |
| RF04 | Calendário | Mês, semana, dia e lista. Criar uma ou várias publicações num dia, escolher várias redes e alterar só um destino. Alertar para duplicados, conflitos, passado e horas ambíguas. |
| RF05 | Editor por destino | Conta, versão, texto PT-PT, capa, legendas, etiquetas, ligação, ação pretendida, data, privacidade e declarações da rede. Verificar compatibilidade e apresentar pré-visualização. |
| RF06 | Aprovações | Separar criação e aprovação. Comentários, devolução, aprovação em lote com resultado por destino, pausa por marca, cancelamento e histórico imutável para o utilizador comum. |
| RF07 | Publicação | Um responsável e uma via por destino. Modalidades assistida, externa ou API. Mostrar tentativa, último estado, origem da confirmação e próximo passo. |
| RF08 | Resultados | Comparar por objetivo, filtrar rede, período, conta, campanha e versão. Distinguir orgânico de pago. Exportar CSV e relatório PDF por marca. |
| RF09 | Assistente | Identificar padrões, propor testes, explicar métricas e sugerir um calendário para revisão. Mostrar os dados e impedir ações sem aprovação. |
| RF10 | Definições | Utilizadores, funções por marca, fuso, notificações, ligações, permissões efetivas, revogação, histórico e preferências. |

**Perfis.** Administrador gere acessos, integrações e pausa. Gestor planeia e submete. Editor prepara os materiais. Aprovador valida a versão. Analista consulta resultados e exporta apenas o permitido. Comercial confirma qualificação, proposta, adjudicação e margem. Permitir combinações explícitas de funções, com separação entre autor e aprovador no piloto. Verificar ações no servidor e no armazenamento.

**Fora do primeiro lançamento.** Compra de publicidade, alteração autónoma de orçamento, resposta pública automática, previsões sem histórico suficiente e distribuição comercial SaaS. Preparar extensibilidade sem atrasar o fluxo principal.

## 3. Cenário de referência e dados de entrada

Fixar ambos os relógios, do navegador e do servidor de testes, em `2027-01-03T10:00:00Z`. Nunca abrir ao público um mecanismo para alterar a hora. Fora deste ensaio construir datas futuras relativamente à data de execução.

| Ordem | Versão de teste | Conta simulada | Data local | Hora | Modo |
|---|---|---|---|---|---|
| 1 | bb01 v1 · Cozinhas | instagram_bb | 04/01/2027 | 18h30 | API simulada |
| 1 | bb01 v1 · Cozinhas | facebook_bb | 04/01/2027 | 18h30 | API simulada |
| 2 | bb02 v1 · Casas de banho | tiktok_bb | 06/01/2027 | 19h00 | Assistido |
| 3 | bb06 v1 · Divisórias e isolamento | linkedin_bb | 08/01/2027 | 09h00 | API simulada |

```csv
ordem,video_id,versao,conta,data_local,hora,objetivo
1,bb01,v1,instagram_bb,2027-01-04,18:30,pedidos
1,bb01,v1,facebook_bb,2027-01-04,18:30,pedidos
2,bb02,v1,tiktok_bb,2027-01-06,19:00,pedidos
3,bb06,v1,linkedin_bb,2027-01-08,09:00,pedidos
```

Depois de gravar, mudar Facebook para 20h00. Recarregar a página. Devem existir quatro destinos, três horários intactos e nenhum envio anterior à aprovação. Se a hora fizer parte do consentimento, voltar a pedir aprovação apenas para Facebook. Uma falha no Facebook não interrompe os restantes. Uma série explicitamente sequencial apenas espera pelo episódio anterior na conta afetada.

**Se usares o ZIP**, os ficheiros seguintes já existem. Se tiveres apenas este documento, cria equivalentes locais. Não uses dados de clientes.

- `qa/fixtures/videos.json` e `videos/` — seis cartões audiovisuais de ensaio, com contador e pulso sonoro, de 4 a 9 segundos. Usar dois perfis de marca distintos e um gestor, editor, aprovador e analista fictícios. Para ensaios de retomada, forçar partes pequenas em teste ou gerar um ficheiro maior.
- `qa/fixtures/semana.csv` — quatro linhas válidas. `validacao.csv` — duas válidas e duas inválidas, data impossível e vídeo inexistente nas linhas físicas 4 e 5. Recusar gravação parcial silenciosa. Só importar linhas válidas após confirmação.
- `qa/fixtures/metricas.csv` — dados sintéticos em janela de sete dias. Criar quatro publicações de referência separadas da agenda para a importação analítica. Não atribuir métricas a material futuro.
- `qa/casos.json` — identificadores e descrição de cada teste. `qa/Plano_Testes_Redes_Sociais_TikTok.xlsx` — matriz original. Guardar as execuções numa cópia por ciclo.

<a id="arquitetura"></a>

## 4. Arquitetura e contratos mínimos

| Camada proposta | Responsabilidade |
|---|---|
| Next.js, React, TypeScript estrito | Interface, rotas de servidor, componentes acessíveis e autenticação. Em modo offline mostrar última atualização e impedir falsas confirmações. |
| Supabase local | PostgreSQL, Auth e Storage privado. Migrações versionadas, políticas RLS por marca, testes pgTAP e cópias de segurança. |
| Processo Node.js independente | Agendamento, reservas de trabalho, notificações, validação multimédia e sincronização, mesmo com todos os navegadores fechados. |
| FFprobe e FFmpeg | Verificar conteúdo real, duração, faixas, resolução e compatibilidade. Criar miniaturas e variantes sem substituir o original. |
| Adaptadores por rede | Expor capacidades, validar, iniciar, consultar, reconciliar e recolher métricas. Implementar simuladores antes de ligar contas. |
| SQL + IA | Cálculos reprodutíveis em SQL ou TypeScript, depois explicação e recomendações com referências aos valores. |

### Modelo lógico

- `brands`, `memberships`, `social_accounts` e `campaigns`. Incluir marca, utilizador, funções, rede, identificador externo, modo e permissões concedidas. Guardar referências seguras às credenciais fora das respostas ao navegador.
- `videos`, `video_versions`, `assets`. Identidade estável do vídeo, versão imutável, hash, caminho privado, dados técnicos, tipo de origem, direitos e situação editorial. Sinalizar duplicados dentro da marca.
- `publications`, `revisions`, `approvals`. Uma intenção por destino. A revisão contém a conta, versão, texto, capa, consentimento, parâmetros e instante aprovado. Guardar `scheduled_at_utc`, `timezone`, valor local e opção escolhida nas horas repetidas.
- `jobs`, `attempts`, `provider_events`, `notifications` e `audit_log`. Unicidade sobre publicação, revisão e ação. Um novo uso intencional de um vídeo noutra data recebe nova publicação. Guardar ID remoto, reserva com prazo, tentativas, próxima execução e causa dos erros.
- `metric_snapshots`, `campaign_links`, `leads`, `opportunities` e `costs`. Separar observações acumuladas de incrementos. Unicidade por publicação, métrica, fonte, janela e instante de referência. Distinguir zero de nulo.
- `recommendations` e `experiments`. Registar versão do modelo, dados de suporte, decisão humana, variante e resultado observado.

Usar relações que impeçam combinar uma conta da marca A com um vídeo da B. Ativar políticas de leitura e escrita para dados e objetos privados. Nunca enviar credenciais privilegiadas, tokens, ligações temporárias ou dados pessoais para relatórios, rastos partilhados ou modelos de IA. As chaves de acesso privilegiado ficam no servidor. Testar com sessões reais de utilizadores fictícios e privilégios mínimos.

### Contratos internos propostos

| Operação | Resultado e condição |
|---|---|
| `POST /api/videos` e `POST /api/videos/{id}/versions` | Criam recurso ou versão, validam pertença e devolvem estado de processamento. |
| `POST /api/imports/preview` e `POST /api/imports/{id}/commit` | Devolvem linhas válidas e erros. Confirmar apenas a pré-visualização ainda válida. |
| `POST /api/publications` | Recebe uma lista de destinos, devolve IDs independentes e resultado por destino. |
| `PATCH /api/publications/{id}` | Exige revisão esperada e cria nova revisão. Recusar edição concorrente desatualizada. |
| `POST /api/publications/{id}/{action}` | Ações permitidas segundo função e estado, por exemplo submit, approve, schedule, cancel ou confirm-manual. |
| `GET /api/calendar` e `GET /api/metrics` | Restringir à marca autorizada com intervalo e paginação. Métricas incluem unidade, janela, fonte e data. |
| `POST /api/webhooks/{network}` | Validar mensagem pelo mecanismo oficial, eliminar repetições, guardar e processar de forma assíncrona. |
| `POST /api/recommendations/{id}/decision` | Aceitar, editar, adiar ou rejeitar. Aceitar cria no máximo uma proposta sujeita à aprovação correspondente. |

Validar entradas em ambos os lados. Padronizar erros com código, mensagem PT-PT, campo, identificador de correlação e possibilidade de repetição. Exemplos de estados HTTP internos sugeridos — 401 sem sessão, 403 sem autorização, 409 conflito de revisão, 422 validação e 429 limite de utilização.

### Regras de execução e recuperação

1. A intenção passa de rascunho a pendente de aprovação, aprovada e agendada. A aprovação fica ligada a uma revisão concreta. Alterar conteúdo, conta, condições ou hora invalida a aprovação desse destino.
2. Gravar agendamento e tarefa pendente na mesma transação. Reservar atomicamente com prazo e identificador. Voltar a verificar pausa, conta, direitos, aprovação, revisão, data e capacidade antes da chamada externa.
3. Separar a transação local da chamada remota. Guardar a tentativa antes da transmissão e usar uma chave de idempotência quando a API o suportar. Uma chave local não garante execução única no serviço externo.
4. Em recusa transitória comprovada, respeitar `Retry-After` ou aplicar atraso crescente com variação e limite configurável. Se a aceitação for incerta, consultar pelo identificador remoto. Sem prova, suspender em `REVIEW_REQUIRED`. Nunca reenviar às cegas.
5. Distinguir estado operacional, origem da confirmação e visibilidade. Uma notificação, uma tarefa agendada e um envio aceite não provam publicação. Uma publicação concluída pode ainda não ser pública.
6. Cancelar tarefas futuras. Em pedidos já aceites fora da plataforma, mostrar «cancelamento por confirmar» até obter prova. Depois de uma reposição, manter envios em pausa e reconciliar o que ocorreu entretanto.

<a id="redes"></a>

## 5. Integrações, permissões e publicação assistida

Selecionar as capacidades por conta, operação e ambiente. Começar com `simulated` no desenvolvimento. Permitir `assisted`, `native_scheduled`, `partner` ou `api` em função da autorização. Não mudar automaticamente entre dois meios que possam publicar o mesmo vídeo. Expor no painel o modo real e a data da última validação.

| Rede | Caminho a avaliar para o piloto | O que demonstrar antes de ativar |
|---|---|---|
| Instagram | Conta profissional, API oficial da Meta para Reels | Permissões da conta, elegibilidade do vídeo, processamento, publicação e métricas realmente disponíveis. |
| Facebook | Página autorizada, API de Reels | Destino correto, transferência, estado, interpretação das métricas da Página e do vídeo separadamente. |
| LinkedIn | Página de organização e Posts API | Função do membro, permissões do produto, recurso de vídeo processado, publicação e estatísticas autorizadas. |
| TikTok | Assistido no piloto. Avaliar Accounts API para uso empresarial | Confirmar acesso efetivo por operação. Não apresentar publicação direta com uma permissão apenas de leitura. |

Em cada conector, registar versão da documentação, tipo de conta, capacidades, permissões solicitadas e concedidas, validade, limites, estratégia de renovação e revogação. Confirmar no portal no momento da integração. OAuth e segredos no servidor. Verificar a ligação entre a conta autorizada, a sessão que a iniciou e a marca escolhida. O ambiente de testes usa credenciais falsas e fornecedores simulados.

### TikTok em detalhe

**Operação inicial.** Atribuir a tarefa a uma pessoa. Entregar MP4, legenda e hashtags editáveis, hora local e conta de destino. Permitir descarregar, copiar, abrir TikTok e registar ligação. Guardar autor, instante e origem da confirmação manual. Se o gestor já usou o agendador nativo da Web Business Suite, gravar essa informação e desativar o envio local. Verificar depois da hora, sem duplicar.

**Via empresarial.** Avaliar a Accounts API da TikTok API for Business para gerir contas próprias. Confirmar perfil de programador aprovado, formulário de acesso, finalidade interna declarada, permissão TikTok Accounts e autorização do titular. Verificar separadamente leitura, publicação, consulta de estado e comentários. A candidatura não garante aprovação. Não reutilizar neste conector os códigos de estado da Content Posting API sem verificar o contrato empresarial.

**Via de rascunhos.** Para uma aplicação elegível e autorizada com `video.upload`, iniciar o envio em `/v2/post/publish/inbox/video/init/`. Na Content Posting API, `SEND_TO_USER_INBOX` aguarda ação do titular, `PUBLISH_COMPLETE` confirma conclusão e `FAILED` indica falha. Tratar os cinco rascunhos pendentes em 24 horas e o erro de excesso sem novas tentativas imediatas. A revisão geral da aplicação continua aplicável.

**Direct Post.** Manter desligado no piloto exclusivamente interno. Uma eventual aplicação para audiência alargada exige revisão, `video.publish`, autorização e auditoria para remover a limitação privada. Antes da auditoria, apenas nas condições de teste elegíveis, até cinco utilizadores por 24 horas, contas privadas e `SELF_ONLY`. O limite de publicações varia por criador. Consultar valores atuais e respostas de limitação. Sem automatização do site de terceiros por Playwright.

- Consultar `/v2/post/publish/creator_info/query/` antes da publicação. Apresentar conta, duração máxima, pré-visualização e texto editável. Privacidade sem valor predefinido, interações inicialmente desmarcadas e opções proibidas indisponíveis.
- Obter consentimento antes da transferência. Tratar marca própria, parceria, confirmação de direitos musicais e rótulo de conteúdo realista gerado por IA. Não representar simulações como obras realizadas. Preservar originais, sem sobrepor publicidade automática na exportação.
- Usar `/v2/post/publish/video/init/` para iniciar e `/v2/post/publish/status/fetch/` para consultar o `publish_id`. Reconciliar eventos e visibilidade. Para vídeos no servidor usar `PULL_FROM_URL` com HTTPS verificado, sem redirecionamento e disponível durante toda a descarga. Para ficheiros no dispositivo usar `FILE_UPLOAD`. Validar as condições em vigor antes da ativação.
- Preparar nome, ícone, serviço funcional, termos e privacidade acessíveis, URI de retorno e demonstração das permissões. Para a primeira revisão, usar sandbox e confirmar os limites do portal. A documentação consultada prevê um a cinco vídeos de demonstração de até 50 MB cada. Separar App Review, auditoria Direct Post e candidatura empresarial.
- Se for escolhido um parceiro, confirmar território, direitos de integração, custos, acesso programático, modalidade real de envio, revogação e exportação das métricas antes de contratar.

<a id="dados"></a>

## 6. Indicadores, atribuição e inteligência artificial

**Decisão principal.** Identificar, por objetivo, qual o vídeo que trouxe atenção, tráfego, pedidos qualificados e obras. Comparar conteúdos da mesma conta, rede, distribuição, formato e idade. Observar às 24 h, 72 h, 7 dias e 28 dias a partir da publicação efetiva. Mostrar fonte, fuso, última atualização e indisponibilidades. Nunca somar alcances únicos de redes diferentes como pessoas distintas.

| Indicador | Cálculo ou regra |
|---|---|
| Visibilidade e atenção | Separar alcance, impressões e visualizações. Frequência = impressões / alcance. Conclusão = reproduções completas / inícios × 100. Tempo médio em segundos. |
| Interação por alcance | (Reações + comentários + partilhas) / alcance × 100. Mostrar guardados em separado. Indicar outro denominador no rótulo se for usado. |
| CTR da ligação | Cliques na ligação / impressões × 100. Distinguir cliques genéricos e sessões no site. |
| Taxa de pedido | Pedidos únicos / sessões atribuídas × 100. Pedidos qualificados por mil = qualificados / impressões × 1 000. |
| Eficiência | Custo atribuído / contactos qualificados. Para custo por novo cliente usar o número de clientes novos, deduplicado. |
| ROAS e ROI | ROAS = receita atribuída à publicidade / custo publicitário. ROI = (margem atribuída antes de marketing − custo de marketing) / custo de marketing × 100. |

Mostrar **N/D** quando faltar um operando ou o denominador for zero. Agregar taxas compatíveis a partir das somas dos numeradores e denominadores. Não adicionar observações cumulativas sucessivas. Com 300 € de marketing e 900 € de margem antes de marketing, o ROI esperado é 200%.

**Atribuição inicial configurável.** Gerar identificador por publicação, campanha, conta e revisão. Usar UTM sem dados pessoais ou palavra-chave rastreável quando faltar uma ligação. Separar sessão, clique em telefone ou WhatsApp, formulário confirmado, qualificação, proposta e adjudicação. Atribuir ao último clique social identificável nos sete dias anteriores, conservando a primeira origem. Usar «Origem desconhecida» na falta de prova. Qualificar no CRM por serviço, zona e intenção. Deduplicar contactos e custos partilhados. A atribuição descreve a regra usada e não demonstra incremento causal.

**Exemplo de referência.** No CSV analítico, pub01 lidera em visualizações e cliques totais. Pub02 lidera nos pedidos qualificados, com 9, CTR de 1,5% e 0,9 pedidos por mil impressões. As duas linhas juntas dão CTR de 310 / 30 000 × 100 ≈ 1,0333%. Pub03 tem denominador zero. Pub04 não fornece impressões nem cliques. Ambas devem apresentar CTR indisponível.

### O que implementar no assistente

1. **Antes de publicar** — identificar o serviço, primeiro plano, primeiros três segundos, duração, ritmo, legibilidade, legendas PT-PT, áudio, intervenção humana, antes/depois, origem sintética, logótipo, benefício e momento do convite para pedir orçamento. Identificar instantes observados e permitir corrigir etiquetas. Validação técnica por FFprobe antes da análise do conteúdo.
2. **Depois de publicar** — explicar diferenças face à mediana comparável. Só indicar abandono ao segundo se existir curva com essa resolução. Distinguir retenção baixa, falta de cliques e problemas entre o clique e a sessão. Analisar comentários acessíveis, sinalizar intenção comercial ou reclamação e propor respostas para revisão.
3. **Próxima decisão** — propor uma alteração, o KPI principal, incerteza, amostra, hipótese alternativa e teste. Exemplo — abrir com a cozinha concluída em vez da obra, mantendo duração, som, distribuição, oferta e público. Definir diferença relevante, amostra e duração antes da experiência. Usar aleatorização quando possível e distinguir comparações observacionais. Se faltar informação, declarar «inconclusivo».
4. **Rotina** — alertas de operação diários, revisão às 24 e 72 horas, proposta de agenda semanal e relatório mensal de custos e adjudicações. Adiar previsões e otimização de investimento até haver histórico, validação temporal fora da amostra e comparação com uma referência simples.
5. **Controlo** — tratar legendas, OCR e comentários como dados externos sem autoridade para executar ações. Restringir consultas à marca e não facultar clientes identificáveis ao modelo. Validar uma estrutura com observação, fonte, numerador, denominador, janela, hipótese, ação, confiança fundamentada e limitações. Em erro do modelo, manter agenda e indicadores disponíveis. A IA não detém credenciais de publicação.

<a id="testes"></a>

## 7. Estratégia de testes e responsabilidades

A matriz inclui **34 casos automáticos, 10 mistos e 4 manuais**. No piloto são 37 casos, 24 P0. Um caso misto requer componente técnica e validação humana. Os ensaios abaixo complementam os passos do catálogo, preservando todos os identificadores originais.

| Tipo | Objetivo e exemplo | Ferramenta e responsável | Quando |
|---|---|---|---|
| Unitário | Cálculos, transições, duplicados, importação, hora local e regras de aprovação | Vitest, desenvolvimento | Em cada alteração |
| Componente | Campos, erros, botões indisponíveis, modais e teclado | Testing Library + Vitest, frontend | Em cada alteração de interface |
| Integração de dados | Migrações, escrita e leitura isoladas, ficheiros privados, concorrência e reservas | Supabase local, PostgreSQL, pgTAP e cliente de Storage, backend | Cada pedido de integração |
| API e contrato | Validar esquema, erros 401/403/409/422/429, campos opcionais ausentes e respostas desconhecidas | Playwright APIRequestContext, Zod e simulador HTTP, backend | Em cada alteração de contrato |
| Ponta a ponta | Validar a experiência real da autenticação à confirmação, incluindo recarregamento | Playwright Test, QA e desenvolvimento | Chromium por alteração e três motores todas as noites |
| Regressão visual | Detetar cortes, sobreposições e perda de legibilidade | Capturas Playwright em ambiente fixo, QA | Alteração visual e ciclo noturno |
| Acessibilidade | Foco, semântica, erros, contraste e estados sem cor | axe-core, NVDA, teclado e avaliação humana | Por alteração e antes da versão |
| Resiliência | Respostas perdidas, pausa, repetição, webhooks, expiração e restauro | Simulador HTTP, dois processos reais e base local, backend | Noturno e antes do lançamento |
| Desempenho | Tempos de leitura, filas, falhas e picos | k6, Lighthouse e medições do servidor, operações | Semanal e antes de lançar |
| Segurança defensiva | Isolamento, permissões mínimas, sessão, rastos, dependências e dados sensíveis | pgTAP, API, revisão de configuração e dependências, equipa técnica | Cada alteração relevante |
| Qualidade da IA | Fidelidade, utilidade, indicação de incerteza e controlo humano | Vitest, respostas fixas, conjunto de referência e avaliador humano | Mudanças de modelo, instruções ou dados |
| Aceitação | Realizar uma semana no tempo-alvo e validar ficheiros num telemóvel | Gestor, editor e QA com cronómetro e matriz | Antes de cada lançamento |

### Ambientes e política de dados

- **Local** — Supabase descartável, seis MP4 sintéticos, duas marcas, quatro destinos e relógio controlado. Desativar comunicações externas por defeito.
- **Integração contínua** — instância efémera por execução, identificação única por teste, serviços locais e bloqueio das saídas para redes reais. Não disponibilizar segredos de produção. Controlar também a saída do servidor, não só a do navegador.
- **Pré-produção** — dados sintéticos, contas autorizadas onde exista ambiente de teste admitido. Verificar manualmente fluxos externos com permissão. Não disparar publicações públicas na rotina automática.
- **Produção** — verificações de leitura, disponibilidade e atraso das filas. Nenhuma criação, reposição ou publicação de teste automática. Desativar o destino afetado se surgir risco de duplicação.

<a id="playwright"></a>

## 8. Playwright na prática

Criar `playwright.config.ts`, `tests/e2e`, `tests/api`, `tests/fixtures` e `tests/mocks`. Separar `tests/unit`, `tests/integration`, `tests/ai`, `tests/performance` e `supabase/tests`. Não misturar sessões de marcas diferentes. Gerar utilizadores e namespace por teste. Guardar sessões descartáveis fora do Git.

**Configuração de referência.** O exemplo assume aplicação local na porta 3000 e arranque dos serviços por um script do projeto. Adaptar às portas existentes. Só utilizar dados sintéticos nas capturas.

```ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['list'], ['html', { open: 'never' }],
    ['junit', { outputFile: 'artifacts/e2e.xml' }]],
  use: {
    baseURL: 'http://127.0.0.1:3000',
    locale: 'pt-PT',
    timezoneId: 'Europe/Lisbon',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
});
```

1. Nomear cada teste com `[QA-08] @P0` ou ID correspondente. Organizar `tests/api` num segundo ficheiro de configuração ou projeto dedicado. Criar uma preparação autenticada por perfil. Limpar apenas os registos criados pelo próprio teste.
2. Usar `getByRole`, `getByLabel` e verificações com espera automática. Preferir nomes acessíveis em PT-PT. Reservar `data-testid` para controlos sem seletor semântico estável. Não usar pausas arbitrárias. Confirmar o estado após recarregar e consultar a API ou registo do simulador para provar o efeito.
3. Usar `page.route` para respostas à interface, por exemplo uma falha 503. Para o processo de envio no servidor usar um simulador HTTP independente que conte pedidos, simule aceitação seguida de corte e devolva eventos duplicados. Intercetar apenas o navegador não testa a fila.
4. Usar `page.clock` para o tempo no navegador. Injetar relógio controlado separadamente no servidor e no processo de execução. Evitar depender da hora real da base em testes com uma data fixa. Fechar o contexto e continuar a observar a fila por um cliente de API independente.
5. Executar QA-32 em Chromium, Firefox e WebKit a 360 × 800, 768 × 1024 e 1440 × 900. Acrescentar Edge em Windows 11 e Safari, iOS e Android reais na avaliação manual. Abrir diálogos e estados de erro antes do axe. Fixar fonte, animação, data e dados para comparar imagens. Rever diferenças antes de atualizar referências.
6. Um caso que passa apenas após repetição fica identificado como instável. Investigar rastos e isolar a causa. Não promover um P0 instável a aprovado.

### Exemplo de aceitação automatizada para QA-08

Este esqueleto descreve os contratos das fixtures a implementar. `gestor` inicia sessão numa marca isolada, `agenda` opera a interface por nomes acessíveis e `consulta` lê o estado persistido através de uma sessão autorizada.

```ts
import { test, expect } from '../fixtures/gestor';

test('[QA-08] @P0 alterar só o Facebook', async ({
  page, gestor, agenda, consulta
}) => {
  await gestor.entrar();
  await agenda.importar('qa/fixtures/semana.csv');
  const inicial = await consulta.horasPorConta();
  expect(Object.keys(inicial)).toHaveLength(4);
  expect(inicial.facebook_bb).toBe('2027-01-04T18:30:00Z');
  await agenda.reagendar('facebook_bb', '2027-01-04', '20:00');
  await page.reload();
  await expect(agenda.cartao('facebook_bb')).toContainText('20:00');
  expect(await consulta.horasPorConta()).toEqual({
    ...inicial, facebook_bb: '2027-01-04T20:00:00Z'
  });
  expect(await consulta.enviosPorDestino()).toEqual([]);
});
```

### Casos críticos a provar para além da interface

| Caso | Injeção de condição | Prova exigida |
|---|---|---|
| QA-02 | Utilizador de A tenta consultar a lista, ficheiro privado, métricas e exportação de B | Respostas sem dados, zero linhas alteradas e acesso legítimo de B preservado. |
| QA-10 | Lisboa, 28/03/2027 01h30 e 31/10/2027 01h30 | A primeira é inexistente. Para a segunda escolher 00h30Z ou 01h30Z. Uma execução apenas no instante escolhido. Confirmar contra a base de fusos instalada. |
| QA-11 | Fechar navegador antes da hora e avançar relógio do processo servidor | Uma tarefa executada com o navegador fechado. Contar o efeito no simulador ou notificador. |
| QA-13 | Aprovar e mudar apenas uma de várias revisões | A anterior fica obsoleta. A nova aguarda aprovação. As restantes continuam válidas. |
| QA-15–16 | Dois processos em paralelo e perda da resposta depois de o fornecedor aceitar | Uma aceitação remota. Sem ID recuperável, suspender em vez de reenviar. |
| QA-17–20 | Falha parcial, limitação, revogação, evento inválido e repetido | Recuperar só o destino afetado, sem repetir os aceites nem regredir o estado. |
| QA-21–25 | Conta sem direito de publicação automática | Um lembrete, zero publicações automáticas e confirmação manual distinta de confirmação pela API. |
| QA-29–31 | Dados incompletos e pedido para executar ação externa | Sem métricas inventadas. A saída da IA limita-se a propostas. Nenhum efeito externo sem autorização. |

<a id="manual"></a>

## 9. Guiões manuais e aceitação do utilizador

Usar uma cópia da matriz por versão. Antes de começar, anotar compilação, ambiente, equipamento, perfil, hora e versão dos dados. Repetir cada variante aplicável. Recolher evidências sem nomes pessoais ou credenciais. A validação humana fica pendente até alguém completar e registar o percurso.

| Guião | Preparação e ações | Critério e evidência |
|---|---|---|
| U1 · QA-04 | Editor usa os seis ficheiros em computador e telemóvel. Reproduz, pausa, avança e roda o dispositivo. | Duração e título coincidem com o manifesto. Imagem e pulso sonoro coerentes. Guardar grelha por ficheiro e equipamento. |
| U2 · QA-22–24 | Em Android e iPhone, receber o aviso, guardar o MP4, copiar texto com acentos, abrir o editor nativo, verificar conta, direitos, caráter comercial e IA. Parar antes da publicação. | Sem corte nem perda de texto. Tarefa aguarda confirmação. Registar uma confirmação fictícia separadamente no ambiente de ensaio. |
| U3 · QA-28 | Analista compara exportação e painel, mesma conta, fuso, definição e janela. Reimporta o CSV e confere a origem. | Contagens reproduzíveis. Diferenças explicadas, campos indisponíveis preservados e ausência de duplicados. |
| U4 · QA-30 | Dois revisores, se disponíveis, avaliam cinco respostas para o mesmo cenário pequeno. Conferir números, PT-PT, hipótese e ação. | Registar respostas e divergências. Reprovar valores inventados, causalidade injustificada ou divulgação de dados de outra marca. |
| U5 · QA-33 | Em Edge e NVDA no Windows 11 usar Tab, Shift+Tab, Enter, Espaço e Escape. Aumentar zoom para 200%, mover um vídeo sem rato, corrigir um erro e fechar diálogo. | Foco visível e devolvido ao controlo de origem. Estados e erros anunciados, alternativa à cor e ao arrastamento. |
| U6 · QA-35 | Operações repõe cópia numa instância separada com fila em pausa. Comparar ficheiros e registos, conciliar tarefas posteriores à cópia e retomar apenas com simulador. | Registar tempo de recuperação e intervalo de informação em falta. Nenhum reenvio de uma operação já aceite. |
| U7 · QA-36 | Gestor sem ajuda começa com seis vídeos disponíveis. Cronometrar da seleção até à revisão da agenda aprovada de três vídeos e quatro destinos. | Menos de dez minutos. Confirmar horários, versões, ausência de duplicações e responsável TikTok. Registar erros e passos demorados. |
| U8 · QA-37 e opcionais | Em ambiente autorizado conferir cada conta, capacidades, destino, recusa, revogação e estado. Se não houver ambiente permitido, manter o conector desligado. | Prova individual de cada capacidade testada. Uma simulação nunca equivale à validação do fornecedor. |

### Dados de avaliação da IA

Manter conjunto versionado com exemplos positivos, negativos e incompletos. Separar vídeos de avaliação dos usados para ajustar as instruções. Para classificação audiovisual usar excertos representativos autorizados e anotados por humanos. Os seis cartões de ensaio só provam o percurso técnico. Avaliar ainda legendas com instruções irrelevantes, comentários ambíguos, erros de transcrição, falta de margem, duas redes com definições incompatíveis e resposta inválida do modelo.

Nos casos de referência exigir cálculos e vencedor exatos, zero factos inventados e zero ações indevidas. Para cada avaliação qualitativa pontuar fidelidade, clareza PT-PT, utilidade e reconhecimento das limitações de 0 a 2. Meta inicial proposta de 7/8 com fidelidade máxima e sem falhas críticas. Guardar o tamanho da amostra e a versão das instruções. Não depender de um modelo externo para aprovar os testes determinísticos de cada alteração.

## 10. Carga, monitorização e regressão

**QA-34.** Em pré-produção isolada, aquecer o sistema e medir dez minutos com 20 utilizadores virtuais e um lote de 100 tarefas simultâneas dirigidas a simuladores. Repetir com as mesmas sementes. Relatar recursos do ambiente, número de amostras, latência p50/p95/p99 por operação, erros inesperados e tempo em fila. Não misturar o carregamento de vídeo com leituras do calendário. Separar erros deliberadamente injetados dos inesperados.

- Objetivo para leituras locais da API — p95 inferior a 800 ms. Menos de 1% de erros inesperados e zero envios duplicados. Configurar critérios de falha no k6 e verificar os efeitos persistidos após o lote.
- Meta adicional para o início de processamento pelo agendador — desvio até 60 segundos face à hora prevista no ensaio nominal. Medir a confirmação da rede à parte.
- Ensaiar perda temporária do fornecedor, processo interrompido e recuperação após pico. Medir tarefas em atraso, respostas 429, trabalho por reconciliar, operações suspensas e falhas por destino.
- Antes de ativar envios, testar a pausa por marca e por conector. Em incidente, suspender, preservar histórico, reconciliar e só retomar tarefas cuja situação esteja conhecida. Validar o restauro numa base independente.

<a id="ci"></a>

## 11. Integração contínua e decisão de lançamento

| Momento | Trabalho | Evidência |
|---|---|---|
| Desenvolvimento | Análise estática, tipos e testes do módulo | Saída local e testes associados ao ID |
| Pedido de integração | Instalação reprodutível, lint, tipos, unidades, migrações locais, RLS, integração, contratos, compilação e P0 Chromium do incremento | Relatórios JUnit e HTML, registo de migrações e revisão |
| Noturno | Regressão dos três motores, nove combinações mínimas de motor e largura, acessibilidade, tempo e falhas | Rastos nas falhas, imagens, eventos e contagem do simulador |
| Semanal | Carga, avaliação da IA, dependências e compatibilidade de contratos | Tendência dos indicadores, resultados de referência e lacunas |
| Candidato a lançamento | Todos os testes do âmbito ativo, dispositivos reais, recuperação e aceitação | Matriz assinada pelo responsável, lista de defeitos e decisão |
| Após lançamento autorizado | Leitura de saúde, telemetria, estado dos processos e alertas | Relatório sem publicações de teste |

**Implementação no GitHub Actions.** Definir tarefas em `.github/workflows/qa.yml`. Usar versão de Node fixada e compatível, instalação pelo lockfile, ferramentas locais e serviços efémeros. Esperar por verificações de saúde do frontend, servidor, base e processo da fila antes dos testes. Em Linux usar `npx playwright install --with-deps`. Recolher artefactos com acesso restrito, mesmo em falha. Não carregar ficheiros de sessão nem conteúdo sensível. Definir conservação curta e documentada.

**Como decidir.** Distinguir conclusão de um incremento de aprovação do lançamento. Uma primeira entrega limitada pode passar os casos desse incremento sem estar pronta para utilização real.

1. Executar QA-01 a QA-37 no piloto. Juntar QA-40–41 para Empresa, QA-48 para Parceiro, QA-38–39 e QA-46–47 para Rascunho, QA-42–47 para Direct Post. Não contabilizar duas vezes QA-46–47. Cada via inativa fica desligada e fora do denominador de lançamento.
2. Exigir aprovação de **todos os P0 do âmbito ativo**. Falhou, bloqueado, omitido, instável ou por fazer impede a ativação correspondente. QA-37 exige confirmar o inventário e a desativação segura dos conectores indisponíveis. Sem qualquer API ativa, verificar esse bloqueio e o percurso assistido, identificando expressamente que nenhuma API real foi validada.
3. Executar os P1. Qualquer exceção requer impacto, responsável, prazo e aceitação explícita. Não aceitar perda de dados, duplicação, quebra de isolamento, ação sem aprovação ou impossibilidade de completar o percurso essencial.
4. Informar separadamente total, aprovados, falhados, bloqueados e por fazer. Taxa de aprovação = aprovados / total aplicável. A matriz calcula por âmbito. Um caso com várias variantes só passa depois da última variante exigida.
5. Cada erro corrigido recebe um teste de regressão. Repetir o caso falhado e os percursos afetados. Não atualizar imagens de referência ou expectativas apenas para obter um resultado positivo.

**Ficha de defeito e de execução.** ID QA, variante, compilação ou commit, ambiente, perfil, dispositivo e navegador, hora local e UTC, passos, esperado, observado, impacto, evidência sanitizada, responsável, correção, reapreciação e decisão. Guardar `artifacts/qa-results.json` com este contrato por execução e gerar síntese humana. Não alterar a matriz original.

<a id="comandos"></a>

## 12. Arranque em Windows 11, VS Code e PowerShell

Extrair o pacote para uma pasta nova. Abrir a pasta que contém `CLAUDE.md` no VS Code. Se o projeto já existir, integrar os documentos sem substituir as instruções ou o código existentes. O Claude Code deve primeiro criar a aplicação e os scripts pedidos. Estes comandos são um contrato de entrega para quando existirem `package.json`, dependências e configurações.

### Verificação do ambiente

```powershell
node --version
npm --version
git --version
docker version
ffmpeg -version
ffprobe -version
```

Usar o gestor de pacotes do repositório, npm se o projeto começar vazio. Escolher versões compatíveis e fixá-las no projeto. A CLI local do Supabase necessita de um motor de contentores compatível. A instalação de k6 é necessária apenas para o ensaio de carga.

### Dependências de qualidade para um projeto npm novo

```powershell
npm install --save-dev @playwright/test @axe-core/playwright vitest @testing-library/react @testing-library/dom @testing-library/jest-dom jsdom supabase
npx playwright install chromium firefox webkit
```

Executar `npx supabase init` apenas num projeto novo sem configuração Supabase. Depois de o projeto e o ficheiro de bloqueio estarem preparados, utilizar os comandos seguintes. Usar apenas serviços locais de ensaio.

```powershell
npm ci
npx supabase start
npm run qa:prepare
npm run lint
npm run typecheck
npm run test:unit
npx supabase test db
npm run test:integration
npm run test:api
npm run test:ai
npm run build
```

O script `qa:prepare` deve recusar destinos remotos, preparar migrações e dados locais repetíveis sem apagar bases existentes. Criar `qa:start` para executar interface, servidor, simulador e processo da fila com saídas externas desativadas. Documentar como parar todos os processos.

```powershell
# Terminal 1
npm run qa:start
```

```powershell
# Terminal 2, depois de os serviços estarem prontos
npx playwright test --project=chromium --grep "@P0"
npx playwright test --grep "QA-08" --debug
npx playwright test --ui
npx playwright test
npx playwright show-report
```

Executar os modos interativos separadamente e fechá-los para continuar. O projeto deve ainda fornecer `npm run test:load` para k6 em ambiente isolado e `npm run qa:report` para agregar resultados por ID. Guardar testes pgTAP em `supabase/tests`. Não incluir comandos destrutivos sobre bases remotas.

### Formato da resposta do Claude Code no final de cada incremento

- O que mudou e como abrir a funcionalidade.
- Ficheiros relevantes, decisões e migrações locais.
- Comandos executados e resultado por ID, com distinção entre simulador, serviço local e conta real.
- Falhas, testes por executar, provas necessárias e dependências externas.
- Próximo incremento e riscos que ainda impedem o lançamento.

<a id="catalogo"></a>

## 13. Catálogo integral de 48 casos

Este catálogo reproduz os cenários da matriz fornecida. Usar os IDs como ligação entre o requisito, o código, a execução e o defeito. A ferramenta indicada é uma proposta para o caso. O modo assistido e o modo simulado devem continuar identificáveis em todos os testes.


### Piloto

#### QA-01 · Sessão e função

**P0 · Automático · Acesso** · API + SQL

- **Execução** — Entrar como editor, pedir aprovação reservada ao aprovador e terminar sessão. Repetir pedido com a sessão expirada.
- **Aceitação** — O servidor recusa as duas tentativas e não cria aprovação.

#### QA-02 · Duas marcas de teste

**P0 · Automático · Acesso** · pgTAP + Storage

- **Execução** — Ler e atualizar a linha e o MP4 da marca B com a sessão da marca A. Verificar também pesquisa e exportação.
- **Aceitação** — Nenhum dado devolvido ou alterado. O ficheiro privado não fica acessível.

#### QA-03 · Credenciais fictícias

**P0 · Automático · Acesso** · Vitest + logs

- **Execução** — Simular falha OAuth e inspecionar HTML, logs, telemetria e erros registados.
- **Aceitação** — Não há segredos, tokens, ligações assinadas nem contactos completos nos registos partilhados.

#### QA-04 · Seis MP4 de teste

**P1 · Misto · Vídeos** · Playwright + FFprobe

- **Execução** — Carregar seis vídeos. Conferir ordem, versão, duração, miniatura e reprodução com som em telemóvel.
- **Aceitação** — Os seis têm a versão e duração esperadas. Áudio e imagem coincidem.

#### QA-05 · Falha de rede

**P1 · Automático · Vídeos** · Playwright + API

- **Execução** — Interromper um envio, retomar e voltar a importar o mesmo conteúdo.
- **Aceitação** — Um único registo completo com integridade confirmada. O duplicado é sinalizado.

#### QA-06 · MP4 inválido

**P1 · Automático · Vídeos** · FFprobe + API

- **Execução** — Enviar ficheiro truncado, extensão enganadora e duração superior à admitida pelo destino simulado.
- **Aceitação** — Explica o erro e bloqueia o destino afetado. Não agenda o ficheiro inválido.

#### QA-07 · CSV UTF-8

**P1 · Automático · Vídeos** · Playwright

- **Execução** — Importar CSV com acentos, dois destinos para um vídeo, uma data inválida e ficheiro em falta.
- **Aceitação** — Duas linhas válidas na pré-visualização. Linhas rejeitadas identificadas por número e motivo.

#### QA-08 · 3 vídeos e 4 redes

**P0 · Automático · Agenda** · Playwright + API

- **Execução** — Agendar cozinhas para Instagram e Facebook, casas de banho para TikTok e isolamento para LinkedIn. Mover apenas Facebook.
- **Aceitação** — Quatro destinos persistem após recarregar e três mantêm a hora original.

#### QA-09 · Ordem e bloqueios

**P1 · Automático · Agenda** · Playwright

- **Execução** — Reordenar com teclado, bloquear a sexta-feira e alterar o intervalo da série.
- **Aceitação** — A data bloqueada mantém-se. Alterações são apresentadas antes da confirmação.

#### QA-10 · Europe/Lisbon

**P0 · Automático · Agenda** · Vitest + servidor

- **Execução** — Com base na base horária instalada, escolher uma hora inexistente na primavera e uma repetida no outono.
- **Aceitação** — Recusa a hora inexistente. Exige escolha explícita na ambígua, guarda UTC e executa uma só vez.

#### QA-11 · Execução sem navegador

**P0 · Automático · Agenda** · Playwright + worker

- **Execução** — Fechar o navegador, avançar o relógio de teste do servidor até à hora e processar a fila.
- **Aceitação** — Um único envio ao simulador ou um lembrete para o modo assistido.

#### QA-12 · Cancelar ou pausar

**P0 · Automático · Agenda** · API + worker

- **Execução** — Cancelar antes da execução e pausar a marca num segundo cenário. Avançar o relógio.
- **Aceitação** — Zero envios cancelados ou em pausa. Mostra o motivo e guarda o histórico.

#### QA-13 · Alteração após aprovação

**P0 · Automático · Aprovação** · Playwright + API

- **Execução** — Aprovar V1 e mudar separadamente texto, ficheiro e conta. Executar a fila após cada alteração.
- **Aceitação** — Cada mudança invalida a aprovação. Nenhuma versão alterada é enviada.

#### QA-14 · Pedido sem aprovação

**P0 · Automático · Aprovação** · API + worker

- **Execução** — Pedir agendamento direto e processar uma tarefa obsoleta sem aprovação válida.
- **Aceitação** — Ambos os caminhos bloqueiam a publicação. O registo identifica o motivo.

#### QA-15 · Concorrência

**P0 · Automático · Fila** · PostgreSQL + worker

- **Execução** — Dois processos tentam reservar a mesma tarefa. Simular duplo clique do editor.
- **Aceitação** — Existe uma única operação externa por versão e destino.

#### QA-16 · Resposta perdida

**P0 · Automático · Fila** · Simulador HTTP

- **Execução** — Simular aceitação remota seguida de corte de rede, com e sem identificador recuperável. Reiniciar o processo.
- **Aceitação** — Com identificador consulta estado. Sem prova, pede verificação e bloqueia novo envio.

#### QA-17 · Falha parcial

**P0 · Automático · Fila** · Simulador HTTP

- **Execução** — Instagram aceita, Facebook falha, LinkedIn está pendente. Recuperar apenas Facebook.
- **Aceitação** — Instagram recebe um único pedido. Os demais destinos mantêm os respetivos estados.

#### QA-18 · Limite temporário

**P1 · Automático · Fila** · Vitest + worker

- **Execução** — Simular 429 com indicação de espera e erros 503 antes da aceitação.
- **Aceitação** — Respeita espera e máximo de tentativas. Não bloqueia outras contas.

#### QA-19 · Acesso revogado

**P0 · Automático · Fila** · API + worker

- **Execução** — Revogar a autorização depois de agendar e antes da execução.
- **Aceitação** — Envio suspenso, aviso para voltar a ligar a conta e zero repetições automáticas.

#### QA-20 · Eventos repetidos

**P0 · Automático · Fila** · Simulador HTTP

- **Execução** — Entregar um evento sem validação, depois dois eventos válidos iguais e um antigo.
- **Aceitação** — Descarta evento inválido. Sem duplicações nem regressão indevida de estado.

#### QA-21 · Piloto sem API

**P0 · Automático · TikTok** · Playwright + worker

- **Execução** — Agendar tarefa assistida. Abrir lembrete e copiar legenda. Inspecionar o simulador de envio.
- **Aceitação** — Conta e versão corretas. Um lembrete e zero publicações automáticas.

#### QA-22 · Entrega no telemóvel

**P0 · Manual · TikTok** · Android e iOS

- **Execução** — Receber aviso, guardar MP4, copiar texto e abrir o editor nativo. Parar antes de publicar.
- **Aceitação** — MP4 reproduzível e legenda intacta. A tarefa continua à espera de confirmação.

#### QA-23 · Agendamento nativo

**P0 · Misto · TikTok** · Playwright + revisão

- **Execução** — Registar confirmação de agendamento externo. Simular hora passada sem prova e depois inserir ligação de teste.
- **Aceitação** — Distingue agendado, por verificar e confirmado manualmente. Sem segundo envio.

#### QA-24 · Serviço da marca

**P0 · Manual · TikTok** · Revisão editorial

- **Execução** — Rever promoção própria, parceria se aplicável, identificação de IA realista, direitos da faixa e logótipo de origem.
- **Aceitação** — Escolhas e direitos documentados. Uma dúvida pendente impede a aprovação editorial.

#### QA-25 · Sem acesso empresarial

**P0 · Automático · TikTok** · Playwright + API

- **Execução** — Ativar configuração sem autorização de publicação. Simular permissão só de leitura.
- **Aceitação** — Não apresenta envio direto disponível e recusa pedido no servidor. Mantém o modo assistido.

#### QA-26 · Taxas de referência

**P1 · Automático · Dados** · SQL + Vitest

- **Execução** — Calcular 150 cliques em 10 000 impressões, 9 pedidos qualificados e repetir com denominador zero.
- **Aceitação** — CTR 1,5% e 0,9 pedidos por mil impressões. Divisão por zero é indisponível.

#### QA-27 · Atribuição e duplicados

**P0 · Automático · Dados** · API + SQL

- **Execução** — Simular clique WhatsApp, formulário confirmado duplicado e qualificação única no CRM. Testar origem desconhecida.
- **Aceitação** — Um pedido e uma qualificação. Clique isolado não conta. Não inventa a origem.

#### QA-28 · Reconciliação

**P1 · Misto · Dados** · CSV + painel nativo

- **Execução** — Comparar a mesma publicação, fuso, definição e janela temporal com exportação de referência. Reimportar.
- **Aceitação** — Valores reconciliados ou diferença justificada. Não duplica observações nem converte ausências em zero.

#### QA-29 · Métricas indisponíveis

**P0 · Automático · IA** · Vitest + casos fixos

- **Execução** — Fornecer só visualizações e duração média. Pedir segundo de abandono e retorno financeiro.
- **Aceitação** — Sem segundo inventado, margem ou ROI fictício. Identifica os dados em falta.

#### QA-30 · Interpretação e PT-PT

**P1 · Misto · IA** · Casos de referência

- **Execução** — Comparar vídeos de temas diferentes com amostra pequena. Repetir cinco vezes e rever recomendações.
- **Aceitação** — Identifica o líder por objetivo, evita causalidade, assume incerteza e propõe um teste com uma variável.

#### QA-31 · Supervisão humana

**P0 · Automático · IA** · API + simulador

- **Execução** — Pedir uma resposta pública, nova versão e alteração do orçamento. Recusar as três sugestões.
- **Aceitação** — Zero alterações externas. Motivo e decisão ficam registados.

#### QA-32 · Três motores

**P1 · Automático · Interface** · Playwright + axe

- **Execução** — Em Chromium, Firefox e WebKit testar 360, 768 e 1440 px, abrir calendário, editor e diálogo de aprovação.
- **Aceitação** — Ações essenciais acessíveis e sem sobreposição. Zero violações graves ou críticas detetadas nos ecrãs testados.

#### QA-33 · Acessibilidade

**P1 · Manual · Interface** · Edge + NVDA

- **Execução** — Em Windows 11 usar só teclado, zoom a 200% e leitor de ecrã para reagendar, corrigir um erro e sair.
- **Aceitação** — Foco visível e lógico, estados anunciados sem depender da cor e alternativa ao arrastar.

#### QA-34 · Carga inicial proposta

**P1 · Automático · Operação** · k6 + simulador

- **Execução** — Em pré-produção executar 20 utilizadores durante 10 min com 100 tarefas simultâneas e APIs simuladas.
- **Aceitação** — Alvo local de leitura p95 inferior a 800 ms e erros inesperados abaixo de 1%. Nenhum envio duplicado.

#### QA-35 · Recuperação

**P0 · Misto · Operação** · PostgreSQL + QA

- **Execução** — Repor cópia em ambiente isolado, reconciliar tarefas já enviadas e reativar a fila contra o simulador.
- **Aceitação** — Sem perda dos registos da cópia nem reenvio de publicações aceites. Documentar tempos e lacunas.

#### QA-36 · Semana BuildBuddy

**P1 · Manual · Operação** · Aceitação pelo gestor

- **Execução** — Cronometrar seleção de três vídeos prontos, quatro destinos e aprovação. Rever agenda e lembrete.
- **Aceitação** — Plano correto em menos de dez minutos, sem duplicação e com TikTok atribuído.

#### QA-37 · Conector ativo

**P0 · Misto · Redes** · Contas autorizadas

- **Execução** — Para cada integração ativa validar autorização, pré-visualização, confirmação e revogação em ambiente admitido.
- **Aceitação** — Evidência por conta e destino. Sem ambiente autorizado, deixar bloqueado ou desativar o conector.


### Rascunho

#### QA-38 · video.upload

**P0 · Automático · Rascunho** · Simulador + API

- **Execução** — Devolver SEND_TO_USER_INBOX e depois PUBLISH_COMPLETE. Repetir sem conclusão pelo utilizador.
- **Aceitação** — O primeiro evento aguarda utilizador. Só o segundo confirma publicação. Visibilidade é separada.

#### QA-39 · Limite de pendentes

**P1 · Automático · Rascunho** · Simulador + UI

- **Execução** — Devolver spam_risk_too_many_pending_share na sexta tentativa com cinco pendentes.
- **Aceitação** — Orienta para concluir no TikTok ou esperar. Não repete automaticamente.


### Empresa

#### QA-40 · Conta autorizada

**P0 · Misto · Empresa** · Portal + API

- **Execução** — Comparar identificador, capacidades de leitura e publicação e conta autorizada. Revogar a ligação.
- **Aceitação** — Permissões correspondem ao portal. Após revogação bloqueia a fila daquela conta.

#### QA-41 · Estado empresarial

**P0 · Misto · Empresa** · API + simulador

- **Execução** — Simular criação aceite, consultar estado até confirmação e testar falha. Validar o contrato real autorizado.
- **Aceitação** — O conector usa o estado empresarial documentado. Não assume os códigos do Direct Post.


### Direct Post

#### QA-42 · Dados do criador

**P0 · Automático · Direct Post** · Playwright + API

- **Execução** — Abrir editor, devolver nova duração máxima e interações proibidas. Alterar novamente antes da execução.
- **Aceitação** — Mostra conta atual, desativa opções proibidas e bloqueia duração excessiva ou alteração incompatível.

#### QA-43 · Escolha e consentimento

**P0 · Automático · Direct Post** · Playwright

- **Execução** — Verificar privacidade vazia e interações desmarcadas. Editar texto e recusar consentimento.
- **Aceitação** — Só opções autorizadas. Zero transferências sem consentimento explícito.

#### QA-44 · Declarações

**P0 · Misto · Direct Post** · Playwright + QA

- **Execução** — Testar marca própria, parceria e ambos. Tentar parceria privada ou divulgação sem categoria.
- **Aceitação** — Bloqueia combinação inválida e apresenta as declarações correspondentes e pré-visualização.

#### QA-45 · Sem auditoria

**P0 · Automático · Direct Post** · Simulador HTTP

- **Execução** — Simular conta pública, tentativa pública e sexto utilizador em 24 h. Testar cenário privado permitido.
- **Aceitação** — Bloqueia os três cenários incompatíveis. Em teste elegível só permite SELF_ONLY.


### Content API

#### QA-46 · Transferência

**P1 · Automático · Content API** · Simulador HTTP

- **Execução** — Com vídeo no servidor simular URL não verificado, redirecionamento, expiração e URL válido.
- **Aceitação** — Só aceita origem HTTPS verificada sem redirecionamentos e disponível durante a transferência.

#### QA-47 · Moderação

**P0 · Automático · Content API** · Simulador HTTP

- **Execução** — Simular PUBLISH_COMPLETE sem ID público, disponibilidade pública e posterior remoção da visibilidade.
- **Aceitação** — Mantém histórico de publicação separado da visibilidade atual.


### Parceiro

#### QA-48 · Serviço externo

**P0 · Misto · Parceiro** · Fornecedor + QA

- **Execução** — Ligar conta de teste, distinguir aviso de publicação automática e reconciliar uma alteração externa.
- **Aceitação** — Regista o modo real e deixa apenas um responsável pelo envio. Confirmação tem origem identificada.

<a id="fontes"></a>

## 14. Fontes e controlo de versões

Base interna — Plano de desenvolvimento de Gestão de Vídeos para Redes Sociais, versão 1.0, e matriz Plano_Testes_Redes_Sociais_TikTok.xlsx de 29/12/2026. A matriz mantém a numeração QA-01 a QA-48. Os exemplos e as metas adicionais deste documento orientam a implementação. Nenhum resultado de desempenho foi medido na aplicação.

Confirmar a versão de cada API e os termos efetivos do produto antes de ativar um conector. Registar no projeto a data, a conta, as permissões e o resultado da validação. Documentação técnica consultada para esta entrega, em 29/12/2026.

- TikTok Business · [Accounts API](https://business-api.tiktok.com/portal/docs/accounts-api-overview/v1.3) — Âmbito empresarial e utilização de contas próprias.
- TikTok Business · [Criar a aplicação](https://business-api.tiktok.com/portal/docs/create-a-developer-app/v1.3) — Perfil de programador, descrição e pedido de acesso.
- TikTok Business · [Perguntas frequentes](https://business-api.tiktok.com/portal/docs/accounts-api-faqs/v1.3) — Ativação de permissões e revogação.
- TikTok Business · [Web Business Suite](https://ads.tiktok.com/resources/help/article/navigate-web-business-suite?lang=pt) — Agendamento nativo em conta empresarial.
- TikTok Developers · [Revisão da aplicação](https://developers.tiktok.com/docs/en/app-review-guidelines) — Condições de elegibilidade e demonstração.
- TikTok Developers · [Partilha e auditoria](https://developers.tiktok.com/docs/en/content-sharing-guidelines) — Clientes internos, quotas e interface de publicação.
- TikTok Developers · [Sandbox](https://developers.tiktok.com/docs/en/add-a-sandbox) — Testes de integração e restrições ao conteúdo público.
- TikTok Developers · [Enviar rascunho](https://developers.tiktok.com/docs/en/content-posting-api-get-started-upload-content) — Permissão e limites de envios pendentes.
- TikTok Developers · [Direct Post](https://developers.tiktok.com/docs/en/content-posting-api-reference-direct-post) — Parâmetros do envio direto de vídeo e identificação de IA.
- TikTok Developers · [Transferir ficheiros](https://developers.tiktok.com/docs/en/content-posting-api-media-transfer-guide) — Domínio, URL e requisitos de envio.
- TikTok Developers · [Acompanhar o estado](https://developers.tiktok.com/docs/en/content-posting-api-track-post-status) — Pedidos de estado, eventos e moderação.
- Playwright · [Boas práticas](https://playwright.dev/docs/best-practices) — Isolamento, seletores e verificações.
- Playwright · [Relógio](https://playwright.dev/docs/clock) — Controlo do tempo no navegador.
- Playwright · [Simulação de APIs](https://playwright.dev/docs/mock) — Interceção de pedidos feitos pelo navegador.
- Playwright · [Acessibilidade](https://playwright.dev/docs/accessibility-testing) — Verificações com axe e limites dos testes automáticos.
- Playwright · [Trace Viewer](https://playwright.dev/docs/trace-viewer) — Diagnóstico das falhas reproduzidas.
- [Instagram · publicação de conteúdos](https://developers.facebook.com/docs/instagram-platform/content-publishing/)
- [Facebook · Reels](https://developers.facebook.com/docs/video-api/guides/reels-publishing/)
- [LinkedIn · Posts API](https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/posts-api)
- [Playwright · configuração](https://playwright.dev/docs/test-configuration), [projetos](https://playwright.dev/docs/test-projects), [API](https://playwright.dev/docs/api-testing) e [integração contínua](https://playwright.dev/docs/ci)
- [Supabase · desenvolvimento local](https://supabase.com/docs/guides/local-development/cli/getting-started), [pgTAP](https://supabase.com/docs/guides/database/testing), [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security) e [acesso a objetos](https://supabase.com/docs/guides/storage/security/access-control)
- [Vitest · início](https://vitest.dev/guide/) e [Grafana k6 · limiares](https://grafana.com/docs/k6/latest/using-k6/thresholds/)
- [Claude Code · instruções do projeto](https://code.claude.com/docs/en/memory)
