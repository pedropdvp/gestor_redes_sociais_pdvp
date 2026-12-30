# Dashboard de execução · edição 4

Abre o [painel](../Dashboard_Gestor_Redes_Sociais.html) em Edge, Chrome ou Firefox recente, com JavaScript ativo. Todas as prompts estão incorporadas. O protótipo do calendário permanece em docs/plano. Os antigos seletores de prompts foram reunidos no painel.

**Projeto novo.** Extrai o arquivo para uma pasta nova. Abre no VS Code a pasta Gestor_Redes_Sociais. No painel, seleciona I1 e copia o arranque reforçado para o Claude Code. Este já executa o desenvolvimento do I1. O texto de desenvolvimento do I1 está disponível como alternativa. Usa um agente de cada vez.

**Projeto em curso.** Podes copiar apenas o novo HTML sem substituir o código, os dados ou os relatórios. Antes de usares um pedido curto, confirma que o ficheiro indicado existe na raiz ou no caminho apresentado e corresponde à versão pretendida. O pedido curto usa o projeto local. A prompt integral inclui as instruções, mas a execução continua a precisar do projeto e das respetivas dependências.

| Passo | Responsável | Quando assinalar |
|---|---|---|
| 1 · Desenvolvimento | Claude Code | Após rever a implementação e o relatório de testes |
| 2 · Auditoria interna | Claude Code | Após conferir o relatório de auditoria interna |
| 3 · Auditoria independente | Codex | Após ler os resultados e identificar o ciclo |
| 4 · Correções | Claude Code | Após confirmar a resposta para a ronda |
| 5 · Revalidação | Codex | Após rever as provas e o resultado de cada ocorrência |
| 6 · Aprovação | Tu | Depois de confirmar os critérios e encerrar pendências |

Se não houver problemas nem provas em falta, usa «Dispensar correções e revalidação». Se faltar apenas uma prova, dispensa só as correções. Indica o ciclo e a ronda reais ao agente. «Aplicar» adapta o pedido curto e reabre os passos de correção e validação quando muda a referência. A versão integral mantém o texto de origem. Junta as referências à mensagem quando a usares. Para nova auditoria, reabre o passo 3 e os passos que precisas de repetir. Reabrir um passo retira a aprovação desse incremento e dos seguintes. Reabrir a auditoria independente também reabre os passos 4 e 5. Reabrir as correções reabre a revalidação. As restantes marcações mantêm-se.

**Progresso.** A percentagem inclui passos concluídos e dispensados, num total de 36. A navegação é livre. Só podes aprovar uma fase quando todos os passos anteriores aplicáveis estiverem tratados e as fases anteriores aprovadas. Copiar texto não executa comandos nem altera os resultados. A aprovação local não escreve no repositório, não valida automaticamente provas e não autoriza publicações.

**Cópia de segurança.** Usa um separador de cada vez. A persistência de ficheiros locais varia entre navegadores. Exporta o JSON antes de mover o HTML ou limpar o navegador. Ao importar, confirma a substituição dos registos. O JSON inclui as notas e a última seleção. Se outro separador tiver guardado alterações, o painel avisa e protege a versão mais recente. Exporta o trabalho em memória e compara os dados antes de importar uma cópia. Guarda o histórico de versões e provas no projeto. Se a cópia automática falhar, seleciona o texto e usa Ctrl+C.
