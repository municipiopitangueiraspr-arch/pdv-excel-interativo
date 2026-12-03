export const mod4 = {
  id: 'm4',
  numero: 4,
  titulo: 'Segurança, login e controle de acesso',
  resumo: 'Proteja o arquivo em três níveis, crie uma tabela de usuários e monte uma tela de login em VBA que libera as abas certas e registra cada tentativa.',
  duracao: '3 horas',
  nivel: 'Intermediário — exige os módulos 1 a 3 prontos',
  projeto: 'Login do PDV com perfis ADMIN e OPERADOR, abas técnicas ocultas e log de acessos',
  cor: '#107C41',
  objetivos: [
    'Distinguir proteção de arquivo, de pasta de trabalho e de planilha',
    'Desbloquear só as células que recebem dados e proteger a aba depois',
    'Criar uma tabela de usuários com perfil e status ativo',
    'Montar o frmLogin com os controles nomeados do jeito que o código espera',
    'Autenticar por usuário, senha e status, aplicar o perfil e registrar o acesso',
  ],
  antesDeComecar: [
    'O arquivo MeuPrimeiroPDV.xlsm dos módulos 1, 2 e 3, com o cadastro de produtos funcionando',
    'Windows com Excel 2019 (serve o 2016 e o 365, com pequenas diferenças de menu)',
    'Cerca de 3 horas — reserve o último bloco inteiro para testar',
    'Um lugar seguro, fora do arquivo, para anotar as senhas de treinamento',
  ],

  blocos: [
    {
      id: 'b1',
      numero: '1',
      titulo: 'Proteção em três níveis: arquivo, pasta e planilha',
      sub: 'Preparação · 15 min',
      tipo: 'pratica',
      tempo: '15 min',
      porQue: 'Metade dos problemas deste módulo nasce de proteger a coisa errada. E sem cópia de segurança, quem erra a senha fica trancado fora do próprio projeto.',
      paragrafos: [
        'O Excel protege coisas diferentes em lugares diferentes. O **arquivo** é a senha para abrir; a **pasta de trabalho** é a estrutura das abas; a **planilha** são as células dentro de uma aba. São três cadeados independentes, com três senhas independentes — e um não substitui o outro.',
        'O login em VBA é um quarto nível, mas de outra natureza: ele **controla o uso** do sistema (quais telas aparecem, o que cada perfil vê), não protege os dados contra quem entende de VBA. A senha do ADMIN vai ficar escrita em texto na aba Usuários. Qualquer pessoa que abra o editor VBA encontra tudo. Para dados sensíveis de verdade, a solução é banco de dados com autenticação própria, não uma pasta do Excel.',
      ],
      lista: [
        { titulo: 'Arquivo', texto: 'Criptografia. Pede senha para abrir e não tem recuperação: senha esquecida significa arquivo perdido.' },
        { titulo: 'Pasta de trabalho', texto: 'Protege a estrutura: impede inserir, excluir, mover, ocultar, reexibir e renomear abas. Não protege célula nenhuma.' },
        { titulo: 'Planilha', texto: 'Bloqueia as células marcadas como Bloqueado e os comandos de formatação. É o nível que impede o operador de estragar o layout.' },
        { titulo: 'Login VBA', texto: 'Controle de uso: valida credenciais, mostra ou esconde abas por perfil e registra quem entrou. Não é segurança corporativa.' },
      ],
      passos: [
        {
          n: 1,
          acao: 'Feche o arquivo e faça a cópia de segurança.',
          detalhe: 'Salve e feche o **MeuPrimeiroPDV.xlsm**. No Explorador de Arquivos, clique com o botão direito no arquivo → **Copiar** → na mesma pasta, **Colar**.',
          conferir: 'Existem dois arquivos na pasta do projeto: o original e uma cópia com "Cópia" no nome.',
          erros: [
            {
              sintoma: 'O Windows não deixa colar a cópia',
              causa: 'O arquivo ainda está aberto no Excel.',
              solucao: [
                'Feche todas as janelas do Excel.',
                'Se aparecer "deseja salvar", clique em Salvar.',
                'Copie e cole de novo no Explorador de Arquivos.',
              ],
            },
          ],
        },
        {
          n: 2,
          acao: 'Renomeie a cópia e trabalhe só nela.',
          detalhe: 'Botão direito na cópia → **Renomear** → digite **MeuPrimeiroPDV_Encontro4_teste** e pressione ENTER. Confirme que a extensão continua **.xlsm**.',
          conferir: 'A barra de título do Excel mostra MeuPrimeiroPDV_Encontro4_teste.xlsm quando você abre o arquivo.',
          erros: [
            {
              sintoma: 'A extensão sumiu do nome',
              causa: 'O Windows está configurado para esconder extensões conhecidas.',
              solucao: [
                'Na guia Exibir do Explorador de Arquivos, marque **Extensões de nomes de arquivos**.',
                'Confira que o nome termina em .xlsm.',
                'Se virou .xlsx, use Salvar Como e escolha o formato com macro.',
              ],
            },
            {
              sintoma: 'Abri o arquivo original sem perceber',
              causa: 'Os dois arquivos estão na mesma pasta e com nomes parecidos.',
              solucao: [
                'Feche o Excel sem salvar.',
                'Abra o arquivo que termina em _teste.',
                'Confira o nome na barra de título antes de digitar qualquer coisa.',
              ],
            },
          ],
        },
        {
          n: 3,
          acao: 'Guarde o original fora da pasta de trabalho.',
          detalhe: 'Crie uma pasta chamada **Backup** (pode ser em Documentos) e mova para lá o **MeuPrimeiroPDV.xlsm** original. O arquivo de teste fica sozinho na pasta do projeto.',
          conferir: 'A pasta do projeto tem só o arquivo _teste; o original está na pasta Backup.',
          erros: [
            {
              sintoma: 'Movi o original e agora o Excel não acha o arquivo',
              causa: 'O atalho da área de trabalho ou da lista de recentes ainda aponta para o caminho antigo.',
              solucao: [
                'Abra o Explorador de Arquivos e vá até a pasta Backup.',
                'Dê dois cliques no MeuPrimeiroPDV.xlsm de lá.',
                'Se quiser um atalho, clique com o botão direito e escolha Enviar para → Área de trabalho.',
              ],
            },
          ],
          dica: 'Cópia que fica na mesma pasta não é cópia de segurança: um CTRL + A seguido de DELETE apaga as duas juntas.',
        },
        {
          n: 4,
          acao: 'Anote as três senhas de treinamento.',
          detalhe: 'Em papel ou gerenciador de senhas, registre: estrutura da pasta de trabalho **PDV_E4#2026**; planilhas **planilha2026**; usuário ADMIN **ADM2026**. São senhas de sala de aula, não do seu trabalho.',
          conferir: 'Você sabe qual senha abre qual cadeado e anotou isso fora do arquivo.',
          erros: [
            {
              sintoma: 'Usei uma senha pessoal e agora não lembro qual',
              causa: 'Senha criada no impulso, sem anotar.',
              solucao: [
                'Tente as senhas que você costuma usar, uma por uma.',
                'Se não abrir, feche sem salvar e volte para a cópia.',
                'Refaça a proteção com as senhas de treinamento e anote.',
              ],
            },
          ],
        },
        {
          n: 5,
          acao: 'Localize os três comandos no Excel.',
          detalhe: 'Na guia **Revisão**, encontre **Proteger Planilha** e **Proteger Pasta de Trabalho**. Depois **Arquivo → Informações → Proteger Pasta de Trabalho → Criptografar com Senha**. Não clique em nada ainda, só localize.',
          conferir: 'Você aponta os três caminhos sem procurar e sabe que cada um age num nível diferente.',
          erros: [
            {
              sintoma: 'Não encontro Proteger Pasta de Trabalho',
              causa: 'Você está na guia Página Inicial ou num menu diferente.',
              solucao: [
                'Clique em **Revisão** na faixa de opções.',
                'Procure o grupo **Proteger**, à direita.',
                'Se a janela estiver estreita, os botões viram ícones sem texto.',
              ],
            },
          ],
          dica: 'Criptografia é o único nível sem volta. Deixe para o último passo do módulo, quando tudo já estiver testado.',
        },
      ],
      checkpoint: {
        titulo: 'Antes de proteger qualquer coisa',
        itens: [
          'Existe uma cópia chamada MeuPrimeiroPDV_Encontro4_teste.xlsm',
          'O original está guardado em outra pasta',
          'As três senhas de treinamento estão anotadas',
          'Você sabe explicar a diferença entre os três níveis',
        ],
      },
    },

    {
      id: 'b2',
      numero: '2',
      titulo: 'Células e abas: proteger na ordem certa',
      sub: 'Prática · 35 min',
      tipo: 'pratica',
      tempo: '35 min',
      porQue: 'Proteger é fácil. Difícil é proteger sem quebrar o que já funciona — e é neste bloco que o cadastro do módulo 2 pode parar de gravar sem avisar.',
      paragrafos: [
        'A regra é sempre a mesma: **primeiro desbloqueie as células que precisam receber dados, depois proteja a aba**. A proteção não escolhe áreas por conta própria; ela respeita a marcação **Bloqueado** de cada célula, que já vem marcada em todas quando a planilha é criada.',
        'E existe uma armadilha de sequência: a proteção de planilha também barra o **VBA**. Um UserForm que grava numa célula bloqueada de uma aba protegida recebe erro 1004 na hora de gravar. As duas saídas são desbloquear a faixa de destino ou desproteger e proteger em volta da gravação — mas alguém precisa escolher uma antes de o cadastro parar.',
        'Tem ainda uma aba que precisa existir antes de qualquer código: a **Inicio**. O código do bloco 5 cita essa aba por nome, e o VBA não perdoa nome inexistente.',
      ],
      lista: [
        { titulo: 'Bloqueado / Desbloqueado', texto: 'Marcação de cada célula, em CTRL + 1 → guia Proteção. Só tem efeito com a aba protegida.' },
        { titulo: 'Proteger Planilha', texto: 'Aplica a marcação e tranca os comandos. Sem senha, qualquer pessoa desprotege em dois cliques.' },
        { titulo: 'xlSheetVeryHidden', texto: 'Aba oculta que nem o menu Reexibir mostra. Só o VBA consegue trazer de volta.' },
        { titulo: 'Erro 9', texto: 'Subscrito fora do intervalo: o código pediu uma aba ou item que não existe com aquele nome.' },
      ],
      passos: [
        {
          n: 1,
          acao: 'Crie a aba Inicio agora, mesmo vazia.',
          detalhe: 'Clique no **+** ao lado das abas, renomeie para **Inicio** (sem acento, sem espaço) e arraste para a primeira posição. Deixe o conteúdo para o próximo módulo. O código de PrepararAmbiente e AplicarAcesso usa exatamente este nome.',
          conferir: 'A aba Inicio existe, é a primeira da esquerda e está vazia.',
          erros: [
            {
              sintoma: 'O login quebra com erro 9 — Subscrito fora do intervalo',
              causa: 'A aba Inicio não existe ou foi escrita Início, com acento. O código procura o nome exato.',
              solucao: [
                'Crie a aba com o nome Inicio, sem acento e sem espaço.',
                'Se ela já existe com acento, renomeie para Inicio.',
                'Rode PrepararAmbiente de novo e confira se o erro sumiu.',
              ],
            },
            {
              sintoma: 'O arquivo abre sem nenhuma aba visível e sem mensagem de erro',
              causa: 'Uma aba necessária está ausente ou renomeada; a validação agora lista os nomes antes de alterar visibilidade.',
              solucao: [
                'Leia a lista de abas ausentes exibida pela rotina.',
                'Crie ou renomeie cada aba exatamente como indicada.',
                'Rode novamente; a validação ocorre antes de qualquer alteração.',
              ],
            },
          ],
          dica: 'A aba pode nascer vazia. O importante é o nome existir antes da primeira execução — conteúdo é o módulo 5 que resolve.',
        },
        {
          n: 2,
          acao: 'Desbloqueie a área de entrada da aba Produtos.',
          detalhe: 'Abra Produtos, selecione a faixa onde o UserForm do módulo 2 grava os cadastros (por exemplo **A2:F500**), pressione **CTRL + 1** → guia **Proteção** → **desmarque Bloqueado** → OK. As células fora da faixa continuam bloqueadas.',
          conferir: 'CTRL + 1 na faixa mostra Bloqueado desmarcado; numa célula qualquer fora dela, continua marcado.',
          erros: [
            {
              sintoma: 'A guia Proteção não aparece em Formatar Células',
              causa: 'A aba já está protegida e o Excel esconde as opções de célula.',
              solucao: [
                'Revisão → Desproteger Planilha e informe planilha2026.',
                'Abra CTRL + 1 de novo e desmarque Bloqueado.',
                'Proteja a aba outra vez ao final.',
              ],
            },
            {
              sintoma: 'Desmarquei só uma célula',
              causa: 'A seleção foi perdida antes de abrir o CTRL + 1.',
              solucao: [
                'Selecione a faixa arrastando da primeira à última célula.',
                'Confira o endereço no canto superior esquerdo antes do CTRL + 1.',
                'Desmarque Bloqueado e confirme com OK.',
              ],
            },
          ],
        },
        {
          n: 3,
          acao: 'Proteja a aba Dashboard.',
          detalhe: 'Na aba Dashboard: **Revisão → Proteger Planilha** → senha **planilha2026** → deixe marcado **Selecionar células bloqueadas** e **Selecionar células desbloqueadas** → OK → confirme a senha.',
          conferir: 'Tentar digitar numa célula do Dashboard mostra a mensagem de célula protegida.',
          erros: [
            {
              sintoma: 'A senha não é aceita na confirmação',
              causa: 'Caps Lock ligado ou teclado em outra língua na segunda digitação.',
              solucao: [
                'Confirme o Caps Lock.',
                'Clique em OK e digite a senha de novo, devagar.',
                'Se persistir, cancele, digite a senha num bloco de notas e confira.',
              ],
            },
            {
              sintoma: 'Não consigo mais formatar o painel',
              causa: 'A proteção também bloqueia formatação, por padrão.',
              solucao: [
                'Revisão → Desproteger Planilha com planilha2026.',
                'Formate o que precisa.',
                'Proteja de novo com a mesma senha.',
              ],
            },
          ],
        },
        {
          n: 4,
          acao: 'Proteja Produtos, Vendas e Relatórios com as opções certas.',
          detalhe: 'Mesma senha nas três. Em **Produtos**, marque **Usar AutoFiltro** se você filtra por coluna. Em **Vendas**, marque **Inserir linhas** só se o operador digitar vendas direto na aba. Em **Relatórios**, marque **Usar relatórios de Tabela Dinâmica** se o dashboard é atualizado por lá.',
          conferir: 'As quatro abas estão protegidas e as permissões extras que você marcou funcionam ao testar.',
          erros: [
            {
              sintoma: 'O AutoFiltro parou de funcionar',
              causa: 'A opção não foi marcada na janela de proteção.',
              solucao: [
                'Desproteja a aba.',
                'Proteja de novo marcando **Usar AutoFiltro**.',
                'Teste o filtro com a aba protegida.',
              ],
            },
          ],
        },
        {
          n: 5,
          acao: 'Teste a gravação do cadastro com a aba protegida.',
          detalhe: 'Volte ao cmdSalvar_Click criado no módulo 2 e teste um cadastro. Se aparecer **Erro 1004 — não é possível usar a propriedade Value da classe Range numa planilha protegida**, a proteção está barrando a gravação. Como alternativa a desbloquear as células de destino no passo 2, substitua **as seis linhas existentes que gravam os campos** pelo bloco abaixo. Faça isso dentro do cmdSalvar_Click, depois do cálculo de proximaLinha; não cole o bloco isolado em outro módulo.',
          conferir: 'Um produto novo aparece com Código, Descrição, Categoria, Preço, Estoque e Data preenchidos; a aba Produtos termina protegida.',
          codigo: 'With ThisWorkbook.Worksheets("Produtos")\n    .Unprotect Password:="planilha2026"\n    .Cells(proximaLinha, 1).Value = txtCodigo.Value\n    .Cells(proximaLinha, 2).Value = txtDescricao.Value\n    .Cells(proximaLinha, 3).Value = cboCategoria.Value\n    .Cells(proximaLinha, 4).Value = CDbl(txtPreco.Value)\n    .Cells(proximaLinha, 5).Value = CLng(txtEstoque.Value)\n    .Cells(proximaLinha, 6).Value = Date\n    .Cells(proximaLinha, 4).NumberFormat = "R$ #,##0.00"\n    .Protect Password:="planilha2026"\nEnd With',
          erros: [
            {
              sintoma: 'Erro 1004 ao gravar o produto',
              causa: 'A planilha está protegida e a célula de destino está bloqueada. O VBA respeita a proteção de planilha.',
              solucao: [
                'Desbloqueie a faixa de destino (passo 2) ou use Unprotect/Protect em volta da gravação.',
                'Confirme que a senha no código é planilha2026.',
                'Teste a gravação outra vez com a aba protegida.',
              ],
            },
            {
              sintoma: 'A gravação funciona, mas a planilha fica desprotegida depois',
              causa: 'Faltou o .Protect no fim do bloco With.',
              solucao: [
                'Feche sempre o par Unprotect/Protect no mesmo procedimento.',
                'Confira no botão da guia Revisão se ele mostra Proteger ou Desproteger.',
                'Se estiver desprotegida, proteja à mão e corrija o código.',
              ],
            },
          ],
          dica: 'Desbloquear somente as células de destino mantém a aba protegida durante a execução. Se optar por Unprotect/Protect, substitua todas as seis gravações no evento existente; se ocorrer erro antes do Protect, reproteja a aba manualmente antes de continuar.',
        },
        {
          n: 6,
          acao: 'Proteja a estrutura da pasta de trabalho.',
          detalhe: '**Revisão → Proteger Pasta de Trabalho** → marque **Estrutura** → senha **PDV_E4#2026** → OK.',
          conferir: 'Inserir, renomear, excluir e mover abas estão bloqueados.',
          erros: [
            {
              sintoma: 'Aparece que a pasta de trabalho já está protegida',
              causa: 'Existe uma proteção anterior com outra senha.',
              solucao: [
                'Revisão → Desproteger Pasta de Trabalho e tente as senhas anotadas.',
                'Se nenhuma abrir, volte para a cópia de segurança.',
                'Proteja de novo com PDV_E4#2026.',
              ],
            },
            {
              sintoma: 'Agora não consigo ocultar nenhuma aba',
              causa: 'Estrutura protegida bloqueia alterar a propriedade Visible.',
              solucao: [
                'Desproteja a estrutura antes de ocultar ou exibir.',
                'Proteja de novo depois da mudança.',
                'No projeto final, quem faz isso é o próprio código.',
              ],
            },
          ],
        },
        {
          n: 7,
          acao: 'Faça o teste de saída: desproteger e proteger de novo.',
          detalhe: 'Desproteja a estrutura com PDV_E4#2026, desproteja cada aba com planilha2026 e proteja tudo outra vez na mesma ordem: células desbloqueadas, planilha, estrutura.',
          conferir: 'Você entra e sai das proteções sem erro e sabe qual senha abre qual cadeado.',
          erros: [
            {
              sintoma: 'A senha é recusada numa aba que eu mesmo protegi',
              causa: 'Alguma aba ficou com outra senha durante os testes.',
              solucao: [
                'Tente planilha2026 e depois as senhas anotadas.',
                'Se nenhuma abrir, copie o conteúdo para uma aba nova.',
                'Proteja a aba nova com planilha2026.',
              ],
            },
          ],
        },
      ],
      checkpoint: {
        titulo: 'Proteção aplicada quando',
        itens: [
          'A aba Inicio existe, vazia, na primeira posição',
          'As células de entrada de Produtos estão desbloqueadas',
          'Dashboard, Produtos, Vendas e Relatórios estão protegidas',
          'O cadastro do módulo 2 ainda grava com a aba protegida',
          'A estrutura da pasta está protegida com PDV_E4#2026',
        ],
      },
    },

    {
      id: 'b3',
      numero: '3',
      titulo: 'Usuários, log e abas técnicas',
      sub: 'Prática · 25 min',
      tipo: 'pratica',
      tempo: '25 min',
      porQue: 'A tabela de usuários é o que o código vai ler. Cabeçalho no lugar errado ou SIM com espaço atrás derruba o login — e o erro aparece como "senha incorreta", que não ajuda em nada.',
      paragrafos: [
        'A tabela de usuários é o coração do controle de acesso: uma linha por pessoa, com perfil e status. O código vai ler exatamente estas quatro colunas, nesta ordem: **Usuario, Senha, Perfil, Ativo**. A coluna Perfil decide o que aparece; a coluna Ativo permite desligar alguém sem apagar o cadastro.',
        'O log é a parte que quase todo projeto esquece e que separa brinquedo de sistema: cada tentativa, certa ou errada, deixa data, hora, usuário e resultado. É a sua prova de que o controle funcionou — e a primeira coisa que se olha quando alguém jura que entrou no sistema.',
        'Neste bloco as abas técnicas nascem visíveis. Elas só vão sumir quando o código assumir o controle, no bloco 5, porque ocultar à mão com a estrutura protegida dá erro 1004.',
      ],
      lista: [
        { titulo: 'Perfil', texto: 'ADMIN, OPERADOR ou GERENTE. É só texto: o que vale é o que o AplicarAcesso fizer com ele.' },
        { titulo: 'Ativo', texto: 'SIM ou NAO. Usuário com NAO é recusado mesmo com a senha certa.' },
        { titulo: 'LogAcessos', texto: 'Trilha de auditoria: uma linha por tentativa, com data e hora.' },
        { titulo: 'xlSheetVeryHidden', texto: 'Nível de ocultação que só o código reverte. É o que será aplicado a Usuários e LogAcessos.' },
      ],
      passos: [
        {
          n: 1,
          acao: 'Desproteja a estrutura da pasta.',
          detalhe: 'Revisão → **Desproteger Pasta de Trabalho** → senha **PDV_E4#2026**. Sem isso, o botão de nova aba fica cinza.',
          conferir: 'O comando + ao lado das abas está ativo de novo.',
          erros: [
            {
              sintoma: 'O botão de nova aba continua cinza',
              causa: 'A proteção não foi removida — talvez a senha tenha sido digitada errada.',
              solucao: [
                'Confirme o Caps Lock e digite PDV_E4#2026 de novo.',
                'Se a senha não for aceita, tente as senhas anotadas.',
                'Como último recurso, reabra a cópia de segurança.',
              ],
            },
          ],
        },
        {
          n: 2,
          acao: 'Crie a aba Usuários com os quatro cabeçalhos.',
          detalhe: 'Nova aba, nome **Usuários** (com acento, como o código escreve). Na linha 1: **A1** Usuario (sem acento), **B1** Senha, **C1** Perfil, **D1** Ativo. Negrito no cabeçalho e larguras confortáveis.',
          conferir: 'A1 a D1 exatamente com esses textos, na aba chamada Usuários.',
          erros: [
            {
              sintoma: 'Erro 9 ao rodar o login',
              causa: 'A aba se chama Usuarios, sem acento, e o código procura Usuários.',
              solucao: [
                'Botão direito na aba → Renomear → digite Usuários, com acento.',
                'Confira também Inicio e LogAcessos.',
                'Rode o código de novo.',
              ],
            },
            {
              sintoma: 'O Excel recusa o nome da aba',
              causa: 'Nome repetido ou caractere inválido.',
              solucao: [
                'Confira se já existe outra aba Usuários.',
                'Evite espaço antes ou depois do nome.',
                'Pressione ENTER para confirmar.',
              ],
            },
          ],
          dica: 'O nome da aba precisa bater com o código, acento incluído. O texto do cabeçalho não é lido pelo código, mas mantenha igual ao padrão para não se perder na conferência.',
        },
        {
          n: 3,
          acao: 'Cadastre os três usuários de teste.',
          detalhe: 'Linha 2: **ADMIN / ADM2026 / ADMIN / SIM**. Linha 3: **OPERADOR / OP2026 / OPERADOR / SIM**. Linha 4: **INATIVO / IN2026 / OPERADOR / NAO**. Sem espaço antes ou depois dos valores.',
          conferir: 'Três linhas preenchidas, com ADMIN na linha 2 e INATIVO na linha 4.',
          erros: [
            {
              sintoma: 'A senha correta é recusada',
              causa: 'Espaço no fim da senha, maiúsculas diferentes do esperado ou Ativo preenchido como NÃO em vez de NAO.',
              solucao: [
                'Selecione a célula da senha e confira a barra de fórmulas.',
                'Apague o espaço extra ou regrave o valor.',
                'Confira se Ativo está escrito NAO, sem acento e sem til.',
              ],
            },
            {
              sintoma: 'Digitei admin em minúsculas',
              causa: 'O código usa UCase no usuário, no perfil e no ativo, então a busca funciona mesmo assim.',
              solucao: [
                'Não é erro, mas padronize em maiúsculas.',
                'A senha, ao contrário, é comparada exatamente: ADM2026 não é adm2026.',
              ],
            },
          ],
        },
        {
          n: 4,
          acao: 'Crie a aba LogAcessos com os quatro cabeçalhos.',
          detalhe: 'Nova aba **LogAcessos**. Na linha 1: **DataHora, Usuario, Resultado, Perfil**. Formate a coluna A como data e hora (CTRL + 1 → Número → Data → tipo com data e hora). Deixe as linhas abaixo vazias.',
          conferir: 'Cabeçalho completo, coluna A formatada para data e hora, nenhum dado abaixo.',
          erros: [
            {
              sintoma: 'A data aparece como um número esquisito, tipo 46324,7',
              causa: 'A célula está formatada como Número ou Geral.',
              solucao: [
                'Selecione a coluna A.',
                'CTRL + 1 → Número → Data e escolha o tipo com data e hora.',
                'Se ainda ficar estranho, aplique o formato dd/mm/aaaa hh:mm.',
              ],
            },
          ],
        },
        {
          n: 5,
          acao: 'Proteja a aba Usuários e deixe o LogAcessos livre por enquanto.',
          detalhe: 'Proteja **Usuários** com planilha2026 — ninguém precisa digitar ali depois dos testes. **Não proteja o LogAcessos ainda**: a rotina RegistrarAcesso grava direto nas células e, com a aba protegida, o log para de funcionar. Proteja o log só depois dos testes, ou inclua Unprotect/Protect na rotina.',
          conferir: 'Usuários com cadeado, LogAcessos editável e o cabeçalho intacto.',
          erros: [
            {
              sintoma: 'O log não recebe nenhuma linha',
              causa: 'A aba LogAcessos está protegida e a rotina não desprotege antes de gravar.',
              solucao: [
                'Revisão → Desproteger Planilha em LogAcessos com planilha2026.',
                'Teste o login de novo.',
                'Se quiser manter o log protegido, acrescente Unprotect/Protect na rotina RegistrarAcesso.',
              ],
            },
            {
              sintoma: 'Protegi o LogAcessos e o erro só aparece ao clicar em Entrar',
              causa: 'O erro 1004 estoura dentro do evento do botão.',
              solucao: [
                'Feche a mensagem de erro.',
                'Desproteja o LogAcessos.',
                'Teste o login novamente.',
              ],
            },
          ],
        },
        {
          n: 6,
          acao: 'Proteja a estrutura de novo e confira o estado das abas.',
          detalhe: 'Revisão → Proteger Pasta de Trabalho → **Estrutura** → PDV_E4#2026. Não oculte nada à mão agora: quem vai ocultar é o código, alternando entre visível e xlSheetVeryHidden depois de desproteger a estrutura.',
          conferir: 'Estrutura protegida, todas as abas ainda visíveis e a aba Usuários protegida.',
          erros: [
            {
              sintoma: 'Não consigo ocultar a aba',
              causa: 'Estrutura protegida — é o comportamento esperado.',
              solucao: [
                'Não oculte à mão.',
                'Deixe o PrepararAmbiente fazer isso no bloco 5.',
                'Se precisar testar antes, desproteja a estrutura, oculte e proteja de novo.',
              ],
            },
          ],
        },
      ],
      checkpoint: {
        titulo: 'Tabelas prontas quando',
        itens: [
          'A aba Usuários tem os quatro cabeçalhos na ordem certa',
          'Os três usuários de teste estão cadastrados, incluindo o INATIVO',
          'A aba LogAcessos tem cabeçalho e está vazia abaixo dele',
          'A aba Usuários está protegida e a LogAcessos está livre para o código gravar',
        ],
      },
    },

    {
      id: 'b4',
      numero: '4',
      titulo: 'frmLogin: a tela que recebe as credenciais',
      sub: 'Prática · 30 min',
      tipo: 'pratica',
      tempo: '30 min',
      porQue: 'O formulário é a fachada do sistema: se um controle tiver o nome errado, o código inteiro do próximo bloco não compila. Nomear bem aqui economiza uma hora de erro.',
      paragrafos: [
        'O UserForm é uma janela que não pertence a nenhuma planilha: aparece por cima do Excel, coleta dados e devolve para o código. Toda a lógica fica nos botões; o formulário é só a fachada.',
        'Nomear os controles é o passo que muita gente pula e depois cobra caro. O código do bloco 5 chama **txtUsuario**, **txtSenha**, **lblStatus**, **cmdEntrar** e **cmdSair**. Um TextBox1 no lugar de txtUsuario gera erro de compilação — e o VBA nem deixa o projeto rodar.',
      ],
      lista: [
        { titulo: '(Name)', texto: 'Nome interno do controle, usado pelo código. Sem acento e sem espaço.' },
        { titulo: 'Caption', texto: 'Texto que aparece na tela. Pode ter acento, espaço e o que você quiser.' },
        { titulo: 'PasswordChar', texto: 'Troca cada caractere digitado por um símbolo. O valor * é o padrão de senha.' },
        { titulo: 'TabIndex', texto: 'Ordem em que o TAB pula de um controle para o outro.' },
      ],
      passos: [
        {
          n: 1,
          acao: 'Insira o UserForm e renomeie.',
          detalhe: '**ALT + F11** → menu **Inserir → UserForm** → pressione **F4** para abrir a Janela de Propriedades → **(Name)** = **frmLogin** → **Caption** = **Acesso ao PDV** → ajuste Width para cerca de 260 e Height para cerca de 200.',
          conferir: 'O Project Explorer mostra Forms > frmLogin, e a barra de título do formulário diz Acesso ao PDV.',
          erros: [
            {
              sintoma: 'Não acho a propriedade (Name)',
              causa: 'Você selecionou um controle, não o formulário.',
              solucao: [
                'Clique na área cinza do formulário, longe dos controles.',
                'Olhe o topo da Janela de Propriedades: deve dizer UserForm1.',
                'Edite (Name) e pressione ENTER.',
              ],
            },
            {
              sintoma: 'A Janela de Propriedades não aparece',
              causa: 'Foi fechada em algum momento.',
              solucao: [
                'Pressione F4.',
                'Ou use Exibir → Janela de Propriedades.',
              ],
            },
          ],
        },
        {
          n: 2,
          acao: 'Coloque os dois Labels e os dois TextBoxes.',
          detalhe: 'Exibir → **Caixa de Ferramentas**. Label no topo → (Name) **lblUsuario**, Caption **Usuário**. Abaixo dele, TextBox → (Name) **txtUsuario**, Text vazio. Repita: Label **lblSenha** (Caption Senha) e TextBox **txtSenha**.',
          conferir: 'Dois pares rótulo + campo, alinhados à esquerda, com os nomes exatos.',
          erros: [
            {
              sintoma: 'O rótulo some quando começo a digitar',
              causa: 'Você colocou o texto no Caption de um TextBox vazio, não num Label.',
              solucao: [
                'Apague o controle.',
                'Insira um Label e escreva o texto no Caption.',
                'Deixe o Text do TextBox em branco.',
              ],
            },
            {
              sintoma: 'Os controles têm nomes TextBox1 e TextBox2',
              causa: 'A propriedade (Name) não foi alterada.',
              solucao: [
                'Selecione cada controle e edite (Name) na Janela de Propriedades.',
                'Use exatamente txtUsuario e txtSenha.',
              ],
            },
          ],
        },
        {
          n: 3,
          acao: 'Configure o PasswordChar do txtSenha.',
          detalhe: 'Selecione **txtSenha** → F4 → propriedade **PasswordChar** → digite um asterisco (**\***). Para testar, rode o formulário com F5 e digite qualquer coisa no campo.',
          conferir: 'Ao digitar no campo senha, aparecem asteriscos em vez de letras.',
          erros: [
            {
              sintoma: 'Não encontro PasswordChar',
              causa: 'O controle selecionado é o Label, não o TextBox.',
              solucao: [
                'Clique dentro do campo de senha.',
                'Confira o topo da Janela de Propriedades: deve dizer txtSenha.',
                'Procure PasswordChar na lista e digite o asterisco.',
              ],
            },
            {
              sintoma: 'Aparece um quadradinho no lugar do asterisco',
              causa: 'A fonte do controle não tem o caractere configurado.',
              solucao: [
                'Troque Font para Segoe UI ou Arial.',
                'Digite o asterisco de novo.',
                'Se persistir, apague o valor e digite direto no campo.',
              ],
            },
          ],
        },
        {
          n: 4,
          acao: 'Adicione os botões e o Label de status.',
          detalhe: 'CommandButton → (Name) **cmdEntrar**, Caption **Entrar**. Outro → (Name) **cmdSair**, Caption **Sair**. Label no rodapé → (Name) **lblStatus**, Caption vazio, **ForeColor** vermelho escuro.',
          conferir: 'Dois botões lado a lado e uma faixa de status embaixo, todos com o nome certo.',
          erros: [
            {
              sintoma: 'Clico no botão e nada acontece',
              causa: 'Ainda não existe código no evento — isso vem no bloco 5.',
              solucao: [
                'Não é erro por enquanto.',
                'Confira só o nome: cmdEntrar.',
              ],
            },
            {
              sintoma: 'O VBA acusa nome duplicado',
              causa: 'Dois controles com o mesmo (Name).',
              solucao: [
                'Veja na lista de objetos do formulário quais estão repetidos.',
                'Renomeie o segundo para cmdSair.',
                'Pressione F4 e confira.',
              ],
            },
          ],
        },
        {
          n: 5,
          acao: 'Ajuste a ordem de tabulação.',
          detalhe: 'Selecione **txtUsuario** → TabIndex **0**. **txtSenha** → TabIndex **1**. **cmdEntrar** → 2. **cmdSair** → 3. Rode o formulário e teste com TAB. O botão X do formulário cancela o acesso e fecha a pasta sem salvar.',
          conferir: 'O TAB pula de usuário para senha, depois Entrar, depois Sair.',
          erros: [
            {
              sintoma: 'O TAB pula na ordem errada',
              causa: 'Dois controles com o mesmo TabIndex.',
              solucao: [
                'Confira os quatro valores, um por um.',
                'Corrija o repetido.',
                'Teste de novo com F5.',
              ],
            },
          ],
        },
        {
          n: 6,
          acao: 'Execute o formulário sozinho.',
          detalhe: 'Com o frmLogin selecionado no Project Explorer, pressione **F5**. A janela aparece. Digite nos campos e veja os asteriscos. Ao fechar pelo X, o evento de cancelamento fecha a pasta de trabalho sem salvar; faça este teste numa cópia descartável.',
          conferir: 'O formulário abre, aceita texto e esconde a senha. O X fecha o arquivo de teste sem salvar; não deixa o workbook aberto sem passar pelo login.',
          erros: [
            {
              sintoma: 'F5 abre outra coisa ou mostra erro',
              causa: 'O cursor está em outro módulo ou dentro de um Sub.',
              solucao: [
                'Clique no nome frmLogin no Project Explorer.',
                'Pressione F5 de novo.',
                'Se o erro continuar, pressione o botão Redefinir e corrija.',
              ],
            },
            {
              sintoma: 'Não consigo fechar o formulário',
              causa: 'O X pode não estar visível no modo de desenho; em execução, o evento fecha o workbook sem salvar.',
              solucao: [
                'Se estiver em execução, confirme o aviso de fechamento sem salvar.',
                'Se estiver no modo de desenho, pressione ESC ou use o botão Redefinir do editor.',
              ],
            },
          ],
          dica: 'O X e o botão Sair cancelam a entrada e fecham a cópia de teste sem salvar. Não use o teste isolado numa pasta com alterações que queira manter.',
        },
      ],
      checkpoint: {
        titulo: 'Formulário pronto quando',
        itens: [
          'O UserForm se chama frmLogin e tem Caption Acesso ao PDV',
          'Existem lblUsuario, txtUsuario, lblSenha e txtSenha com os nomes exatos',
          'txtSenha mostra asteriscos ao digitar',
          'cmdEntrar, cmdSair e lblStatus estão no formulário',
          'O TAB percorre os campos na ordem usuário, senha, entrar, sair',
        ],
      },
    },

    {
      id: 'b5',
      numero: '5',
      titulo: 'O código: autenticação, perfis e log',
      sub: 'Prática · 55 min',
      tipo: 'pratica',
      tempo: '55 min',
      porQue: 'É o bloco mais longo e o que mais trava aluno. O código é curto, mas depende de nomes exatos de abas e da ordem certa entre desproteger, alterar e proteger.',
      paragrafos: [
        'O código se divide em quatro rotinas pequenas: **PrepararAmbiente** deixa o arquivo no estado de antes do login, **RegistrarAcesso** grava no log, **AplicarAcesso** abre as abas do perfil e o clique do botão amarra tudo.',
        'Duas armadilhas aqui. A primeira: o código cita abas por nome — Inicio, Usuários, LogAcessos, Relatórios — e qualquer nome diferente gera erro 9. A segunda: estrutura protegida impede alterar a propriedade Visible, então toda rotina que mostra ou esconde aba começa desprotegendo e termina protegendo.',
        '**Aviso de segurança:** este login, a senha gravada no código e as abas ocultas são apenas demonstração didática. Não protegem dados reais. Use somente credenciais e dados fictícios.',
      ],
      lista: [
        { titulo: 'Public', texto: 'Torna a variável visível para todos os módulos. UsuarioLogado precisa disso para o resto do sistema saber quem entrou.' },
        { titulo: 'Const', texto: 'Valor fixo definido uma vez. SENHA_ESTRUTURA evita repetir a senha em quinze lugares do código.' },
        { titulo: 'UCase e Trim', texto: 'Padronizam maiúsculas e removem espaços nas pontas. Sem eles, " admin " e "ADMIN" seriam pessoas diferentes.' },
        { titulo: 'Select Case', texto: 'Escolhe entre vários perfis. Substitui a pilha de If/Else quando passa a existir mais de dois casos.' },
      ],
      passos: [
        {
          n: 1,
          acao: 'Insira o módulo padrão e declare as globais.',
          detalhe: 'Caminho didático: no Project Explorer, **Inserir → Módulo** → F4 → (Name) **modSeguranca** e cole as declarações. Alternativa: importe **modPDV_Modulo4.bas** uma única vez; ele já cria esse módulo com o código completo. Não importe e depois cole as mesmas rotinas, pois haverá duplicatas. Option Explicit obriga a declarar toda variável.',
          conferir: 'Há um único módulo padrão chamado modSeguranca; na rota manual, a primeira linha é Option Explicit. O .bas importado já contém o módulo completo.',
          codigo: 'Option Explicit\n\nPublic UsuarioLogado As String\nPublic PerfilLogado As String\nPublic Const SENHA_ESTRUTURA As String = "PDV_E4#2026"',
          erros: [
            {
              sintoma: 'O VBA avisa que o nome já está em uso',
              causa: 'O .bas foi importado e depois foi criado outro módulo com o mesmo nome, ou há cópias duplicadas das rotinas.',
              solucao: [
                'No Project Explorer, mantenha uma única cópia do módulo e das rotinas.',
                'Se importou o .bas, não repita as rotinas manualmente.',
                'Compile de novo com Depurar → Compilar VBAProject.',
              ],
            },
            {
              sintoma: 'Variável não definida ao usar UsuarioLogado',
              causa: 'A declaração ficou dentro de um Sub, não no topo do módulo.',
              solucao: [
                'Mova a linha Public UsuarioLogado As String para antes do primeiro Sub.',
                'Confira que está com Public, não Dim.',
                'Compile de novo.',
              ],
            },
          ],
        },
        {
          n: 2,
          acao: 'Cole MostrarLogin, AbaExiste e PrepararAmbiente.',
          detalhe: 'Abaixo das declarações, cole MostrarLogin, a função auxiliar AbaExiste e PrepararAmbiente. A rotina valida todos os nomes, deixa as abas operacionais Inicio, Dashboard, Produtos, Vendas e Relatórios visíveis, oculta as administrativas e protege a estrutura novamente. Se faltar aba, informa os nomes antes de alterar visibilidade; em falha durante a operação, mostra o erro e tenta restaurar a proteção.',
          conferir: 'Depurar → Compilar VBAProject termina sem nenhuma linha destacada.',
          codigo: "Public Sub MostrarLogin()\n    frmLogin.Show\nEnd Sub\n\nPrivate Function AbaExiste(ByVal nome As String) As Boolean\n    Dim ws As Worksheet\n    For Each ws In ThisWorkbook.Worksheets\n        If StrComp(ws.Name, nome, vbTextCompare) = 0 Then\n            AbaExiste = True\n            Exit Function\n        End If\n    Next ws\nEnd Function\n\nPublic Sub PrepararAmbiente()\n    Dim aba As Variant\n    Dim ausentes As String\n    Dim erroOriginal As String\n\n    For Each aba In Split(ABAS_OPERACAO & \",\" & ABAS_ADMIN, \",\")\n        If Not AbaExiste(Trim$(CStr(aba))) Then ausentes = ausentes & vbCrLf & \"- \" & Trim$(CStr(aba))\n    Next aba\n    If Len(ausentes) > 0 Then\n        MsgBox \"PrepararAmbiente não foi executado. Crie ou renomeie estas abas:\" & ausentes, vbExclamation, \"Abas necessárias\"\n        Exit Sub\n    End If\n\n    On Error GoTo Falha\n    ThisWorkbook.Unprotect Password:=SENHA_ESTRUTURA\n    ThisWorkbook.Worksheets(\"Inicio\").Activate\n    For Each aba In Split(ABAS_OPERACAO, \",\")\n        ThisWorkbook.Worksheets(Trim$(CStr(aba))).Visible = xlSheetVisible\n    Next aba\n    For Each aba In Split(ABAS_ADMIN, \",\")\n        ThisWorkbook.Worksheets(Trim$(CStr(aba))).Visible = xlSheetVeryHidden\n    Next aba\n    ThisWorkbook.Protect Password:=SENHA_ESTRUTURA, Structure:=True\n    Exit Sub\nFalha:\n    erroOriginal = \"Erro \" & Err.Number & \": \" & Err.Description\n    On Error GoTo FalhaReprotecao\n    ThisWorkbook.Protect Password:=SENHA_ESTRUTURA, Structure:=True\n    MsgBox \"PrepararAmbiente falhou: \" & erroOriginal & vbCrLf & \"A proteção da estrutura foi reaplicada; confira manualmente as abas visíveis.\", vbCritical, \"Falha na preparação\"\n    Exit Sub\nFalhaReprotecao:\n    MsgBox \"PrepararAmbiente falhou: \" & erroOriginal & vbCrLf & \"Também não foi possível reaplicar a proteção (\" & Err.Number & \": \" & Err.Description & \"). Proteja a estrutura manualmente antes de continuar.\", vbCritical, \"Falha de proteção\"\nEnd Sub",
          erros: [
            {
              sintoma: 'A rotina informa que faltam abas e não faz alterações',
              causa: 'Uma aba listada no código está ausente ou foi renomeada; a validação ocorre antes da mudança de visibilidade.',
              solucao: [
                'Leia a lista completa de abas ausentes apresentada pela rotina.',
                'Crie ou renomeie as abas com os nomes exatos esperados, incluindo acentos.',
                'Rode novamente PrepararAmbiente depois de conferir a lista.',
              ],
            },
            {
              sintoma: 'Erro 1004 — não é possível definir a propriedade Visible',
              causa: 'O Excel recusou a alteração de visibilidade; a rotina já ativa Inicio, então confira a descrição exata do erro, a proteção da estrutura e os nomes das abas.',
              solucao: [
                'Anote o número e a descrição completos exibidos pelo tratamento de erro.',
                'Confirme que a senha SENHA_ESTRUTURA está igual à usada para proteger a estrutura.',
                'Verifique se Inicio permanece visível e, se necessário, ajuste as abas manualmente antes de testar novamente.',
              ],
            },
            {
              sintoma: 'Tudo some e o arquivo fica sem abas',
              causa: 'Uma aba requerida está ausente ou foi renomeada; a rotina deve informar isso antes de mudar a visibilidade.',
              solucao: [
                'Leia a lista de abas ausentes exibida antes de qualquer alteração.',
                'Crie ou renomeie cada aba com a grafia exata informada.',
                'Se surgir outra falha, anote o número/descrição e siga a orientação de recuperação da proteção.',
              ],
            },
          ],
          dica: 'Evite On Error Resume Next amplo. Valide nomes antes de alterar a estrutura; trate falhas com rótulos localizados e tente reaplicar a proteção. Se a recuperação falhar, proteja manualmente e teste visibilidade/proteção no Excel para Windows.',
        },
        {
          n: 3,
          acao: 'Escreva RegistrarAcesso.',
          detalhe: 'A rotina acha a última linha preenchida na coluna A do LogAcessos e grava na linha seguinte: data e hora, usuário, resultado e perfil.',
          conferir: 'No Immediate (CTRL + G), rode RegistrarAcesso "TESTE", "SUCESSO", "ADMIN" e veja a linha aparecer na aba LogAcessos.',
          codigo: 'Public Sub RegistrarAcesso(ByVal usuario As String, _\n                          ByVal resultado As String, _\n                          ByVal perfil As String)\n    Dim ws As Worksheet\n    Dim proximaLinha As Long\n    Set ws = ThisWorkbook.Worksheets("LogAcessos")\n    proximaLinha = ws.Cells(ws.Rows.Count, "A").End(xlUp).Row + 1\n    If proximaLinha < 2 Then proximaLinha = 2\n    ws.Cells(proximaLinha, 1).Value = Now\n    ws.Cells(proximaLinha, 2).Value = usuario\n    ws.Cells(proximaLinha, 3).Value = resultado\n    ws.Cells(proximaLinha, 4).Value = perfil\nEnd Sub',
          erros: [
            {
              sintoma: 'Erro 1004 ao gravar o log',
              causa: 'A aba LogAcessos está protegida.',
              solucao: [
                'Revisão → Desproteger Planilha em LogAcessos.',
                'Rode a rotina de novo.',
                'Se quiser protegê-la, inclua Unprotect e Protect dentro da rotina.',
              ],
            },
            {
              sintoma: 'O log começa na linha 2, mas pula uma linha em branco',
              causa: 'A linha 1 foi formatada ou tem algo invisível na coluna A.',
              solucao: [
                'Confira se o cabeçalho está só em A1:D1.',
                'Apague linhas vazias abaixo do cabeçalho.',
                'Rode a rotina novamente.',
              ],
            },
          ],
        },
        {
          n: 4,
          acao: 'Escreva AplicarAcesso com Select Case.',
          detalhe: 'A apostila usa If/Else: tudo que não é ADMIN cai no mesmo Else. Funciona com dois perfis e trava quando aparece um terceiro. Com **Select Case**, cada perfil tem seu bloco, o GERENTE entra sem gambiarra e o Case Else vira o padrão de quem não foi reconhecido.',
          conferir: 'O código compila e tem três casos: ADMIN, GERENTE e Else.',
          codigo: "Public Function AplicarAcesso(ByVal perfil As String) As Boolean\n    Dim aba As Variant\n    Dim ausentes As String\n    Dim erroOriginal As String\n\n    For Each aba In Split(ABAS_OPERACAO & \",\" & ABAS_ADMIN, \",\")\n        If Not AbaExiste(Trim$(CStr(aba))) Then ausentes = ausentes & vbCrLf & \"- \" & Trim$(CStr(aba))\n    Next aba\n    If Len(ausentes) > 0 Then\n        MsgBox \"AplicarAcesso não foi executado. Crie ou renomeie estas abas:\" & ausentes, vbExclamation, \"Abas necessárias\"\n        Exit Function\n    End If\n\n    On Error GoTo Falha\n    ThisWorkbook.Unprotect Password:=SENHA_ESTRUTURA\n    ThisWorkbook.Worksheets(\"Inicio\").Activate\n    For Each aba In Split(ABAS_OPERACAO, \",\")\n        ThisWorkbook.Worksheets(Trim$(CStr(aba))).Visible = xlSheetVisible\n    Next aba\n    Select Case UCase$(Trim$(perfil))\n        Case \"ADMIN\"\n            For Each aba In Split(ABAS_ADMIN, \",\")\n                ThisWorkbook.Worksheets(Trim$(CStr(aba))).Visible = xlSheetVisible\n            Next aba\n        Case \"GERENTE\"\n            ThisWorkbook.Worksheets(\"Versões\").Visible = xlSheetVisible\n            ThisWorkbook.Worksheets(\"Usuários\").Visible = xlSheetVeryHidden\n            ThisWorkbook.Worksheets(\"LogAcessos\").Visible = xlSheetVeryHidden\n        Case Else\n            For Each aba In Split(ABAS_ADMIN, \",\")\n                ThisWorkbook.Worksheets(Trim$(CStr(aba))).Visible = xlSheetVeryHidden\n            Next aba\n    End Select\n    ThisWorkbook.Worksheets(\"Inicio\").Activate\n    ThisWorkbook.Protect Password:=SENHA_ESTRUTURA, Structure:=True\n    AplicarAcesso = True\n    Exit Function\nFalha:\n    erroOriginal = \"Erro \" & Err.Number & \": \" & Err.Description\n    On Error GoTo FalhaReprotecao\n    ThisWorkbook.Protect Password:=SENHA_ESTRUTURA, Structure:=True\n    MsgBox \"AplicarAcesso falhou: \" & erroOriginal & vbCrLf & \"A proteção da estrutura foi reaplicada; confira manualmente as abas visíveis.\", vbCritical, \"Falha ao aplicar acesso\"\n    Exit Function\nFalhaReprotecao:\n    MsgBox \"AplicarAcesso falhou: \" & erroOriginal & vbCrLf & \"Também não foi possível reaplicar a proteção (\" & Err.Number & \": \" & Err.Description & \"). Proteja a estrutura manualmente antes de continuar.\", vbCritical, \"Falha de proteção\"\nEnd Function",
          erros: [
            {
              sintoma: 'O GERENTE vê as mesmas abas do operador',
              causa: 'A linha do GERENTE ainda não existe ou o perfil está escrito diferente na aba Usuários.',
              solucao: [
                'Confira o Select Case: precisa de Case "GERENTE".',
                'Na aba Usuários, digite GERENTE na coluna Perfil.',
                'Compile e teste de novo.',
              ],
            },
            {
              sintoma: 'Todos os perfis veem tudo',
              causa: 'O Select Case ficou fora do trecho desprotegido, ou o Case Else não existe.',
              solucao: [
                'Coloque o Select Case entre o Unprotect e o Protect.',
                'Mantenha o Case Else escondendo Usuários e LogAcessos.',
                'Teste com um perfil inventado para confirmar o Else.',
              ],
            },
            {
              sintoma: 'Perfil em branco libera o sistema',
              causa: 'O Case Else foi escrito exibindo as abas, e não escondendo.',
              solucao: [
                'No Case Else, use xlSheetVeryHidden para Usuários e LogAcessos.',
                'Compile e teste com um usuário sem perfil.',
              ],
            },
          ],
          dica: 'Aqui o GERENTE vê o log, porque auditar acesso é papel de gerência. Se o seu projeto decidir o contrário, troque aquele xlSheetVisible por xlSheetVeryHidden.',
        },
        {
          n: 5,
          acao: 'Programe o clique do botão Entrar.',
          detalhe: 'Volte ao frmLogin, dê **dois cliques em cmdEntrar** e cole o procedimento. Ele normaliza a digitação, procura o usuário e produz três resultados. O acesso é liberado somente quando a configuração de abas não relata falha.',
          conferir: 'A janela de código é a do frmLogin; se AplicarAcesso falhar, o formulário continua aberto e SUCESSO não é registrado.',
          codigo: 'Private Sub cmdEntrar_Click()\n    Dim ws As Worksheet\n    Dim ultimaLinha As Long\n    Dim linha As Long\n    Dim usuario As String\n    Dim senha As String\n    Dim perfil As String\n    Dim ativo As String\n    Dim encontrado As Boolean\n    usuario = UCase(Trim(txtUsuario.Value))\n    senha = CStr(txtSenha.Value)\n    If usuario = "" Then\n        lblStatus.Caption = "Digite o usuário."\n        txtUsuario.SetFocus\n        Exit Sub\n    End If\n    If senha = "" Then\n        lblStatus.Caption = "Digite a senha."\n        txtSenha.SetFocus\n        Exit Sub\n    End If\n    Set ws = ThisWorkbook.Worksheets("Usuários")\n    ultimaLinha = ws.Cells(ws.Rows.Count, "A").End(xlUp).Row\n    For linha = 2 To ultimaLinha\n        If UCase(Trim(ws.Cells(linha, 1).Value)) = usuario Then\n            encontrado = True\n            perfil = UCase(Trim(ws.Cells(linha, 3).Value))\n            ativo = UCase(Trim(ws.Cells(linha, 4).Value))\n            If CStr(ws.Cells(linha, 2).Value) = senha And ativo = "SIM" Then\n                UsuarioLogado = usuario\n                PerfilLogado = perfil\n                If Not AplicarAcesso(perfil) Then\n                    UsuarioLogado = ""\n                    PerfilLogado = ""\n                    lblStatus.Caption = "Não foi possível liberar o acesso. Revise a configuração e tente novamente."\n                    txtSenha.Value = ""\n                    txtSenha.SetFocus\n                    Exit Sub\n                End If\n                RegistrarAcesso usuario, "SUCESSO", perfil\n                Unload Me\n                Exit Sub\n            End If\n        End If\n    Next linha\n    If encontrado Then\n        RegistrarAcesso usuario, "RECUSADO", perfil\n        lblStatus.Caption = "Senha incorreta ou usuário inativo."\n    Else\n        RegistrarAcesso usuario, "NAO ENCONTRADO", ""\n        lblStatus.Caption = "Usuário não cadastrado."\n    End If\n    txtSenha.Value = ""\n    txtSenha.SetFocus\nEnd Sub',
          erros: [
            {
              sintoma: 'O clique não faz nada',
              causa: 'O código foi colado no módulo padrão, não no código do formulário.',
              solucao: [
                'Apague a cópia indevida do evento no módulo padrão modSeguranca.',
                'Dê dois cliques em cmdEntrar no formulário e cole ali.',
                'Confira o título da janela: frmLogin (Código).',
              ],
            },
            {
              sintoma: 'Variável não definida: usuario',
              causa: 'Faltou uma linha Dim ou o trecho foi colado pela metade.',
              solucao: [
                'Confira as oito linhas Dim no início do procedimento.',
                'Cole o procedimento inteiro de novo.',
                'Compile com Depurar → Compilar VBAProject.',
              ],
            },
            {
              sintoma: 'O log grava RECUSADO até com a senha certa',
              causa: 'A senha na aba tem espaço no fim, ou Ativo está diferente de SIM.',
              solucao: [
                'Confira a célula da senha na barra de fórmulas.',
                'Regrave a senha sem espaço.',
                'Confira Ativo = SIM, em maiúsculas.',
              ],
            },
          ],
          dica: 'AVISO: o login VBA, a senha embutida e as abas ocultas são apenas demonstração didática, não protegem dados reais. Use somente usuários e senhas fictícios. A senha é a única comparação sem Trim; isso é proposital.',
        },
        {
          n: 6,
          acao: 'Programe os eventos do formulário.',
          detalhe: 'No editor do frmLogin, use as listas do topo: à esquerda **UserForm**, à direita **Initialize** e depois **Activate**. Depois volte em cmdSair e dê dois cliques para criar o clique do botão Sair.',
          conferir: 'O formulário tem UserForm_Initialize, UserForm_Activate e cmdSair_Click.',
          codigo: 'Private Sub UserForm_Initialize()\n    txtUsuario.Value = ""\n    txtSenha.Value = ""\n    lblStatus.Caption = "Informe suas credenciais."\nEnd Sub\n\nPrivate Sub UserForm_Activate()\n    txtUsuario.SetFocus\nEnd Sub\n\nPrivate Sub cmdSair_Click()\n    ThisWorkbook.Close SaveChanges:=False\nEnd Sub\n\nPrivate Sub UserForm_QueryClose(Cancel As Integer, CloseMode As Integer)\n    If CloseMode = vbFormControlMenu Then\n        Cancel = True\n        ThisWorkbook.Close SaveChanges:=False\n    End If\nEnd Sub',
          erros: [
            {
              sintoma: 'O status abre vazio',
              causa: 'UserForm_Initialize ficou com outro nome, como UserForm1_Initialize.',
              solucao: [
                'Apague o procedimento com nome errado.',
                'Escolha UserForm na lista da esquerda e Initialize na direita.',
                'Cole o corpo do evento.',
              ],
            },
            {
              sintoma: 'O cursor não aparece no campo usuário',
              causa: 'SetFocus foi colocado no Initialize, antes do formulário aparecer.',
              solucao: [
                'Mova o txtUsuario.SetFocus para UserForm_Activate.',
                'Deixe o Initialize só limpando campos e escrevendo o status.',
              ],
            },
            {
              sintoma: 'O botão Sair pergunta se quer salvar',
              causa: 'O SaveChanges está como True ou foi omitido.',
              solucao: [
                'Use ThisWorkbook.Close SaveChanges:=False.',
                'Compile e teste de novo.',
              ],
            },
          ],
        },
        {
          n: 7,
          acao: 'Faça o primeiro teste manual.',
          detalhe: 'Ponha o cursor dentro de MostrarLogin e pressione **F5**. Digite ADMIN e ADM2026. Se o arquivo estiver protegido, PrepararAmbiente valida as abas antes de alterar a visibilidade e tenta reaplicar a proteção se houver falha.',
          conferir: 'O login fecha, o Dashboard aparece, Usuários e LogAcessos ficam visíveis e há uma linha SUCESSO no log.',
          erros: [
            {
              sintoma: 'Nada acontece depois de clicar em Entrar',
              causa: 'A validação prévia encontrou uma aba necessária ausente ou renomeada.',
              solucao: [
                'Crie a aba Inicio, sem acento.',
                'Rode de novo.',
                'Leia a mensagem com a lista de abas ausentes, corrija os nomes e repita.',
              ],
            },
            {
              sintoma: 'O formulário some e o Excel fica com a tela congelada',
              causa: 'Erro durante o AplicarAcesso, com ScreenUpdating desligado por outra rotina.',
              solucao: [
                'Pressione o botão Redefinir no editor.',
                'No Immediate, rode Application.ScreenUpdating = True.',
                'Corrija o erro apontado e teste de novo.',
              ],
            },
          ],
          dica: 'Teste pelo editor primeiro e só depois pelo evento de abertura. Assim você separa erro de lógica de erro de configuração.',
        },
      ],
      checkpoint: {
        titulo: 'Código funcionando quando',
        itens: [
          'O modSeguranca compila sem erro e tem as quatro rotinas públicas',
          'O clique em Entrar grava SUCESSO, RECUSADO ou NAO ENCONTRADO',
          'O ADMIN vê Usuários e LogAcessos; o OPERADOR não vê nenhuma das duas',
          'O botão Sair fecha sem salvar',
          'O Select Case permite acrescentar um perfil novo sem reescrever a rotina',
        ],
      },
    },

    {
      id: 'b6',
      numero: '6',
      titulo: 'Abrir com login, testar e criptografar',
      sub: 'Testes · 20 min',
      tipo: 'pratica',
      tempo: '20 min',
      porQue: 'Login que só funciona com o editor aberto não é sistema. O teste que vale é fechar o Excel e abrir de novo — e é aqui que aparecem os erros que ninguém viu no editor.',
      paragrafos: [
        'O evento **Workbook_Open**, escrito em EstaPasta_de_trabalho, roda quando o arquivo abre. É lá que o sistema prepara o ambiente (só Inicio e Dashboard visíveis) e chama o formulário antes de qualquer clique.',
        'F5 no editor não dispara esse evento. Só abrir o arquivo dispara. Por isso o teste completo é sempre: salvar, fechar, abrir, habilitar conteúdo e ver o que acontece.',
        'A criptografia entra por último, quando o fluxo já está estável. Ela é o único nível sem recuperação: senha esquecida significa voltar para a cópia de segurança do bloco 1.',
      ],
      lista: [
        { titulo: 'Workbook_Open', texto: 'Evento de abertura da pasta de trabalho. Roda uma vez, ao abrir o arquivo.' },
        { titulo: 'EstaPasta_de_trabalho', texto: 'Módulo da própria pasta, não é módulo padrão. Eventos de pasta só funcionam nele.' },
        { titulo: 'ScreenUpdating', texto: 'Desligado, congela a tela durante a preparação e evita o pisca-pisca das abas.' },
        { titulo: 'Criptografar com Senha', texto: 'Proteção no nível do arquivo: sem a senha, o Excel nem abre o conteúdo.' },
      ],
      passos: [
        {
          n: 1,
          acao: 'Cole Workbook_Open em EstaPasta_de_trabalho.',
          detalhe: 'No Project Explorer, dê **dois cliques em EstaPasta_de_trabalho**. Na lista da esquerda escolha **Workbook** e na da direita **Open** — o Sub aparece sozinho. Cole o corpo.',
          conferir: 'O código está no módulo da pasta, acima ou abaixo de qualquer outro evento, e não no modSeguranca.',
          codigo: 'Private Sub Workbook_Open()\n    Application.ScreenUpdating = False\n    PrepararAmbiente\n    frmLogin.Show\n    Application.ScreenUpdating = True\nEnd Sub',
          erros: [
            {
              sintoma: 'O login não aparece ao abrir o arquivo',
              causa: 'O código ficou num módulo padrão, ou o evento tem outro nome.',
              solucao: [
                'Confira no Project Explorer: o Sub precisa estar em EstaPasta_de_trabalho.',
                'O nome do evento é exatamente Workbook_Open.',
                'Salve e teste fechando e abrindo o arquivo.',
              ],
            },
            {
              sintoma: 'Erro de compilação: nome ambíguo',
              causa: 'Existem dois Workbook_Open, um no módulo da pasta e outro num módulo padrão.',
              solucao: [
                'Apague a cópia que está no módulo padrão.',
                'Deixe apenas a de EstaPasta_de_trabalho.',
                'Compile com Depurar → Compilar VBAProject.',
              ],
            },
          ],
        },
        {
          n: 2,
          acao: 'Salve, feche e reabra o arquivo.',
          detalhe: '**CTRL + S** → feche o Excel → abra **MeuPrimeiroPDV_Encontro4_teste.xlsm** → na faixa amarela, clique em **Habilitar Conteúdo**.',
          conferir: 'O frmLogin aparece sozinho, com o status "Informe suas credenciais."',
          erros: [
            {
              sintoma: 'O arquivo abre direto no Dashboard, sem login',
              causa: 'Macros desabilitadas — o evento não rodou.',
              solucao: [
                'Feche o arquivo e abra de novo.',
                'Clique em Habilitar Conteúdo na faixa amarela.',
                'Se a faixa não aparece, botão direito no arquivo → Propriedades → marque Desbloquear.',
              ],
            },
            {
              sintoma: 'Abre com todas as abas visíveis e sem formulário',
              causa: 'O Workbook_Open não está no lugar certo.',
              solucao: [
                'Abra o editor e confira o módulo EstaPasta_de_trabalho.',
                'Recole o evento e salve.',
                'Feche e reabra.',
              ],
            },
          ],
          dica: 'Se o formulário aparecer e sumir na hora, algum erro está fechando o form. Abra o editor antes de reabrir o arquivo para ver a linha destacada.',
        },
        {
          n: 3,
          acao: 'Teste o ADMIN.',
          detalhe: 'Usuário **ADMIN**, senha **ADM2026** → Entrar.',
          conferir: 'O login fecha, o Dashboard aparece e as abas Usuários e LogAcessos estão visíveis na barra inferior.',
          erros: [
            {
              sintoma: 'A mensagem diz que a senha está incorreta',
              causa: 'Senha com espaço, ou Ativo diferente de SIM na linha do ADMIN.',
              solucao: [
                'Abra a aba Usuários com a senha da estrutura.',
                'Confira B2 e D2 na barra de fórmulas.',
                'Corrija e teste de novo.',
              ],
            },
            {
              sintoma: 'O login fecha, mas Usuários continua oculta',
              causa: 'AplicarAcesso não chegou ao Case ADMIN.',
              solucao: [
                'Confira se PerfilLogado está ADMIN em maiúsculas.',
                'Compile e teste com o editor aberto.',
                'Verifique se o Case "ADMIN" está escrito igual.',
              ],
            },
          ],
        },
        {
          n: 4,
          acao: 'Feche sem salvar e teste o OPERADOR.',
          detalhe: 'Feche o Excel (pelo X da janela, não pelo botão Sair do formulário, para não confundir os testes). Reabra, entre com **OPERADOR / OP2026**.',
          conferir: 'O acesso é liberado, mas Usuários e LogAcessos continuam invisíveis — nem no menu Reexibir elas aparecem.',
          erros: [
            {
              sintoma: 'O OPERADOR vê a aba Usuários',
              causa: 'O perfil na planilha está escrito diferente de ADMIN, mas o código liberou mesmo assim — ou o Case Else não está escondendo.',
              solucao: [
                'Confira o Select Case no AplicarAcesso.',
                'Veja se o Case Else usa xlSheetVeryHidden.',
                'Compile e teste de novo.',
              ],
            },
            {
              sintoma: 'A aba Usuários aparece no menu Reexibir',
              causa: 'Ela foi ocultada como xlSheetHidden, não como xlSheetVeryHidden.',
              solucao: [
                'Confira a linha que oculta Usuários no AplicarAcesso.',
                'Use xlSheetVeryHidden.',
                'Feche e reabra para testar.',
              ],
            },
          ],
        },
        {
          n: 5,
          acao: 'Teste o INATIVO e a senha errada.',
          detalhe: 'Reabra e tente **INATIVO / IN2026** (deve recusar). Depois **ADMIN / 123** (deve recusar). Entre como ADMIN e abra o LogAcessos.',
          conferir: 'O log mostra as linhas: SUCESSO do ADMIN, SUCESSO do OPERADOR, RECUSADO do INATIVO e RECUSADO do ADMIN com senha errada. Tente também um usuário inexistente para gerar NAO ENCONTRADO.',
          erros: [
            {
              sintoma: 'O log está vazio',
              causa: 'A aba LogAcessos está protegida, ou o cabeçalho está em outra coluna.',
              solucao: [
                'Desproteja o LogAcessos.',
                'Confira os cabeçalhos em A1:D1.',
                'Faça um login de teste e veja se a linha aparece.',
              ],
            },
            {
              sintoma: 'Todas as linhas dizem RECUSADO',
              causa: 'A coluna Ativo está vazia ou escrita diferente de SIM.',
              solucao: [
                'Preencha Ativo com SIM nas linhas do ADMIN e do OPERADOR.',
                'Apague espaços extras.',
                'Teste de novo.',
              ],
            },
            {
              sintoma: 'O INATIVO entra mesmo assim',
              causa: 'A comparação com "SIM" foi removida do código.',
              solucao: [
                'Confira a condição: ativo = "SIM".',
                'Recole o trecho do cmdEntrar_Click.',
                'Teste com o INATIVO.',
              ],
            },
          ],
        },
        {
          n: 6,
          acao: 'Criptografe o arquivo — por último.',
          detalhe: 'Com tudo testado e salvo: **Arquivo → Informações → Proteger Pasta de Trabalho → Criptografar com Senha** → digite a senha de treinamento → Salvar → feche e reabra para validar.',
          conferir: 'Ao abrir, o Excel pede a senha antes de qualquer coisa; sem ela, nem a tela de login aparece.',
          erros: [
            {
              sintoma: 'Esqueci a senha de criptografia',
              causa: 'A criptografia não tem recuperação — nem a Microsoft recupera.',
              solucao: [
                'Volte para a cópia de segurança feita no bloco 1.',
                'Refaça as últimas alterações nela.',
                'Anote a senha antes de criptografar de novo.',
              ],
            },
            {
              sintoma: 'O arquivo abre sem pedir senha',
              causa: 'A senha foi aplicada, mas o arquivo não foi salvo.',
              solucao: [
                'Salve com CTRL + S.',
                'Feche o Excel e abra de novo.',
                'Confira se a janela de senha aparece.',
              ],
            },
          ],
          dica: 'Nunca criptografe a única cópia do projeto. O arquivo criptografado só entra em cena quando o fluxo já está estável e a cópia de recuperação está guardada.',
        },
      ],
      checkpoint: {
        titulo: 'Módulo 4 concluído quando',
        itens: [
          'O login aparece sozinho ao abrir o arquivo',
          'ADMIN, OPERADOR, INATIVO e senha errada produzem os resultados esperados',
          'Cada tentativa aparece no LogAcessos com data e hora',
          'O arquivo criptografado pede senha para abrir e a senha está anotada',
        ],
      },
    },
  ],

  atividadesTela: [
    {
      id: 'm4.a1',
      tipo: 'quiz',
      titulo: 'Proteção não é criptografia',
      enunciado: 'Você protegeu todas as abas, protegeu a estrutura da pasta e criou o login com senha. Um colega abre o arquivo, entra como OPERADOR e, em dois minutos, vê a senha do ADMIN. O que aconteceu?',
      alternativas: [
        { texto: 'Ele abriu o editor VBA e leu a aba Usuários — o login controla o uso, não protege os dados', correta: true, feedback: 'Exato. Senha em planilha é controle de uso. Quem abre o editor vê tudo, inclusive a SENHA_ESTRUTURA escrita no código.' },
        { texto: 'A proteção de planilha não foi aplicada na aba Usuários', correta: false, feedback: 'Proteção de planilha impede edição de célula. Ler o conteúdo continua permitido, com ou sem proteção.' },
        { texto: 'Faltou criptografar o arquivo', correta: false, feedback: 'A criptografia pede senha para abrir — o colega já estava dentro do arquivo. O problema é outro.' },
        { texto: 'O perfil do OPERADOR estava escrito errado', correta: false, feedback: 'Perfil errado esconde ou mostra abas. Não impede ninguém de abrir o editor VBA.' },
      ],
      explicacao: 'Login em VBA é **controle de uso**: decide o que aparece na tela e registra quem entrou. Para informação sensível, a solução é autenticação de verdade, com banco de dados e permissões do lado do servidor.',
    },
    {
      id: 'm4.a2',
      tipo: 'ligar',
      titulo: 'Cada cadeado no seu nível',
      enunciado: 'Ligue cada nível de proteção ao que ele realmente impede.',
      pares: [
        { a: 'Arquivo (criptografia)', b: 'Impede abrir o arquivo sem a senha' },
        { a: 'Pasta de trabalho', b: 'Impede inserir, renomear, mover ou ocultar abas' },
        { a: 'Planilha', b: 'Impede editar as células marcadas como bloqueadas' },
        { a: 'Login em VBA', b: 'Mostra ou esconde telas conforme o perfil' },
      ],
      explicacao: 'São camadas independentes: uma não substitui a outra. E a mais frágil das quatro é justamente a mais visível — o login.',
    },
    {
      id: 'm4.a3',
      tipo: 'achar-erro',
      titulo: 'A aba que não quer sumir',
      enunciado: 'Este procedimento deveria esconder a aba Usuários de quem não é ADMIN, mas estoura erro 1004. Clique na linha culpada.',
      linhas: [
        { texto: 'Public Function AplicarAcesso(ByVal perfil As String) As Boolean', erro: false },
        { texto: '    ThisWorkbook.Worksheets("Dashboard").Visible = xlSheetVisible', erro: false },
        { texto: '    If perfil = "ADMIN" Then', erro: false },
        { texto: '        ThisWorkbook.Worksheets("Usuários").Visible = xlSheetVisible', erro: false },
        { texto: '    Else', erro: false },
        { texto: '        ThisWorkbook.Worksheets("Usuários").Visible = xlSheetVeryHidden', erro: true, porque: 'A estrutura da pasta está protegida neste ponto. Com Structure:=True, alterar Visible dá erro 1004 — o Unprotect precisa vir antes de qualquer mudança de visibilidade, e o Protect só no fim.' },
        { texto: '    End If', erro: false },
        { texto: '    ThisWorkbook.Protect Password:=SENHA_ESTRUTURA, Structure:=True', erro: false },
        { texto: 'End Function', erro: false },
      ],
      explicacao: 'A ordem é sempre: **desproteger a estrutura, mexer na visibilidade, proteger de novo**. Se a proteção vier primeiro, o código até roda quando está solto no editor, mas quebra quando o arquivo é reaberto protegido.',
    },
    {
      id: 'm4.a4',
      tipo: 'completar',
      titulo: 'O login que fecha sozinho',
      enunciado: 'Complete o trecho que confirma o login e fecha o formulário.',
      codigo: 'If CStr(ws.Cells(linha, 2).Value) = senha And ativo = "___1___" Then\n    UsuarioLogado = usuario\n    ___2___ Me\n    Exit Sub\nEnd If',
      lacunas: [
        { id: 1, correta: 'SIM', opcoes: ['SIM', 'NAO', 'ATIVO'] },
        { id: 2, correta: 'Unload', opcoes: ['Unload', 'Close', 'End'] },
      ],
      explicacao: 'O status precisa ser **SIM** para liberar o acesso, e **Unload Me** descarrega o formulário — é o que faz a tela de login desaparecer depois do sucesso. Close e End fazem outra coisa: um fecha o arquivo, o outro encerra o VBA.',
    },
    {
      id: 'm4.a5',
      tipo: 'quiz',
      titulo: 'A senha certa que não entra',
      enunciado: 'A aluna digita ADMIN e ADM2026, exatamente como está na planilha, e o login responde "Senha incorreta ou usuário inativo". Qual é a causa mais provável?',
      alternativas: [
        { texto: 'A coluna Ativo está vazia ou diferente de SIM', correta: true, feedback: 'Isso. A mesma mensagem cobre senha errada e usuário inativo — e o status é o suspeito número um.' },
        { texto: 'Falta desbloquear a célula da senha', correta: false, feedback: 'O código lê a célula, não escreve nela. Bloqueio atrapalha gravação, não leitura.' },
        { texto: 'A aba Inicio não existe', correta: false, feedback: 'Aba inexistente gera erro 9, não a mensagem de senha incorreta.' },
        { texto: 'O PasswordChar está configurado', correta: false, feedback: 'PasswordChar só muda o que aparece na tela; o valor real continua sendo enviado ao código.' },
      ],
      explicacao: 'Antes de suspeitar do código, confira a linha do usuário na aba: usuário, senha sem espaço, perfil em maiúsculas e **Ativo = SIM**. É onde estão quase todos os "a senha não funciona".',
    },
  ],

  atividadesPlanilha: [
    {
      id: 'm4.p1',
      titulo: 'A aba Inicio precisa existir',
      enunciado: 'Crie a aba Inicio vazia, na primeira posição, e prove que o PrepararAmbiente roda sem erro 9 — inclusive depois de fechar e reabrir o arquivo.',
      requisitos: [
        'A aba se chama Inicio, sem acento e sem espaço',
        'Ela é a primeira da esquerda e não tem conteúdo ainda',
        'PrepararAmbiente valida as abas e roda sem erro; ausências são listadas antes de qualquer mudança',
        'Depois de reabrir o arquivo, o login continua aparecendo',
      ],
      dica: 'Teste também o nome errado de propósito: renomeie para Início e rode de novo. A rotina deve listar a aba ausente e sair antes de alterar a visibilidade; depois restaure Inicio.',
    },
    {
      id: 'm4.p2',
      titulo: 'Proteger sem quebrar o cadastro',
      enunciado: 'Proteja a aba Produtos com planilha2026 e garanta que o cadastro do módulo 2 continua gravando. Depois desproteja e proteja de novo para confirmar a ordem.',
      requisitos: [
        'A faixa de entrada A2:F500 está desbloqueada antes da proteção',
        'A aba está protegida com planilha2026',
        'O cadastro grava um produto novo com a aba protegida',
        'A planilha continua protegida depois da gravação',
      ],
      dica: 'Se você escolheu o caminho do Unprotect/Protect no código, confirme que o Protect está no fim do bloco With. Planilha que fica aberta depois da gravação é falha de segurança silenciosa.',
    },
    {
      id: 'm4.p3',
      titulo: 'Quatro linhas no log',
      enunciado: 'Faça os quatro cenários de teste em sequência e confira o registro na aba LogAcessos.',
      requisitos: [
        'ADMIN com ADM2026 gera uma linha SUCESSO com perfil ADMIN',
        'OPERADOR com OP2026 gera SUCESSO com perfil OPERADOR',
        'INATIVO com IN2026 gera RECUSADO',
        'ADMIN com senha errada gera RECUSADO, e um usuário inventado gera NAO ENCONTRADO',
        'Todas as linhas têm data e hora preenchidas na coluna A',
      ],
      dica: 'Confira a coluna Resultado letra por letra. RECUSADO e NAO ENCONTRADO contam histórias diferentes quando alguém vai auditar o acesso.',
    },
  ],

  desafio: {
    titulo: 'Um perfil novo e uma coluna de observação',
    enunciado: 'O PDV cresceu e agora existe um gerente de loja. Crie o perfil GERENTE e melhore o log para registrar o que foi testado em cada tentativa.',
    requisitos: [
      'Um usuário novo na aba Usuários com perfil GERENTE e Ativo SIM',
      'O AplicarAcesso passa a usar Select Case, com um Case próprio para GERENTE',
      'O GERENTE vê Dashboard, Produtos, Vendas e Relatórios, mas não vê a aba Usuários',
      'Uma coluna Observação na aba LogAcessos, depois da coluna Perfil',
      'A rotina RegistrarAcesso grava também a observação',
      'Os quatro cenários antigos continuam funcionando depois da mudança',
    ],
    criterios: [
      'O GERENTE entra e não encontra a aba Usuários nem no menu Reexibir',
      'Acrescentar um quarto perfil exigiu só um Case novo, sem mexer nos outros',
      'Cada linha do log tem data, usuário, resultado, perfil e observação',
      'O arquivo é fechado e reaberto sem erro e o login continua aparecendo',
    ],
  },

  downloads: [
    {
      nome: 'PDV_M4_planilha.xlsx',
      descricao: 'Planilha de partida: abas Inicio, Usuários e LogAcessos com os cabeçalhos prontos para receber o código.',
      arquivo: 'downloads/PDV_M4_planilha.xlsx',
      tipo: 'xlsx',
    },
    {
      nome: 'PDV_M4_gabarito.xlsx',
      descricao: 'Versão conferida das tabelas de acesso, para comparar quando o login recusar um usuário que deveria entrar.',
      arquivo: 'downloads/PDV_M4_gabarito.xlsx',
      tipo: 'xlsx',
    },
    {
      nome: 'modPDV_Modulo4.bas',
      descricao: 'Módulo padrão modSeguranca com rotinas de acesso e instruções para frmLogin/ThisWorkbook. O login e a senha embutida são demonstração didática, não proteção de dados reais; use dados fictícios. Revisão estática; ainda não compilado nem executado no Excel.',
      arquivo: 'downloads/modPDV_Modulo4.bas',
      tipo: 'bas',
    },
    {
      nome: 'Apostila_Encontro4.docx',
      descricao: 'Texto original do encontro, para quem prefere ler em documento.',
      arquivo: 'downloads/Apostila_Encontro4.docx',
      tipo: 'docx',
    },
  ],

  videos: [
    {
      titulo: 'Como criar tela de login no Excel VBA',
      canal: 'Guia do Excel',
      url: 'https://www.youtube.com/results?search_query=como+criar+tela+de+login+no+excel+vba+guia+do+excel',
      trecho: '03:00–14:00',
      nota: 'UserForm, campos de usuário e senha, PasswordChar e validação na planilha de usuários.',
    },
    {
      titulo: 'Proteger planilha e pasta de trabalho no Excel',
      canal: 'Hashtag Treinamentos',
      url: 'https://www.youtube.com/results?search_query=proteger+planilha+e+pasta+de+trabalho+excel+hashtag+treinamentos',
      trecho: '01:30–08:00',
      nota: 'Diferença entre proteger células, proteger a estrutura e criptografar o arquivo com senha.',
    },
  ],

  checklist: [
    'Fiz e guardei a cópia de segurança do projeto',
    'Sei qual senha abre cada nível de proteção',
    'Criei a aba Inicio, mesmo vazia',
    'Desbloqueei as células de entrada antes de proteger',
    'O cadastro de produtos continua gravando com a aba protegida',
    'Protegi as abas e a estrutura da pasta de trabalho',
    'Criei Usuários e LogAcessos com os cabeçalhos certos',
    'Montei o frmLogin e o login aparece ao abrir o arquivo',
    'Testei ADMIN, OPERADOR, INATIVO e senha errada',
    'Criptografei o arquivo e anotei a senha fora dele',
  ],
};
