# Relatório consolidado — auditoria estática VBA

**Data:** 3 de dezembro de 2026
**Escopo:** módulos M1–M5, seus roteiros e planilhas de apoio indicados nos resultados estruturados.
**Natureza do trabalho:** diagnóstico estático; nenhuma edição ou correção foi aplicada.

## 1. Escopo e limites

A análise consolidada abrangeu os arquivos `.bas` dos módulos M1 a M5, os roteiros `mod1.js` a `mod5.js` citados nos resultados e as planilhas XLSX de exercício/gabarito mencionadas. A inspeção de planilhas permite comparar abas, cabeçalhos, fórmulas e valores observáveis por leitura estrutural; não comprova comportamento de objetos Excel em execução.

**Não houve Excel real, execução de macros, compilação do projeto VBA, teste de interface, teste de eventos nem validação em versões instaladas do Excel.** Portanto, a presença de sintaxe visualmente plausível não é certificação de compilação. Dependências externas aos arquivos fornecidos — como UserForms, controles, eventos já associados, botões/Shapes, proteção em runtime e conexões — permanecem não testáveis quando não aparecem nos artefatos examinados. Os riscos condicionais são apresentados como riscos, não como defeitos confirmados.

Os dados fornecidos registraram auditoria para todos os módulos M1–M5; **nenhum módulo consta como falho na entrada (`failures: []`)**. Isso não equivale a validação prática nem elimina os limites descritos.

## 2. Resumo executivo

Os cinco módulos têm blocos VBA visivelmente estruturados, sem erro sintático/estrutural confirmado que, pela leitura estática, impeça a compilação dos trechos ativos. Essa observação é limitada ao texto analisado e não certifica o projeto completo. Os pontos mais relevantes são: M2 apresenta divergência entre a validação de estoque ensinada e a do bloco comentado do `.bas`, e a função contra duplicidade não é chamada pelo fluxo de gravação; M3 soma Preço Unitário em vez de Total na rotina auxiliar de conferência; M4 tenta exibir a aba `Versões` para GERENTE embora ela não exista na planilha de exercício, com falha encoberta por tratamento amplo; M5 tem defeito confirmado na lógica estática de `ConferirAbas`, além de arquivos de apoio que já incluem versões futuras do curso. M1 depende da planilha ativa ao escrever e apresenta dois fluxos de importação potencialmente conflitantes.

Não foram identificados achados classificados como **critical** ou **high** nos resultados recebidos. Há achados de severidade **medium**, incluindo alguns com evidência estática forte; isso não autoriza generalizar que o sistema completo falha em execução. Vários itens low/informational são condicionais, instrucionais ou de robustez.

## 3. Método

1. Revisão estática linha a linha dos `.bas`, observando declarações, blocos, referências, tratamento de erro, operações de escrita e dependências.
2. Inventário de procedimentos e linhas reportadas por módulo.
3. Cruzamento das instruções nos roteiros com nomes de abas, campos, fórmulas, versões, fluxos de importação e conteúdo das planilhas de exercício/gabarito.
4. Classificação e preservação dos achados conforme severidade e confiança informadas; riscos condicionais não foram convertidos em defeitos confirmados.
5. Registro explícito de dependências e verificações que exigem Excel real.

## 4. Matriz geral de severidade

| Severidade | Quantidade | Síntese |
|---|---:|---|
| Critical | 0 | Nenhum achado nessa classe nos resultados. |
| High | 0 | Nenhum achado nessa classe nos resultados. |
| Medium | 13 | Pontos de lógica, integridade, contexto de planilha, instrução ou tratamento de erro que merecem prioridade de validação/revisão. A classificação não afirma que todo cenário condicionado ocorreu. |
| Low | 10 | Robustez, pré-condições, foco, documentação e riscos condicionais. |
| Informational | 2 | Limitações declaradas/documentação e dependência de montagem manual. |

*Contagem feita sobre os 25 achados detalhados fornecidos (4 em M1, 6 em M2, 4 em M3, 6 em M4 e 5 em M5). Não representa incidência em uso real.*

## 5. Achados detalhados por módulo

### M1 — `modPDV_Modulo1.bas`

