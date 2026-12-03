# Registro de implementação — Fase 1 (M1–M5)

Este registro descreve as alterações **aplicadas localmente** na branch de trabalho aos IDs abaixo e as verificações estáticas executadas. A primeira revisão do diff encontrou problemas didáticos no M4, corrigidos nesta etapa; a revisão também ampliou o M3 para apontar registros fora de `tbVendas`. “Aplicado localmente” não significa funcionalmente aceito: não houve compilação nem execução no Excel.

**Excel real:** nada foi compilado ou executado no Excel. Todos os 11 IDs permanecem pendentes de validação funcional no Excel para Windows. O ambiente Linux ARM64 não dispõe de Excel desktop; LibreOffice não é substituto para essa validação.

## M1

### M1-F1 — Alteração local aplicada; validação Excel pendente
- **Modificado:** `EscreverMensagem` passou a resolver explicitamente a aba `PDV` de `ThisWorkbook`, gravar em `A1` sem `Select`/`ActiveCell` e apresentar orientação caso a aba não exista. O tratamento de erro foi limitado à resolução do nome da aba.
- **Arquivo/local:** `/home/ubuntu/pdv-site/downloads/modPDV_Modulo1.bas:24-39`.
- **Verificação estática registrada:** verificados os alvos `Worksheets("PDV")` e `aba.Range("A1").Value`, ausência de `Range(...).Select`/`ActiveCell`, retorno de erro para `aba Nothing` e contagem consistente de `Sub`/`End Sub`.
- **Excel:** não executado; pendente.

### M1-F3 — Alteração local aplicada; validação Excel pendente
- **Modificado:** mantida a sequência didática de gravação/digitação como canônica. O cabeçalho e as instruções identificam o `.bas` como módulo completo opcional, não cumulativo. O teste canônico M1 importa o `.bas` uma vez sem substituir o caminho didático.
- **Arquivos/locais:** `/home/ubuntu/pdv-site/downloads/modPDV_Modulo1.bas:3-12`; `/home/ubuntu/pdv-site/data/mod1.js:238-242, 784-789`; `/home/ubuntu/pdv-site/testing/vba/phase0/MONTAGEM_EXCEL.md:3, 19`.
- **Verificação estática registrada:** importação do módulo JS em Node.js bem-sucedida; confirmados seis blocos e o aviso para não combinar fluxos; `git diff --check` passou; fluxo da Fase 0 conferido estaticamente.
- **Excel:** não executado; pendente.

## M2

### M2-F1 — Alteração local aplicada; validação Excel pendente
- **Modificado:** o trecho comentado `cmdSalvar_Click` recusa estoque vazio/não numérico; após validação, converte com `CDbl`, respeitando configuração regional; rejeita negativos e frações antes de `CLng`. Código completo, snippet e instruções de validação foram alinhados.
- **Arquivos/locais:** `downloads/modPDV_Modulo2.bas:45-110`; `data/mod2.js:670, 750-773, 826` (paths relativos conforme resultado fornecido).
- **Verificação estática registrada:** inspeção confirmou validações antes de `CLng(estoqueValor)` no `.bas` e nos exemplos do roteiro; `node --check` passou.
- **Excel:** não executado; pendente.

### M2-F2 — Alteração local aplicada; validação Excel pendente
- **Modificado:** a chamada `CodigoJaExiste` foi adicionada antes do cálculo da linha e das gravações. Em duplicidade, exibe aviso, foca `txtCodigo` e encerra o evento sem gravar; roteiro/checkpoint alinhados.
- **Arquivos/locais:** `downloads/modPDV_Modulo2.bas:93-100`; `data/mod2.js:670, 750-780, 826` (paths relativos conforme resultado fornecido).
- **Verificação estática registrada:** inspeção confirmou que o teste de duplicidade precede cálculo e escrita e que o roteiro está coerente; `node --check` passou.
- **Excel:** não executado; pendente.

### M2-F3 — Alteração local aplicada; validação Excel pendente
- **Modificado:** instruções da planilha de exercício e do gabarito corrigidas para indicar 13 controles e enumerar Names por tipo: cinco Labels, quatro TextBox, um ComboBox e três CommandButtons. Estilos das células editadas preservados. O roteiro já enumerava controles por grupo e não foi editado para este achado.
- **Arquivos/células:** `/home/ubuntu/pdv-site/downloads/PDV_M2_planilha.xlsx`, aba `Como usar`, `B8:B9`; `/home/ubuntu/pdv-site/downloads/PDV_M2_gabarito.xlsx`, aba `Gabarito`, `B5`.
- **Verificação estática registrada:** ambos os XLSX passaram no teste de integridade ZIP e foram reabertos via `openpyxl`; abas, dimensões e textos/células-alvo conferidos; estilos `B8=9` e `Gabarito!B5=14` mantidos.
- **Excel:** não executado; pendente.

