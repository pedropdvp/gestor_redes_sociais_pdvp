# Problemas e correções · Dashboard 4.2

As referências de código referem-se a `Dashboard_Gestor_Redes_Sociais.html`. As provas locais partem de `artifacts/auditoria-dashboard`. Os pares de imagens estão também incorporados no relatório HTML da distribuição. Os testes de regressão usam o ID do problema em `qa/regressao-dashboard.cjs`.

## DASH-001 · P1 · Ronda truncada

**Edge 159.0.4402.78 · 1366 × 768 · Corrigido**

Abrir Correções, preencher B100 e aplicar. O campo guardava B10.

Objetivo — Rejeitar o valor e conservar B01.

maxlength de três caracteres em #b cortava a entrada antes de validCB. Removi o corte. A validação recebe a referência inteira.

- Localização em `#b, validCB, apply`.
- Reprodução em `02-testes-iniciais/INI3/extra.txt`. A imagem inicial está em `04-screenshots-antes/pares/DASH-001.png`.
- Reteste DASH-001 em `08-regressao/C003/extra.txt`. A imagem corrigida está em `07-screenshots-depois/pares/DASH-001.png`.

## DASH-002 · P1 · Ciclo truncado

**Edge 159.0.4402.78 · 1366 × 768 · Corrigido**

Abrir Revalidação, preencher C1000 e aplicar. O pedido passava a indicar C100.

Objetivo — Rejeitar o valor e conservar C001.

maxlength de quatro caracteres em #c. Removi o corte e mantive a validação de C001 a C999.

- Localização em `#c, validCB, apply`.
- Reprodução em `02-testes-iniciais/INI3/extra.txt`. A imagem inicial está em `04-screenshots-antes/pares/DASH-002.png`.
- Reteste DASH-002 em `08-regressao/C003/extra.txt`. A imagem corrigida está em `07-screenshots-depois/pares/DASH-002.png`.

## DASH-003 · P0 · Notas substituídas por um separador antigo

**Edge 159.0.4402.78 · 1366 × 768 · Corrigido**

Abrir dois separadores. Escrever notas no primeiro. No segundo confirmar a reposição ou o restauro de uma cópia antiga. As duas operações apagavam a nota recente.

Objetivo — Conservar a edição recente e avisar sobre o conflito.

A gravação forçada ignorava a comparação com a última leitura. Verifico a versão antes de substituir o estado e na gravação. Mantenho o restauro em memória se não houver armazenamento.

- Localização em `podeSubstituir, save, upload e reset`.
- Reprodução em `02-testes-iniciais/INI3/extra.txt`. A imagem inicial está em `04-screenshots-antes/pares/DASH-003.png`.
- Reteste DASH-003 em `08-regressao/C003/extra.txt`. A imagem corrigida está em `07-screenshots-depois/pares/DASH-003.png`.

## DASH-004 · P0 · Cópia com referências anteriores

**Edge 159.0.4402.78 · 1366 × 768 · Corrigido**

Editar o ciclo para C010, mudar para Auditoria interna, voltar à Revalidação e tentar copiar. Ao regressar, o painel permitia copiar com a referência anterior.

Objetivo — Conservar o rascunho e exigir Aplicar.

A atualização dos campos eliminava valores por aplicar. Cada incremento conserva um rascunho apenas em memória. Os botões e a cópia manual verificam as referências pendentes.

- Localização em `rascunhos, pendingRefs, promptView e body.oncopy`.
- Reprodução em `02-testes-iniciais/INI3/extra.txt`. A imagem inicial está em `04-screenshots-antes/pares/DASH-004.png`.
- Reteste DASH-004 em `08-regressao/C003/extra.txt`. A imagem corrigida está em `07-screenshots-depois/pares/DASH-004.png`.

## DASH-005 · P2 · Acesso ao histórico pelo teclado

**Edge 159.0.4402.78 · 375 × 812 · Corrigido**

Abrir o histórico global com registos suficientes para ultrapassar 350 px. Usar Tab e PageDown. O axe-core assinalou a região sem foco explícito. No Edge a navegação automática já funcionava.

Objetivo — Identificar a região, focá-la e percorrê-la pelo teclado.

A região dependia do comportamento implícito do navegador. Adicionei tabindex, nome acessível, papel de região e contorno de foco.

- Localização em `#histGlobal e .jScroll:focus-visible`.
- Reprodução em `02-testes-iniciais/INI3/extra.txt`. A imagem inicial está em `04-screenshots-antes/pares/DASH-005.png`.
- Reteste DASH-005 em `08-regressao/C003/extra.txt`. A imagem corrigida está em `07-screenshots-depois/pares/DASH-005.png`.

## DASH-006 · P2 · Contraste do passo dispensado

**Edge 159.0.4402.78 · 375 × 812 · Corrigido**

Dispensar correções e revalidação e selecionar Correções. O contraste era 4,21:1.

Objetivo — Contraste mínimo de 4,5:1 para o texto normal.

O cinzento #667778 sobre #e7f6ef ficava abaixo do mínimo. Usei a cor secundária do painel, #556972. O contraste medido passou a 5,16:1. Mantive o risco e a legenda de dispensa.

- Localização em `.step.na strong`.
- Reprodução em `02-testes-iniciais/INI3/extra.txt`. A imagem inicial está em `04-screenshots-antes/pares/DASH-006.png`.
- Reteste DASH-006 em `08-regressao/C003/extra.txt`. A imagem corrigida está em `07-screenshots-depois/pares/DASH-006.png`.

## DASH-007 · P3 · Botões de topo desalinhados

**Edge 159.0.4402.78 · 320 × 740 · Corrigido**

Abrir a página a 320 px e observar Restaurar progresso em duas linhas. Os botões apresentavam duas alturas diferentes.

Objetivo — Alinhar os três botões na mesma linha e altura.

A grelha herdava alinhamento centrado. Os controlos ocupam a altura da linha até 395 px.

- Localização em `.toolbar .actions`.
- Reprodução em `02-testes-iniciais/INI3/extra.txt`. A imagem inicial está em `04-screenshots-antes/pares/DASH-007.png`.
- Reteste DASH-007 em `08-regressao/C003/extra.txt`. A imagem corrigida está em `07-screenshots-depois/pares/DASH-007.png`.

## DASH-008 · P2 · Ajuda abria no final do texto

**Edge 159.0.4402.78 · 375 × 812 · Corrigido**

Abrir Como usar, percorrer o texto, fechar com Escape e reabrir. O primeiro scrollTop medido foi 1 567 px.

Objetivo — Mostrar o título e o primeiro passo ao abrir.

O diálogo focava o único botão, no final das instruções. Dei ao diálogo o nome do título e coloquei o foco inicial nesse título. A abertura repõe o deslocamento a zero.

- Localização em `#help, #helpTitle e guide.onclick`.
- Reprodução em `05-problemas/R09.txt`. A imagem inicial está em `04-screenshots-antes/pares/DASH-008.png`.
- Reteste DASH-008 em `08-regressao/C003/extra.txt`. A imagem corrigida está em `07-screenshots-depois/pares/DASH-008.png`.
