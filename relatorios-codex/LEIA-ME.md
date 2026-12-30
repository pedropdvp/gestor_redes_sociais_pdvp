# Relatórios JSON locais de Claude Code e Codex

No modo automático iniciado pela tarefa do VS Code, o controlador invoca os agentes e publica cada fonte após validação. As instruções de copiar, enviar e publicar manualmente aplicam-se ao modo manual. Consulta `automacao/LEIA-ME.md` na raiz do projeto.

Esta pasta de saída recebe os ficheiros atuais `windows.json`, `auditoria.json` e `I1.json` a `I6.json`, ao lado deste guia. Os modelos em `qa/relatorios` não são resultados. Não movas os modelos para aqui. Os relatórios Markdown, HTML e os JSON nativos do Playwright continuam a ser provas complementares.

## No Dashboard

1. Abre o HTML extraído no Edge ou Chrome. Em **Sincronizar checklists**, usa **Ligar pasta de relatórios** e escolhe a pasta `relatorios-codex` desta cópia do projeto. Autoriza apenas a leitura. O painel procura os oito nomes fixos ao ligar e a cada 10 segundos enquanto aberto. O navegador pode atrasar a leitura em segundo plano. Usa **Verificar agora** para pedir uma nova leitura. A autorização é pedida de novo após recarregar ou reabrir a página.
2. Envia as novas prompts do painel ao Codex pela ordem indicada. O Codex cria os ficheiros localmente. **Importar relatórios JSON** permite selecionar até oito ficheiros, um por categoria diretamente, incluindo quando o navegador não permite escolher pastas. A importação manual recusa o lote inteiro em caso de erro. Na ligação automática, cada tipo é tratado separadamente. A operação não envia dados para serviços externos.
3. Inspeciona **Resultados e provas** em cada categoria e abre a checklist correspondente. A linha de resumo mostra a decisão comunicada pelo Codex. Marcações manuais posteriores podem divergir do relatório. O painel valida a estrutura e a coerência das contagens, mas não abre os caminhos indicados nem certifica a origem dos ficheiros. Usa apenas relatórios do teu projeto.
4. Nas duas checklists iniciais apenas «Passou» marca automaticamente. «Falhou», «Pendente» e «Bloqueado» retiram a marca. «Manual» conserva um ponto já confirmado à mão, sem herdar um passe automático anterior. A aprovação automática da auditoria exige decisão favorável e os 28 pontos aprovados. Não inicia o I1.
5. O painel guarda o último relatório de cada tipo no progresso local. A exportação do progresso também inclui estes resultados e as provas resumidas. Mantém o ficheiro privado. Não confundas o restauro de uma cópia de progresso com a importação de relatórios. Usa um separador por projeto. Para trocar de projeto, exporta a cópia e desliga a pasta antes de repor os dados.

## Incrementos I1 a I6

Cada incremento tem um resumo cumulativo próprio. O formato de saída é `grs.incremento.v1`, gerado pelo publicador local. Em **Incrementos I1 a I6**, consulta o último resultado, abre a checklist e expande **Testes e provas**. As datas são apresentadas na hora de Lisboa. O painel não executa as prompts. Apenas lê relatórios quando lhe dás acesso. Os nomes de agentes são declarações no JSON, sem autenticação da autoria.

| Etapa | Autor | Resultado e efeito |
|---|---|---|
| 1 · Desenvolvimento | Claude Code | `concluido` marca 1. O arranque reforçado e a implementação de I1 são alternativas para esta mesma etapa. |
| 2 · Auditoria interna | Claude Code | `concluido` marca 2 após verificar a versão final. |
| 3 · Auditoria independente | Codex | `aprovado` marca 3 e dispensa 4 e 5. `correcoes` marca 3 e abre 4 e 5. `prova_manual` marca 3, dispensa 4 e aguarda 5. |
| 4 · Correções | Claude Code | `candidato` marca 4 e exige 5 para a mesma versão e ronda. |
| 5 · Revalidação | Codex | `aprovado` conclui 5. `correcoes` reabre 4 e 5. O painel sugere a ronda seguinte até B99. |
| 6 · Aprovação | Tu | Revê as provas e confirma no painel, por ordem. Nenhum JSON de execução pode realizar esta ação. |

