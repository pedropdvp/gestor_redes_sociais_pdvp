# Qualidade · três conjuntos de verificações

Para o Dashboard 4.2 consulta também os [testes complementares e comandos de reprodução](../docs/auditorias/DASHBOARD_TESTES_REGRESSAO.md). O resultado de 30/12/2026 está no [relatório consolidado](../docs/auditorias/RELATORIO_FINAL.html).

## 1. Pacote de arranque

Na raiz do projeto, executa `node --test qa/verificar-pacote.mjs` com Node.js recente. O ficheiro utiliza apenas módulos incluídos no Node.js. Confere a estrutura, correspondência das prompts, matriz de referência, MP4, dados CSV, cálculos dos exemplos e fusos horários. Não depende da aplicação.

## 2. Protótipo e biblioteca de prompts

A configuração de Playwright em `qa/prototipo` separa os 17 testes de lógica e estilos dos 16 testes de navegador. Destes últimos, 13 cobrem o Dashboard e 3 o protótipo do calendário. Consulta a [validação do Dashboard](VALIDACAO_DASHBOARD.md) para detalhes, resultados e instalação.

Com Playwright e o navegador disponíveis, executa na raiz do pacote.

```powershell
node qa/validar-dashboard.cjs
```

O relatório fica em `artifacts/relatorio-painel/index.html`. Os testes usam dados locais, sem abrir redes sociais. A prova de colagem substitui o conteúdo da área de transferência da sessão. Exclui `qa/prototipo` dos testes normais da aplicação.

## 3. Plataforma a implementar

A matriz oficial é `Plano_Testes_Redes_Sociais_TikTok.xlsx`. Duplica-a para cada ciclo. Os 48 casos em `casos.json` correspondem à matriz e estão por executar. São 34 automáticos, 10 mistos e 4 manuais. O âmbito de lançamento do piloto tem 37 casos e 24 são P0. Os 11 restantes dependem da via de integração escolhida. O Claude Code deve implementar e executar os testes de produto à medida que cria as funcionalidades. Regista cada resultado em separado.

| Entrada | Conteúdo e finalidade |
|---|---|
| fixtures/videos.json e fixtures/videos/ | Seis MP4 sintéticos com imagem, contador e sinal sonoro breve. Duração de 4 a 9 segundos. Não utilizar em campanhas. |
| fixtures/semana.csv | Quatro publicações de três vídeos. Usar os relógios de teste fixados em 03/01/2027 às 10h00 UTC. |
| fixtures/validacao.csv | Duas linhas válidas. A linha física 4 tem data impossível e a linha 5 referencia um vídeo inexistente. |
| fixtures/metricas.csv | Dados simulados com zero e valores indisponíveis preservados separadamente. |

Os resultados previstos, passos de aceitação, avaliação da IA, ensaios com dois processos e condições de ativação estão na especificação e nas prompts. Inclui a evidência humana para fechar um caso misto. Uma verificação de integridade bem-sucedida não prova o funcionamento da plataforma.


## 4. Auditorias

As doze primeiras verificações do pacote incluem as nove de base e três sobre arranque, auditorias e correspondência dos textos. Não contam para os 48 casos. O relatório de desenvolvimento fica em `docs/qa/` e o da auditoria em `docs/auditorias/`. A prova técnica por execução fica em `artifacts/auditorias/`.

## 5. Codex

As verificações 13–15 conferem as 18 prompts das seis fases, a cobertura do catálogo e a correspondência entre Markdown e HTML. As 15 verificações dizem respeito ao pacote. Os 48 casos de produto continuam a depender da execução sobre código implementado. Segue o protocolo em [AGENTS.md](../AGENTS.md).
