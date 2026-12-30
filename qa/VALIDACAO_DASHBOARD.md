# Validação do Dashboard · sincronização de I1 a I6

## Dashboard 4.2 · 30 de dezembro de 2026

A [validação no Windows](../docs/auditorias/DASHBOARD_VALIDACAO_FINAL.md) passou em três ciclos. Foram executados os 33 Playwright originais, 15 controlos de integridade, 31 testes locais do controlador e 25 regressões adicionais em cada ciclo. Foram revistas as imagens em 11 resoluções e o zoom real. Consulta os [testes e versões](../docs/auditorias/DASHBOARD_TESTES_REGRESSAO.md). Os resultados históricos de 29 de dezembro, incluindo as menções a verificações pendentes dessa data, ficam abaixo para comparação.

## Arquivo de 29 de dezembro de 2026 · Resultado parcial

| Conjunto | Resultado | Alcance |
|---|---|---|
| Playwright Test 1.62.1, projeto logica | 17 de 17 passaram | JavaScript original executado em Node, com elementos, permissões, armazenamento e cópia simulados. Inclui verificações estáticas de estilo. |
| Playwright, projeto chromium | Bloqueado no arranque | O executável de Chromium não estava instalado. A transferência do navegador devolveu HTTP 403. A execução parou na primeira falha de arranque, sem abrir a página. Nenhum dos 16 testes com navegador foi validado. |
| Pacote | 15 de 15 passaram | Correspondência dos textos, dados sintéticos e verificações de integridade da distribuição. |

Consulta a [saída dos testes sem navegador](resultados-painel.txt). Não foram produzidas capturas reais do Dashboard. Ficam por confirmar a composição visual, os cliques reais, as permissões e a colagem do sistema, a gravação no navegador e a reabertura do HTML. Os 48 casos da aplicação são um conjunto separado.

## Validação supervisionada no Windows 11

A [prompt para o Codex](../prompts/codex/VALIDAR_CICLO_REAL_WINDOWS_11.txt) só deve ser enviada numa sessão de supervisão dedicada. A distribuição testa a geração, cópia, persistência e leitura de relatórios de ensaio. As chamadas reais, a implementação da fase e a inspeção visual exigem validação no Windows do utilizador. Os 12 critérios R01 a R12 são independentes da auditoria inicial e dos passos da aplicação.

### Histórico dos ensaios reais

O teste 03 cobre a descoberta I1 a I6 com seletor simulado, datas fora de ordem, duplicados, identificadores incompatíveis, JSON truncado, limites de tamanho, diferenças por critério, recuperação de cópias antigas e desligamento durante uma leitura. O teste de integração em `automacao/teste.cjs` grava os JSON em pastas temporárias, usa o servidor HTTP real e um DOM simulado. Confirma a pausa, a recuperação de uma escrita incompleta e a preservação da decisão humana. O teste de navegador verifica também o histórico e o tratamento das provas como texto.

Para o ensaio manual no Windows usa uma cópia descartável sem credenciais. Confirma a atualização nos dois modos com duas execuções distintas da mesma fase, a segunda com um critério em falha. Verifica a passagem de 12/12 para 11/12, consulta o motivo, recarrega e confirma os dois registos. Testa o seletor de pastas e a negação de acesso. Não marques a aprovação no projeto real.

### Prompts de correção e revalidação do ensaio

O teste 03 verifica as duas prompts para I1 a I6 com dados sintéticos. Cobre a distinção entre falha, pendência e bloqueio, a recuperação parcial e total, os ajustes manuais, a persistência, a proteção de excertos sensíveis e a alternativa de seleção de texto. O ensaio HTTP verifica a geração depois da leitura automática e mantém uma aprovação anterior intacta. O teste de navegador inclui a cópia das duas prompts e a seleção integral. Confirma visualmente no Windows que os botões continuam legíveis em ecrãs estreitos e que a área desaparece com 12/12.

### Prompt de supervisão da automatização

Verifica o modelo de supervisão em I1 a I6, a referência ao relatório atual, os critérios pendentes, a alteração do limite, a cópia e a seleção manual. No ensaio HTTP confirma que copiar não faz envios e que, durante uma ronda, o botão fica desativado. Os testes incluídos são locais. Só num ensaio separado, autorizado pelo utilizador, envia ao Codex a [prompt de supervisão](../prompts/codex/VALIDAR_AUTOMACAO_12_WINDOWS_11.txt) preenchida pelo Dashboard. A execução real exige os agentes autenticados, a aplicação e um relatório de origem válido.

### Importação e histórico de SUPERVISAO_12.json

O teste 03 usa um seletor de pasta simulado para seis fases, obriga a ignorar duplicados, valida a ordem cronológica e a reabertura dos critérios. Testa ainda uma leitura interrompida, uma cópia antiga, recuperação após recarregar e rejeição de uma decisão indevida. O teste HTTP do controlador usa ficheiros temporários, pausa e retoma, compara as referências dos dois fluxos e confirma a preservação de uma aprovação prévia. Os exemplos de `qa/prototipo/supervisao.cjs` são exclusivamente sintéticos.