Em qualquer etapa técnica, `pendente` ou `bloqueado` deixa esse passo em aberto. Cada nova execução substitui a etapa respetiva e retira as etapas posteriores. A aprovação humana do incremento e dos seguintes volta a ficar pendente. As notas, os resultados técnicos das outras fases e as checklists iniciais mantêm-se. Uma leitura repetida do mesmo resumo não altera o estado. A remoção de ficheiros não apaga resultados já guardados.

O progresso global é o número de passos concluídos ou dispensados dividido por 36, arredondado à unidade percentual. As duas checklists iniciais têm contadores próprios. Por exemplo, seis aprovações técnicas diretas sem aprovação humana correspondem a 30/36 ou 83%. A aprovação das seis fases leva a 100%. A decisão humana não publica conteúdos.

### Produzir o relatório de uma etapa no VS Code

1. Guarda uma fonte JSON inédita por execução, fora da pasta monitorizada, na área de provas do respetivo agente. Usa o [modelo da etapa](../qa/relatorios/modelo-etapa.json) em UTF-8. Cada fonte tem `formato` igual a `grs.etapa.v1`, `tipo` de I1 a I6, `etapa` inteira de 1 a 5, `agente` e `resultado` como na tabela. Não acrescentes campos. Não uses resultados fictícios.
2. Identifica `execucao` com 1 a 60 letras ASCII, algarismos, pontos, sublinhados ou hífenes, diferente de MODELO e sem reutilização. Gera `concluidoEm` com `new Date().toISOString()` na conclusão efetiva. As etapas são cronológicas, com milissegundos em UTC. Em `versao` identifica o estado verificado em até 120 caracteres. Em `prova` inclui um resultado e o caminho relativo do relatório, até 400 caracteres. Exclui dados pessoais, segredos e saídas integrais.
3. Usa `ciclo` e `ronda` a null nas etapas 1 e 2. Na 3 abre um ciclo novo de C001 a C999 e deixa a ronda a null. Usa a mesma versão da etapa 2. Nas etapas 4 e 5 indica o ciclo da auditoria e a ronda de B01 a B99. A 5 deve identificar a mesma versão da 4 ou a da 3 caso só faltasse a prova manual. Ao entregar novas correções depois de uma revalidação avança a ronda. Para uma revalidação repetida sem alterações mantém a referência do candidato.
4. Regista em `testes` as contagens inteiras não negativas de `passaram`, `falharam`, `bloqueados` e `pendentes`. Conta cada caso aplicável uma vez no âmbito da etapa. A aprovação, a conclusão e o estado de candidato exigem pelo menos um teste aprovado e zero nas outras contagens. Regista exceções e a respetiva justificação no relatório técnico. Se os resultados não permitirem fecho automático, usa pendente. Para `prova_manual` só podem faltar provas manuais, com pelo menos um caso pendente. Usa `correcoes` mesmo com todos os testes verdes se houver um defeito independente comprovado.
5. Na raiz do projeto substitui o caminho pelo ficheiro real e confirma o código de saída de cada comando.

```powershell
$fonte = 'artifacts\claude\I1\execucao-001\etapa.json'
node qa/relatorios/publicar.cjs "$fonte" --validar
if ($LASTEXITCODE -eq 0) { node qa/relatorios/publicar.cjs "$fonte" }
```

6. Confirma o identificador no resumo `relatorios-codex/I1.json`, ou no equivalente da fase. O publicador combina etapas, valida o histórico, bloqueia escritas simultâneas e substitui o resumo só no fim. Não edites o resumo. Mantém as fontes datadas e os relatórios técnicos no projeto. O resumo contém o estado ativo e o histórico de execuções preservado pelo publicador. Se houver erro, verifica a mensagem, as provas, o ciclo e a versão. Um ficheiro .lock indica uma escrita em curso. Antes de remover um bloqueio residual, confirma que o processo terminou e guarda uma cópia dos dados.

### Projeto já iniciado ou sem acesso automático à pasta

