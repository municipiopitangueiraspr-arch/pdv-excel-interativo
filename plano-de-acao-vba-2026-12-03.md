# Plano de ação executável — achados da auditoria estática VBA

**Data:** 3 de dezembro de 2026
**Escopo:** os 25 achados do relatório `auditoria-estatica-vba-2026-12-03.md`: 13 médios, 10 baixos e 2 informativos.
**Status de execução (3 de dezembro de 2026):** Fases 1 e 2 têm alterações aplicadas localmente; validação funcional no Excel continua pendente. Ver `testing/vba/phase1/IMPLEMENTACAO.md` e `testing/vba/phase2/IMPLEMENTACAO.md`.
**Responsável sugerido:** mantenedora do curso/projeto. As ações que exigem alteração ou teste em VBA devem ser feitas por alguém com Excel desktop.

## Resultado esperado

Ao concluir este plano, cada achado terá uma decisão registrada, a alteração correspondente terá sido revisada e, quando depender de execução, terá um resultado de teste anotado. Só publicar arquivos novos depois de completar os critérios de aceite das fases 1–3 e aprovar as pendências da fase 4. Não usar os `.xlsx` de exercício como ambiente de macro: integrar e testar em cópias `.xlsm` separadas.

## Pré-requisitos e regras de execução

- [ ] Criar cópia versionada do repositório e dos arquivos de apoio atuais; manter os originais intactos para comparação.
- [ ] Obter um Windows com Excel desktop e criar uma cópia `.xlsm` de teste por fluxo/módulo, com os UserForms, controles, eventos e dependências anteriores montados. O ambiente atual é Linux sem Excel; portanto, esta etapa ainda bloqueia validação funcional.
- [ ] Usar somente dados fictícios. O login, senhas e ocultação de abas do M4 são demonstração didática, não controle de segurança para dados reais.
- [ ] Registrar para cada item: data, arquivo/commit alterado, executor, resultado (`passou`, `falhou`, `bloqueado`), evidência e defeitos reabertos.
- [ ] Em todos os projetos completos, executar **Depurar > Compilar VBAProject** antes dos testes funcionais. Compilar o `.bas` isolado não verifica UserForms/eventos que não estejam integrados.
- [ ] Não marcar um risco condicionado como defeito observado antes do teste que o reproduza. Se a condição não existir (por exemplo, nenhuma consulta assíncrona), documentar a premissa e fechar como “não aplicável”, com evidência.

## Ordem recomendada e gates

### Fase 0 — Preparar a fonte de verdade e os ambientes

1. Congelar os artefatos atuais e definir que a revisão será feita em branch/cópia de trabalho, sem sobrescrever os downloads públicos.
2. Definir um caminho único de montagem/importação por módulo: o que é importado como `.bas`, o que deve ser colado em módulo de planilha/UserForm/`ThisWorkbook`, e qual `.xlsm` final serve como exemplo/gabarito.
3. Montar primeiro os arquivos de teste M1–M5 em Excel. Manter planilhas de exercício e gabaritos separados.
4. Criar uma tabela de acompanhamento usando os IDs abaixo. **Gate 0:** nenhum código é publicado antes de haver cópia de segurança, fluxo de montagem documentado e ambiente de Excel confirmado.

### Fase 1 — Corrigir conteúdo/dados e lógica que pode dar resultado errado

Tratar primeiro M2-F1/F2/F3, M3-F1/F2, M4-F1/F3 e M5-F1/F2; depois M1-F1/F3. Fazer as correções de código e de material como um conjunto coerente, não em arquivos isolados.

**Gate 1:** blocos de código ensinados e `.bas` alinhados; planilhas de exercício/gabarito têm abas, campos e estado inicial consistentes; os casos de teste manuais abaixo têm resultados esperados escritos antes de executar.

### Fase 2 — Robustez, usabilidade e documentação

Resolver os achados low e informativos restantes, incluindo o comportamento de ausência de abas, foco, backup, fluxo de importação, limites declarados e avisos de segurança.

**Gate 2:** todos os 25 IDs estão marcados como resolvidos, não aplicáveis com justificativa, ou pendentes explicitamente aceitos; nenhuma divergência de documentação conhecida está escondida.

**Estado desta execução:** as alterações locais da Fase 1 e os 13 itens da Fase 2 estão registradas; M3-F4 é não aplicável apenas aos XLSX fornecidos, com evidência OOXML. M5-F5 permanece pendente. Gate 2 não é declarado concluído enquanto essa pendência não for resolvida/aceita.

