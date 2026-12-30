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