Exporta o progresso antes de atualizar e restaura-o no novo painel. Os incrementos sem relatório continuam a admitir marcação manual. O primeiro resumo de uma fase substitui as marcações técnicas dessa fase. Para migrar uma fase em curso, prepara as fontes pela ordem das etapas a partir dos relatórios existentes e de versões verificáveis. Só liga a pasta depois de reconstruíres o resumo. Se não houver provas suficientes, conserva a marcação manual ou repete a verificação em falta. Não repitas o desenvolvimento só para gerar um relatório.

Para a importação manual, seleciona um resumo por incremento ou, se o painel já tiver as etapas anteriores, uma fonte de etapa por incremento. Usa os resumos na pasta automática. Não mistures fontes individuais com a sincronização automática sem atualizar também os resumos no disco. Se a fase tiver um resultado pendente, entrega a prova atualizada na etapa correspondente. Uma checklist editada não elimina bloqueios importados. Uma cópia integral de progresso é para **Restaurar progresso**. Não uses uma cópia de outro projeto.

Para testar, usa apenas uma cópia descartável sem relatórios reais. Executa `node qa/validar-dashboard.cjs --logica` para os ensaios de lógica. Na execução completa verifica também a seleção simultânea dos oito ficheiros e a persistência após recarregar. No navegador verifica a autorização da pasta, a leitura periódica e **Desligar**. Não incluas relatórios reais no ZIP.


## Próxima prompt · correção e revalidação

1. Abre o projeto completo no VS Code. No Dashboard, liga a pasta `relatorios-codex` ou importa o resumo do incremento e seleciona I1 a I6.
2. Em **Próxima prompt**, verifica o agente, o ciclo e a ronda. Usa **Rever prompt** para confirmar a versão, as pendências e as provas. Revê o texto antes de o partilhares. Usa apenas relatórios do teu projeto sem dados pessoais nem segredos.
3. Clica em **Copiar para Claude Code** ou **Copiar para Codex**. Se a cópia automática falhar, usa **Selecionar texto** e Ctrl+C. Cola o pedido numa sessão do agente indicado com a raiz do projeto aberta. O pedido refere a prompt técnica completa que está no ZIP. Envia apenas uma versão do pedido.
4. Aguarda a nova entrega. Depois da sincronização, a secção passa a mostrar a próxima ação aplicável. Se chegares a copiar uma prompt antes de receber nova informação, volta a copiá-la. Cada pedido instrui o agente a verificar a referência do relatório antes de executar a tarefa.

O gerador funciona localmente no HTML, sem chamadas a modelos externos. Utiliza o relatório validado mais recente do incremento e o seu histórico. Consultar rondas antigas, filtrar problemas ou preencher manualmente os campos dos modelos não altera a fonte automática. Os modelos integrais e curtos continuam disponíveis nos passos 4 e 5. A geração, a pré-visualização e a cópia não executam comandos, não enviam mensagens, não alteram a checklist e não aprovam o incremento.

| Situação observada | Pedido gerado |
|---|---|
| Auditoria independente com defeitos comprovados | Correção para o Claude Code, iniciando B01 no ciclo atual. |
| Entrega candidata | Revalidação pelo Codex da mesma versão e ronda. Inclui os IDs omitidos que continuam pendentes. |
| Revalidação com problemas por corrigir | Nova ronda de correção, por exemplo B02 depois de B01. |
| Correção incompleta ou bloqueada | Retoma o trabalho e os testes por concluir numa entrega nova, sem sobrescrever a anterior. |
| Revalidação pendente ou bloqueada | Repete a verificação da mesma versão e ronda, com uma referência de execução inédita. |
| A auditoria dispensa código e pede prova manual | Revalidação pelo Codex. Junta a prova antes de enviar. Não se cria uma entrega de código fictícia. |
| Auditoria inexistente, incompleta ou fase já aprovada | O painel indica o estado e não apresenta um pedido de correção desnecessário. |
| Apenas bloqueios ou provas humanas num pedido de correção detalhado | Revê a classificação com o Codex. Uma tarefa exclusivamente humana não justifica alterar código. |
| B99 já usada e nova correção necessária | Inicia um novo ciclo de auditoria. O painel não reutiliza B99 nem cria B100. |

