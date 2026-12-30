# Auditoria técnica do Dashboard 4.2

**30 de dezembro de 2026 · Gestor de Redes Sociais · BuildBuddy**

O painel funciona em HTML local. Foram encontrados e corrigidos oito problemas. A primeira bateria original passou mesmo com estes problemas, pelo que a verificação foi alargada com casos específicos de preservação, cópia, navegação e acessibilidade. A avaliação incide no painel e nos documentos de apoio. Os 48 casos do produto continuam a ser requisitos de implementação.

## Ambiente e preservação

Windows 11 Pro x64, compilação 26300, VS Code 1.117.0, PowerShell 7.6.11, Node.js 24.16.0 LTS, npm 11.13.0 e Git 2.56.1.windows.1. Pasta extraída sem repositório, com leitura e escrita confirmadas. Edge 159.0.4402.78, Chromium 161.0.8219.4, Playwright 1.66.1 e axe-core 4.14.1. O Playwright foi usado diretamente, sem MCP. Os caminhos da raiz contêm acentos e a cópia de ensaio incluiu espaços e «ç».

O manifesto de entrada foi verificado e foram copiadas as 104 entradas e o próprio manifesto antes da primeira alteração. A referência 4.1 vem do pedido. A versão original do HTML identificava a família v4 através da chave de armazenamento. A nova versão está indicada na metainformação do HTML. A chave `gestor.redes.painel.v4` permanece igual.

| Entrada | SHA-256 |
|---|---|
| Manifesto inicial | `F36566CF8CB81F010AE00062B36FD46A83AD109E473BEE951AD68E113814C9F8` |
| Dashboard de referência | `91635F040BDDDA6A293ADC9844090AF0A71B724988C9D7500C9D113A520E4CD8` |
| Dashboard 4.2 | `AF7E0F22DC418B64A4F032043EDE802E10495D8EEE21414E7A2930CBF4D41500` |

A cópia inicial fica em `artifacts/auditoria-dashboard/01-ambiente/original`. A área de trabalho do utilizador, os perfis pessoais e os resultados reais de Windows e dos incrementos foram excluídos dos testes. Nenhum ensaio acionou o I1, os controlos de envio de agentes reais ou serviços externos. As dependências de teste ficaram em artifacts. Os pacotes e perfis não integram a distribuição.

## Leitura de código e provas de comportamento

- O lançador resolve playwright na pasta de ferramentas. O desenho original usa um processo de trabalho e zero repetições automáticas. A configuração conserva imagens, traces e a saída de falhas. Os relatórios de cada passagem foram arquivados antes da seguinte. A primeira listagem de preparação foi preservada.
- O HTML inclui os dados, o estilo, ícones e JavaScript. O carregamento direto por file:// passou em contexto offline. O script executa em navegador e, em parte, no ambiente simulado de lógica. Foram verificados os IDs duplicados, os elementos gerados, o foco após reconstruir controlos, os eventos de seleção e a atualização das duas áreas de histórico. A referência crit0 é gerada durante setupAudit. A revisão não encontrou outro erro reproduzível de sintaxe, elemento inexistente ou evento duplicado.
- Cada texto integral foi comparado com a fonte indicada no pacote, normalizando CRLF. Para os curtos, não há 31 ficheiros externos independentes. As referências são hashes da cópia inicial conferida com o manifesto. Também foram verificados o caminho, a etapa, o incremento, a variante e o agente. As 62 provas de colagem com Ctrl+V comparam o resultado integral e verificam a mensagem e a conservação do estado. O conteúdo anterior da área de transferência não foi recolhido.
- Testaram-se ainda os 19 comandos de preparação, as prompts do Windows e da auditoria, a seleção manual, Ctrl+C, a recusa simulada da API, a cópia alternativa e cliques consecutivos. Os textos de arranque e desenvolvimento direto são opções mutuamente alternativas. Os modelos técnicos permanecem iguais.
- Os 36 passos foram marcados e reabertos em perfis de teste. Foram verificadas as percentagens de 0, 17, 33, 50, 67, 83 e 100%, as dispensas, a sequência de aprovação, a reabertura e a proteção de dados independentes. A importação de relatórios de agentes termina no máximo no passo 5. Restaurar uma cópia integral confirmada recupera as decisões previamente guardadas nessa cópia.
- O teste de persistência fecha e relança o Edge com um perfil exclusivamente de ensaio. Inclui progresso parcial e total, notas, variante curta, ciclo e ronda. As falhas de quota e a indisponibilidade da API são induzidas. Os downloads e a recuperação em novo separador são reais. As cópias vazia, parcial, completa e de estrutura 4.0 foram testadas. A estrutura antiga foi construída por remoção dos campos opcionais ausentes na edição anterior. Um ficheiro de 64 000 001 bytes, dados ilegíveis e campos incorretos foram recusados sem perda do estado válido.