**Arquivo:** `/home/ubuntu/pdv-site/downloads/modPDV_Modulo1.bas` — 69 linhas inspecionadas. O inventário lista oito procedimentos, incluindo `ConferirBotoes`. `Option Explicit` está na linha 13. Não foi identificado defeito sintático confirmado. O código se limita a mensagens, escrita em célula e leitura/listagem de Shapes.

**Procedimentos:** `MinhaPrimeiraMacro` (16–18), `EscreverMensagem` (21–24), `AbrirProdutos` (28–30), `AbrirVendas` (32–34), `AbrirRelatorios` (36–38), `AbrirUsuarios` (40–42), `AbrirConfiguracoes` (45–47) e `ConferirBotoes` (54–68).

**Checks:** estrutura/sintaxe visível pass; proteção/segurança pass; compatibilidade declarada pass apenas por uso de recursos convencionais. Tipos/estado, referências e tratamento de erro warning; idempotência/limites, fluxo de importação e objetos nas planilhas warning. O roteiro declara Windows/Excel 2019, com 2016 e 365 (mod1.js:18); não foi testado em versões reais.

| ID | Severidade / confiança | Evidência e impacto | Correção recomendada (não aplicada) |
|---|---|---|---|
| M1-F1 | Medium / alta — **EscreverMensagem depende da planilha ativa** | `Range("A1")` e `ActiveCell` sem qualificação, `/home/ubuntu/pdv-site/downloads/modPDV_Modulo1.bas:22-23`. Com outra aba ativa, pode gravar fora de PDV; o roteiro espera A1 (mod1.js:259-260, 274-275). | Qualificar a planilha pretendida, por exemplo `ThisWorkbook.Worksheets("PDV")`, e evitar `Select`/`ActiveCell`, ou documentar a dependência da aba ativa. |
| M1-F2 | Low / alta — **ConferirBotoes não valida os cinco botões ou a macro correta** | Percorre todos os Shapes e só avisa se a coleção estiver vazia; não valida nomes `btn*`, quantidade ou `OnAction` esperado, embora comentário nas linhas 50–52 sugira conferência; `/home/ubuntu/pdv-site/downloads/modPDV_Modulo1.bas:58-67`. | Ajustar comentário ou implementar validação de nomes, quantidade e ações; tratar ausência da aba. |
| M1-F3 | Medium / alta — **Importar o .bas conflita com a sequência que cria e preenche Module1** | Cabeçalho instrui importar (`.bas:6-11`), mas roteiro manda criar Module1 e inserir procedimentos (mod1.js:178-180, 191-194, 536-538, 593-596); download diz pronto para importar (mod1.js:784-787). O atributo `VB_Name` é `modModulo1` (`.bas:1`). Seguir os dois fluxos pode criar cópias públicas e ambiguidade; depende de o aluno combinar os caminhos. | Escolher e explicitar um fluxo único; alinhar nome do módulo e instruções. |
| M1-F4 | Low / alta — **ConferirBotoes falha se a aba PDV não existir** | Acesso direto `Worksheets("PDV")`, sem verificação/tratamento, `/home/ubuntu/pdv-site/downloads/modPDV_Modulo1.bas:58`. Os XLSX fornecidos têm PDV; falha é condicional a outro workbook/renomeação. | Validar existência em `ThisWorkbook` e exibir orientação se ausente. |

**Cruzamento com roteiro/planilhas:** mod1.js:393-394, 422-433 e atividade `m1.p1` (718-725) especificam cinco nomes internos e textos de botões; mod1.js:551-562 descreve associação manual. Ambas as planilhas têm abas `PDV` e `Como usar` (gabarito também `Gabarito`), mas os XLSX não contêm Shapes desenhados nem associações persistidas verificáveis. Há divergência entre a descrição de botões já desenhados (mod1.js:773) e a área observada que pede ao aluno desenhar Shapes.

### M2 — `modPDV_Modulo2.bas`

**Arquivo:** `/home/ubuntu/pdv-site/downloads/modPDV_Modulo2.bas` — 132 linhas. `Option Explicit`; os blocos ativos aparentam estruturalmente coerentes. Eventos do formulário em trechos comentados são instruções/modelos, não eventos executáveis importados. Procedimentos ativos: `AbrirCadastroProdutos` (18–20) e `CodigoJaExiste` (117–131).