## M3

### M3-F1 — Alteração local aplicada; validação Excel pendente
- **Modificado:** `ConferirTotal` soma agora a coluna Total em H, atualiza comentário e mensagem e trata explicitamente base vazia.
- **Arquivo/local:** `/home/ubuntu/pdv-site/downloads/modPDV_Modulo3.bas:141-158`.
- **Verificação estática registrada:** inspeção confirmou soma `H2:Húltima` e rótulo/mensagem `Total (H)`; `git diff --check` passou.
- **Excel:** não executado; pendente.

### M3-F2 — Alteração local aplicada; validação Excel pendente
- **Modificado:** `ConferirBase` valida os dez cabeçalhos e a posição de `tbVendas` quando existe, mas varre A:J até a última linha usada em qualquer coluna para não ignorar conteúdo digitado fora da tabela. Conta linhas com dados, identifica campos incompletos, grupos de linhas vazias entre registros e registros fora de `tbVendas`; antes da criação da tabela, valida os cabeçalhos e usa o mesmo intervalo A:J. Descrição do roteiro alinhada ao comportamento e ao estágio em que a tabela pode ainda não existir.
- **Arquivos/locais:** `/home/ubuntu/pdv-site/downloads/modPDV_Modulo3.bas:41-139`; `/home/ubuntu/pdv-site/data/mod3.js:1275-1278`.
- **Verificação estática registrada:** `node --check data/mod3.js` passou; inspeção confirmou ramificações de tabela/fallback, verificação de campos/lacunas e handlers VBA estruturalmente balanceados. Dois XLSX reabertos via `openpyxl`, ZIP íntegro e cabeçalhos Vendas A:J confirmados; nenhum XLSX foi alterado. Revisão posterior ampliou o intervalo auditado a A:J para incluir dados fora da tabela, e será verificada de novo abaixo.
- **Excel:** não executado; pendente.

## M4

### M4-F1 — Alteração local aplicada; validação Excel pendente
- **Modificado:** incluída na planilha de exercício a aba `Versões`, copiando cabeçalhos e estrutura estilizada da aba correspondente no gabarito; nenhum histórico de versões futuras foi inserido.
- **Arquivo/local:** `PDV_M4_planilha.xlsx`, nova aba `Versões`, `A1:E1` (`Versão`, `Data`, `Alteração`, `Responsável`, `Backup`); o resultado não forneceu caminho absoluto.
- **Verificação estática registrada:** integridade ZIP validada; XLSX reaberto com `openpyxl`; nome da aba, cabeçalhos, estrutura e estilos confirmados. Gabarito apenas inspecionado, não alterado.
- **Excel:** não executado; pendente.

### M4-F3 — Alteração local aplicada; validação Excel pendente
- **Modificado:** removido o tratamento amplo `On Error Resume Next` de `PrepararAmbiente` e `AplicarAcesso`; adicionada validação antecipada dos nomes de todas as abas requeridas, mensagem enumerando ausências, tratadores localizados e tentativa explícita de reaplicar proteção, com aviso quando recuperação exige proteção manual. Instruções e demonstrações do roteiro alinhadas ao módulo completo opcional e sem recomendar o tratamento silencioso antigo.
- **Arquivos/locais:** `/home/ubuntu/pdv-site/downloads/modPDV_Modulo4.bas:28–125` (inclui `AbaExiste`, `PrepararAmbiente`, `AplicarAcesso` e tratamento de falha/restauração); `/home/ubuntu/pdv-site/data/mod4.js`, bloco `b5`, passos 2 e 4, mensagens/dicas de recuperação e atividade `m4.p1`.
- **Verificação estática registrada:** busca confirmou ausência de `On Error Resume Next` nos arquivos VBA/roteiro; `node --check` passou; XLSX de exercício e gabarito reabertos e integridade ZIP validada. Proteção, visibilidade, comportamento de `Activate` e recuperação não foram executados no Excel.
- **Excel:** não executado; pendente.

## M5

### M5-F1 — Alteração local aplicada; validação Excel pendente
- **Modificado:** `ConferirAbas` atribui cada busca a uma variável `Worksheet` previamente definida como `Nothing`; `On Error Resume Next` fica restrito à consulta pelo nome e é imediatamente desativado. Nomes não encontrados são acumulados para exibição, sem falha silenciosa.
- **Arquivo/local:** `/home/ubuntu/pdv-site/downloads/modPDV_Modulo5.bas:80-103`.
- **Verificação estática registrada:** inspeção confirmou referência `Worksheet`, reset para `Nothing` por iteração, escopo localizado do tratamento e acumulação dos nomes faltantes.
- **Excel:** não executado; pendente.

