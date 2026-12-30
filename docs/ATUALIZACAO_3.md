# Atualização 3 · revisão independente do Codex

Conserva as seis prompts de desenvolvimento, o arranque reforçado, a auditoria interna do Claude Code, os 48 casos e os ficheiros de apoio. Acrescenta seis auditorias do Codex, seis pedidos de correção para o Claude Code e seis revalidações do Codex.

**Projeto novo.** Abre a pasta que contém CLAUDE.md e AGENTS.md. Inicia o desenvolvimento pelo INICIAR.txt no Claude Code. Depois executa a auditoria no Codex. A aprovação de uma fase não desencadeia automaticamente a seguinte.

**Projeto já iniciado.** Extrai este ZIP numa pasta diferente. Copia prompts/codex, prompts/correcoes, docs/codex/MODELO.md, docs/correcoes/MODELO.md e, se quiseres, o painel HTML e o consolidado das prompts. Se AGENTS.md já existir, integra as instruções de auditoria sem apagar as regras do projeto. Integra também a secção de correções do CLAUDE.md. Preserva código, configurações, segredos, histórico e relatórios. As verificações do pacote e o manifesto referem-se à distribuição integral, antes de adaptações locais.

**Origem dos registos.** As implementações continuam em docs/qa e as auditorias internas em docs/auditorias. O Codex escreve em docs/codex. O Claude regista intervenções solicitadas pelo Codex em docs/correcoes. Os relatórios independentes não devem ser substituídos por novas versões de modelos.