O pedido ordena os defeitos por gravidade e separa os IDs a corrigir dos que aguardam validação, desbloqueio ou prova humana. Os IDs validados e refutados ficam fora do trabalho, exceto quando reabertos. A comparação inclui a primeira evidência de cada ocorrência, a última prova e até seis estados recentes por ID. Para manter o texto legível, o resumo de testes inclui a auditoria de referência e até seis execuções recentes do ciclo. Os agentes devem consultar a sequência completa no projeto. Quando os âmbitos não são comparáveis, o pedido assinala a limitação.

Se faltarem detalhes de um relatório anterior, a prompt indica a necessidade de confirmar os IDs e provas nos documentos de origem. Nunca inventes informações em falta. As notas pessoais do Dashboard ficam fora dos pedidos gerados. O resumo utilizado para gerar a prompt tem de estar acessível ao agente em `relatorios-codex`. Se importaste uma fonte manualmente, atualiza também o resumo local através do publicador antes de executares a tarefa.


## Histórico das auditorias e correções

Seleciona um incremento e abre **Histórico de auditorias e correções** junto à checklist. A barra de resumo apresenta o número de execuções, os problemas registados em aberto e o progresso atual.

- **Comparar resultados** seleciona por defeito a execução mais recente e a última da mesma etapa. Uma revalidação é comparada com a revalidação anterior ou com a auditoria de referência. Os dois seletores permitem comparar livremente ciclos, versões e rondas. A variação corresponde à coluna «Comparar com» menos a referência. Uma alteração de âmbito ou do número de casos exige revisão das provas. Contagens iguais não garantem que os casos sejam os mesmos.
- **Problemas atuais** mostra o último estado conhecido de cada ID, independentemente da comparação escolhida. Filtra por pendentes, encerrados ou todos. Um problema omitido conserva o estado anterior. A gravidade ordena os pendentes. Uma correção proposta continua em aberto até ser validada ou refutada com provas.
- **Evolução do incremento** mostra as execuções mais recentes primeiro. Expande uma linha para consultar agente, data, versão, âmbito, prova e ocorrências dessa execução. As barras incluem os cinco passos técnicos dentro dos seis passos possíveis. As dispensas contam como passos tratados. As decisões humanas entram no contador atual e no progresso global.
- **Evolução do progresso global** conserva as últimas 500 alterações de contagem observadas neste navegador, incluindo aprovações e reaberturas. A data desta secção indica o registo local. Uma importação de várias rondas pode representar apenas uma alteração global. O histórico técnico utiliza a data UTC de cada relatório convertida para a hora de Lisboa. Exporta o progresso para transferir também as notas, as aprovações e esta série local.

### Regras de preenchimento para os dois agentes

Além dos campos básicos, preenche sempre `ambito` e `problemas`. Descreve em até 160 caracteres os casos efetivamente avaliados e as variantes relevantes. Repete a mesma descrição quando o âmbito for idêntico. Usa uma lista vazia quando não existirem ocorrências a comunicar. Identifica por ID todos os problemas novos, alterados ou pendentes e inclui os encerramentos explícitos. Evita dados pessoais e caminhos absolutos.

Exemplo sintético de elemento da lista `problemas` para uma revalidação em que uma falha persiste

```json
{
  "id": "CX-I1-C001-001",
  "titulo": "A mudança de marca mantém o vídeo anterior visível",
  "gravidade": "alta",
  "estado": "persiste",
  "prova": "QA-02 · docs/codex/I1/C001/03_REVALIDACAO_B01.md"
}
```

| Campo | Regra |
|---|---|
| id | O Codex cria CX-I1-C001-001, com incremento e ciclo reais. O Claude Code usa CL-I1-C000-001 para ocorrências internas anteriores à primeira auditoria, ou o ciclo real se existir. Mantém o ID de origem nas rondas e nos ciclos seguintes. Nunca renumeres um problema conhecido. |
| titulo | Descrição objetiva do erro, até 160 caracteres. |
| gravidade | `critica`, `alta`, `media` ou `baixa`. Distingue a gravidade da prioridade P0/P1 do teste. |
| estado | `aberto`, `bloqueado`, `manual`, `corrigido`, `persiste`, `reaberto`, `validado` ou `refutado`. |
| prova | Referência verificável e sanitizada, até 240 caracteres. Indica o caso, o observado e o caminho relativo. |

