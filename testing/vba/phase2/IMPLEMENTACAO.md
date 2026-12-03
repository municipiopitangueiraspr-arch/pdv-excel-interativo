# Registro de implementação — Fase 2: robustez, usabilidade e documentação

**Data:** 3 de dezembro de 2026. **Branch de trabalho:** `vba-phase2`. **Escopo:** itens da Fase 2 do plano de ação, mais inventário OOXML limitado para M3/M5. As alterações locais preservam as mudanças da Fase 1.

## Resultado em uma frase

As correções e alinhamentos documentais foram aplicados, revisados estaticamente e publicados no GitHub Pages. **Nenhum módulo foi compilado nem executado no Excel**; os achados funcionais seguem sem homologação. O M5-F5 permanece pendente; M3-F4 foi classificado como não aplicável somente aos arquivos de apoio atuais, com evidência estática anexada.

## Itens da Fase 2

| ID | Estado local | Alteração / evidência | Teste funcional no Excel |
|---|---|---|---|
| M1-F2 | Aplicado | `ConferirBotoes` confere os cinco nomes de Shape e o `OnAction` correspondente; normaliza a ação atribuída e lista os Shapes no Immediate. | Pendente: botão ausente, nome divergente, ação vazia/incorreta e caso completo. |
| M1-F4 | Aplicado | Procura `PDV` em `ThisWorkbook`, trata aba ausente com instrução acionável e encerra antes de percorrer Shapes. | Pendente: aba presente, renomeada e ausente. |
| M2-F4 | Aplicado | `txtCodigo.SetFocus` foi movido do `UserForm_Initialize` para `UserForm_Activate`; roteiro mantém o foco no evento de ativação. | Pendente: abrir/reabrir o UserForm e conferir foco/categorias. |
| M2-F5 | Aplicado | A rotina calcula a última ocupação em A:F, reutiliza somente uma linha vazia e bloqueia linha com código vazio e conteúdo em B:F; a busca de duplicidade continua antes de escrever. `CodigoJaExiste` ignora células com erro em A para permitir que a varredura apresente a mensagem específica de correção. Roteiro contém o mesmo procedimento. | Pendente: lacuna, dados abaixo, célula com erro, duplicidade e ausência de sobrescrita. |
| M2-F6 | Aplicado | `.bas`, roteiro e `Como usar` esclarecem que a importação cria apenas o módulo padrão; o aluno cria `frmCadastroProdutos`, os 13 controles e cola os eventos no código do UserForm. Instrução `.xlsm` incluída. | Pendente: montagem limpa e compilação. |
| M3-F3 | Aplicado | `ValidarAbaVendas` verifica a existência da aba e cabeçalhos antes de `ConferirBase`/`ConferirTotal`, com mensagens e correções indicadas. | Pendente: aba/cabeçalhos presentes, renomeados e ausentes. |
| M3-F4 | Não aplicável ao pacote atual | O inventário OOXML dos dois XLSX M3 não encontrou `connections.xml`, QueryTables, external links ou referências correspondentes. A premissa e o limite para conexões futuras foram documentados no código e no roteiro. Evidência: [`OOXML_INVENTARIO.md`](OOXML_INVENTARIO.md). | Não houve execução no Excel. Se uma conexão assíncrona for adicionada, reabrir o achado, adaptar a espera e testar antes de afirmar conclusão. |
| M4-F2 | Aplicado | Nome interno documentado como `modSeguranca`, coerente com `Attribute VB_Name`; o nome do arquivo distribuído continua `modPDV_Modulo4.bas`. Instruções evitam importar e colar cópias duplicadas. | Pendente: importação em projeto limpo e conferência no Project Explorer. |
| M4-F4 | Aplicado | Evento `UserForm_QueryClose` cancela o fechamento isolado do formulário pelo X e fecha a pasta com `SaveChanges:=False`; botão Sair mantém o fechamento sem salvar. `AplicarAcesso` retorna Boolean: o login só registra `SUCESSO` e descarrega o formulário após retorno verdadeiro; em falha, limpa as globais e mantém o formulário aberto. O roteiro alerta para usar cópia descartável. | Pendente: X, botão Sair, login inválido, login válido, retorno falso/erro de proteção e ausência de loop/perda inesperada. |
| M4-F5 | Aplicado | Roteiro e atividade usam `Produtos!A2:F500`, correspondente aos campos atuais. | Pendente: edição permitida na faixa e célula fora dela protegida. |
| M4-F6 | Aplicado | Aviso de demonstração/credenciais fictícias aparece antes da atividade no curso, no `.bas` e destacado em `Como usar` da planilha de exercício e do gabarito. | Revisão documental local feita; não representa reforço de segurança nem teste funcional. |
| M5-F3 | Aplicado | `SalvarBackup` cria a pasta `Backup` quando ausente; nome documentado segue `PDV_yyyy-mm-dd_hh-nn-ss.xlsm`; roteiro e `Como usar` orientam registrar o caminho retornado. | Pendente: pasta existente/ausente, cópia íntegra e registro na aba Versões. |
| M5-F4 | Aplicado | Antes de `SaveCopyAs`, o código procura destino livre; colisões recebem `_001`, `_002` etc., sem substituir cópia existente. A checagem inclui arquivos normais, somente leitura, ocultos e de sistema. | Pendente: duas execuções no mesmo segundo e arquivos de destino existentes. |

