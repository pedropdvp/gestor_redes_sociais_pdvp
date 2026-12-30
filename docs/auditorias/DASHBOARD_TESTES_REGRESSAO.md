# Testes de regressão do Dashboard 4.2

## Preparação

Usa uma cópia local descartável do pacote no Windows 11. Mantém o ZIP original. Os testes usam perfis novos e substituem a área de transferência por textos do pacote. Evita outras operações de cópia durante a execução. Não ligues a pasta de relatórios de um projeto real à cópia. Preserva os diretórios de resultados antes de voltares a executar o lançador.

O painel abre diretamente no Edge sem dependências. Para reproduzir os testes desta auditoria usa Node.js 24 LTS com npm e o Edge instalado. Os comandos abaixo instalam só ferramentas de teste na cópia. O ensaio de zoom usa o navegador Chromium da mesma versão do Playwright.

```powershell
$tools = Join-Path $PWD 'artifacts/ferramentas-painel'
New-Item -ItemType Directory -Force -Path $tools | Out-Null
npm.cmd install --prefix "$tools" --ignore-scripts --no-save --no-audit --no-fund --no-package-lock playwright@1.66.1 axe-core@4.14.1
$env:NODE_PATH = Join-Path $tools 'node_modules'
node "$env:NODE_PATH/playwright/cli.js" install chromium
node --test qa/verificar-pacote.mjs
node qa/validar-dashboard.cjs --listar
node qa/validar-dashboard.cjs --logica
node qa/validar-dashboard.cjs
node automacao/teste.cjs
node qa/regressao-dashboard.cjs
node qa/visual-dashboard.cjs
node qa/zoom-dashboard.cjs
```

Para a contraprova no Chromium, usa `node qa/validar-dashboard.cjs --chromium` depois de guardar a saída do Edge. O projeto Playwright chama-se chromium nos dois casos. O lançador indica o canal utilizado. Uma execução com --listar apenas enumera os testes.

## Critérios e saídas

- Os 15 testes de integridade conferem documentos e dados do pacote. Os 17 testes de lógica também integram o total de 33 Playwright, juntamente com 13 do painel e 3 do calendário. Não somar a execução isolada de lógica ao total da bateria completa.
- Os 31 testes locais do controlador usam substitutos. O ficheiro de regressão executa 25 testes complementares com o executor nativo do Node.js e Playwright. O teste de colagem gera 62 referências em copias.txt. A referência dos pedidos curtos em qa/prototipo/pedidos-curtos.sha256.json foi obtida da entrega original verificada, sem regeneração automática durante os testes.
- O ensaio visual produz 68 capturas, vistas.json e axe.json. O zoom produz quatro capturas, com a mesma superfície física e leitura do fator de zoom através de chrome.tabs.getZoom. A extensão de medição existe apenas num perfil temporário. A comparação visual requer inspeção das imagens. A geometria e o axe-core complementam essa revisão.
- Por omissão, os testes adicionais gravam em artifacts/regressao-local, artifacts/visual e artifacts/zoom. Para guardar resultados por ciclo, define GRS_OUT para os testes de regressão e GRS_IMG para cada grupo visual. O lançador usa artifacts/documentos e artifacts/relatorio-painel. Nesta auditoria as saídas foram copiadas para subpastas independentes em artifacts/auditoria-dashboard. Cada execucoes.ndjson contém data, versões, comando, duração, código de saída, contagens e referência ao registo completo.
- A configuração original mantém retries a zero, um trabalhador e gravação de trace em caso de falha. Os ensaios Node não têm retries. Os ciclos finais foram executados em série.

## Diagnóstico dos testes adicionais

Antes das correções, INI2 tinha um segundo separador sem tratamento de confirmação. INI3 passou a aceitar explicitamente o diálogo para comprovar a substituição da nota e a verificar o atributo de foco além da navegação nativa. R03 tentou preencher as notas com o painel recolhido após recarregar. O teste passou a expandi-lo quando necessário e R04 confirmou a sequência completa. A origem de pastas foi isolada após a recusa da API privada em file://. O teste de colagem da próxima prompt passou a esperar pelo sinal de cópia concluída antes de colar. R07 e R08 confirmaram os percursos corrigidos. R09 reproduziu a abertura da ajuda no fim do texto. O teste específico passou após a mudança de foco.

Os primeiros ensaios de zoom determinaram que era necessário permitir a extensão de medição apenas no perfil descartável e capturar a superfície inteira pelo protocolo do Chromium. A largura da imagem foi conferida com largura CSS × fator observado. Estes ajustes aconteceram antes dos três ciclos finais.

Os avisos de NO_COLOR e FORCE_COLOR nas execuções iniciais referem-se à apresentação do terminal. A execução final elimina a sobreposição dessas variáveis no processo de teste. Os relatórios de descoberta e os ensaios exploratórios são conservados à parte. Nenhuma asserção dos testes originais foi alterada.
