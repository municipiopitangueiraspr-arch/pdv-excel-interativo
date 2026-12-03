export const mod2 = {
  id: 'm2',
  numero: 2,
  titulo: 'UserForms: o formulário de cadastro de produtos',
  resumo: 'Transforme o botão Produtos numa tela de cadastro de verdade: campos, lista de categorias, validações e gravação direto na aba Produtos.',
  duracao: '3 horas',
  nivel: 'Continua o projeto do Módulo 1',
  projeto: 'Formulário frmCadastroProdutos que valida campos e grava produtos na aba Produtos',
  cor: '#107C41',
  objetivos: [
    'Criar a aba Produtos com os seis cabeçalhos na linha 1',
    'Inserir um UserForm e nomear os treze controles do cadastro',
    'Entender a diferença entre Name e Caption e definir a ordem do TabIndex',
    'Preencher o ComboBox de categorias no evento Initialize',
    'Validar Código, Descrição, Categoria, Preço e Estoque antes de gravar',
    'Gravar cada produto na próxima linha livre, com preço em moeda e estoque inteiro',
    'Limpar e fechar o formulário sem deixar o aluno perdido',
  ],
  antesDeComecar: [
    'O arquivo MeuPrimeiroPDV.xlsm do Módulo 1, já salvo com macros habilitadas',
    'Windows com Excel 2019 (2016 e 365 funcionam com pequenas diferenças de menu)',
    'Cerca de 3 horas, em blocos de 30 a 45 minutos',
    'Nenhum outro arquivo do Excel aberto, para não confundir os projetos no editor',
  ],

  blocos: [
    {
      id: 'b1',
      numero: '1',
      titulo: 'Retomar o projeto e preparar a aba Produtos',
      sub: 'Preparação · 15 min',
      tipo: 'pratica',
      tempo: '15 min',
      porQue: 'O formulário só grava se a aba existir com o nome exato e os cabeçalhos na linha 1. Criar a estrutura antes de programar evita o erro mais comum daqui: dados entrando na coluna errada.',
      paragrafos: [
        'No Encontro 1 você montou a tela inicial do PDV com Shapes e macros que só mostravam mensagens. Agora o botão Produtos vai abrir uma janela de cadastro que grava dados numa planilha.',
        'Antes de desenhar qualquer controle, a planilha precisa existir. O código que vamos escrever procura uma aba chamada exatamente **Produtos** — com P maiúsculo e sem espaço sobrando. Se o nome for "produtos", "Produtos " ou "Cadastro de Produtos", a macro para na primeira linha.',
        'A linha 1 fica reservada para os cabeçalhos. É ela que o VBA usa como referência para descobrir onde está o último registro e escrever o próximo.',
      ],
      lista: [
        { titulo: 'Aba Produtos', texto: 'Planilha separada da tela do PDV. O formulário grava aqui; a tela continua sendo a parte visual do sistema.' },
        { titulo: 'Seis colunas fixas', texto: 'A = Código, B = Descrição, C = Categoria, D = Preço, E = Estoque, F = Data do cadastro. Mudar essa ordem quebra o código.' },
      ],
      passos: [
        {
          n: 1,
          acao: 'Abra o arquivo do Encontro 1.',
          detalhe: 'Abra **MeuPrimeiroPDV.xlsm** pela pasta do projeto e habilite o conteúdo, se aparecer a faixa de segurança.',
          conferir: 'A barra de título mostra MeuPrimeiroPDV.xlsm e a tela com os botões do PDV aparece normalmente.',
          erros: [
            {
              sintoma: 'Apareceu uma faixa amarela dizendo que as macros estão desabilitadas',
              causa: 'O Excel bloqueia macros de arquivos baixados ou recebidos por e-mail.',
              solucao: [
                'Clique em **Habilitar Conteúdo** na faixa amarela, mas só se o arquivo for seu.',
                'Se a faixa não aparecer, feche o arquivo, clique com o botão direito nele e escolha **Propriedades**.',
                'Marque **Desbloquear**, aplique e abra o arquivo de novo.',
              ],
            },
            {
              sintoma: 'Não acho o arquivo do Encontro 1',
              causa: 'Ele pode estar salvo em outra pasta ou com outro nome.',
              solucao: [
                'No Explorador de Arquivos, pesquise por **.xlsm** na sua pasta de documentos.',
                'Se realmente perdeu, crie uma pasta de trabalho em branco e salve como **MeuPrimeiroPDV.xlsm**.',
                'A tela do PDV você refaz depois: o que importa agora é ter um .xlsm para seguir.',
              ],
            },
          ],
        },
        {
          n: 2,
          acao: 'Confirme que o projeto VBA está no arquivo.',
          detalhe: 'Pressione **ALT + F11** e procure o nome do arquivo no Project Explorer, à esquerda. Ele deve ter uma pasta **Modules** com o Module1 do encontro anterior.',
          conferir: 'O Project Explorer mostra VBAProject (MeuPrimeiroPDV.xlsm) com a pasta Modules aberta.',
          erros: [
            {
              sintoma: 'O Project Explorer está vazio',
              causa: 'Nenhuma pasta de trabalho está aberta ou o painel foi fechado.',
              solucao: [
                'Volte ao Excel com **ALT + F11** e confirme que o arquivo está aberto.',
                'No editor, use **Exibir → Project Explorer** ou pressione **CTRL + R**.',
                'Se ainda estiver vazio, o arquivo foi salvo como .xlsx e perdeu o código.',
              ],
            },
          ],
          dica: 'Se o arquivo virou .xlsx em algum momento, salve de novo como .xlsm antes de continuar. O código do Módulo 1 precisa ser reescrito, mas é pouco.',
        },
        {
          n: 3,
          acao: 'Crie a aba Produtos.',
          detalhe: 'Volte ao Excel, clique no **+** ao lado das abas para inserir uma planilha nova, dê dois cliques no nome da aba e digite **Produtos** → ENTER.',
          conferir: 'Existe uma aba chamada Produtos ao lado da aba PDV.',
          erros: [
            {
              sintoma: 'Aparece "Já existe uma planilha com esse nome"',
              causa: 'Já existe uma aba Produtos, provavelmente a que você acabou de criar.',
              solucao: [
                'Clique em OK na mensagem e olhe a lista de abas.',
                'Renomeie a aba duplicada para **Produtos2** ou apague a que não vai usar.',
                'Deixe só uma aba chamada exatamente Produtos.',
              ],
            },
            {
              sintoma: 'O nome da aba não aceita a digitação',
              causa: 'A célula ou a aba ainda está em modo de edição.',
              solucao: [
                'Pressione **ESC** para sair da edição.',
                'Clique com o botão direito na aba e escolha **Renomear**.',
                'Digite **Produtos** sem espaços antes ou depois e confirme com ENTER.',
              ],
            },
          ],
        },
        {
          n: 4,
          acao: 'Digite os seis cabeçalhos na linha 1.',
          detalhe: 'Comece em **A1** e digite, uma célula por vez: **Código**, **Descrição**, **Categoria**, **Preço**, **Estoque**, **Data do cadastro**.',
          conferir: 'A linha 1 tem exatamente seis títulos, de A1 até F1, sem célula vazia no meio.',
          erros: [
            {
              sintoma: 'Os títulos começaram na linha 2',
              causa: 'Você estava com a célula A2 selecionada quando começou a digitar.',
              solucao: [
                'Selecione a linha 2 inteira, clique com o botão direito e escolha **Excluir**.',
                'Clique em **A1** e digite os títulos de novo.',
                'Confirme que Código está em A1 antes de seguir.',
              ],
            },
            {
              sintoma: 'Um título ficou em duas colunas',
              causa: 'O texto foi digitado em duas células vizinhas.',
              solucao: [
                'Apague o conteúdo das duas células.',
                'Digite o título inteiro numa única célula e confirme com ENTER.',
                'Se o texto passar da borda, apenas aumente a largura da coluna.',
              ],
            },
          ],
        },
        {
          n: 5,
          acao: 'Formate a linha 1 e salve.',
          detalhe: 'Selecione A1:F1, aplique **negrito** e uma cor de preenchimento clara. Depois dê dois cliques na divisa entre as colunas para ajustar a largura e pressione **CTRL + S**.',
          conferir: 'A linha de cabeçalho está destacada, os títulos estão legíveis e o arquivo continua .xlsm.',
          erros: [
            {
              sintoma: 'Ao salvar aparece um aviso sobre recursos não suportados',
              causa: 'O arquivo está no formato .xlsx.',
              solucao: [
                'Clique em **Cancelar** no aviso.',
                'Use **Arquivo → Salvar Como** e escolha **Pasta de Trabalho Habilitada para Macro (*.xlsm)**.',
                'Salve por cima do arquivo antigo e confira a extensão na barra de título.',
              ],
            },
          ],
        },
      ],
      checkpoint: {
        titulo: 'Antes de desenhar o formulário',
        itens: [
          'O arquivo continua com a extensão .xlsm',
          'Existe uma única aba chamada Produtos',
          'A1 tem Código e F1 tem Data do cadastro',
          'A linha 1 está formatada e legível',
        ],
      },
    },

    {
      id: 'b2',
      numero: '2',
      titulo: 'O UserForm e os treze controles',
      sub: 'Prática · 35 min',
      tipo: 'pratica',
      tempo: '35 min',
      porQue: 'Cada controle tem um Name que o código usa como endereço. Nome errado não dá erro na hora de desenhar — dá erro na hora de salvar, quando você menos quer descobrir.',
      paragrafos: [
        'Um **UserForm** é uma janela criada dentro do VBA para receber informações. Ele funciona como uma tela de cadastro comum: tem rótulos, campos, uma lista e botões.',
        'Todo controle tem duas identificações. **Name** é o nome interno, usado pelo código — é ele que aparece em **txtCodigo.Value**. **Caption** é o texto que o usuário lê na tela, como "Código do produto".',
        'Você pode mudar o Caption quantas vezes quiser sem quebrar nada. Mudar o Name quebra qualquer linha de código que cite o nome antigo. Por isso os nomes deste módulo seguem um padrão fixo: três letras para o tipo (lbl, txt, cbo, cmd) mais o que o controle guarda.',
      ],
      lista: [
        { titulo: 'Label (lbl)', texto: 'Só texto na tela. Não recebe digitação — serve para dizer o que o campo ao lado espera.' },
        { titulo: 'TextBox (txt)', texto: 'Campo onde o aluno digita. O conteúdo fica em .Value, sempre como texto até você converter.' },
        { titulo: 'ComboBox (cbo)', texto: 'Campo com lista suspensa. Evita que a categoria seja digitada de cinco jeitos diferentes.' },
        { titulo: 'CommandButton (cmd)', texto: 'Botão que dispara um evento de clique, como cmdSalvar_Click.' },
      ],
      passos: [
        {
          n: 1,
          acao: 'Insira um UserForm no projeto.',
          detalhe: 'Pressione **ALT + F11**, clique no nome do projeto no Project Explorer e use **Inserir → UserForm**.',
          conferir: 'Aparece um retângulo cinza em branco, com a Toolbox (Caixa de Ferramentas) à esquerda e a Janela de Propriedades à direita.',
          erros: [
            {
              sintoma: 'Inserir → UserForm está cinza',
              causa: 'Nenhum projeto está selecionado no Project Explorer.',
              solucao: [
                'Clique uma vez sobre **VBAProject (MeuPrimeiroPDV.xlsm)**.',
                'Abra o menu **Inserir** de novo.',
                'Se continuar cinza, o arquivo está em modo somente leitura: feche e reabra pela pasta.',
              ],
            },
            {
              sintoma: 'A caixa de ferramentas sumiu',
              causa: 'Ela foi fechada sem querer.',
              solucao: [
                'No menu **Exibir**, clique em **Caixa de Ferramentas**.',
                'Se ela abrir solta, arraste pela barra de título até a lateral esquerda.',
                'Para a Janela de Propriedades, use **F4**.',
              ],
            },
          ],
        },
        {
          n: 2,
          acao: 'Renomeie o formulário.',
          detalhe: 'Clique numa área vazia do UserForm. Na Janela de Propriedades, mude **(Name)** para **frmCadastroProdutos** e **Caption** para **Cadastro de Produtos**.',
          conferir: 'O Project Explorer mostra Forms > frmCadastroProdutos e a barra da janela mostra Cadastro de Produtos.',
          erros: [
            {
              sintoma: 'O VBA recusou o nome do formulário',
              causa: 'O nome tem espaço ou caractere especial.',
              solucao: [
                'Apague o que está no campo (Name).',
                'Digite exatamente **frmCadastroProdutos**, sem espaço.',
                'Pressione ENTER e confira no Project Explorer.',
              ],
            },
            {
              sintoma: 'A janela continua com o nome UserForm1',
              causa: 'Você alterou o Caption, mas não o (Name), ou o contrário.',
              solucao: [
                'Selecione o formulário e abra a Janela de Propriedades com **F4**.',
                'Altere (Name) para **frmCadastroProdutos** e Caption para **Cadastro de Produtos**.',
                'Confira as duas linhas antes de seguir.',
              ],
            },
          ],
          dica: 'Se você inverter os dois, o código nem compila: o VBA não conhece UserForm1. Nome e texto visível são coisas separadas em todos os controles.',
        },
        {
          n: 3,
          acao: 'Crie os cinco Labels.',
          detalhe: 'Na Toolbox, clique em **Label** e arraste sobre o formulário. Repita e ajuste na Janela de Propriedades: **lblCodigo** (Código do produto), **lblDescricao** (Descrição), **lblCategoria** (Categoria), **lblPreco** (Preço), **lblEstoque** (Estoque).',
          conferir: 'Cinco textos aparecem no formulário, na ordem certa, cada um com o Name correspondente.',
          erros: [
            {
              sintoma: 'O texto do Label aparece cortado',
              causa: 'A largura do controle é menor que o texto e o AutoSize está desligado.',
              solucao: [
                'Selecione o Label e pressione **F4**.',
                'Marque **AutoSize** como **True**.',
                'Se preferir tamanho fixo, aumente a propriedade Width.',
              ],
            },
            {
              sintoma: 'Criei um campo de digitação no lugar de um rótulo',
              causa: 'Foi selecionado o TextBox na Toolbox, não o Label.',
              solucao: [
                'Selecione o controle errado e pressione DELETE.',
                'Clique em **Label** na Toolbox e confira o destaque no ícone.',
                'Arraste no formulário e confira o Name: deve começar com lbl.',
              ],
            },
          ],
        },
        {
          n: 4,
          acao: 'Crie os quatro TextBox e o ComboBox.',
          detalhe: 'Ao lado de cada Label, insira o campo correspondente: **txtCodigo**, **txtDescricao**, **cboCategoria** (ComboBox), **txtPreco** e **txtEstoque**. Deixe o **Text** de todos vazio. Selecione cboCategoria, pressione **F4** e defina a propriedade **Style** como **2 - fmStyleDropDownList** para impedir texto fora das cinco categorias.',
          conferir: 'Existem cinco campos, quatro caixas de texto e uma lista suspensa, cada um com o Name da tabela; o ComboBox não aceita digitação livre.',
          erros: [
            {
              sintoma: 'O campo se chama TextBox1',
              causa: 'O Name padrão não foi alterado.',
              solucao: [
                'Selecione o campo e pressione **F4**.',
                'Troque (Name) pelo nome da tabela, por exemplo **txtCodigo**.',
                'Faça isso em cada um dos cinco campos antes de escrever código.',
              ],
            },
            {
              sintoma: 'A lista já abre com um texto dentro',
              causa: 'A propriedade Text do ComboBox foi preenchida.',
              solucao: [
                'Selecione o ComboBox e apague o conteúdo de **Text**.',
                'Confira também que **Value** está vazio.',
                'A lista será preenchida pelo código, não na mão.',
              ],
            },
            {
              sintoma: 'Consigo digitar uma categoria que não está na lista',
              causa: 'A propriedade Style ainda permite texto livre.',
              solucao: [
                'Selecione cboCategoria e pressione F4.',
                'Mude Style para **2 - fmStyleDropDownList**.',
                'Teste digitando uma categoria inexistente; o campo deve aceitar apenas itens da lista.',
              ],
            },
          ],
        },
        {
          n: 5,
          acao: 'Crie os três botões.',
          detalhe: 'Insira três CommandButtons na parte inferior e ajuste: **cmdSalvar** (Salvar), **cmdLimpar** (Limpar), **cmdFechar** (Fechar).',
          conferir: 'Três botões com os textos Salvar, Limpar e Fechar aparecem no formulário, com os Names cmdSalvar, cmdLimpar e cmdFechar.',
          erros: [
            {
              sintoma: 'Clicar no botão abre a janela de código',
              causa: 'O formulário está em modo de execução, não em modo de design.',
              solucao: [
                'Pare a execução no botão **Redefinir** (quadradinho azul) da barra do editor.',
                'Clique no botão com o botão esquerdo uma vez para apenas selecioná-lo.',
                'Altere o Name na Janela de Propriedades.',
              ],
            },
            {
              sintoma: 'Os botões ficaram com tamanhos diferentes',
              causa: 'Cada um foi desenhado com o mouse numa medida.',
              solucao: [
                'Selecione os três com CTRL pressionado.',
                'Abra **Formato → Tamanho → Igualar Tamanho**.',
                'Confira a largura de cada um na Janela de Propriedades.',
              ],
            },
          ],
        },
        {
          n: 6,
          acao: 'Confira a lista completa de controles.',
          detalhe: 'Passeie pelo formulário e anote o Name de cada controle, comparando com a tabela: 5 Labels, 4 TextBox, 1 ComboBox e 3 CommandButtons.',
          conferir: 'Os treze controles existem e nenhum Name está diferente da tabela.',
          erros: [
            {
              sintoma: 'Não sei se um controle está faltando',
              causa: 'A conferência visual não mostra os Names.',
              solucao: [
                'Abra o **Painel de Seleção**: na guia Página Inicial do Excel, use Localizar e Selecionar → Painel de Seleção.',
                'Compare a lista com a tabela de nomes do módulo.',
                'Corrija na Janela de Propriedades qualquer nome diferente.',
              ],
            },
          ],
          dica: 'Fazer essa conferência agora custa dois minutos. Descobrir um nome trocado depois custa uma sessão inteira de erros de compilação.',
        },
      ],
      checkpoint: {
        titulo: 'Formulário pronto quando',
        itens: [
          'O formulário se chama frmCadastroProdutos',
          'A barra da janela mostra Cadastro de Produtos',
          'Existem cinco Labels com os textos certos',
          'Existem quatro TextBox e um ComboBox nomeados',
          'Existem três botões: cmdSalvar, cmdLimpar e cmdFechar',
        ],
      },
    },

    {
      id: 'b3',
      numero: '3',
      titulo: 'Layout e TabIndex: o formulário que se preenche no teclado',
      sub: 'Prática · 30 min',
      tipo: 'pratica',
      tempo: '30 min',
      porQue: 'Um formulário desalinhado obriga a caçar cada campo com o mouse. Com a ordem de tabulação correta, o cadastro inteiro é feito sem tirar as mãos do teclado.',
      paragrafos: [
        'Layout não é capricho estético: é velocidade de digitação. Quando todos os campos começam na mesma margem esquerda, o olho percorre o formulário numa linha reta.',
        'O **TabIndex** define a ordem em que a tecla TAB pula entre os controles. Se ele ficar errado, o aluno digita o código, aperta TAB e cai no botão Salvar — e grava um registro vazio.',
      ],
      lista: [
        { titulo: 'Formato → Alinhar', texto: 'Alinha as bordas de vários controles de uma vez. Só funciona com mais de um controle selecionado, segurando CTRL.' },
        { titulo: 'TabIndex', texto: 'Número que define a posição do controle na sequência do TAB. Dois controles com o mesmo número geram uma ordem imprevisível.' },
      ],
      passos: [
        {
          n: 1,
          acao: 'Alinhe os Labels à esquerda.',
          detalhe: 'Selecione os cinco Labels com CTRL pressionado e use **Formato → Alinhar → Alinhar à Esquerda**.',
          conferir: 'Os cinco textos começam na mesma coluna vertical.',
          erros: [
            {
              sintoma: 'Só um Label ficou selecionado',
              causa: 'O CTRL foi solto entre os cliques.',
              solucao: [
                'Clique no primeiro Label.',
                'Mantenha **CTRL** pressionado até o último clique.',
                'Só então solte a tecla e aplique o alinhamento.',
              ],
            },
            {
              sintoma: 'Os Labels mudaram de largura sozinhos',
              causa: 'O AutoSize está ligado e o controle se ajusta ao texto.',
              solucao: [
                'Selecione todos e desmarque **AutoSize** na Janela de Propriedades.',
                'Defina uma largura comum, por exemplo 90.',
                'Alinhe à esquerda de novo.',
              ],
            },
          ],
        },
        {
          n: 2,
          acao: 'Alinhe as caixas de texto pela mesma margem.',
          detalhe: 'Selecione txtCodigo, txtDescricao, cboCategoria, txtPreco e txtEstoque e use **Formato → Alinhar → Alinhar à Esquerda**. Depois iguale a largura com **Formatar → Tamanho → Igualar Tamanho**.',
          conferir: 'As cinco caixas começam no mesmo ponto, têm a mesma largura e formam uma coluna reta.',
          erros: [
            {
              sintoma: 'As caixas ficaram em alturas diferentes',
              causa: 'Elas foram arrastadas sem referência.',
              solucao: [
                'Selecione as cinco caixas.',
                'Use **Formato → Alinhar → Alinhar ao Topo**.',
                'Ajuste o espaçamento vertical arrastando o grupo.',
              ],
            },
          ],
        },
        {
          n: 3,
          acao: 'Dê largura suficiente ao ComboBox.',
          detalhe: 'Selecione **cboCategoria** e aumente a propriedade **Width** até caber uma categoria inteira, como "Alimentos".',
          conferir: 'O ComboBox mostra qualquer uma das cinco categorias sem cortar o texto.',
          erros: [
            {
              sintoma: 'A lista abre cortada',
              causa: 'A largura da lista é definida pelo ListWidth, não pela largura da caixa.',
              solucao: [
                'Selecione o ComboBox e pressione **F4**.',
                'Ajuste **ListWidth** para um valor igual ou maior que a Width.',
                'Teste abrindo a lista no modo de execução.',
              ],
            },
          ],
        },
        {
          n: 4,
          acao: 'Posicione os três botões na parte inferior.',
          detalhe: 'Coloque cmdSalvar, cmdLimpar e cmdFechar numa linha só, abaixo dos campos, com o mesmo tamanho e espaço igual entre eles.',
          conferir: 'Os três botões estão alinhados no rodapé do formulário, sem encostar nos campos.',
          erros: [
            {
              sintoma: 'O formulário ficou maior do que o conteúdo',
              causa: 'O formulário não foi reduzido depois de arrumar os controles.',
              solucao: [
                'Selecione o formulário e clique na alça da borda direita.',
                'Reduza a largura e a altura até o tamanho do conteúdo.',
                'Confira que nenhum controle ficou para fora da área cinza.',
              ],
            },
          ],
        },
        {
          n: 5,
          acao: 'Defina a ordem do TabIndex.',
          detalhe: 'Na Janela de Propriedades de cada controle, ajuste o **TabIndex**: txtCodigo = 0, txtDescricao = 1, cboCategoria = 2, txtPreco = 3, txtEstoque = 4.',
          conferir: 'No modo de execução, apertar TAB percorre os campos exatamente nessa ordem.',
          erros: [
            {
              sintoma: 'O TAB pula direto para o botão Salvar',
              causa: 'O TabIndex dos campos está repetido ou o dos botões está antes.',
              solucao: [
                'Confira o TabIndex de cada um dos cinco campos.',
                'Se dois estiverem com o mesmo número, o VBA usa a ordem de criação.',
                'Ajuste de 0 a 4 e teste de novo com TAB.',
              ],
            },
          ],
          dica: 'Numere o TabIndex na ordem em que o aluno preenche, não na ordem em que os controles estão desenhados.',
        },
        {
          n: 6,
          acao: 'Salve e abra o formulário em teste.',
          detalhe: 'Pressione **CTRL + S**. No Project Explorer, selecione frmCadastroProdutos e pressione **F5** para executar o formulário.',
          conferir: 'O formulário abre centralizado, com os campos vazios e o TAB funcionando na ordem certa. Feche no X.',
          erros: [
            {
              sintoma: 'Apertei F5 e apareceu uma mensagem de erro',
              causa: 'O foco estava em outra janela do editor, não no formulário.',
              solucao: [
                'Clique no nome do formulário no Project Explorer.',
                'Pressione **F5** novamente.',
                'Se o erro persistir, leia a linha destacada em amarelo e clique em Redefinir.',
              ],
            },
          ],
        },
      ],
      checkpoint: {
        titulo: 'Layout aprovado quando',
        itens: [
          'Labels e campos começam na mesma coluna',
          'O ComboBox mostra uma categoria inteira',
          'O ComboBox não aceita texto livre (Style = fmStyleDropDownList)',
          'Os três botões estão alinhados no rodapé',
          'O TAB percorre os campos de Código até Estoque',
        ],
      },
    },

    {
      id: 'b4',
      numero: '4',
      titulo: 'Initialize e a macro que abre o formulário',
      sub: 'Código · 20 min',
      tipo: 'pratica',
      tempo: '20 min',
      porQue: 'Sem o Initialize o ComboBox abre vazio e cada pessoa digita a categoria do seu jeito. Cinco grafias de "Bebidas" inutilizam qualquer soma por categoria depois.',
      paragrafos: [
        'O evento **Initialize** roda quando a instância do formulário é criada, antes de ela ficar visível. Use-o para limpar os campos e montar a lista; para colocar o cursor depois que a tela aparece, use o evento **Activate**.',
        'A macro de abertura fica num **módulo padrão**, não dentro do formulário. Assim ela aparece na janela Macros e pode ser ligada ao botão Produtos da tela do PDV.',
      ],
      lista: [
        { titulo: 'UserForm_Initialize', texto: 'Evento executado quando a instância do formulário é inicializada, antes de ser exibida. Prepare campos e listas aqui.' },
        { titulo: '.Show', texto: 'Método que exibe o formulário. Chamado de um módulo padrão, sempre com o nome do formulário antes do ponto.' },
      ],
      passos: [
        {
          n: 1,
          acao: 'Abra a janela de código do formulário.',
          detalhe: 'No Project Explorer, dê dois cliques em **frmCadastroProdutos**. Se não abrir o código, clique com o botão direito no formulário e escolha **Exibir Código**.',
          conferir: 'Aparece uma janela branca de código com duas listas no topo.',
          erros: [
            {
              sintoma: 'Só aparece o desenho do formulário, sem código',
              causa: 'O duplo clique abriu o objeto, não o módulo de código.',
              solucao: [
                'Clique com o botão direito no nome frmCadastroProdutos.',
                'Escolha **Exibir Código**.',
                'Se preferir, pressione **F7** com o formulário selecionado.',
              ],
            },
          ],
        },
        {
          n: 2,
          acao: 'Selecione UserForm e Initialize.',
          detalhe: 'Na lista da esquerda escolha **UserForm**; na lista da direita escolha **Initialize**. O VBA cria o cabeçalho e o End Sub automaticamente.',
          conferir: 'O editor mostra Private Sub UserForm_Initialize() e End Sub, com o cursor no meio.',
          erros: [
            {
              sintoma: 'A lista da direita só mostra Click',
              causa: 'Você está num controle, como um botão, e não no formulário.',
              solucao: [
                'Na lista da esquerda, selecione **UserForm**.',
                'A lista da direita passa a mostrar Initialize, Activate, Terminate e outros.',
                'Escolha Initialize.',
              ],
            },
          ],
        },
        {
          n: 3,
          acao: 'Digite o código do Initialize.',
          detalhe: 'No evento Initialize, limpe os campos e monte a lista. Depois selecione **UserForm** e **Activate** nas listas do editor e coloque o foco em txtCodigo nesse segundo evento. O Activate ocorre depois que o formulário fica visível.',
          codigo: 'Private Sub UserForm_Initialize()\n    txtCodigo.Value = ""\n    txtDescricao.Value = ""\n    txtPreco.Value = ""\n    txtEstoque.Value = ""\n    cboCategoria.Clear\n    cboCategoria.AddItem "Bebidas"\n    cboCategoria.AddItem "Alimentos"\n    cboCategoria.AddItem "Higiene"\n    cboCategoria.AddItem "Limpeza"\n    cboCategoria.AddItem "Outros"\nEnd Sub\n\nPrivate Sub UserForm_Activate()\n    txtCodigo.SetFocus\nEnd Sub',
          conferir: 'O Initialize limpa os campos e carrega cinco categorias; um UserForm_Activate separado coloca o foco em txtCodigo.',
          erros: [
            {
              sintoma: 'O código ficou vermelho',
              causa: 'Uma linha foi digitada fora de um Sub ou faltou o End Sub.',
              solucao: [
                'Apague tudo dentro da janela de código.',
                'Cole o bloco completo, do Private Sub ao End Sub.',
                'Pressione F5 e confira se compila sem erro.',
              ],
            },
            {
              sintoma: 'O VBA acusou "Nome de macro inválido"',
              causa: 'O nome do evento foi alterado, por exemplo para UserForm_Iniciar.',
              solucao: [
                'Apague o procedimento inteiro.',
                'Selecione UserForm e Initialize nas listas para o VBA recriar o nome.',
                'Cole apenas as linhas do meio, sem o cabeçalho.',
              ],
            },
          ],
          dica: 'O Clear antes dos AddItem apaga qualquer item que já esteja na lista. É o que impede categorias duplicadas quando você reabre o formulário várias vezes.',
        },
        {
          n: 4,
          acao: 'Crie a macro AbrirCadastroProdutos no Module1.',
          detalhe: 'No Project Explorer, dê dois cliques em **Module1**, vá para o fim do código e cole o procedimento abaixo, fora de qualquer outro Sub.',
          codigo: 'Sub AbrirCadastroProdutos()\n    frmCadastroProdutos.Show\nEnd Sub',
          conferir: 'A macro AbrirCadastroProdutos aparece na lista de Desenvolvedor → Macros.',
          erros: [
            {
              sintoma: 'Erro "Sub ou Function não definida" na linha do Show',
              causa: 'O nome do formulário não é exatamente frmCadastroProdutos.',
              solucao: [
                'Confira o nome no Project Explorer, em Forms.',
                'Se estiver diferente, corrija o (Name) do formulário.',
                'Ou ajuste o texto depois do ponto: frmCadastroProdutos.Show.',
              ],
            },
            {
              sintoma: 'O código foi colado dentro de outro Sub',
              causa: 'O cursor estava no meio de uma macro do Módulo 1.',
              solucao: [
                'Apague o trecho colado no lugar errado.',
                'Desça até o último **End Sub** do módulo.',
                'Cole o novo Sub depois dele, com uma linha em branco de separação.',
              ],
            },
          ],
        },
        {
          n: 5,
          acao: 'Execute e confira o ComboBox.',
          detalhe: 'Posicione o cursor dentro de AbrirCadastroProdutos e pressione **F5**. Abra a lista de categorias.',
          conferir: 'O formulário aparece, a lista mostra Bebidas, Alimentos, Higiene, Limpeza e Outros, e o cursor está em txtCodigo.',
          erros: [
            {
              sintoma: 'O ComboBox abre vazio',
              causa: 'O Initialize foi escrito no módulo errado ou o nome do evento está diferente.',
              solucao: [
                'Confira se o código está em frmCadastroProdutos, não no Module1.',
                'Verifique o nome exato: UserForm_Initialize.',
                'Feche o formulário e execute AbrirCadastroProdutos de novo.',
              ],
            },
            {
              sintoma: 'O cursor começa no botão Salvar',
              causa: 'O SetFocus foi colocado no Initialize, apagado do Activate ou o TabIndex está invertido.',
              solucao: [
                'Confira se txtCodigo.SetFocus está dentro de Private Sub UserForm_Activate(), não no Initialize.',
                'Se estiver correto, revise o TabIndex dos campos.',
                'Salve e teste novamente.',
              ],
            },
          ],
        },
      ],
      checkpoint: {
        titulo: 'Initialize funcionando quando',
        itens: [
          'O formulário abre pela macro AbrirCadastroProdutos',
          'O ComboBox mostra cinco categorias',
          'Os campos abrem vazios',
          'O cursor começa em Código',
        ],
      },
    },

    {
      id: 'b5',
      numero: '5',
      titulo: 'Botão Salvar: validar antes de gravar',
      sub: 'Prática · 45 min',
      tipo: 'pratica',
      tempo: '45 min',
      porQue: 'Sem validação, uma linha em branco entra na planilha e o preço vira texto. Corrigir depois custa mais do que impedir agora.',
      paragrafos: [
        'O botão Salvar vai fazer cinco verificações antes de escrever qualquer coisa: Código, Descrição, Categoria, Preço e Estoque. Se uma falhar, o formulário avisa, devolve o cursor ao campo e sai do procedimento com **Exit Sub** — nada é gravado.',
        'Só depois das validações e da busca de duplicidade o código examina A:F. Ele reaproveita a primeira linha realmente vazia; se encontrar B:F preenchidas com o código A vazio, interrompe e orienta a corrigir, sem sobrescrever dados.',
        'Preço e Estoque chegam como texto, porque vêm de caixas de texto. **CDbl** converte o preço; o estoque só é convertido com **CLng** depois de validar que é numérico, inteiro e não negativo. Isso impede arredondamento silencioso de frações.',
      ],
      lista: [
        { titulo: 'Trim', texto: 'Remove os espaços das pontas do texto. Um campo com três espaços passa por Trim e vira vazio, o que faz a validação funcionar.' },
        { titulo: 'Exit Sub', texto: 'Abandona o procedimento na hora em que é lido. É o que impede a gravação quando uma validação falha.' },
        { titulo: 'NumberFormat', texto: 'Define como a célula exibe o número. Não altera o valor gravado, só a aparência na planilha.' },
      ],
      passos: [
        {
          n: 1,
          acao: 'Cole o código completo do cmdSalvar_Click.',
          detalhe: 'Volte ao formulário em modo de design, dê dois cliques no botão **Salvar** e substitua o que vier por este bloco.',
          codigo: `Private Sub cmdSalvar_Click()
    Dim ws As Worksheet
    Dim proximaLinha As Long
    Dim ultimaOcupada As Long
    Dim linha As Long
    Dim coluna As Long
    Dim linhaOcupada As Boolean
    Dim estoqueValor As Double

    Set ws = ThisWorkbook.Worksheets(\"Produtos\")

    If Trim(txtCodigo.Value) = \"\" Then
        MsgBox \"Informe o codigo do produto.\", vbExclamation
        txtCodigo.SetFocus
        Exit Sub
    End If
    If Trim(txtDescricao.Value) = \"\" Then
        MsgBox \"Informe a descricao do produto.\", vbExclamation
        txtDescricao.SetFocus
        Exit Sub
    End If
    If cboCategoria.Value = \"\" Then
        MsgBox \"Selecione uma categoria.\", vbExclamation
        cboCategoria.SetFocus
        Exit Sub
    End If
    If Not IsNumeric(txtPreco.Value) Then
        MsgBox \"Digite um preco numerico.\", vbExclamation
        txtPreco.SetFocus
        Exit Sub
    End If
    If Trim$(CStr(txtEstoque.Value)) = \"\" Then
        MsgBox \"Informe a quantidade de estoque.\", vbExclamation
        txtEstoque.SetFocus
        Exit Sub
    End If
    If Not IsNumeric(Trim$(CStr(txtEstoque.Value))) Then
        MsgBox \"Digite uma quantidade de estoque numerica.\", vbExclamation
        txtEstoque.SetFocus
        Exit Sub
    End If
    estoqueValor = CDbl(Trim$(CStr(txtEstoque.Value)))
    If estoqueValor < 0 Then
        MsgBox \"O estoque nao pode ser negativo.\", vbExclamation
        txtEstoque.SetFocus
        Exit Sub
    End If
    If estoqueValor <> Fix(estoqueValor) Then
        MsgBox \"Digite uma quantidade inteira de estoque.\", vbExclamation
        txtEstoque.SetFocus
        Exit Sub
    End If

    If CodigoJaExiste(Trim$(CStr(txtCodigo.Value))) Then
        MsgBox \"Esse codigo ja esta cadastrado.\", vbExclamation
        txtCodigo.SetFocus
        Exit Sub
    End If

    ultimaOcupada = 1
    For coluna = 1 To 6
        ultimaOcupada = Application.Max(ultimaOcupada, ws.Cells(ws.Rows.Count, coluna).End(xlUp).Row)
    Next coluna

    proximaLinha = 0
    For linha = 2 To ultimaOcupada
        If IsError(ws.Cells(linha, 1).Value) Then
            MsgBox \"A celula A\" & linha & \" contem um erro. Corrija o codigo antes de cadastrar.\", vbExclamation
            txtCodigo.SetFocus
            Exit Sub
        End If
        If Len(Trim$(CStr(ws.Cells(linha, 1).Value))) = 0 Then
            linhaOcupada = False
            For coluna = 2 To 6
                If IsError(ws.Cells(linha, coluna).Value) Then
                    linhaOcupada = True
                ElseIf Not IsEmpty(ws.Cells(linha, coluna).Value) Then
                    If Len(Trim$(CStr(ws.Cells(linha, coluna).Value))) > 0 Then linhaOcupada = True
                End If
            Next coluna
            If linhaOcupada Then
                MsgBox \"A linha \" & linha & \" tem dados em B:F, mas o codigo em A esta vazio. Corrija essa linha antes de cadastrar.\", vbExclamation, \"Cadastro incompleto\"
                txtCodigo.SetFocus
                Exit Sub
            End If
            proximaLinha = linha
            Exit For
        End If
    Next linha
    If proximaLinha = 0 Then proximaLinha = ultimaOcupada + 1

    ws.Cells(proximaLinha, 1).Value = txtCodigo.Value
    ws.Cells(proximaLinha, 2).Value = txtDescricao.Value
    ws.Cells(proximaLinha, 3).Value = cboCategoria.Value
    ws.Cells(proximaLinha, 4).Value = CDbl(txtPreco.Value)
    ws.Cells(proximaLinha, 5).Value = CLng(estoqueValor)
    ws.Cells(proximaLinha, 6).Value = Date
    ws.Cells(proximaLinha, 4).NumberFormat = \"R$ #,##0.00\"

    MsgBox \"Produto cadastrado com sucesso!\", vbInformation
    Call LimparCampos
End Sub`,
          conferir: 'O procedimento cmdSalvar_Click existe no formulário, sem linha vermelha, e o final tem End Sub.',
          erros: [
            {
              sintoma: 'O código apareceu todo numa linha só',
              causa: 'As quebras de linha foram perdidas na cópia.',
              solucao: [
                'Selecione tudo dentro do procedimento e apague.',
                'Copie novamente pelo botão de copiar do bloco de código.',
                'Confira que cada If tem o seu Then na mesma linha.',
              ],
            },
            {
              sintoma: 'O VBA criou cmdSalvar_Click duas vezes',
              causa: 'Você colou um bloco novo sem apagar o evento criado pelo duplo clique.',
              solucao: [
                'Procure o primeiro Private Sub cmdSalvar_Click.',
                'Apague esse procedimento inteiro, até o End Sub dele.',
                'Deixe só uma versão do evento.',
              ],
            },
          ],
        },
        {
          n: 2,
          acao: 'Entenda a declaração e o apontamento da planilha.',
          detalhe: 'As duas primeiras linhas do bloco declaram as variáveis: **ws** é a planilha, **proximaLinha** é o número da linha onde o produto será gravado. O **Set ws** aponta para a aba Produtos.',
          codigo: 'Dim ws As Worksheet\nDim proximaLinha As Long\nSet ws = ThisWorkbook.Worksheets("Produtos")',
          conferir: 'Você sabe explicar por que ws evita repetir Worksheets("Produtos") em cada linha de gravação.',
          erros: [
            {
              sintoma: 'Erro "Subscrito fora do intervalo" na linha do Set',
              causa: 'Não existe aba chamada exatamente Produtos.',
              solucao: [
                'Volte ao Excel e confira o nome da aba, sem espaço no final.',
                'Renomeie a aba para **Produtos**.',
                'Execute o botão de novo.',
              ],
            },
            {
              sintoma: 'A planilha que abre é outra',
              causa: 'ThisWorkbook aponta para o arquivo onde o código mora; ActiveWorkbook aponta para o que está na tela.',
              solucao: [
                'Use **ThisWorkbook**, como está no código.',
                'Evite ActiveWorkbook quando o código está dentro do próprio arquivo.',
                'Confira se a aba Produtos está no mesmo arquivo do formulário.',
              ],
            },
          ],
        },
        {
          n: 3,
          acao: 'Escreva as validações de texto e de lista.',
          detalhe: 'Os três primeiros If verificam Código, Descrição e Categoria. O **Trim** remove espaços antes e depois, então um campo com só espaços é tratado como vazio.',
          codigo: 'If Trim(txtCodigo.Value) = "" Then\n    MsgBox "Informe o código do produto.", vbExclamation\n    txtCodigo.SetFocus\n    Exit Sub\nEnd If',
          conferir: 'Você identifica no bloco os três testes e sabe que cada um termina em End If.',
          erros: [
            {
              sintoma: 'O código com apenas espaços passa na validação',
              causa: 'O teste foi feito sem Trim.',
              solucao: [
                'Troque txtCodigo.Value = "" por **Trim(txtCodigo.Value) = ""**.',
                'Faça o mesmo na Descrição.',
                'Teste digitando três espaços no campo e clicando em Salvar.',
              ],
            },
            {
              sintoma: 'Erro "Sub ou Function não definida" no nome do controle',
              causa: 'O Name do controle na tela é diferente do que está no código.',
              solucao: [
                'Leia o nome destacado na linha de erro.',
                'Compare com a Janela de Propriedades do controle correspondente.',
                'Corrija o (Name) do controle ou o texto no código.',
              ],
            },
          ],
        },
        {
          n: 4,
          acao: 'Escreva as validações numéricas.',
          detalhe: 'O preço precisa ser numérico. Estoque vazio, não numérico, negativo ou fracionário é recusado antes de CLng; a conversão com CDbl respeita a configuração regional. Antes de gravar, CodigoJaExiste impede códigos duplicados e devolve o foco a txtCodigo.',
          codigo: 'If Not IsNumeric(txtPreco.Value) Then\n    MsgBox "Digite um preço numérico.", vbExclamation\n    txtPreco.SetFocus\n    Exit Sub\nEnd If\n\nIf Trim$(CStr(txtEstoque.Value)) = "" Then\n    MsgBox "Informe a quantidade de estoque.", vbExclamation\n    txtEstoque.SetFocus\n    Exit Sub\nEnd If\nIf Not IsNumeric(Trim$(CStr(txtEstoque.Value))) Then\n    MsgBox "Digite uma quantidade de estoque numérica.", vbExclamation\n    txtEstoque.SetFocus\n    Exit Sub\nEnd If\nestoqueValor = CDbl(Trim$(CStr(txtEstoque.Value)))\nIf estoqueValor < 0 Then\n    MsgBox "O estoque não pode ser negativo.", vbExclamation\n    txtEstoque.SetFocus\n    Exit Sub\nEnd If\nIf estoqueValor <> Fix(estoqueValor) Then\n    MsgBox "Digite uma quantidade inteira de estoque.", vbExclamation\n    txtEstoque.SetFocus\n    Exit Sub\nEnd If',
          conferir: 'Preço aceita número conforme a configuração regional. Estoque vazio, texto, 2,5 e -1 são recusados antes de CLng; inteiro não negativo é aceito. CodigoJaExiste é chamado antes de gravar e, em duplicidade, avisa, foca txtCodigo e sai sem gravar.',
          erros: [
            {
              sintoma: 'Digitei 3,50 e apareceu "Digite um preço numérico"',
              causa: 'O Windows está configurado com ponto como separador decimal.',
              solucao: [
                'Teste com **3.50** em vez de 3,50.',
                'Confira o separador decimal nas configurações regionais do Windows.',
                'Mantenha o IsNumeric: ele aceita o separador que o seu sistema usa.',
              ],
            },
            {
              sintoma: 'O preço entra como texto na planilha',
              causa: 'A conversão com CDbl não foi aplicada antes de gravar.',
              solucao: [
                'Confira a linha da coluna 4: deve ter **CDbl(txtPreco.Value)**.',
                'Confira a coluna 5: deve ter **CLng(estoqueValor)**, depois das validações.',
                'Salve e cadastre um produto de teste.',
              ],
            },
          ],
          dica: 'CDbl interpreta o texto numérico segundo a configuração regional; como vazios, negativos e frações são recusados antes da conversão final, CLng não arredonda quantidade inválida.',
        },
        {
          n: 5,
          acao: 'Grave o registro na próxima linha livre.',
          detalhe: 'Depois das validações, CodigoJaExiste verifica o código antes de qualquer gravação. A rotina localiza a última ocupação em A:F; se A estiver vazia mas B:F tiver dados, para com uma orientação. Caso contrário, usa uma linha vazia ou a seguinte ao último conteúdo e grava as seis colunas.',
          codigo: "    ultimaOcupada = 1\n    For coluna = 1 To 6\n        ultimaOcupada = Application.Max(ultimaOcupada, ws.Cells(ws.Rows.Count, coluna).End(xlUp).Row)\n    Next coluna\n\n    proximaLinha = 0\n    For linha = 2 To ultimaOcupada\n        If IsError(ws.Cells(linha, 1).Value) Then\n            MsgBox \"A celula A\" & linha & \" contem um erro. Corrija o codigo antes de cadastrar.\", vbExclamation\n            txtCodigo.SetFocus\n            Exit Sub\n        End If\n        If Len(Trim$(CStr(ws.Cells(linha, 1).Value))) = 0 Then\n            linhaOcupada = False\n            For coluna = 2 To 6\n                If IsError(ws.Cells(linha, coluna).Value) Then\n                    linhaOcupada = True\n                ElseIf Not IsEmpty(ws.Cells(linha, coluna).Value) Then\n                    If Len(Trim$(CStr(ws.Cells(linha, coluna).Value))) > 0 Then linhaOcupada = True\n                End If\n            Next coluna\n            If linhaOcupada Then\n                MsgBox \"A linha \" & linha & \" tem dados em B:F, mas o codigo em A esta vazio. Corrija essa linha antes de cadastrar.\", vbExclamation, \"Cadastro incompleto\"\n                txtCodigo.SetFocus\n                Exit Sub\n            End If\n            proximaLinha = linha\n            Exit For\n        End If\n    Next linha\n    If proximaLinha = 0 Then proximaLinha = ultimaOcupada + 1",
          conferir: 'A busca considera ocupação em A:F, detecta código vazio com dados nas outras colunas e não grava sobre essas linhas.',
          erros: [
            {
              sintoma: 'O cadastro encontra uma linha com código vazio e outros dados',
              causa: 'Há conteúdo em B:F sem código na coluna A; a rotina bloqueia a gravação para evitar sobrescrever ou perpetuar o registro incompleto.',
              solucao: [
                'Confira a linha indicada pela mensagem.',
                'Recupere o código correto ou mova os dados para o registro certo.',
                'Tente salvar novamente somente depois que a linha estiver consistente.',
              ],
            },
            {
              sintoma: 'O preço aparece como 350 no lugar de 3,50',
              causa: 'A configuração regional do Windows trata a vírgula como separador de milhar.',
              solucao: [
                'Confira o separador decimal em Configurações Regionais.',
                'Se possível, use ponto como decimal durante o curso.',
                'O formato R$ #,##0.00 continua funcionando em qualquer configuração.',
              ],
            },
          ],
        },
        {
          n: 6,
          acao: 'Crie o procedimento LimparCampos.',
          detalhe: 'Abaixo do End Sub do botão Salvar, no mesmo código do formulário, digite o procedimento auxiliar chamado no fim do cadastro.',
          codigo: 'Private Sub LimparCampos()\n    txtCodigo.Value = ""\n    txtDescricao.Value = ""\n    cboCategoria.Value = ""\n    txtPreco.Value = ""\n    txtEstoque.Value = ""\n    txtCodigo.SetFocus\nEnd Sub',
          conferir: 'O procedimento LimparCampos existe no formulário e o cmdSalvar_Click termina com Call LimparCampos.',
          erros: [
            {
              sintoma: 'Erro "Sub ou Function não definida" na linha do Call',
              causa: 'O nome do procedimento está diferente ou ele foi colocado no Module1.',
              solucao: [
                'Confira o nome: **LimparCampos**, sem espaço e com o mesmo acento do Call.',
                'Verifique se ele está no código do formulário.',
                'Salve e teste o botão Salvar de novo.',
              ],
            },
          ],
        },
      ],
      checkpoint: {
        titulo: 'Botão Salvar pronto quando',
        itens: [
          'Salvar com todos os campos vazios mostra "Informe o código do produto"',
          'Preço com letras é recusado com mensagem própria',
          'Código duplicado mostra aviso, foca txtCodigo e não grava',
          'Estoque 2,5 e estoque negativo são recusados sem gravar; um inteiro não negativo é aceito',
          'Um cadastro completo cria a linha 2 na aba Produtos',
          'O preço fica com formato de moeda',
          'Os campos são limpos depois de salvar',
          'Uma linha A vazia com dados em B:F é apontada e nunca sobrescrita',
        ],
      },
    },

    {
      id: 'b6',
      numero: '6',
      titulo: 'Limpar, fechar e testar o fluxo completo',
      sub: 'Prática · 25 min',
      tipo: 'pratica',
      tempo: '25 min',
      porQue: 'O teste com dados reais é a única prova de que o formulário grava na linha certa, com número no lugar de texto. Sem ele, você só tem código bonito.',
      paragrafos: [
        'Faltam dois botões e o teste. O **Limpar** apaga os campos sem fechar a janela; o **Fechar** encerra o formulário e devolve o controle ao Excel.',
        'O teste segue duas etapas. Primeiro, forçar os erros de propósito: salvar vazio, preencher um campo por vez. Depois, o cadastro correto com valores conhecidos, para conferir célula por célula.',
      ],
      lista: [
        { titulo: 'Call', texto: 'Chama outro procedimento do mesmo formulário. É como o botão Salvar reaproveita o LimparCampos sem repetir as cinco linhas.' },
        { titulo: 'Unload Me', texto: 'Fecha o formulário atual. O Me é uma referência ao próprio UserForm onde o código está escrito.' },
      ],
      passos: [
        {
          n: 1,
          acao: 'Programe o botão Limpar.',
          detalhe: 'No modo de design, dê dois cliques no botão **Limpar** e digite o código abaixo.',
          codigo: 'Private Sub cmdLimpar_Click()\n    Call LimparCampos\nEnd Sub',
          conferir: 'Clicar em Limpar apaga todos os campos e o formulário continua aberto.',
          erros: [
            {
              sintoma: 'O botão Limpar fecha a janela',
              causa: 'O código do Fechar foi colado no evento do Limpar.',
              solucao: [
                'Abra o evento cmdLimpar_Click.',
                'Apague a linha Unload Me, se existir.',
                'Deixe apenas Call LimparCampos.',
              ],
            },
          ],
        },
        {
          n: 2,
          acao: 'Programe o botão Fechar.',
          detalhe: 'Dê dois cliques no botão **Fechar** e digite o código abaixo. O **Me** se refere ao próprio formulário.',
          codigo: 'Private Sub cmdFechar_Click()\n    Unload Me\nEnd Sub',
          conferir: 'Clicar em Fechar encerra o formulário e volta para a planilha.',
          erros: [
            {
              sintoma: 'Erro "Referência de objeto inválida" na linha do Unload',
              causa: 'O código foi colocado no Module1, onde Me não existe.',
              solucao: [
                'Recorte o procedimento do Module1.',
                'Cole no código de frmCadastroProdutos.',
                'Confira que o evento é cmdFechar_Click.',
              ],
            },
          ],
        },
        {
          n: 3,
          acao: 'Faça o teste de validação.',
          detalhe: 'Execute AbrirCadastroProdutos e clique em **Salvar** sem preencher nada. Depois preencha só o Código e tente de novo. Continue um campo por vez.',
          conferir: 'Aparece uma mensagem diferente em cada etapa, e o cursor volta ao campo que falta preencher.',
          erros: [
            {
              sintoma: 'Nenhuma mensagem aparece e nada é gravado',
              causa: 'O botão Salvar não está ligado ao evento cmdSalvar_Click.',
              solucao: [
                'Volte ao modo de design e dê dois cliques no botão Salvar.',
                'Confira o nome do procedimento criado.',
                'Se estiver diferente, renomeie o (Name) do botão para cmdSalvar.',
              ],
            },
            {
              sintoma: 'A mesma mensagem aparece em todos os testes',
              causa: 'Os Exit Sub foram apagados e o código continua executando.',
              solucao: [
                'Confira que cada If termina com Exit Sub antes do End If.',
                'Compare o bloco com o modelo do módulo.',
                'Salve e repita o teste campo por campo.',
              ],
            },
          ],
        },
        {
          n: 4,
          acao: 'Faça o cadastro de teste.',
          detalhe: 'Preencha Código **P001**, Descrição **Água mineral 500 ml**, Categoria **Bebidas**, Preço **3,50**, Estoque **24** e clique em Salvar.',
          conferir: 'Aparece "Produto cadastrado com sucesso!" e o formulário fica pronto para o próximo registro.',
          erros: [
            {
              sintoma: 'Erro de digitação de tipo na linha do CDbl',
              causa: 'O campo Preço recebeu texto, como "3,50 reais".',
              solucao: [
                'Apague o conteúdo do campo e digite só o número.',
                'Use o separador decimal do seu Windows.',
                'Salve de novo.',
              ],
            },
          ],
          dica: 'Se ainda ocorrer erro em CLng depois das validações, confira se o inteiro não excede o limite do tipo Long. Texto, valores negativos e frações devem ser bloqueados antes da conversão.',
        },
        {
          n: 5,
          acao: 'Confira a linha gravada na planilha.',
          detalhe: 'Abra a aba Produtos e olhe a linha 2: A2 = P001, B2 = Água mineral 500 ml, C2 = Bebidas, D2 = R$ 3,50, E2 = 24, F2 = data de hoje.',
          conferir: 'O preço está alinhado à direita e com formato de moeda, o estoque é um número inteiro e a data está preenchida.',
          erros: [
            {
              sintoma: 'O preço ficou alinhado à esquerda',
              causa: 'O valor foi gravado como texto, sem CDbl.',
              solucao: [
                'Confira a linha do código que grava a coluna 4.',
                'Garanta o CDbl em volta de txtPreco.Value.',
                'Apague o registro de teste e cadastre de novo.',
              ],
            },
            {
              sintoma: 'A coluna da data ficou vazia',
              causa: 'A linha que grava Date foi apagada.',
              solucao: [
                'Confira ws.Cells(proximaLinha, 6).Value = Date.',
                'Cole a linha de volta antes do NumberFormat.',
                'Cadastre outro produto para testar.',
              ],
            },
          ],
        },
        {
          n: 6,
          acao: 'Teste o ciclo completo e reabra o arquivo.',
          detalhe: 'Cadastre mais dois produtos diferentes, use Limpar entre eles e clique em Fechar. Depois salve com **CTRL + S**, feche o Excel e abra o arquivo de novo.',
          conferir: 'Cada produto ocupou uma nova linha, os três botões funcionaram e, depois de reabrir, AbrirCadastroProdutos continua abrindo o formulário.',
          erros: [
            {
              sintoma: 'Depois de reabrir, a macro não aparece mais',
              causa: 'O arquivo foi salvo como .xlsx e perdeu o projeto VBA.',
              solucao: [
                'Use **Arquivo → Salvar Como** e escolha .xlsm.',
                'Se o código sumiu, ele precisa ser reescrito: confira a extensão antes de cada salvamento.',
                'Da próxima vez, olhe a barra de título antes de fechar.',
              ],
            },
            {
              sintoma: 'Dois produtos ocuparam a mesma linha',
              causa: 'O cálculo de proximaLinha foi substituído por um número fixo.',
              solucao: [
                'Confira a linha com End(xlUp).Row + 1.',
                'Apague o registro sobrescrito.',
                'Cadastre os produtos de novo, um por vez.',
              ],
            },
          ],
          dica: 'O teste de fechar e reabrir é o mais importante do curso: ele prova que o sistema é do arquivo, não da sua sessão.',
        },
      ],
      checkpoint: {
        titulo: 'Módulo 2 concluído quando',
        itens: [
          'Três produtos estão na aba Produtos, em linhas diferentes',
          'O preço está em moeda e o estoque em número inteiro',
          'Limpar não fecha o formulário e Fechar encerra',
          'Tudo continua funcionando depois de reabrir o arquivo',
        ],
      },
    },
  ],

  atividadesTela: [
    {
      id: 'm2.a1',
      tipo: 'quiz',
      titulo: 'Name ou Caption?',
      enunciado: 'Você quer que o botão apareça escrito "Cadastrar produto" na tela, mas o código deve continuar chamando o evento cmdSalvar_Click. Qual propriedade você altera?',
      alternativas: [
        { texto: 'Caption', correta: true, feedback: 'Isso. O Caption é só o texto visível; o Name continua cmdSalvar e o código não muda.' },
        { texto: 'Name', correta: false, feedback: 'Trocar o Name renomeia o controle e quebra o evento cmdSalvar_Click.' },
        { texto: 'TabIndex', correta: false, feedback: 'TabIndex muda a ordem do TAB, não o texto do botão.' },
        { texto: 'Text', correta: false, feedback: 'CommandButton não usa Text para o rótulo; o texto visível é o Caption.' },
      ],
      explicacao: '**Name** é o endereço que o código usa. **Caption** é o que o aluno lê. Mudar o texto visível é seguro; mudar o nome interno exige atualizar todo código que cita o controle.',
    },
    {
      id: 'm2.a2',
      tipo: 'ligar',
      titulo: 'Cada propriedade no seu lugar',
      enunciado: 'Ligue cada propriedade ou comando ao que ele faz no formulário.',
      pares: [
        { a: 'Name', b: 'Nome interno do controle, usado pelo código' },
        { a: 'Caption', b: 'Texto que aparece na tela para o aluno' },
        { a: 'TabIndex', b: 'Ordem em que o TAB pula entre os campos' },
        { a: 'Value', b: 'Conteúdo digitado ou selecionado no controle' },
        { a: '.Show', b: 'Comando que exibe o UserForm na tela' },
      ],
      explicacao: 'Decorar esses cinco nomes resolve a maior parte das dúvidas de "por que o código não acha o campo". O **Value** é o que vai para a planilha; o **Caption** nunca vai.',
    },
    {
      id: 'm2.a3',
      tipo: 'achar-erro',
      titulo: 'Onde está o erro de compilação?',
      enunciado: 'Este evento deveria validar o código antes de gravar, mas o VBA acusa erro de compilação. Clique na linha com problema.',
      linhas: [
        { texto: 'Private Sub cmdSalvar_Click()', erro: false },
        { texto: '    If Trim(txtCodigo.Value) == "" Then', erro: true, porque: 'O VBA compara com um sinal de igual só. Dois sinais (==) existem em outras linguagens e aqui geram erro de compilação: o certo é = "".' },
        { texto: '        MsgBox "Informe o código do produto.", vbExclamation', erro: false },
        { texto: '        txtCodigo.SetFocus', erro: false },
        { texto: '        Exit Sub', erro: false },
        { texto: '    End If', erro: false },
        { texto: 'End Sub', erro: false },
      ],
      explicacao: 'O sinal de comparação no VBA é **=**, o mesmo da atribuição. Quando o erro de compilação aparecer, a linha destacada em vermelho mostra exatamente onde olhar.',
    },
    {
      id: 'm2.a4',
      tipo: 'completar',
      titulo: 'Complete a gravação na próxima linha',
      enunciado: 'Preencha as lacunas para que o produto seja gravado na primeira linha livre da aba Produtos, com o preço convertido para número.',
      codigo: 'Set ws = ThisWorkbook.Worksheets("___1___")\nproximaLinha = ws.Cells(ws.Rows.Count, "A").End(xlUp).Row + ___2___\nws.Cells(proximaLinha, 4).Value = ___3___(txtPreco.Value)',
      lacunas: [
        { id: 1, correta: 'Produtos', opcoes: ['Produtos', 'PDV', 'Planilha1'] },
        { id: 2, correta: '1', opcoes: ['1', '0', '2'] },
        { id: 3, correta: 'CDbl', opcoes: ['CDbl', 'CStr', 'Trim'] },
      ],
      explicacao: 'O End(xlUp) sobe até o último código preenchido; somar **1** dá a linha seguinte. **CDbl** converte o texto do campo em número decimal, sem o que o preço seria gravado como texto.',
    },
    {
      id: 'm2.a5',
      tipo: 'quiz',
      titulo: 'Sub ou Function não definida',
      enunciado: 'Ao clicar em Salvar, aparece "Erro de compilação: Sub ou Function não definida" com a palavra cboCategoria destacada. O que aconteceu?',
      alternativas: [
        { texto: 'O ComboBox da tela tem outro Name, então o código não encontra cboCategoria', correta: true, feedback: 'Exato. O código procura um controle pelo nome; se o Name for ComboBox1, ele não existe para o VBA.' },
        { texto: 'Falta declarar Dim cboCategoria', correta: false, feedback: 'Controles de formulário não precisam de Dim; eles já são objetos do UserForm.' },
        { texto: 'O Initialize não foi executado', correta: false, feedback: 'Sem Initialize a lista ficaria vazia, mas o nome do controle continuaria válido.' },
        { texto: 'A aba Produtos não existe', correta: false, feedback: 'Esse problema gera "Subscrito fora do intervalo" na linha do Set, não erro de nome.' },
      ],
      explicacao: 'Sempre que o erro apontar um nome de controle, compare com a Janela de Propriedades. A solução é renomear o controle para o nome que o código espera, ou ajustar o código ao nome real — nunca os dois pela metade.',
    },
  ],

  atividadesPlanilha: [
    {
      id: 'm2.p1',
      titulo: 'Estrutura da aba Produtos',
      enunciado: 'Confira e finalize a planilha que vai receber os cadastros, antes de gravar qualquer registro.',
      requisitos: [
        'A aba se chama exatamente Produtos',
        'A1:F1 tem os seis cabeçalhos na ordem Código, Descrição, Categoria, Preço, Estoque, Data do cadastro',
        'A linha 1 está em negrito, com preenchimento e larguras ajustadas',
        'A coluna D está formatada como moeda com duas casas',
        'A coluna F está formatada como data',
      ],
      dica: 'Formate as colunas D e F antes do primeiro cadastro: o NumberFormat do código cuida da célula gravada, mas as próximas linhas herdam o formato da coluna.',
    },
    {
      id: 'm2.p2',
      titulo: 'Cinco categorias fixas no formulário',
      enunciado: 'Garanta que a lista de categorias seja sempre a mesma, sem depender de digitação manual.',
      requisitos: [
        'O UserForm_Initialize tem cinco AddItem: Bebidas, Alimentos, Higiene, Limpeza, Outros',
        'Há um Clear antes dos AddItem',
        'Abrir e fechar o formulário três vezes não duplica nenhuma categoria',
        'O Style do ComboBox está como fmStyleDropDownList e uma categoria fora da lista é recusada',
      ],
      dica: 'Com Style = DropDownList, o campo só aceita o que está na lista. Isso elimina de vez categorias escritas com grafia diferente.',
    },
    {
      id: 'm2.p3',
      titulo: 'Teste de validação completo',
      enunciado: 'Force todos os erros de propósito e registre o que acontece em cada um. Esse é o teste que prova que o formulário protege a planilha.',
      requisitos: [
        'Salvar com tudo vazio mostra "Informe o código do produto"',
        'Com só o Código preenchido, aparece o aviso da Descrição',
        'Sem categoria, aparece "Selecione uma categoria"',
        'Preço com letras é recusado com a mensagem numérica',
        'Estoque com letras também é recusado',
        'Em nenhum desses casos uma linha nova aparece na aba Produtos',
      ],
      dica: 'Anote numa folha a ordem das cinco mensagens. Se alguma não aparecer, o problema está no If correspondente, não no formulário inteiro.',
    },
  ],

  desafio: {
    titulo: 'Cadastro completo, do zero ao terceiro produto',
    enunciado: 'Feche o arquivo, abra de novo e refaça o fluxo inteiro do cadastro com quatro produtos que não sejam os do exemplo. O objetivo é provar que você repete o processo sem copiar valores.',
    requisitos: [
      'O arquivo continua salvo como .xlsm',
      'A aba Produtos tem os seis cabeçalhos na linha 1',
      'O UserForm abre pela macro AbrirCadastroProdutos',
      'O ComboBox oferece pelo menos cinco categorias',
      'Salvar impede cadastro sem Código e sem Descrição',
      'O preço é gravado como número e exibido como moeda',
      'O estoque é gravado como número inteiro',
      'Limpar apaga os campos sem fechar o formulário',
      'Fechar encerra o formulário',
      'Quatro registros novos aparecem em linhas diferentes',
    ],
    criterios: [
      'Nenhuma linha em branco aparece no meio da tabela',
      'Todas as datas da coluna F estão preenchidas',
      'Nenhum preço está alinhado à esquerda, sinal de texto',
      'O formulário abre e grava depois de fechar e reabrir o arquivo',
    ],
  },

  downloads: [
    {
      nome: 'PDV_M2_planilha.xlsx',
      descricao: 'Planilha de partida com a aba Produtos já formatada, para você começar direto pelo formulário.',
      arquivo: 'downloads/PDV_M2_planilha.xlsx',
      tipo: 'xlsx',
    },
    {
      nome: 'PDV_M2_gabarito.xlsx',
      descricao: 'Versão conferida com três produtos cadastrados, para comparar quando algo não bate.',
      arquivo: 'downloads/PDV_M2_gabarito.xlsx',
      tipo: 'xlsx',
    },
    {
      nome: 'modPDV_Modulo2.bas',
      descricao: 'Importe o .bas uma vez para criar apenas o módulo padrão; ele não cria o frmCadastroProdutos nem seus 13 controles/eventos. Crie o formulário, cole cada evento no código dele e salve como .xlsm. Revisão estática; ainda não compilado nem executado no Excel.',
      arquivo: 'downloads/modPDV_Modulo2.bas',
      tipo: 'bas',
    },
    {
      nome: 'Apostila_Encontro2.docx',
      descricao: 'Texto original do encontro, para quem prefere ler em documento.',
      arquivo: 'downloads/Apostila_Encontro2.docx',
      tipo: 'docx',
    },
  ],

  videos: [
    {
      titulo: 'Como criar um UserForm no Excel VBA',
      canal: 'Hashtag Treinamentos',
      url: 'https://www.youtube.com/results?search_query=como+criar+userform+no+excel+vba',
      trecho: '05:10–12:30',
      nota: 'Inserir o formulário, inserir controles e alterar Name e Caption.',
    },
    {
      titulo: 'Cadastro de produtos com UserForm e macro',
      canal: 'Hashtag Treinamentos',
      url: 'https://www.youtube.com/results?search_query=cadastro+de+produtos+com+userform+no+excel+macro',
      trecho: '08:00–15:40',
      nota: 'Validação de campos, próxima linha livre e gravação na planilha.',
    },
  ],

  checklist: [
    'A aba Produtos tem os seis cabeçalhos na linha 1',
    'O UserForm se chama frmCadastroProdutos',
    'Os treze controles têm os Names da tabela',
    'O TabIndex percorre Código até Estoque',
    'O Initialize preenche cinco categorias',
    'AbrirCadastroProdutos abre o formulário',
    'Salvar valida os cinco campos antes de gravar',
    'Preço e estoque são gravados como número',
    'Limpar e Fechar funcionam sem erro',
    'O cadastro de teste P001 ficou na linha 2',
  ],
};