**Decisão de publicação deste atendimento:** a mantenedora solicitou explicitamente a publicação antes da compilação/testes Excel. A publicação será identificada como material em revisão estática; essa decisão não altera o estado dos gates nem transforma evidência estática em teste funcional.

### Fase 3 — Compilar e executar no Excel

Para cada `.xlsm` final, compilar o projeto inteiro; executar os testes listados para o módulo; testar também um fluxo normal de aluno e ao menos um cenário de erro. Repetir nas versões de Excel que o curso declarar suportadas (2016/2019/365, se mantidas na documentação).

**Gate 3:** nenhum erro de compilação; resultados observados coincidem com os critérios de aceite; falhas e diferenças de versão foram resolvidas ou documentadas antes de liberar downloads.

### Fase 4 — Publicação e verificação

Atualizar versões finais de `.bas`, `.xlsx`, `.xlsm` (se oferecido), instruções de importação e gabarito; revisar nomes e links; publicar; abrir os downloads publicados e repetir um smoke test usando os arquivos efetivamente baixados. Guardar a evidência e o commit de publicação.

**Gate 4:** arquivos baixados correspondem aos testados, catálogo/links estão corretos e relatório de fechamento indica os IDs resolvidos, não aplicáveis e pendentes.

## Backlog acionável por achado

### M1 — `downloads/modPDV_Modulo1.bas` e `data/mod1.js`

| Estado | ID / prioridade | Ação concreta | Critério de aceite e verificação |
|---|---|---|---|
| [ ] | **M1-F1 — Média / P1** | Alterar `EscreverMensagem` para gravar explicitamente em `ThisWorkbook.Worksheets("PDV").Range("A1")`; remover `Select`/`ActiveCell`. Se o objetivo pedagógico for ensinar a aba ativa, em vez disso deixar explícito no roteiro e acrescentar aviso antes da gravação. Recomendação: fixar `PDV`, pois é o resultado esperado no curso. | Em Excel, deixar ativa outra aba e executar a macro: só `PDV!A1` muda. Testar com a aba PDV ausente/renomeada: mensagem clara, sem escrever em outra aba nem encerrar com erro não tratado. |
| [ ] | **M1-F2 — Baixa / P2** | Completar `ConferirBotoes`: conferir os cinco nomes internos `btnProdutos`, `btnVendas`, `btnRelatorios`, `btnUsuarios`, `btnConfiguracoes` e associar cada um à macro esperada; informar ausências, duplicações e `OnAction` divergente. Atualizar comentário para corresponder ao comportamento real. | Testar com cinco Shapes corretos, um botão ausente, nome errado, duplicado e ação incorreta. O resultado deve identificar exatamente o item faltante/divergente; coleção vazia não pode ser o único erro detectado. |
| [ ] | **M1-F3 — Média / P1** | **Escolha recomendada:** preservar a prática de digitação manual do curso como caminho principal. Atualizar cabeçalho/descrição do download para dizer que o `.bas` é referência/código completo opcional e que não deve ser importado se o aluno estiver criando/preenchendo `Module1`; ou, se escolher importação, reescrever todos os passos para um único fluxo. Alinhar nome do módulo ao fluxo escolhido. Não orientar a executar importação e colagem integral simultaneamente. | Fazer uma montagem limpa seguindo apenas o fluxo escolhido. Deve haver uma cópia de cada macro pública, sem nomes duplicados/ambiguidade; o aluno deve conseguir localizar o módulo conforme o roteiro. Conferir texto do arquivo `.bas`, roteiro e descrição do download juntos. |
| [ ] | **M1-F4 — Baixa / P2** | Qualificar a busca como `ThisWorkbook.Worksheets("PDV")` e tratar explicitamente a ausência da aba antes de percorrer Shapes. | Renomear/remover `PDV` na cópia de teste e executar `ConferirBotoes`: deve informar como corrigir, sem erro não tratado. Com aba correta, seguir para a validação de M1-F2. |

### M2 — `downloads/modPDV_Modulo2.bas`, `data/mod2.js`, `downloads/PDV_M2_planilha.xlsx` e `downloads/PDV_M2_gabarito.xlsx`

