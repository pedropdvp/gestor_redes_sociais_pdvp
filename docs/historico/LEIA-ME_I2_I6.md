# Gestor de Redes Sociais · Prompts I2 a I6

**BuildBuddy · Claude Code · 29 de dezembro de 2026**

Este suplemento destina-se ao projeto iniciado com o pacote I1. Não contém a aplicação nem pressupõe que I1 já esteja concluído. As instruções são propostas de execução e os valores são resultados esperados. Ainda não existem resultados de testes da plataforma nesta entrega.

## Como utilizar no VS Code

1. Se usares o ZIP, coloca apenas a pasta `prompts` na raiz do projeto, ao lado de `CLAUDE.md`, `docs` e `qa`. Se já existir uma pasta ou ficheiro com o mesmo nome, integra sem substituir trabalho anterior.
2. Abre a raiz do projeto no VS Code. Inicia o Claude Code e envia o pedido curto da fase escolhida. Se usares apenas a versão consolidada ou HTML, cola a prompt integral dessa fase.
3. Começa por I2 depois de verificares I1. Usa uma fase de cada vez. Lê o relatório e confirma os testes manuais antes de aceitar. Para retomar, usa a mesma prompt com o estado guardado no projeto.
4. Para I6 indica apenas as contas, vias e operações de ensaio autorizadas, sem credenciais na conversa. Sem indicação, conserva as ligações externas desligadas e trabalha com simuladores.

## Pedidos curtos para o pacote extraído

**I2 · Calendário e aprovações**

> Lê o ficheiro prompts/I2.md na íntegra e executa apenas o incremento I2 do Gestor de Redes Sociais. Verifica o estado real do projeto e das dependências. Implementa e testa o que for possível no âmbito autorizado. Regista as evidências e as pendências, sem avançar para outra fase.

**I3 · Publicação e recuperação**

> Lê o ficheiro prompts/I3.md na íntegra e executa apenas o incremento I3 do Gestor de Redes Sociais. Verifica o estado real do projeto e das dependências. Implementa e testa o que for possível no âmbito autorizado. Regista as evidências e as pendências, sem avançar para outra fase.

**I4 · Indicadores e CRM**

> Lê o ficheiro prompts/I4.md na íntegra e executa apenas o incremento I4 do Gestor de Redes Sociais. Verifica o estado real do projeto e das dependências. Implementa e testa o que for possível no âmbito autorizado. Regista as evidências e as pendências, sem avançar para outra fase.

**I5 · IA e aceitação do piloto**

> Lê o ficheiro prompts/I5.md na íntegra e executa apenas o incremento I5 do Gestor de Redes Sociais. Verifica o estado real do projeto e das dependências. Implementa e testa o que for possível no âmbito autorizado. Regista as evidências e as pendências, sem avançar para outra fase.

**I6 · Integrações autorizadas**

> Lê o ficheiro prompts/I6.md na íntegra e executa apenas o incremento I6 do Gestor de Redes Sociais. Verifica o estado real do projeto e das dependências. Implementa e testa o que for possível no âmbito autorizado. Regista as evidências e as pendências, sem avançar para outra fase.

## Como conferir a entrega

A matriz original é a referência de numeração. Em I2 e I5 repetem-se QA-32 e QA-33. QA-37 reaparece em I3, I5 e I6 por ser necessário rever as capacidades das integrações. Não somes os totais das fases. Em I5 o denominador é 37 casos distintos, incluindo 24 P0. Em I6 o conjunto adicional depende da via autorizada.

Se uma verificação falhar, pede ao Claude Code que corrija a causa e volte a executar o caso e a regressão associada. Mantém em aberto os controlos manuais e externos sem evidências. Não envies ficheiros com tokens ou dados de clientes para a conversa.