## Sincronização e automatização

O seletor de ficheiros foi exercitado com o evento filechooser do Playwright e ficheiros sintéticos. Na ligação de pastas, a autorização do seletor nativo foi substituída em teste. O Edge recusou a criação de diretórios privados na origem file://. Foi usada uma origem de loopback intercetada em memória pelo Playwright, sem servidor externo, com diretórios e ficheiros reais do armazenamento privado do contexto. O código do painel fez as leituras e as atualizações. A caixa de autorização de pastas do Windows continua a exigir verificação humana no perfil em que for usada.

Os cenários incluem os 12 pontos Windows e os 28 da auditoria, relatórios desatualizados, inválidos e duplicados, as seis fases, duas rondas, problemas persistentes e encerrados, reabertura, alterações de versão e âmbito, filtros, comparação manual, resumos antigos e recuperação do histórico. A cópia da próxima prompt foi verificada para os dois agentes, preservando a decisão humana. As provas com marcas de HTML ficaram em texto.

A lógica original 03 inclui seletores simulados para os ramos de erro, supervisão e seguimentos. Os testes complementares usam os seis incrementos, dados em ordem inversa, escrita incompleta, repetição, regressão, restauro e passagem a 12/12. Testaram-se as mensagens para Claude Code e Codex sem as enviar. Os 31 ensaios de automacao/teste.cjs usam processos substitutos, comunicação local e um DOM simulado na integração do controlador. O controlo de concorrência, a paragem, a retoma, as pausas, a confirmação cancelada e os resultados contraditórios foram exercitados. Uma sessão paga continua fora do âmbito.

## Acessibilidade e limites

A avaliação seguiu as [WCAG 2.2](https://www.w3.org/TR/WCAG22/), com atenção ao [contraste de texto](https://www.w3.org/TR/WCAG22/#contrast-minimum), [teclado](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html) e [dimensão dos alvos](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html). O axe-core percorreu as regras A e AA pertinentes em sete estados, incluindo o histórico preenchido. O teclado foi testado com Tab, Shift+Tab, Enter, Espaço, Escape e PageDown. Revimos etiquetas, estados, contornos, diálogos, leitura de mensagens, alinhamento, alvos de clique, textos selecionados e progressos.

As verificações automáticas inconclusivas de contraste foram revistas separadamente. No indicador, o texto branco assenta no fundo escuro #102e35 e o círculo SVG ocupa a periferia. No histórico, as linhas parcialmente fora da área de deslocamento usam texto #172b32 ou #556972 sobre branco. A ajuda abre agora na primeira linha. Os 11 tamanhos são janelas em píxeis CSS e o zoom real foi medido com a API de separadores do Chromium. Os diálogos nativos de confirmação foram aceites e cancelados por eventos, sem captura da interface do Windows. Dispositivos físicos e leitores de ecrã não foram ensaiados. Esta avaliação não constitui certificação universal de acessibilidade.

A persistência em file:// depende do caminho e do perfil. É prudente exportar antes de substituir o ficheiro ou mudar de navegador. A proteção de separadores verifica a versão lida, mas o localStorage não fornece uma transação entre processos. Recomenda-se editar num único separador. As referências por aplicar são rascunhos em memória até se usar Aplicar.