## Achado fora do lote desta fase

**M5-F5 — pendente de validação funcional.** O inventário estático dos XLSX M5 também não encontrou conexões/consultas assíncronas nos arquivos fornecidos. Isso não substitui um teste Excel nem comprova o comportamento de conexões adicionadas pelo usuário; portanto, não marco o achado como aprovado ou não aplicável em geral. Consulte [`OOXML_INVENTARIO.md`](OOXML_INVENTARIO.md).

## Relação com a Fase 1 e cobertura dos 25 IDs

A Fase 1 permanece registrada em [`../phase1/IMPLEMENTACAO.md`](../phase1/IMPLEMENTACAO.md): 11 alterações locais aplicadas, todas sem compilação ou execução no Excel. Somadas a estas 13 ações da Fase 2, os 25 IDs do plano têm estado explícito: alterações aplicadas, M3-F4 não aplicável ao pacote atual, e M5-F5 pendente. Isso **não** equivale a Gate 3 nem a aprovação funcional; o M5-F5 precisa de fechamento e os testes Excel continuam pendentes.

## Verificações locais

- `node --check` e importação dinâmica dos cinco módulos JavaScript: aprovados localmente. O snippet multilinha de `cmdSalvar_Click` no M2 foi comparado em runtime com o bloco correspondente comentado no `.bas` e corresponde exatamente.
- Dez de dez XLSX passaram na verificação de integridade ZIP e foram reabertos com `openpyxl`; conteúdo e estilo das células alteradas foram conferidos. `openpyxl` não equivale ao Excel.
- Verificação estática dos módulos `.bas`: limites de `Sub`/`End Sub` e `Function`/`End Function` balanceados, nomes de rotinas sem duplicação e caminhos de download locais existentes. Isso não compila VBA.
- A revisão final encontrou duas cópias redundantes da função `NomeAcaoMacro` no M1; elas foram removidas e a unicidade foi verificada antes da publicação.
- `git diff --check`: aprovado localmente; diffs de código, roteiro, planilhas e documentação revisados.
- **Excel desktop:** indisponível neste ambiente Linux ARM64. Nenhum `.bas` foi compilado; nenhuma macro, UserForm, evento, proteção ou atualização foi executada no Excel. LibreOffice não foi tratado como substituto.

## Publicação e gates

A usuária solicitou a publicação no GitHub Pages antes de existir validação Excel. A publicação foi concluída e os arquivos escolhidos para o smoke test público foram conferidos. Isso disponibiliza material **em revisão estática**, não certifica funcionamento.

- PR [#1](https://github.com/municipiopitangueiraspr-arch/pdv-excel-interativo/pull/1) mesclado em 3 de dezembro de 2026.
- Merge commit em `main` e `gh-pages`: `1e2c7fc0edaa3d4fb0ae0f64b85cdc08af916541`.
- Workflow [Publicar no GitHub Pages](https://github.com/municipiopitangueiraspr-arch/pdv-excel-interativo/actions/runs/47151654458): sucesso para o SHA do merge.
- Workflow [pages-build-deployment](https://github.com/municipiopitangueiraspr-arch/pdv-excel-interativo/actions/runs/47151679541): sucesso; API do Pages reportou estado `built`.
- URL pública: <https://municipiopitangueiraspr-arch.github.io/pdv-excel-interativo/>.
- Smoke test HTTP: página inicial, `data/mod4.js`, `downloads/modPDV_Modulo4.bas` e `downloads/PDV_M5_planilha.xlsx` responderam HTTP 200. Os bytes remotos do `.bas` M4 e do XLSX M5 tiveram SHA-256 idêntico aos arquivos do commit local.
- O workflow registrou um aviso de manutenção sobre a migração de runtime Node.js 20 para 24 em `actions/upload-artifact@v4`; a execução terminou com sucesso e o aviso não bloqueou o deploy.

Gate 2 não está concluído enquanto M5-F5 continuar pendente. Gate 3 e a homologação Excel permanecem pendentes. A etapa de deploy e o smoke test HTTP foram verificados; o Gate 4 formal também não é declarado concluído porque os materiais ainda não foram comparados a arquivos funcionalmente testados no Excel.