| Estado | ID / prioridade | Ação concreta | Critério de aceite e verificação |
|---|---|---|---|
| [ ] | **M2-F1 — Média / P1** | Atualizar o exemplo `cmdSalvar_Click` do `.bas` e o trecho correspondente no roteiro para validar campo vazio, numérico, não negativo e inteiro antes de `CLng`; alinhar mensagens e ordem das validações. Evitar conversão antes da validação. | Executar: vazio, texto, `-1`, `1,5`/`1.5` conforme configuração regional, `0` e inteiro positivo. Inválidos são recusados sem alterar a planilha; zero e inteiros positivos válidos são gravados corretamente. Testar a configuração regional que o curso declara. |
| [ ] | **M2-F2 — Média / P1** | Integrar `CodigoJaExiste` ao fluxo de `cmdSalvar_Click`, depois de validar o código e antes da primeira escrita. Em duplicidade, avisar, focar `txtCodigo` e sair do evento sem gravação. Atualizar comentário/instrução do `.bas`. | Testar um código novo e um código já cadastrado (incluindo diferença de maiúsculas/minúsculas se a função continuar case-insensitive). O novo cria exatamente uma linha; o duplicado não altera a planilha e exibe aviso claro. |
| [ ] | **M2-F3 — Média / P1** | Corrigir as duas planilhas de apoio: trocar a menção “12 controles” para 13 e listar os 13 Names conforme o roteiro (5 Labels, 4 TextBox, 1 ComboBox, 3 CommandButtons), ou revisar conjuntamente a especificação se houver decisão de manter 12. | Comparar a lista do roteiro, `Como usar` e `Gabarito`: mesma contagem, mesmos nomes e mesmos tipos. Abrir os arquivos finais no Excel e conferir que a lista é legível. |
| [ ] | **M2-F4 — Baixa / P2** | Alinhar o exemplo do formulário: deixar `UserForm_Initialize` para limpar/carregar dados e mover `txtCodigo.SetFocus` para `UserForm_Activate`, conforme ensina o roteiro. | Com UserForm montado, abrir o formulário duas vezes; o foco inicial fica em `txtCodigo` sem erro de foco e as categorias não aparecem duplicadas. Confirmar compilações dos eventos. |
| [ ] | **M2-F5 — Baixa / P2** | Tornar o cálculo da próxima linha robusto a registros incompletos: verificar a faixa/tabela inteira A:F (ou criar uma tabela estruturada se isso for compatível com a aula), localizar uma linha sem sobrescrever dados e sinalizar registros com código vazio. Manter a busca de duplicidade na coluna-chave. | Introduzir linha vazia em A com dados em B:F, dados abaixo de lacuna e célula ocupada além do último código. Nenhum valor existente é sobrescrito; código repetido é detectado; cadastro incompleto apresenta orientação. |
| [ ] | **M2-F6 — Informativa / P3** | Deixar explícito no roteiro/descrição que importar o módulo padrão não cria `frmCadastroProdutos` nem seus controles/eventos; dizer onde colar cada evento e lembrar de salvar a cópia habilitada para macro como `.xlsm`. | Um aluno que siga os passos consegue distinguir módulo padrão de módulo do UserForm. Confirmar em uma montagem limpa que o arquivo final abre e que os eventos estão no objeto correto. |

### M3 — `downloads/modPDV_Modulo3.bas`, `data/mod3.js` e planilhas M3

| Estado | ID / prioridade | Ação concreta | Critério de aceite e verificação |
|---|---|---|---|
| [ ] | **M3-F1 — Média / P1** | Alterar `ConferirTotal` para somar a coluna H (`Total`) ou `tbVendas[Total]`, e corrigir comentário/mensagem que hoje aponta para G. | Com dados iniciais, conferir total de **383,60**; após adicionar V013 conforme roteiro, conferir **418,60**. Conferir moeda e fórmula/cabeçalhos no Excel; resultado não deve ser a soma de preços unitários. |
| [ ] | **M3-F2 — Média / P1** | Revisar `ConferirBase`: contar linhas de dados da tabela `tbVendas` quando disponível e validar campos-chave vazios; se a atividade ainda não tiver ListObject, contar registros válidos e emitir alerta para lacunas. Atualizar a explicação do método no curso. | Testar base normal, tabela vazia, uma linha parcialmente preenchida e lacuna interna com registros abaixo. Contagem deve refletir registros válidos e apontar inconsistências, não apenas `última linha - 1`. |
| [ ] | **M3-F3 — Baixa / P2** | Verificar em `ThisWorkbook` a presença de `Vendas` e campos requeridos antes de usar `ConferirBase`/`ConferirTotal`; apresentar instrução de recuperação em vez de erro VBA genérico. | Executar com `Vendas` presente, renomeada e ausente; resultado normal no primeiro caso e mensagem acionável nos demais, sem gravação/alteração inesperada. |
| [ ] | **M3-F4 — Baixa / P2** | Inventariar conexões/consultas na pasta de trabalho. Se não houver atualização assíncrona, registrar essa premissa no material. Se houver, aguardar o término com mecanismo compatível com a versão/consulta antes do recálculo e da mensagem de sucesso. | Testar com conexão configurada para atualizar em segundo plano (se aplicável): a mensagem só aparece após dados e relatórios estarem atualizados. Registrar se o cenário foi “não aplicável” e anexar evidência de ausência de consultas assíncronas. |