O Claude Code pode declarar `corrigido` e só pode confirmar o encerramento dos seus próprios IDs CL na auditoria interna. Só o Codex pode encerrar um ID CX. Usa `validado` após confirmar a resolução e `refutado` quando os factos demonstrarem que o diagnóstico anterior estava errado. O resultado `correcoes` exige pelo menos uma ocorrência em aberto e `prova_manual` exige uma ocorrência com estado `manual`. A aceitação técnica pelo Codex é recusada se subsistirem ocorrências por encerrar. Não classifiques sugestões opcionais como problemas impeditivos. Regista-as à parte no relatório técnico.

### Continuidade, recuperação e limites

Cada publicação acrescenta uma entrada a `historico` no resumo do incremento e recalcula `etapas` com o estado ativo. A revalidação de B02 conserva as provas de B01. O painel também recupera as rondas publicadas enquanto estava fechado. Uma execução idêntica é ignorada. Alterar uma execução conhecida, repetir IDs de ocorrência na mesma etapa ou contrariar a sequência ativa impede a importação. O formato não certifica a identidade do autor. Usa apenas relatórios do teu projeto.

Cópias de progresso e resumos anteriores continuam legíveis. Só as etapas que ainda constam dessas cópias podem aparecer. «Detalhe parcial» ou «n/d» assinala a falta de informação histórica. Para repor uma sequência antiga, usa fontes datadas e verificadas por ordem cronológica numa cópia isolada do projeto antes de ligar a pasta. Não inventes datas, problemas ou provas. Exporta e preserva a versão anterior antes de substituir dados.

A fonte individual admite 128 000 bytes e até 100 ocorrências por execução. O resumo admite 1 500 execuções e 1 500 000 bytes por incremento. Ao atingir um limite, o publicador recusa a escrita e preserva o resumo válido. A capacidade de armazenamento local depende do navegador. Se o painel avisar que o progresso só está em memória, exporta a cópia antes de fechar. A importação da cópia integral admite até 18 MB. **Repor** apaga também os dados históricos locais. Os JSON na pasta do projeto mantêm-se.


## Relatórios do Windows e auditoria inicial do Codex

- Copia `qa/relatorios/modelo-windows.json` ou `qa/relatorios/modelo-auditoria.json` para uma subpasta nova de `artifacts`. Mantém a estrutura, todos os identificadores e os campos de cada item. Usa UTF-8, no máximo 128 000 bytes. Os nomes de campos e valores enumerados são sensíveis a maiúsculas.
- `formato` vale `grs.codex.v1`. O `tipo` é `windows` ou `auditoria`. Substitui `execucao` por um identificador único de 1 a 60 letras ASCII, números, pontos, traços ou sublinhados. `MODELO` é reservado. Usa em `concluidoEm` a hora UTC real de conclusão, com milissegundos, gerada por `new Date().toISOString()`. Não uses datas futuras.
- `decisao` admite `aprovado`, `pendente` ou `reprovado`. Para Windows, uma decisão favorável exige prontidão comprovada de acordo com a prompt, W02 a W08 aprovados e W01 aprovado ou manual. O I1 pode ter pendências sem impedir o Dashboard. Para a auditoria só admite aprovação com os 28 critérios aprovados. Uma falha comprovada que impede aceitação implica `reprovado`. Usa `pendente` para falta de prova, execução incompleta ou bloqueio de ambiente.
- `itens` é o mapa completo da categoria. Cada entrada requer `estado` e `prova`. Usa `passou`, `falhou`, `bloqueado`, `pendente` ou `manual`. Resume a evidência real ou o motivo em 1 a 400 caracteres. Prefere um resultado e um caminho relativo. Nunca exportes segredos, dados pessoais, ficheiros .env, perfis, saídas completas ou conteúdos anteriores da área de transferência.
- Onde o modelo tiver `valor`, preenche com um inteiro não negativo ou null se a medição não foi possível. Uma aprovação exige a contagem indicada. As contagens de problemas medem ocorrências ainda abertas. A01 e A03 contam testes originais aprovados. A04 mede ciclos completos consecutivos sem falhas. A23 exige resoluções efetivamente revistas. A14 exige colagem real. Se não há testes adicionais, documenta isso em A02 sem inventar execuções.
- Valida o ficheiro de trabalho com `node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON" --validar`. Depois usa `node qa/relatorios/publicar.cjs "CAMINHO_DO_JSON"`. O comando escreve apenas nesta pasta através de um ficheiro temporário. Preserva a fonte datada em artifacts e confirma o código de saída. Um ficheiro repetido é ignorado. Um resultado diferente precisa de uma data mais recente e de outro identificador. Se o Node estiver indisponível, produz o JSON completo com ferramentas locais disponíveis e indica o caminho para importação manual. Não substituas relatórios de trabalho anteriores.
- Para ensaios, usa sempre uma cópia isolada. Não coloques dados de teste nesta pasta de trabalho. Exclui todos os JSON de execução do Git e de futuras distribuições do ZIP.