Confirma no Windows as permissões no seletor de pastas e o percurso visual de 12/12 para 11/12 numa cópia descartável. Verifica a leitura dos alertas, a prova por critério, as diferenças entre supervisões, a apresentação móvel e o restauro. Os dados de ensaio devem ficar fora das pastas monitorizadas do teu projeto real.

### Seguimento das supervisões

O teste 03 cobre a geração dos dois pedidos em I1 a I6, a regressão de um estado positivo, a resolução parcial e total, a chegada de registos antigos e o parecer global pendente apesar de 12/12. Verifica a recuperação, o tratamento de excertos sensíveis e a seleção alternativa do texto. O teste HTTP do controlador verifica uma divergência de versões, a leitura automática e a preservação da aprovação anterior. No navegador verifica a cópia das duas prompts e o desaparecimento dos pedidos após uma supervisão validada. Usa apenas dados sintéticos e não inicies chamadas pagas durante estes testes.

### Alternância das validações reais

Executa `node automacao/teste.cjs`. Os 31 testes do controlador incluem 12 ensaios novos para este modo. Cobrem duas rondas nos seis incrementos, confirmação cancelada, controlo de concorrência, alteração da origem, ID incorreto, limite, interrupção, bloqueio, retoma, testes contraditórios, processos auxiliares e o percurso entre o HTML e o servidor HTTP. A ligação usa um DOM simulado e processos locais de teste. Não consome créditos.

No teu Windows, usa o procedimento do [controlador](../automacao/LEIA-ME.md) com uma fase implementada e um relatório autêntico. Confirma manualmente o limite, a sequência de processos, a atualização do histórico e a ausência de aprovação automática. Não provoques defeitos ou novas chamadas apenas para repetir rondas.

## Controlador do VS Code

Executa `node automacao/teste.cjs`. O ensaio usa relatórios sintéticos, um servidor HTTP local e processos de teste. Não autentica agentes. Verifica separadamente no Windows a pré-visualização do endereço local, a ligação das CLI e os serviços de teste da aplicação. Os dados privados e registos locais de execução não fazem parte do ZIP.

## Pedidos automáticos de I1 a I6

O teste 03 usa uma pasta simulada e verifica o agente e as referências nos seis incrementos, prioridades, contexto das rondas, reaberturas, omissões, repetição da mesma versão, prova manual, B99, isolamento das notas e cópia recusada. Verifica também que consultar o histórico, copiar o texto e recuperar a cópia de progresso mantêm a referência correta. O cenário de navegador no ecrã estreito testa a transição de correção para revalidação e a cópia com uma área de transferência simulada. Este cenário continua a exigir um navegador real. Nenhum ensaio envia mensagens aos agentes.

## Histórico de I1 a I6

O teste 03 inclui agora duas rondas e um novo ciclo, com comparação das contagens, estados por ID, filtros, bloqueio de aprovações com problemas omitidos, reabertura, rejeição de históricos incoerentes, importação tardia e recuperação da cópia local. As ocorrências são sintéticas. A execução com navegador inclui a abertura do histórico e a evolução global no ecrã estreito. A validação visual permanece pendente.

## Sincronização dos relatórios

O teste 03 usa apenas dados sintéticos e simula a escolha da pasta, as leituras periódicas, uma escrita incompleta, a recuperação, o desligamento, a importação conjunta, uma regressão, a recusa de versões antigas, a persistência e o isolamento dos incrementos. O teste 03 cobre também os seis resumos, aprovação manual ordenada, dispensa de passos, correções B01 e B02, prova manual, alteração de versão, reabertura das aprovações posteriores e rejeição de agente incorreto. O ensaio de navegador inclui oito JSON carregados em memória. A autorização real de uma pasta em Windows e os ensaios de navegador precisam de validação local.

## Verificação do ambiente pelo Codex

Antes da auditoria, a [prompt de preparação](../prompts/codex/VERIFICAR_WINDOWS_11.txt) separa a prontidão para o Dashboard das dependências do I1. A distribuição verifica a correspondência entre a prompt e a cópia no HTML. Os testes de lógica cobrem a cópia simulada e a seleção manual. Os testes do navegador foram alargados para incluir a nova secção. A execução da prompt no Windows e a colagem real são verificações locais pendentes.

## Guia de preparação do Windows 11

Os testes de lógica também conferem o texto copiado pelos 19 botões PowerShell, a seleção manual e a independência dos 12 pontos de preparação. As rotinas de navegador incluem a abertura das três secções do guia nas cinco larguras já configuradas. A avaliação visual, a área de transferência real e a execução no Windows continuam a exigir validação local.