**Checks:** estrutura/sintaxe visível pass; referências de planilha/controles pass conforme nomes esperados; segurança/perda de dados pass. Tipos/limites, tratamento de erro, duplicidade/estado e coerência dos campos warning. Compatibilidade e teste Excel not-testable. O formulário e seus controles não estão embutidos nos XLSX.

| ID | Severidade / confiança | Evidência e impacto | Correção recomendada (não aplicada) |
|---|---|---|---|
| M2-F1 | Medium / alta — **Código Salvar do .bas aceita estoque negativo/fracionário, ao contrário do roteiro** | O bloco comentado testa `IsNumeric` e converte com `CLng`, sem rejeitar negativos ou frações, `/home/ubuntu/pdv-site/downloads/modPDV_Modulo2.bas:72-85`; roteiro exige essas validações (mod2.js:658, 670, 750-752). Pode registrar estoque incorreto se copiado literalmente; é divergência do material, não falha sintática. | Alinhar validações de não negativo e inteiro ao roteiro/gabarito ou declarar expressamente a simplificação do exemplo. |
| M2-F2 | Medium / alta — **Função de verificação de código duplicado não é usada pelo fluxo de gravação** | `CodigoJaExiste` verifica códigos (bas:114-130), mas não é chamada pelo bloco `cmdSalvar_Click` (bas:46-91; código comentado). O botão pode inserir códigos repetidos. | Integrar a função após validar Código e antes de gravar; avisar e interromper em duplicidade. |
| M2-F3 | Medium / alta — **A contagem de controles diverge: material de apoio diz 12, a especificação soma 13** | `PDV_M2_planilha.xlsx`, aba Como usar!B8, e gabarito!B5 indicam 12; roteiro lista 5 Labels, 4 TextBox, 1 ComboBox e 3 CommandButtons = 13 (mod2.js:245-247, 271-273, 305-308). | Corrigir contagem e enumerar os 13 nomes, ou rever especificação se 12 for intencional. |
| M2-F4 | Low / média — **Trecho inicializa o foco no Initialize apesar de o roteiro orientar Activate** | `txtCodigo.SetFocus` em `UserForm_Initialize` comentado (bas:30-43); roteiro diferencia Initialize/Activate e indica foco em Activate (mod2.js:512-513, 557-559). Possível falha de foco em runtime, não testada. | Alinhar o exemplo ao roteiro e manter `Initialize` para limpeza/carga. |
| M2-F5 | Low / média — **Busca da próxima linha e verificação de duplicidade pressupõem códigos contíguos na coluna A** | `End(xlUp)` determina linha e busca com base em A (bas:78-79, 123-125); registros incompletos podem omitir checagem ou, se outras colunas tiverem conteúdo abaixo, permitir sobrescrita. Condicional à edição manual/inconsistência. | Considerar intervalo/tabela completa, validar coluna-chave e preservar dados existentes. |
| M2-F6 | Informational / alta — **Importar o .bas não cria os eventos do UserForm** | Só `AbrirCadastroProdutos` é procedimento ativo de módulo padrão (bas:18-20); eventos comentados precisam ser copiados ao formulário (bas:31-110). XLSX não contém UserForm/VBA. | Manter explícita a dependência de montagem manual do formulário, eventos e salvamento `.xlsm`. |

**Cruzamento com roteiro/planilhas:** Produtos!A1:F1 corresponde a Código, Descrição, Categoria, Preço, Estoque e Data do cadastro (mod2.js:11-17, 36-43, 670). Ambas as pastas têm a aba Produtos; início tem dois registros e gabarito cinco. Roteiro (mod2.js:557-559) descreve cinco categorias e foco via Activate; bloco comentado usa cinco `AddItem`, mas sugere foco no Initialize. Os `.xlsx` não permitem confirmar a existência do formulário/controles no projeto final.

### M3 — `modPDV_Modulo3.bas`

**Arquivo:** `/home/ubuntu/pdv-site/downloads/modPDV_Modulo3.bas` — 78 linhas. `Option Explicit`; três procedimentos: `AtualizarRelatorios` (24–39), `ConferirBase` (44–62) e `ConferirTotal` (66–77). Tratamento de tela é restaurado nos fluxos visíveis de sucesso/erro de AtualizarRelatorios. Não houve compilação.