### M4 — `downloads/modPDV_Modulo4.bas`, `data/mod4.js` e planilhas M4

| Estado | ID / prioridade | Ação concreta | Critério de aceite e verificação |
|---|---|---|---|
| [ ] | **M4-F1 — Média / P1** | Incluir a aba `Versões` no arquivo de exercício com estrutura compatível com o gabarito, ou rever a regra do perfil GERENTE para não referenciá-la até ser criada. Recomendação: incluir a aba no exercício, pois o código e o gabarito já a utilizam. | Abrir arquivo de exercício; conferir a aba e cabeçalhos. Testar perfil GERENTE e confirmar que `Versões` fica visível; testar ausência deliberada da aba e receber aviso claro em vez de sucesso silencioso. |
| [ ] | **M4-F2 — Baixa / P2** | Padronizar o nome interno do módulo com o roteiro. Recomendação: manter o nome descritivo `modSeguranca` do `.bas` e corrigir o roteiro, para evitar nome genérico `modPDV` e possível colisão com outros módulos. | Importar numa cópia limpa e conferir Project Explorer e documentação; não deve haver instruções com dois nomes distintos. |
| [ ] | **M4-F3 — Média / P1** | Substituir `On Error Resume Next` abrangente em `PrepararAmbiente`/`AplicarAcesso` por tratamento localizado. Validar abas antes de alterar estado; capturar erro; garantir tentativa de reproteção em saída normal e erro; apresentar resultado final (concluído ou falha parcial). | Testar senha correta/incorreta, nome de aba incorreto e falha de proteção. A rotina nunca informa sucesso se a proteção/visibilidade não foi aplicada; em erro, apresenta causa e deixa estado final conhecido/reprotegido ou instrução segura de recuperação. |
| [ ] | **M4-F4 — Média / P1** | Definir e implementar o comportamento ao fechar `frmLogin` pelo X/cancelamento. Recomendação: um único caminho seguro de cancelamento que não deixe a pasta aberta fora do fluxo autenticado; colocar o código no evento correto do formulário/`ThisWorkbook`, não no módulo padrão. | Testar abertura, X, botão Sair, cancelamento e credencial inválida. Após qualquer cancelamento, não se pode navegar pelo workbook sem passar pelo fluxo previsto; confirmar que não há loop de abertura do login nem perda inadvertida de alterações. |
| [ ] | **M4-F5 — Baixa / P2** | Alterar a instrução de desbloqueio da aba Produtos de A2:H500 para A2:F500, ou documentar e criar campos G:H antes de pedir essa faixa. Recomendação: ajustar para A:F, correspondendo ao layout atual. | Comparar faixa desbloqueada com cabeçalhos/campos realmente usados; testar uma edição permitida e uma célula fora da faixa protegida. |
| [ ] | **M4-F6 — Informativa / P3** | Manter aviso visível no curso e no arquivo: login VBA, senha embutida e abas ocultas servem apenas para demonstração com dados fictícios, não para proteger dados reais. Não distribuir senha real/segredo no `.bas`. | Revisão editorial confirma o aviso antes da atividade e nos materiais baixáveis; testar que exemplos usam apenas usuários/senhas fictícios. Fechar como ação documental, sem alegar reforço de segurança. |

### M5 — `downloads/modPDV_Modulo5.bas`, `data/mod5.js` e planilhas M5