## Preparação do Windows 11

| ID | Critério | Valor para passar |
|---|---|---|
| W01 | Extraí o ZIP para uma pasta local e guardei o original. | — |
| W02 | Abri no VS Code a pasta com AGENTS.md, CLAUDE.md e INICIAR.txt. | — |
| W03 | Confirmei a pasta do projeto no terminal PowerShell. | — |
| W04 | Verifiquei as versões do Node.js LTS e do npm. | — |
| W05 | Confirmei que o Microsoft Edge ou Chromium está disponível. | — |
| W06 | Abri a extensão Codex na pasta local e iniciei sessão. | — |
| W07 | Abri o Dashboard no navegador e confirmei os ficheiros de apoio. | — |
| W08 | As 15 verificações de integridade do pacote passaram. | 15 |
| W09 | Verifiquei o Git e iniciei sessão na extensão Claude Code. | — |
| W10 | O Docker Desktop responde com o motor de contentores Linux ativo. | — |
| W11 | Confirmei com o Claude Code a disponibilidade da Supabase CLI para uso local. | — |
| W12 | Confirmei as versões do FFmpeg e do FFprobe. | — |

## Auditoria do Dashboard

| ID | Critério | Valor para passar |
|---|---|---|
| A01 | 33 testes Playwright originais aprovados. | 33 |
| A02 | 100% dos testes adicionais aprovados. | — |
| A03 | 15 verificações de integridade aprovadas. | 15 |
| A04 | Três execuções completas consecutivas sem falhas. | ≥ 3 |
| A05 | Zero testes ignorados indevidamente. | 0 |
| A06 | Zero testes instáveis. | 0 |
| A07 | Zero problemas P0 por resolver. | 0 |
| A08 | Zero problemas P1 por resolver. | 0 |
| A09 | Zero problemas P2 por resolver. | 0 |
| A10 | Zero problemas P3 funcionais ou visuais comprovados por resolver. | 0 |
| A11 | 31 prompts completas verificadas. | 31 |
| A12 | 31 pedidos curtos verificados. | 31 |
| A13 | 62 verificações de cópia e conteúdo realizadas. | ≥ 62 |
| A14 | Área de transferência real validada. | — |
| A15 | Checklist completa validada. | — |
| A16 | Persistência real validada. | — |
| A17 | Exportação e importação JSON validadas. | — |
| A18 | Compatibilidade com progresso anterior validada. | — |
| A19 | Funcionamento offline confirmado. | — |
| A20 | Funcionamento através de file:// confirmado. | — |
| A21 | Ausência de erros JavaScript não tratados. | — |
| A22 | Ausência de deslocamento horizontal indevido. | — |
| A23 | Validação visual das resoluções concluída. | ≥ 11 |
| A24 | Acessibilidade avaliada e problemas corrigidos. | — |
| A25 | Relatórios atualizados. | — |
| A26 | Evidências organizadas. | — |
| A27 | Novo ZIP criado e verificado. | — |
| A28 | Integridade dos ficheiros originais preservada. | — |