**Checks:** estrutura visível, referências de abas, campos/fórmulas e segurança pass. Tipos, compatibilidade, tratamento local e limites warning. Objetos Excel nativos (PivotTables/gráficos/slicers/botões) e execução not-testable.

| ID | Severidade / confiança | Evidência e impacto | Correção recomendada (não aplicada) |
|---|---|---|---|
| M3-F1 | Medium / alta — **ConferirTotal soma Preço Unitário em vez de Total** | G é Preço Unitário e H é Total nos XLSX; código soma G e mensagem identifica G como total, `/home/ubuntu/pdv-site/downloads/modPDV_Modulo3.bas:74-75`. Nos dados examinados, resulta 128,80 em vez de 383,60; com V013, roteiro espera 418,60 (mod3.js:956, 1055-1082). | Somar H ou a coluna estruturada `tbVendas[Total]` e alinhar mensagem. |
| M3-F2 | Medium / alta — **Conferência da base presume registros contínuos e não conta registros reais** | `ultima` vem da última célula de A e `registros=ultima-1`, sem verificar lacunas/campos essenciais, `/home/ubuntu/pdv-site/downloads/modPDV_Modulo3.bas:49-57`. O roteiro alerta sobre linhas vazias (mod3.js:42-45). | Contar linhas da tabela e validar lacunas/campos-chave; se não houver tabela, contar registros válidos e sinalizar inconsistências. |
| M3-F3 | Low / alta — **Procedimentos de conferência não tratam referências ausentes ou inválidas** | `ConferirBase` e `ConferirTotal` acessam `Vendas` sem handler local (bas:44-62, 66-77). A aba existe nos XLSX atuais; erro é condicional. | Tratar ausência/estrutura inválida com mensagem orientativa. |
| M3-F4 | Low / média — **Sucesso pode ser anunciado antes de consultas assíncronas terminarem** | `RefreshAll`, `CalculateFull` e mensagem sucessiva (bas:28-32), sem espera. Não há conexão assíncrona demonstrada; risco condicionado à configuração do workbook. | Se houver consultas assíncronas, aguardar conclusão antes de recalcular/anunciar; documentar premissa caso contrário. |

**Cruzamento com roteiro/planilhas:** mod3.js:19-24 declara Excel 2019 em Windows. Ambas as planilhas têm `Vendas`, `Relatórios`, `Dashboard`, cabeçalhos A:J e fórmulas H2:H13. O arquivo de exercício não traz tabela preexistente; instruções pedem `tbVendas`; gabarito declara a tabela em A1:J13. O gabarito contém cálculos de Dashboard compatíveis com a coluna Total. A leitura estrutural não confirma funcionamento real de PivotTables, gráficos ou segmentações.

### M4 — `modPDV_Modulo4.bas`

**Arquivo:** `/home/ubuntu/pdv-site/downloads/modPDV_Modulo4.bas` — 188 linhas. Quatro procedimentos executáveis no módulo padrão: `MostrarLogin` (28–30), `PrepararAmbiente` (34–51), `AplicarAcesso` (56–85), `RegistrarAcesso` (88–102). `Workbook_Open`, eventos do UserForm e `cmdEntrar_Click` aparecem como modelos comentados, a serem inseridos em locais apropriados. `Option Explicit` na linha 17; sem erro sintático visível confirmado.

**Checks:** estrutura, campos/abas principais e log pass. Referências a abas, formulário/eventos, tratamento, proteção e estado warning; compatibilidade e execução not-testable. A senha em código claro é limitação explicitada no próprio módulo; não deve ser interpretada como mecanismo de segurança forte.