| Estado | ID / prioridade | Ação concreta | Critério de aceite e verificação |
|---|---|---|---|
| [ ] | **M5-F1 — Média / P1** | Refatorar `ConferirAbas`: para cada nome, inicializar uma variável `Worksheet` como `Nothing`, tentar atribuí-la dentro de tratamento de erro restrito, limpar/restaurar `Err` e testar `ws Is Nothing`. Acumular e listar todas as abas ausentes. | Em Excel, testar workbook completo, falta de uma aba, falta de várias e nome com acento (`Relatórios`, `Versões`). A macro deve reportar cada ausente e não pode dizer que está tudo certo quando uma aba não existe. Compilar após a alteração. |
| [ ] | **M5-F2 — Média / P1** | Separar estado inicial do material de exercício do estado final: deixar somente a versão 1.0 na planilha do aluno e manter 1.1/1.2 no gabarito final, ou explicar precisamente como substituir as linhas. Recomendação: exercício começa em 1.0; gabarito demonstra o resultado até 1.2. | Inspecionar as duas abas `Versões`: exercício não antecipa etapas futuras; gabarito contém o estado final descrito. Repetir o passo a passo e confirmar que não há duplicação nem falsa conclusão. |
| [ ] | **M5-F3 — Baixa / P2** | Padronizar código e curso para o mesmo nome de backup. Recomendação: manter nome gerado `PDV_yyyy-mm-dd_hh-nn-ss.xlsm`, atualizar o exemplo do roteiro para esse formato e corrigir o comentário: a rotina cria a pasta `Backup` automaticamente quando ausente. Registrar o nome efetivamente criado na aba `Versões`. | Executar backup com pasta existente e ausente; nome mostrado/registrado corresponde ao arquivo criado; pasta não precisa ser criada manualmente quando o código já a cria. |
| [ ] | **M5-F4 — Baixa / P2** | Acrescentar segundos (ou outro sufixo único) ao nome e verificar se o destino já existe antes de salvar. Se existir, gerar novo sufixo ou cancelar com mensagem; não substituir silenciosamente uma cópia. | Executar duas vezes dentro do mesmo minuto e conferir dois arquivos distintos, íntegros e abertos/legíveis; repetir com arquivo de destino já existente. |
| [ ] | **M5-F5 — Média / P1 para triagem; condicional para correção** | Inventariar conexões/consultas. Se não existirem consultas assíncronas, registrar “não aplicável” e documentar premissa. Se existirem, aguardar conclusão antes de `CalculateFull` e da mensagem; usar rotina compatível com as conexões e a versão de Excel alvo. | Testar atualização real com conexão assíncrona e confirmar que os dados terminam antes do aviso; confirmar recálculo posterior. Sem conexões assíncronas, arquivar evidência da configuração e fechar justificadamente. |

## Matriz de rastreabilidade e fechamento

Atualizar esta matriz durante a execução; usar o mesmo ID no commit, caso de teste e evidência. Um ID só fecha com critério de aceite cumprido, ou com decisão “não aplicável” fundamentada.

| Grupo | IDs cobertos | Fechamento exigido |
|---|---|---|
| Médios (13) | M1-F1, M1-F3; M2-F1, M2-F2, M2-F3; M3-F1, M3-F2; M4-F1, M4-F3, M4-F4; M5-F1, M5-F2, M5-F5 | Correção/revisão concluída; critério executado no Excel quando aplicável; evidência anotada. Para M5-F5, registrar conexão assíncrona presente ou não aplicável. |
| Baixos (10) | M1-F2, M1-F4; M2-F4, M2-F5; M3-F3, M3-F4; M4-F2, M4-F5; M5-F3, M5-F4 | Correção e teste ou justificativa de condição não aplicável; instruções alinhadas. |
| Informativos (2) | M2-F6, M4-F6 | Aviso/instrução publicado e confirmado no arquivo de exercício e no roteiro. |

## Modelo de registro por item

Copiar para cada ID no acompanhamento da execução:

```text
ID:
Executor / data:
Arquivos alterados:
Commit ou versão:
Pré-condições atendidas:
Teste executado (passos e valores):
Resultado esperado:
Resultado observado:
Evidência (captura/log/arquivo):
Status: passou | falhou | bloqueado | não aplicável (justificativa)
Pendências/reabertura:
```

## Critério final de liberação

Liberar os novos materiais somente quando: (1) os 25 IDs tiverem status e evidência; (2) os projetos `.xlsm` completos compilarem no Excel; (3) os testes dos módulos M1–M5 passarem ou tiverem desvios explicitamente aceitos; (4) roteiros, `.bas`, planilhas e gabaritos refletirem o mesmo fluxo; e (5) os downloads publicados tiverem sido reabertos e conferidos. Até lá, classificar o material como “em validação”, não como testado no Excel.