## Auditoria antes do I1

A secção de auditoria inicial tem uma prompt própria e 28 critérios de aceitação. Os testes existentes foram alargados para confirmar a correspondência com o texto original, a cópia simulada, a seleção manual, a gravação, a passagem para I1 e a recuperação de JSON anteriores. O total mantém-se em 33 testes. A execução no navegador continua pendente. Os 28 critérios são marcações manuais com base nos relatórios.

## Problemas reproduzidos e corrigidos

Na primeira passagem, 5 de 14 verificações passaram. As 9 falhas deram origem às correções abaixo. A execução final repete as mesmas 14 e acrescenta testes de contraste, de troca de ciclo e de importação da edição anterior.

| Área | Alteração |
|---|---|
| Checklist | Reabrir correções invalida a revalidação antiga. Uma revalidação exige auditoria e correções concluídas ou dispensadas. Reabrir a auditoria independente remove as conclusões dos passos 4 e 5. |
| Persistência | A preferência pelo pedido curto permanece ao retomar. Uma falha de gravação mostra um aviso de exportação. A gravação compara o último registo lido com o atual para detetar uma alteração entretanto guardada noutro separador. |
| Cópia | O botão de seleção manual e o botão de cópia pedem que apliques as referências editadas. A seleção manual continua disponível se o navegador recusar a cópia automática. |
| Utilização | A marcação mantém o foco do teclado e atualiza o nome acessível. As notificações deixam passar os cliques para os controlos. Aumentaram as caixas de seleção e o espaço disponível para texto em ecrãs estreitos. |

As 31 prompts e os 31 pedidos curtos foram verificados com uma área de transferência simulada. A confirmação de contraste abrange oito combinações de cores do CSS. A verificação de estilos não permite avaliar a aparência final.

## Executar no Windows 11

1. Extrai o arquivo para uma pasta nova. Com Node.js LTS e npm instalados, abre `Validar_Dashboard.cmd` na raiz. O ficheiro pede confirmação antes de avançar. A primeira instalação pode precisar de Internet. Preserva previamente qualquer texto importante na área de transferência.
2. O lançador usa Playwright já instalado ou instala a dependência em `artifacts/ferramentas-painel`. Usa o Edge instalado quando o encontra. Se necessário, descarrega Chromium. Não exige um projeto de aplicação inicializado.
3. No fim, consulta no terminal o número de testes passados e falhados. Abre `artifacts/relatorio-painel/index.html`. Confere a data e abre os casos «inspeção visual» para ver as imagens de arranque e revalidação. O relatório é gerado em cada execução. Se o processo não arrancar, um relatório anterior pode continuar na pasta.
4. Revê as capturas de 320 × 740, 375 × 812, 768 × 1024, 1366 × 768 e 1920 × 1080. Confirma texto legível, alinhamento, botões acessíveis, ausência de cortes, sobreposições e deslocamento horizontal. São dimensões simuladas de janela, sem equivalência a aparelhos físicos. Os testes verificam a geometria e anexam capturas para revisão humana.

O lançador do Windows e a instalação automática ainda não foram experimentados em Windows. O comando de listagem e o projeto de lógica foram executados em Linux. Uma aprovação visual requer observação das capturas.

## Alternativa no terminal do VS Code

Com as dependências já instaladas, também podes usar a tarefa **Gestor · Validar painel com Playwright**. Estes comandos permitem escolher o modo de execução.

```powershell
node qa/validar-dashboard.cjs --instalar
node qa/validar-dashboard.cjs --listar
node qa/validar-dashboard.cjs --logica
node qa/validar-dashboard.cjs
```

O primeiro comando prepara ferramentas em falta e executa a bateria completa. Os restantes permitem listar, repetir só a lógica ou repetir o conjunto completo. Para preferir Chromium ao Edge, usa `--instalar --chromium`.

## Critérios de aceitação em navegador

- A cópia da prompt integral e do pedido curto deve coincidir com o texto colado. Quando a permissão é recusada, todo o texto deve ficar selecionado para cópia manual.
- A checklist deve distinguir concluir, dispensar e reabrir. A aprovação prematura deve ser recusada. O botão de retoma deve abrir o primeiro passo pendente.
- Ao fechar e reabrir o separador no mesmo contexto, a fase, a variante de texto, as notas e as marcações devem ser recuperadas. Uma segunda janela deve avisar antes de substituir alterações concorrentes.
- A exportação e a importação devem preservar notas e referências. Como complemento manual, fecha o navegador por completo e volta a abrir o ficheiro no mesmo caminho e perfil. Confirma a recuperação. Alguns perfis privados ou políticas locais podem impedir a persistência. Mantém uma cópia JSON.
- Considera a bateria completa validada apenas com 33 testes passados e as capturas revistas. Uma falha de arranque é um bloqueio de ambiente e deve ser registada em separado.