| ID | Severidade / confiança | Evidência e impacto | Correção recomendada (não aplicada) |
|---|---|---|---|
| M4-F1 | Medium / alta — **Perfil GERENTE referencia aba ausente na planilha de partida** | `AplicarAcesso` usa `Worksheets("Versões")` (bas:73), mas `PDV_M4_planilha.xlsx` não tem essa aba; ela existe somente no gabarito. `On Error Resume Next` pode ocultar falha e deixar gerente sem a aba esperada. | Incluir a aba no arquivo de exercício ou condicionar a regra; validar abas e informar ausência. |
| M4-F2 | Low / alta — **Nome interno do módulo diverge do nome instruído no curso** | `VB_Name = modSeguranca` (bas:1); roteiro instrui nome `modPDV` (mod4.js:710-713). Não há evidência de impedimento de compilação. | Padronizar nome ou instruir renomeação após importação. |
| M4-F3 | Medium / alta — **Erros de proteção e de abas são ocultados em toda a rotina** | `On Error Resume Next` cobre sequências de desproteção, visibilidade, ativação e reproteção (bas:35-50, 57-84); roteiro alerta erro 9 engolido (mod4.js:738-770). Pode resultar em estado parcial sem diagnóstico, sobretudo com senha/nome incorretos. | Restringir supressão a operações específicas, capturar erro e confirmar reproteção/estado final. |
| M4-F4 | Medium / alta — **Fechar o formulário pelo X não fecha nem bloqueia o arquivo** | Modelo `Workbook_Open` mostra o formulário (bas:108-113); fechamento do workbook ocorre no evento do botão Sair (bas:185-187). Fechar pelo X não aciona esse botão; comportamento não foi executado. | Tratar cancelamento/fechamento do formulário ou manter login ativo; validar o fluxo e não tratar abas ocultas como barreira de segurança. |
| M4-F5 | Low / alta — **Faixa de desbloqueio de Produtos sugerida excede as seis colunas existentes** | Roteiro sugere A2:H500 (mod4.js:202), mas Produtos tem A:F e gravação de referência usa A:F (mod4.js:273). | Alinhar faixa a A:F ou explicar campos adicionais. |
| M4-F6 | Informational / alta — **Login e senhas são controle de uso, não proteção contra acesso deliberado** | Senha de estrutura em texto claro (bas:13-15, 19, 25-26); abas de usuários guardam dados em planilha. O módulo adverte que login VBA não é segurança corporativa. | Restringir ao treinamento com dados fictícios; usar autenticação/autorização externa para dados reais. |

**Cruzamento com roteiro/planilhas:** M4 de exercício contém `Inicio`, `Dashboard`, `Produtos`, `Vendas`, `Relatórios`, `Usuários`, `LogAcessos`; gabarito acrescenta `Versões` e `Gabarito`. Cabeçalhos Usuários e LogAcessos são compatíveis com trechos de autenticação/log. O roteiro (mod4.js:523-524, 560-612) requer `frmLogin` e controles específicos, mas sua existência e associação não são verificáveis nos XLSX.

### M5 — `modPDV_Modulo5.bas`

**Arquivo:** `/home/ubuntu/pdv-site/downloads/modPDV_Modulo5.bas`. `Option Explicit`; procedimentos visivelmente delimitados. Inventário: `IrParaInicio` (18–20), `IrParaProdutos` (24–26), `AbrirFormularioProdutos` (29–31), `AbrirVendas` (33–35), `AbrirRelatorios` (37–39), `AbrirDashboard` (41–43), `AbrirVersoes` (45–47), `SairDoSistema` (49–54), `AtualizarSistema` (59–74), `ConferirAbas` (80–102) e `SalvarBackup` (108–127). Há dependência de `frmCadastroProdutos`, não fornecido como projeto.

**Checks:** declarações/sintaxe visível pass. Referências a abas, objetos de menu e formulário, tratamento/estado, segurança, limites e compatibilidade warning; dependência de UserForm e teste/execução not-testable. Não há associação persistida de botões confirmada nos XLSX.