### M5-F2 — Alteração local aplicada; validação Excel pendente
- **Modificado:** planilha de exercício mantém somente o registro 1.0 preenchido na aba `Versões`, preservando cabeçalhos, células e estilos; gabarito permanece com registros 1.0, 1.1 e 1.2. Roteiro esclarece que exercício começa em 1.0 e gabarito mostra estado final.
- **Arquivos/locais:** `/home/ubuntu/pdv-site/downloads/PDV_M5_planilha.xlsx`, aba `Versões`, `A3:E4` (conteúdo limpo; estilos preservados); `/home/ubuntu/pdv-site/data/mod5.js:75, 110, 161`. Gabarito inspecionado, sem alteração reportada.
- **Verificação estática registrada:** `node --check` passou. Ambos os XLSX passaram no teste de integridade ZIP, reabertura via `openpyxl` e verificação de estrutura/abas/células; confirmados registros 1.0 somente no exercício e 1.0–1.2 no gabarito; estilos das células limpas inspecionados e mantidos.
- **Excel:** não executado; pendente.

## Revisão complementar e testes pendentes

- **M4 roteiro:** os passos 2 e 4 agora exibem trechos VBA reais em `codigo`, copiados das rotinas correspondentes do `.bas`; a explicação do passo 2 enumera a função auxiliar `AbaExiste`. A frase quebrada foi corrigida. O diagnóstico de abas ausentes não manda mais remover `On Error Resume Next`; o procedimento está alinhado ao tratamento localizado atual.
- **M2 roteiro:** dica atualizada para `CLng(estoqueValor)`, que corresponde ao fluxo validado.
- **M3:** `ConferirBase` varre A:J mesmo com `tbVendas` presente e sinaliza registros fora da tabela, linhas incompletas (incluindo valores de erro) e grupos de linhas vazias internas. A leitura do código e os casos-base dos arquivos-fonte foram verificados estaticamente; sem Excel, os casos de ListObject vazio, linhas vazias, linhas externas e células com erro ainda precisam de teste funcional.

## Testes pendentes e bloqueios

- **Todos os IDs acima:** compilação VBA e execução de macros no Excel real permanecem pendentes por indisponibilidade do Excel desktop. Portanto, nenhum ID tem status de aprovação no Excel.
- **M4-F3 em particular:** validação funcional no Excel para Windows ainda é necessária para visibilidade de abas, proteção/desproteção da estrutura, comportamento de `Activate` e recuperação após falha, inclusive tentativa de reaplicar proteção ou necessidade de proteção manual.
- **Limite geral da evidência:** validações informadas são estáticas e/ou de integridade/estrutura XLSX via ferramentas fora do Excel; não comprovam comportamento funcional em Excel.
- **Unidades incompletas:** nenhuma foi reportada como falha; os resultados fornecidos indicam `failures: []`. Não há divergência de escopo/status a registrar além da distinção entre “implementado” segundo os agentes e Excel ainda não validado.

## Tabela de IDs cobertos

| Unidade | Finding ID | Status local | Validação no Excel |
|---|---|---|---|
| M1 | M1-F1 | Alteração aplicada; não homologada | Pendente — não executado |
| M1 | M1-F3 | Alteração aplicada; não homologada | Pendente — não executado |
| M2 | M2-F1 | Alteração aplicada; não homologada | Pendente — não executado |
| M2 | M2-F2 | Alteração aplicada; não homologada | Pendente — não executado |
| M2 | M2-F3 | Alteração aplicada; não homologada | Pendente — não executado |
| M3 | M3-F1 | Alteração aplicada; não homologada | Pendente — não executado |
| M3 | M3-F2 | Alteração aplicada; não homologada | Pendente — não executado |
| M4 | M4-F1 | Alteração aplicada; não homologada | Pendente — não executado |
| M4 | M4-F3 | Alteração aplicada; não homologada | Pendente — não executado |
| M5 | M5-F1 | Alteração aplicada; não homologada | Pendente — não executado |
| M5 | M5-F2 | Alteração aplicada; não homologada | Pendente — não executado |


## Continuidade — Fase 2

As alterações posteriores de robustez, usabilidade e documentação estão registradas em [`../phase2/IMPLEMENTACAO.md`](../phase2/IMPLEMENTACAO.md), junto ao inventário OOXML de M3/M5. O estado da Fase 1 não mudou: os 11 IDs seguem sem compilação ou execução no Excel.
