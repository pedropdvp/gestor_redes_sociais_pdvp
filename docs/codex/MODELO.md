# Codex · modelos de relatório por fase e ciclo

Cria ficheiros novos no ciclo, com a secção correspondente. A indicação «por preencher» não é uma aprovação. Guarda as evidências técnicas fora do repositório, sanitizadas, na pasta de artefactos ignorada pelo Git.

## 01_AUDITORIA.md · versão A

- Fase, ciclo, data UTC e Lisboa, ambiente, versão inicial e alterações locais relevantes.
- Requisitos, hipóteses e valores de referência calculados antes de consultar as conclusões do implementador.
- Componentes analisados, comparador de versões, limites de revisão, comandos efetivamente executados e códigos de saída.
- Diferenças entre as conclusões do Claude e as provas do auditor.

| ID QA e variante | Requisito | Ficheiro e símbolo | Origem da prova | Esperado | Observado | Estado | Evidência |
|---|---|---|---|---|---|---|---|
| A preencher | — | — | — | — | — | Por fazer | — |

## 02_CORRECOES.md · lista para o Claude Code

Repetir por ocorrência, sem alterar a numeração. Documentar também quando não haja defeitos comprovados.

- ID da ocorrência, fase, ciclo e IDs QA afetados.
- Tipo de constatação, prioridade do teste, gravidade do defeito, consequência e âmbito.
- Versão A, localização, passos mínimos, dados de ensaio, esperado e observado.
- Prova sanitizada e origem. Distinguir facto de hipótese.
- Condição objetiva de fecho, caso negativo e regressão prevista.
- Ação separada por responsável. Distinguir alteração de código, intervenção humana, confirmação externa e melhoria opcional.

## 03_REVALIDACAO_B01.md · verificação pelo Codex

Substituir B01 pela ronda real. Identificar versão A, versão B, diferenças e representatividade dos ensaios. Confirmar que os critérios não foram reduzidos.

| Ocorrência | Prova em A | Alteração em B | Reprodução em B | Variante nova | Regressão | Decisão e motivo |
|---|---|---|---|---|---|---|
| A preencher | — | — | — | — | — | Sem prova suficiente |

Manter pontos omitidos na lista, distinguir novos defeitos e apontar a versão de cada evidência. Criar uma lista de pendências quando houver nova ronda.

## Resumo a incluir em A e em cada revalidação

| Prioridade | IDs aplicáveis | Passou | Falhou | Bloqueado | Por fazer |
|---|---|---|---|---|---|
| P0 | — | — | — | — | — |
| P1 | — | — | — | — | — |

Indicar exceções, operações fora do âmbito, dependências, provas humanas e motivos. Apresentar a decisão da ronda e a decisão global da fase em separado. Indicar o próximo pedido proposto, sem executar outras ações.

## Comparação com a execução anterior

Indica a versão, ciclo, ronda e execução de referência, com os casos efetivamente comparáveis. Se for a primeira medição, regista essa condição. Explica diferenças de cobertura. Indica o total de testes por estado antes e depois e justifica a variação.

| ID persistente | Gravidade | Estado anterior | Estado atual | Prova comparativa | Próxima ação e responsável |
|---|---|---|---|---|---|
| A preencher | — | — | — | — | — |

Distingue correção proposta de resolução validada. Inclui as ocorrências pendentes, novas, reabertas ou encerradas no JSON de etapa segundo `relatorios-codex/LEIA-ME.md`. Confirma o registo no histórico local.