| ID | Severidade / confiança | Evidência e impacto | Correção recomendada (não aplicada) |
|---|---|---|---|
| M5-F1 | Medium / alta — **ConferirAbas não detecta de modo confiável planilhas ausentes** | Teste direto `ThisWorkbook.Worksheets(CStr(aba)) Is Nothing` sob `On Error Resume Next`, sem referência objeto atribuída para testar, `/home/ubuntu/pdv-site/downloads/modPDV_Modulo5.bas:88-94`. A leitura estática aponta possibilidade de falso positivo e falha posterior na navegação; sem execução, não se afirma ocorrência prática observada. | Atribuir tentativa a variável `Worksheet`, zerá-la por iteração e testar `Nothing` com tratamento local de erro. |
| M5-F2 | Medium / alta — **Arquivos de apoio já trazem as versões 1.1 e 1.2 previstas para etapas futuras** | Roteiro trata 1.0, instrui registrar 1.1 e 1.2 em etapas posteriores; ambos XLSX já contêm 1.0, 1.1 e 1.2 (mod5.js:159-162, 975-978, 1181-1182; abas Versões, linhas 2–4). Pode induzir falsa impressão de etapas concluídas/duplicação. | Alinhar exercício e gabarito ao estado inicial ou explicar como atualizar/substituir registros. |
| M5-F3 | Low / alta — **Nome de backup gerado diverge da convenção do curso** | Código gera `PDV_yyyy-mm-dd_hh-nn.xlsm` e cria pasta com `MkDir` (bas:105-120); roteiro pede nome como `MeuPrimeiroPDV_v1.1_AAAA-MM-DD.xlsm` e registro (mod5.js:943-945, 975-978). Comentário sugere pasta preexistente. | Padronizar nome e corrigir instrução sobre criação automática da pasta. |
| M5-F4 | Low / alta — **Nome de cópia tem precisão de apenas um minuto** | Formato não inclui segundos e não há verificação explícita de destino existente (bas:113-120). Colisão se executar no mesmo minuto é risco, comportamento de SaveCopyAs não testado. | Incluir elemento único e verificar destino sem sobrescrever cópia anterior. |
| M5-F5 | Medium / média — **Mensagem de sucesso pode anteceder a conclusão de RefreshAll** | Atualização e recálculo/mensagem subsequentes (bas:62-68) sem espera explícita. Somente risco condicional se existirem conexões assíncronas; não demonstrado nos XLSX. | Aguardar atualização se houver conexões assíncronas; caso contrário, documentar a premissa. |

**Cruzamento com roteiro/planilhas:** as abas nomeadas no código estão presentes nos XLSX examinados. `Como usar` também existe, mas não está na lista de `ConferirAbas`. O roteiro (mod5.js:74-76) trata-a como apoio. Ambos os arquivos já têm entradas 1.0, 1.1 e 1.2 em Versões. Área reservada em Inicio não comprova Shapes, hyperlinks ou atribuições funcionais. A dependência de `frmCadastroProdutos` é atribuída ao encontro anterior (mod5.js:407-421), mas projeto final não foi fornecido.

## 6. Pendências de validação prática

Antes de considerar os fluxos validados, recomenda-se executar em cópia de segurança, num Excel compatível e com arquivos `.xlsm` montados conforme as instruções:

- Compilar o projeto VBA completo de cada módulo após inserir UserForms, controles, eventos e dependências anteriores; confirmar nomes internos e ausência de duplicação de macros.
- M1: testar `EscreverMensagem` com diferentes abas ativas; conferir Shapes esperados e `OnAction`; executar com e sem aba `PDV`.
- M2: cadastrar estoque negativo, fracionário, válido e código duplicado; testar foco ao abrir, nomes/eventos dos 13 controles e dados incompletos na coluna A.
- M3: comparar `ConferirTotal` com a coluna H e totais conhecidos; inserir lacunas na base; testar aba ausente e, se aplicável, atualização com conexões assíncronas.
- M4: montar `frmLogin`, testar ADMIN/GERENTE/OPERADOR, aba `Versões` ausente/presente, senha incorreta de estrutura, falhas de proteção e fechamento pelo X; verificar estado final e limitações de segurança.
- M5: remover/renomear abas para validar `ConferirAbas`; executar backup duas vezes no mesmo minuto e validar preservação; testar `RefreshAll` com e sem conexões assíncronas e confirmar dependências de menu/formulário.
- Verificar em Excel os objetos nativos (Shapes, botões, tabelas, PivotTables, gráficos, segmentações), fórmulas, associações de macros, proteção e diferenças de versão/região. Nenhum desses testes foi feito nesta auditoria.

## 7. Conclusão

O diagnóstico identifica inconsistências e riscos que devem ser triados antes de uma validação funcional, em especial M2-F1/M2-F2, M3-F1, M4-F1/M4-F3 e M5-F1. Os demais achados tratam de robustez, instruções ou cenários condicionais. Este relatório consolida evidências estáticas; **não registra correções aplicadas, não certifica compilação e não substitui teste em Excel real**.
