# Fluxo de montagem dos arquivos de teste VBA no Excel

Este documento define o **caminho canônico para os arquivos de teste da auditoria**. Ele evita duplicar procedimentos ao importar `.bas` e também digitá-los no mesmo módulo. O teste de M1 pode importar seu `.bas` uma vez; isso é um fluxo separado e não altera o caminho didático do aluno, que continua sendo gravar/digitar as macros no roteiro.

## Regras gerais

1. Usar uma cópia da planilha de exercício (`*_exercicio_ORIGINAL.xlsx`) criada pelo script. Abrir no Excel e salvar como uma nova cópia `.xlsm`; preservar a extensão e o original `.xlsx`.
2. Para as rotinas que estão ativas no módulo padrão, o fluxo de teste é **importar o `.bas` correspondente uma única vez** (`VBE > Arquivo > Importar arquivo...`). Não reescrever nem colar novamente essas mesmas rotinas no mesmo projeto.
3. Quando um `.bas` contiver eventos de UserForm ou de `ThisWorkbook` como comentários/modelos, eles **não** se tornam eventos pelo simples ato de importar. Criar o objeto indicado no Excel e copiar o trecho ao módulo de código correto, conforme a seção do módulo.
4. Atribuir Shapes/botões manualmente apenas onde o roteiro pedir; a associação não é garantida pela importação do `.bas`.
5. Manter um arquivo de teste separado por módulo, salvo a dependência M2 explicitamente exigida para integrar M5. Usar dados fictícios e nunca abrir o original para teste destrutivo.
6. Registrar versão (Arquivo > Conta > Sobre o Excel), arquitetura quando disponível, idioma/região do Office, nome do `.xlsm` e hash do arquivo final.
7. O script prepara apenas cópias `.xlsx`, `.bas`, roteiro e fonte. A conversão para `.xlsm` deve ser feita no Excel pelo comando **Salvar como**; não trocar a extensão no Explorador.

## Montagem por módulo

| Módulo | Workbook de origem e cópia Excel | Montagem do projeto no VBE | Dependências/objetos e configuração |
|---|---|---|---|
| **M1** | `PDV_M1_planilha_ORIGINAL.xlsx` → `PDV_M1_teste.xlsm` | Somente neste projeto de teste, importar uma vez `modPDV_Modulo1.bas` e não digitar novamente as mesmas Subs. No caminho didático de `data/mod1.js`, o aluno continua gravando/digitando as macros; o `.bas` é alternativa opcional, não cumulativa. | Criar/confirmar Shapes com nomes `btnProdutos`, `btnVendas`, `btnRelatorios`, `btnUsuarios`, `btnConfiguracoes` na aba PDV e associar às macros esperadas. Comparar com o gabarito somente como referência. |
| **M2** | `PDV_M2_planilha_ORIGINAL.xlsx` → `PDV_M2_teste.xlsm` | Importar uma vez `modPDV_Modulo2.bas`; contém procedimentos de módulo padrão. | Criar `frmCadastroProdutos` e seus controles conforme `data/mod2.js`. Copiar do arquivo/roteiro os eventos comentados (Initialize/Activate, `cmdSalvar_Click`, `cmdLimpar_Click`, `cmdFechar_Click`) para o módulo de código do **formulário**, não para o módulo padrão. Não considerar UserForm criado só pela importação. |
| **M3** | `PDV_M3_planilha_ORIGINAL.xlsx` → `PDV_M3_teste.xlsm` | Importar uma vez `modPDV_Modulo3.bas`. | Seguir instruções para criar/renomear `tbVendas`, relatórios, Dashboard e objetos Excel; atribuir `AtualizarRelatorios` ao botão indicado. Objetos nativos do Excel não são criados pelo `.bas`. |
| **M4** | `PDV_M4_planilha_ORIGINAL.xlsx` → `PDV_M4_teste.xlsm` | Importar uma vez `modPDV_Modulo4.bas`. Copiar o modelo `Workbook_Open` para `ThisWorkbook`; copiar os modelos de login/ações para o módulo do `frmLogin`. | Criar `frmLogin` com `txtUsuario`, `txtSenha`, `lblStatus`, `cmdEntrar` e `cmdSair` (confirmar a lista completa no roteiro). Montar a aba `Versões` conforme o gabarito até a correção da Fase 1. Manter `LogAcessos` conforme instruções. Usar exclusivamente contas fictícias; não confiar em abas ocultas para proteger dados. |
| **M5** | `PDV_M5_planilha_ORIGINAL.xlsx` → `PDV_M5_teste.xlsm` | Importar uma vez `modPDV_Modulo5.bas`. Importar também o módulo padrão M2 somente se o fluxo integrado/testado usar as rotinas M2; evitar macros duplicadas. | Montar o `frmCadastroProdutos` e eventos do M2, pois `AbrirFormularioProdutos` depende desse formulário. Atribuir botões/Shapes manualmente. Testar como integração cumulativa, anotando exatamente quais componentes vieram do M2 e quais do M5. |

## Checklist antes de compilar

- [ ] O arquivo aberto termina em `.xlsm` e está na pasta de staging, não em `downloads/`.
- [ ] Original `.xlsx` permanece intacto; a cópia de trabalho contém só os dados de teste.
- [ ] Cada `.bas` do módulo padrão foi importado uma vez; verificar Project Explorer e nomes `VB_Name`.
- [ ] Eventos foram colados no objeto certo (`ThisWorkbook` ou UserForm), não num módulo padrão.
- [ ] UserForms e controles foram criados com Names conferidos, não apenas Caption.
- [ ] Shapes/botões necessários estão associados às macros certas.
- [ ] Dependências entre módulos estão listadas; nenhum evento/procedimento ficou duplicado.
- [ ] Anotar versão/idioma/região do Excel, arquivo, módulos importados e operador do teste.
- [ ] Fazer **Depurar > Compilar VBAProject** e registrar resultado antes de executar macros.

## Registro inicial de ambiente

Preencher somente quando o Excel desktop estiver disponível:

```text
Computador/Windows:
Excel (edição, versão e build):
Arquitetura (32/64 bits):
Idioma/região:
Data do teste:
Arquivo(s) .xlsm e hash(es):
Módulos/formulários/eventos incluídos:
Resultado de Depurar > Compilar VBAProject:
Executor:
```
