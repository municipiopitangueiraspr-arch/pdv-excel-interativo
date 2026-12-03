export const mod5 = {
  id: 'm5',
  numero: 5,
  titulo: 'Usabilidade, menus e manutenção: o PDV como sistema',
  resumo: 'O projeto deixa de ser um conjunto de planilhas e passa a ser um sistema: menu inicial, botões que levam a cada tela, atualização em um clique, manual na própria tela e histórico de versões com backup.',
  duracao: '3 horas',
  nivel: 'Avançado — precisa dos módulos 1 a 4 concluídos',
  projeto: 'Menu Inicio com seis botões, navegação por macros e hiperlinks, atualização geral e controle de versões',
  cor: '#107C41',
  objetivos: [
    'Conferir as abas do projeto e definir a responsabilidade de cada uma',
    'Montar a aba Inicio como menu visual, com seis botões padronizados',
    'Criar um módulo de navegação com macros de ação, sem nomes duplicados',
    'Usar hiperlinks internos como alternativa aos botões com macro',
    'Criar uma rotina de atualização que nunca deixe a tela congelada',
    'Registrar versões, manter backup datado e testar o sistema como OPERADOR e como ADMIN',
  ],
  antesDeComecar: [
    'O arquivo MeuPrimeiroPDV.xlsm com os Encontros 1 a 4 funcionando (login, cadastro, vendas, relatórios e dashboard)',
    'Excel 2019 no Windows, com macros habilitadas e a guia Desenvolvedor visível',
    'Cerca de 3 horas, em blocos de 30 a 40 minutos',
    'Uma pasta Backup ao lado da pasta do projeto — você vai criar a primeira cópia antes de tocar em qualquer coisa',
  ],

  blocos: [
    {
      id: 'b1',
      numero: '1',
      titulo: 'Antes do menu: abas, versões e a regra de navegação',
      sub: 'Organização · 20 min',
      tipo: 'pratica',
      tempo: '20 min',
      porQue: 'Menu é só a superfície. Se as abas não têm nome fixo e responsabilidade clara, o primeiro botão que você criar já aponta para o lugar errado — e o erro aparece como "Erro 9", que não explica nada.',
      paragrafos: [
        'Até aqui você construiu peças separadas: uma tela de cadastro, uma base de vendas, relatórios, dashboard e um controle de acesso. Neste encontro as peças viram um sistema, e sistema tem porta de entrada, mapa e histórico.',
        'O mapa são as abas. Cada uma precisa de um nome exato, porque o código vai repetir esse nome letra por letra: **ThisWorkbook.Worksheets("Relatórios")** só funciona se a aba se chamar exatamente Relatórios, com acento e maiúscula.',
        'O histórico é a aba **Versões**. Ela parece burocracia até o dia em que uma alteração quebra o dashboard e você precisa saber o que mudou, quando e qual arquivo ainda funcionava.',
      ],
      lista: [
        { titulo: 'Inicio', texto: 'Menu principal e instruções. É a primeira tela depois do login e o único lugar de onde o operador precisa partir.' },
        { titulo: 'Produtos, Vendas, Relatórios, Dashboard', texto: 'Telas de trabalho. Visíveis conforme o perfil do usuário.' },
        { titulo: 'Usuários e LogAcessos', texto: 'Área técnica: cadastro de perfis e auditoria de login. Só ADMIN vê.' },
        { titulo: 'Versões', texto: 'Histórico de alterações com data, responsável e qual backup corresponde àquela versão.' },
      ],
      passos: [
        {
          n: 1,
          acao: 'Faça a cópia de trabalho do Encontro 4.',
          detalhe: 'Abra o **MeuPrimeiroPDV.xlsm** e use **Arquivo → Salvar Como**. Chame a cópia de **MeuPrimeiroPDV_E5.xlsm**, mantenha o tipo **Pasta de Trabalho Habilitada para Macro do Excel (*.xlsm)** e salve na pasta do projeto. O arquivo original fica intocado como ponto de retorno.',
          conferir: 'A barra de título mostra MeuPrimeiroPDV_E5.xlsm e o arquivo original continua na pasta, fechado e sem alterações.',
          erros: [
            {
              sintoma: 'O Excel diz que não pode salvar porque o arquivo está aberto em outro lugar',
              causa: 'A mesma pasta de trabalho está aberta em outra janela ou em outra máquina da rede.',
              solucao: [
                'Feche todas as janelas do Excel e confira na barra de tarefas se sobrou alguma.',
                'Abra de novo o arquivo original e refaça o Salvar Como.',
                'Se estiver em pasta compartilhada, copie o arquivo para o seu computador antes de trabalhar.',
              ],
            },
            {
              sintoma: 'A barra de título continua mostrando o nome antigo',
              causa: 'Você usou CTRL + S em vez de Salvar Como.',
              solucao: [
                'Vá em Arquivo → Salvar Como.',
                'Digite MeuPrimeiroPDV_E5 no campo Nome do arquivo.',
                'Confirme que o Tipo é .xlsm antes de clicar em Salvar.',
              ],
            },
          ],
        },
        {
          n: 2,
          acao: 'Confira as sete abas principais do sistema.',
          detalhe: 'Percorra a barra de abas e confirme os nomes exatos: **Inicio**, **Produtos**, **Vendas**, **Relatórios**, **Dashboard**, **Usuários** e **LogAcessos**. A aba de apoio **Como usar** não entra nessa contagem. A planilha de exercício do Módulo 5 já traz **Versões** e o registro inicial 1.0; reutilize-os em vez de criar duplicatas. O gabarito representa o estado final e pode conter versões futuras.',
          conferir: 'As sete abas principais existem com a grafia exata; Como usar é reconhecida como apoio e há no máximo uma aba Versões.',
          erros: [
            {
              sintoma: 'Falta a aba Dashboard',
              causa: 'Ela pode ter ficado com outro nome ou dentro de outro arquivo.',
              solucao: [
                'Clique no + ao lado das abas para inserir uma planilha.',
                'Renomeie para Dashboard e refaça a montagem do módulo 4.',
                'Antes de seguir, confira se os gráficos e indicadores estão nela.',
              ],
            },
            {
              sintoma: 'A aba se chama Relatorios, sem acento',
              causa: 'Foi criada sem acento em algum encontro anterior.',
              solucao: [
                'Renomeie agora para Relatórios, com acento.',
                'Anote a mudança: qualquer macro antiga que use o nome sem acento vai falhar.',
                'No bloco 5 você vai aprender a procurar o nome antigo dentro do código.',
              ],
            },
            {
              sintoma: 'Existem duas abas parecidas, como Vendas e Vendas (2)',
              causa: 'Uma planilha foi copiada em vez de criada.',
              solucao: [
                'Confira qual das duas tem os dados reais.',
                'Renomeie a correta e exclua a outra.',
                'Faça um backup antes de excluir qualquer coisa.',
              ],
            },
          ],
        },
        {
          n: 3,
          acao: 'Prepare a aba Versões sem criar duplicata.',
          detalhe: 'Procure **Versões** na barra. Se já existir — como no arquivo de exercício do Módulo 5 — use essa aba; não crie outra. Se estiver ausente, clique no **+**, renomeie a nova planilha para **Versões** e então arraste-a para o fim da lista. Ela é documentação técnica, não tela de operação.',
          conferir: 'Existe exatamente uma aba Versões, no fim da barra; se ela veio do arquivo de apoio, foi reutilizada.',
          erros: [
            {
              sintoma: 'O nome não é aceito',
              causa: 'Nome com espaço extra, com dois-pontos ou maior que 31 caracteres.',
              solucao: [
                'Digite só Versões, sem espaço antes ou depois.',
                'Evite dois-pontos, barra, asterisco e colchetes no nome da aba.',
                'Confirme com ENTER.',
              ],
            },
            {
              sintoma: 'Ficou uma aba chamada Planilha1 no meio do projeto',
              causa: 'A nova planilha foi criada e o nome não foi trocado.',
              solucao: [
                'Clique com o botão direito na aba e escolha Renomear.',
                'Digite Versões e arraste a aba para o fim.',
              ],
            },
          ],
        },
        {
          n: 4,
          acao: 'Confira e complete os cabeçalhos da aba Versões.',
          detalhe: 'Na linha 1, confirme **Versão** em A1, **Data** em B1, **Alteração** em C1, **Responsável** em D1 e **Backup** em E1. Se a planilha estiver vazia, digite os títulos; se já estiverem preenchidos, não os repita. Deixe a linha em negrito, com fundo cinza claro e borda fina. Ajuste a largura da coluna C e use **Exibir → Congelar Linhas Superiores**.',
          conferir: 'A linha 1 tem uma única cópia dos cinco títulos, em negrito, e continua visível quando você rola a planilha.',
          erros: [
            {
              sintoma: 'Os títulos ficaram em colunas trocadas',
              causa: 'A digitação começou em outra célula.',
              solucao: [
                'Selecione A1:E1 e apague o conteúdo.',
                'Clique em A1 e digite com TAB entre um título e outro.',
                'Pressione ENTER no fim da linha.',
              ],
            },
            {
              sintoma: 'Congelar Linhas Superiores deixou as colunas travadas também',
              causa: 'Você usou Congelar Painéis com a célula A2 selecionada.',
              solucao: [
                'Clique em Exibir → Congelar Painéis → descongelar.',
                'Selecione a célula A1 e use Congelar Linhas Superiores.',
              ],
            },
          ],
          dica: 'Prefira **Congelar Linhas Superiores** a **Congelar Painéis**: o primeiro comando só prende as linhas, que é o que você quer num histórico.',
        },
        {
          n: 5,
          acao: 'Confirme o registro 1.0 e escreva a regra de navegação.',
          detalhe: 'O arquivo de exercício começa com uma única linha **1.0** na linha 2. Atualize essa mesma linha com a data de hoje (**CTRL + ;**), **Menu inicial e navegação**, seu nome e o nome exato do backup do Encontro 4; não acrescente ainda as versões futuras mostradas no gabarito (estado final). Se sua própria planilha ainda não tem a linha 1.0, preencha a linha 2 uma única vez. Formate a coluna Data como data curta. Depois escreva em **G1**: **Inicio é a porta de entrada; toda tela principal tem botão Início**.',
          conferir: 'Existe uma única linha 1.0 com data, alteração, responsável e backup corretos, e a regra está escrita na aba.',
          erros: [
            {
              sintoma: 'CTRL + ; não insere nada',
              causa: 'O atalho depende do teclado e da configuração regional.',
              solucao: [
                'Digite =HOJE() na célula e pressione ENTER.',
                'Copie a célula e use Colar Especial → Valores, para a data parar de mudar.',
                'Formate a coluna como data curta.',
              ],
            },
            {
              sintoma: 'A data apareceu como 46389',
              causa: 'A célula está formatada como número.',
              solucao: [
                'Selecione a coluna Data.',
                'Página Inicial → Formato de Número → Data Curta.',
              ],
            },
          ],
        },
      ],
      checkpoint: {
        titulo: 'Organização pronta quando',
        itens: [
          'A cópia MeuPrimeiroPDV_E5.xlsm está aberta e o original está intacto',
          'As sete abas principais existem com a grafia correta',
          'Existe uma única aba Versões com os cinco cabeçalhos',
          'A linha 1.0 está registrada uma vez e a regra de navegação está escrita',
        ],
      },
    },

    {
      id: 'b2',
      numero: '2',
      titulo: 'O menu visual: seis botões na aba Inicio',
      sub: 'Prática · 35 min',
      tipo: 'pratica',
      tempo: '35 min',
      porQue: 'O operador não deveria precisar conhecer a barra de abas. Um menu com seis botões do mesmo tamanho resolve isso em uma tela — desde que o clique funcione no primeiro teste, sem dúvida.',
      paragrafos: [
        'O menu é uma tela, não uma lista de links. Ele precisa de um título forte, uma área clara de ações e botões que digam o que fazem. **Abrir cadastro de produtos** comunica melhor que **Produtos** quando o usuário não conhece o sistema.',
        'Tudo neste bloco é aparência: células, formas e alinhamento. A parte que faz funcionar entra no próximo bloco. Separar as duas coisas evita a confusão clássica de tentar depurar um botão que ainda não tem macro.',
      ],
      lista: [
        { titulo: 'Formas, não controles', texto: 'Use Inserir → Formas. Botões de Formulário e ActiveX existem, mas misturar os três tipos sem necessidade deixa a manutenção confusa.' },
        { titulo: 'Mesmo tamanho, mesma fonte', texto: 'Altura 1,3 cm e largura 5 cm para todos. O olho percebe 2 mm de diferença e a tela parece amadora.' },
        { titulo: 'Texto e nome interno', texto: 'O que o aluno lê (VENDAS) e o nome que o código usa (btnVendas) são coisas diferentes. Trocar o texto não quebra nada; trocar o nome interno, sim.' },
      ],
      passos: [
        {
          n: 1,
          acao: 'Prepare a aba Inicio.',
          detalhe: 'Vá para a aba **Inicio**. Em **Exibir**, desmarque **Linhas de Grade**. Selecione as colunas **B até J** (clique em B e arraste até J), clique com o botão direito no cabeçalho e escolha **Largura da Coluna**: **11**. Deixe o zoom em 100%.',
          conferir: 'A aba está branca, sem grade, com colunas largas e iguais.',
          erros: [
            {
              sintoma: 'As linhas de grade continuam aparecendo',
              causa: 'A opção foi alterada em outra planilha — ela vale por aba, não pelo arquivo.',
              solucao: [
                'Confirme que a aba ativa é a Inicio.',
                'Refaça Exibir → Linhas de Grade.',
                'Se usar tema escuro do Office, as linhas podem ficar quase invisíveis: confira também a cor.',
              ],
            },
            {
              sintoma: 'As colunas ficaram mais estreitas do que eu queria',
              causa: 'A largura foi digitada como 1,1 em vez de 11.',
              solucao: [
                'Selecione as colunas de novo.',
                'Botão direito → Largura da Coluna → digite 11 e confirme com OK.',
              ],
            },
          ],
        },
        {
          n: 2,
          acao: 'Escreva o título e o subtítulo.',
          detalhe: 'Na célula **C2**, digite **SISTEMA PDV** em caixa alta, fonte **Segoe UI**, tamanho **26**, negrito, cor **verde #107C41**, alinhado à esquerda. Na célula **C3**, digite **Menu principal** em tamanho 12, cinza escuro, sem negrito.',
          conferir: 'O título ocupa a parte superior da tela com o subtítulo logo abaixo, os dois alinhados à esquerda.',
          erros: [
            {
              sintoma: 'O título vaza para a célula vizinha e fica cortado',
              causa: 'A célula D2 tem conteúdo, então o texto não pode transbordar.',
              solucao: [
                'Selecione C2:J2 e use Página Inicial → Mesclar e Centralizar.',
                'Se preferir não mesclar, aumente a largura da coluna C.',
                'Repita para o subtítulo em C3:J3.',
              ],
            },
            {
              sintoma: 'A fonte Segoe UI não aparece na lista',
              causa: 'A lista de fontes rola, e o nome pode estar em outra posição.',
              solucao: [
                'Clique na caixa de fonte e digite o nome diretamente.',
                'Se a fonte não existir na máquina, use Calibri — o importante é manter a mesma em todas as telas.',
              ],
            },
          ],
        },
        {
          n: 3,
          acao: 'Delimite a área dos botões.',
          detalhe: 'Selecione **C6:J18** e aplique um fundo cinza muito claro (**Página Inicial → Cor de Preenchimento**) com borda fina cinza (**Bordas → Todas as Bordas**, estilo fino). Essa área é só a moldura: os botões vão flutuar por cima dela.',
          conferir: 'Existe um retângulo claro delimitando a região onde os seis botões vão ficar.',
          erros: [
            {
              sintoma: 'A borda ficou grossa e preta',
              causa: 'O estilo de linha selecionado foi o grosso.',
              solucao: [
                'Com C6:J18 selecionado, vá em Bordas → Mais Bordas.',
                'Escolha Estilo Fino e Cor cinza.',
                'Clique em Contorno e em Internas.',
              ],
            },
            {
              sintoma: 'O preenchimento não aparece na área',
              causa: 'Existe uma forma selecionada por cima das células.',
              solucao: [
                'Clique numa célula fora da área para desmarcar a forma.',
                'Selecione C6:J18 de novo e aplique o preenchimento.',
              ],
            },
          ],
        },
        {
          n: 4,
          acao: 'Desenhe o primeiro botão.',
          detalhe: 'Vá em **Inserir → Formas → Retângulo com Cantos Arredondados** e desenhe sobre **C6:E8**. Botão direito → **Editar Texto** → digite **CADASTRO DE PRODUTOS**. Na guia **Formato da Forma**, ajuste altura **1,3 cm** e largura **5 cm**.',
          conferir: 'Existe um botão arredondado com o texto CADASTRO DE PRODUTOS na primeira posição da área.',
          erros: [
            {
              sintoma: 'Não consigo desenhar, só seleciono células',
              causa: 'A ferramenta de forma não ficou ativa.',
              solucao: [
                'Vá em Inserir → Formas e clique na miniatura do retângulo.',
                'Só depois arraste na planilha, da esquerda para a direita.',
              ],
            },
            {
              sintoma: 'O texto não cabe no botão',
              causa: 'Fonte grande demais para a altura de 1,3 cm.',
              solucao: [
                'Selecione o texto e reduza para 10 ou 11.',
                'Ou aumente a largura do botão para 5,5 cm.',
                'Mantenha o mesmo tamanho em todos os botões.',
              ],
            },
          ],
          dica: 'Segure **SHIFT** enquanto desenha para criar um quadrado perfeito, ou **ALT** para encaixar a forma nas bordas das células.',
        },
        {
          n: 5,
          acao: 'Crie os outros cinco botões.',
          detalhe: 'Selecione o botão, use **CTRL + C** e **CTRL + V** cinco vezes. Organize em duas colunas de três linhas dentro de C6:J18. Troque os textos, um por um: **VENDAS**, **RELATÓRIOS**, **DASHBOARD**, **ATUALIZAR** e **SAIR**.',
          conferir: 'Seis botões na área, com os textos exatos e sem sobreposição.',
          erros: [
            {
              sintoma: 'A cópia ficou em cima do original',
              causa: 'O Excel cola com deslocamento de poucos pixels.',
              solucao: [
                'Arraste a cópia pela borda até a posição desejada.',
                'Repita antes de criar a próxima cópia, para não empilhar seis formas no mesmo ponto.',
              ],
            },
            {
              sintoma: 'Dois botões com o mesmo texto',
              causa: 'A cópia foi feita e o texto não foi trocado.',
              solucao: [
                'Clique na borda do botão errado.',
                'Editar Texto e digite o texto correto.',
                'Confira os seis, de cima para baixo, antes de seguir.',
              ],
            },
          ],
        },
        {
          n: 6,
          acao: 'Padronize cores, fonte e alinhamento.',
          detalhe: 'Selecione os seis com **CTRL** pressionado. Aplique fonte **Segoe UI 11 negrito branco**, preenchimento verde **#107C41** e **Contorno da Forma → Sem Contorno**. No **SAIR**, use um vermelho escuro e deixe-o sozinho na última posição. Depois use **Formatar → Alinhar → Alinhar ao Meio** e **Distribuir Horizontalmente** em cada linha.',
          conferir: 'Os seis botões têm o mesmo tamanho, a mesma fonte e o mesmo alinhamento; o SAIR é o único vermelho.',
          erros: [
            {
              sintoma: 'Só um botão fica selecionado',
              causa: 'O CTRL foi solto entre os cliques.',
              solucao: [
                'Clique no primeiro botão.',
                'Mantenha CTRL pressionado até o último clique.',
                'Só então solte a tecla e aplique a formatação.',
              ],
            },
            {
              sintoma: 'Distribuir Horizontalmente espalhou os botões para fora da área',
              causa: 'Os botões das pontas estavam fora da posição final.',
              solucao: [
                'Desfaça com CTRL + Z.',
                'Posicione manualmente o primeiro e o último botão da linha.',
                'Aplique Alinhar ao Meio e depois Distribuir Horizontalmente.',
              ],
            },
          ],
          dica: 'Botão vermelho para SAIR não é decoração: é a única ação do menu que fecha o arquivo. Deixá-lo separado reduz clique acidental.',
        },
        {
          n: 7,
          acao: 'Dê nome interno aos botões.',
          detalhe: 'Página Inicial → **Localizar e Selecionar → Painel de Seleção**. Dê dois cliques no nome de cada forma e renomeie: **btnProdutos**, **btnVendas**, **btnRelatorios**, **btnDashboard**, **btnAtualizar**, **btnSair**.',
          conferir: 'O Painel de Seleção mostra os seis nomes, cada um correspondendo ao texto do botão.',
          erros: [
            {
              sintoma: 'Aparece a mensagem "O nome já está em uso"',
              causa: 'Outra forma ou tabela já usa esse nome.',
              solucao: [
                'Veja no Painel de Seleção qual objeto tem o nome.',
                'Renomeie o objeto antigo.',
                'Volte e aplique o nome no botão.',
              ],
            },
            {
              sintoma: 'Não consigo editar o nome',
              causa: 'O duplo clique foi lento ou caiu fora do texto.',
              solucao: [
                'Dê dois cliques rápidos exatamente sobre o nome.',
                'Se não funcionar, selecione a forma e use a Caixa de Nome, à esquerda da barra de fórmulas.',
              ],
            },
          ],
        },
      ],
      checkpoint: {
        titulo: 'Menu pronto quando',
        itens: [
          'A aba Inicio está sem grade, com título e subtítulo',
          'Existem seis botões na área C6:J18',
          'Todos têm o mesmo tamanho, fonte e alinhamento',
          'O SAIR é o único vermelho e está separado',
          'Os seis objetos têm nome btn... no Painel de Seleção',
        ],
      },
    },

    {
      id: 'b3',
      numero: '3',
      titulo: 'Módulo de navegação — e o conflito de nomes',
      sub: 'Prática · 40 min',
      tipo: 'pratica',
      tempo: '40 min',
      porQue: 'Aqui o menu começa a agir. E aqui está a armadilha deste encontro: uma macro com o mesmo nome de outra já existente derruba a compilação do projeto inteiro, não só daquele botão.',
      paragrafos: [
        'A apostila original propõe criar um **Public Sub AbrirCadastroProdutos()** que só ativa a aba Produtos. O problema é que o Encontro 2 já tem uma macro com esse nome, que abre o **frmCadastroProdutos**. O VBA não aceita dois procedimentos públicos com o mesmo nome no mesmo projeto: a compilação para com **nome ambíguo detectado** e nenhum botão funciona até você resolver.',
        'A solução é a mais simples: nomes diferentes para ações diferentes. A macro do Encontro 2 continua sendo a única **AbrirCadastroProdutos**, e o menu chama **IrParaProdutos**, que só ativa a aba. Se você quiser que o formulário abra junto, descomente a chamada dentro de IrParaProdutos — sem criar uma terceira macro.',
        'Todas as macros de navegação vão para um módulo padrão, nunca para o código da planilha nem para dentro de um UserForm. Macro **Private** ou dentro de UserForm não aparece na lista de Atribuir Macro.',
      ],
      lista: [
        { titulo: 'IrParaInicio', texto: 'Ativa a aba Inicio. É a macro do botão de retorno, presente em todas as telas.' },
        { titulo: 'IrParaProdutos', texto: 'Ativa a aba Produtos. Substitui a AbrirCadastroProdutos do Encontro 5, que colidia com a do Encontro 2.' },
        { titulo: 'AbrirVendas, AbrirRelatorios, AbrirDashboard', texto: 'Uma macro por tela, com nome que começa por um verbo.' },
        { titulo: 'SairDoSistema', texto: 'Pergunta antes de fechar e salva somente se o usuário confirmar.' },
      ],
      passos: [
        {
          n: 1,
          acao: 'Crie o módulo modNavegacao.',
          detalhe: 'Pressione **ALT + F11**. No Project Explorer, clique no **VBAProject (MeuPrimeiroPDV_E5.xlsm)** e use **Inserir → Módulo**. Com o módulo selecionado, pressione **F4** e troque o nome **Módulo1** por **modNavegacao** na propriedade (Nome).',
          conferir: 'A árvore mostra Modules → modNavegacao e a área branca à direita está pronta para digitar.',
          erros: [
            {
              sintoma: 'O módulo apareceu dentro de outro projeto',
              causa: 'O clique selecionou o VBAProject de outro arquivo aberto.',
              solucao: [
                'Feche os outros arquivos do Excel ou clique no projeto certo.',
                'Use Inserir → Módulo de novo.',
                'Se o módulo foi para o lugar errado, clique nele e use Arquivo → Remover modNavegacao.',
              ],
            },
            {
              sintoma: 'Não encontro a propriedade Nome',
              causa: 'A Janela de Propriedades está fechada.',
              solucao: [
                'Pressione F4 para abrir a Janela de Propriedades.',
                'Selecione o módulo na árvore.',
                'Edite o campo (Nome) e pressione ENTER.',
              ],
            },
          ],
        },
        {
          n: 2,
          acao: 'Escreva Option Explicit e a macro de retorno.',
          detalhe: 'Na primeira linha do módulo, digite **Option Explicit**. Ele obriga a declarar toda variável antes de usar — inclusive a resposta do MsgBox, mais adiante. Cole o procedimento abaixo.',
          codigo: "Option Explicit\n\nPublic Sub IrParaInicio()\n    ThisWorkbook.Worksheets(\"Inicio\").Activate\nEnd Sub",
          conferir: 'O módulo começa com Option Explicit e tem um único Sub chamado IrParaInicio.',
          erros: [
            {
              sintoma: 'Erro de compilação: "Variável não definida"',
              causa: 'O Option Explicit está ativo e alguma variável foi usada sem Dim.',
              solucao: [
                'Pressione F5 e leia qual nome o VBA destacou.',
                'Declare com Dim nome As String antes de usar.',
                'Compile de novo com Depurar → Compilar Projeto VBA.',
              ],
            },
            {
              sintoma: 'Option Explicit apareceu depois de um Sub',
              causa: 'Foi colado no lugar errado.',
              solucao: [
                'Mova a linha para o topo do módulo, antes do primeiro Sub.',
                'As declarações de módulo precisam vir antes de qualquer procedimento.',
              ],
            },
          ],
          dica: 'Para ligar o Option Explicit em todo módulo novo automaticamente: Ferramentas → Opções → Editor → marque **Exigir Declaração de Variável**.',
        },
        {
          n: 3,
          acao: 'Crie IrParaProdutos e entenda o conflito de nomes.',
          detalhe: 'Não crie uma segunda **AbrirCadastroProdutos**. A do Encontro 2 abre o formulário e continua sendo a única com esse nome. A macro do menu se chama **IrParaProdutos** e deixa a chamada do formulário como comentário, para você decidir.',
          codigo: "Public Sub IrParaProdutos()\n    ThisWorkbook.Worksheets(\"Produtos\").Activate\n    ' A macro AbrirCadastroProdutos já existe no módulo do Encontro 2.\n    ' Não crie outra com esse nome: o projeto deixa de compilar.\n    ' Para abrir o formulário junto, descomente a linha abaixo:\n    ' AbrirCadastroProdutos\nEnd Sub",
          conferir: 'Existe IrParaProdutos no modNavegacao, e a única AbrirCadastroProdutos do projeto é a do Encontro 2.',
          erros: [
            {
              sintoma: 'Erro de compilação: nome ambíguo detectado',
              causa: 'Existem dois procedimentos públicos com o mesmo nome em módulos diferentes do mesmo projeto.',
              solucao: [
                'No editor, use CTRL + F e procure AbrirCadastroProdutos.',
                'Apague a versão nova, que só ativa a aba, e mantenha a do Encontro 2.',
                'Renomeie o procedimento do menu para IrParaProdutos e atualize a macro atribuída ao botão.',
              ],
            },
            {
              sintoma: 'Descomentei a chamada e o formulário abre duas vezes',
              causa: 'A macro do Encontro 2 já é chamada por outro evento ou por outra linha do código.',
              solucao: [
                'Deixe a chamada comentada e abra o formulário só pelo menu.',
                'Ou procure chamadas duplicadas com CTRL + F no projeto.',
                'Teste com F5 antes de atribuir ao botão.',
              ],
            },
          ],
          dica: 'Regra de ouro: um nome, uma macro. Antes de criar um Sub, digite o nome no editor e use CTRL + F para ver se ele já existe no projeto.',
        },
        {
          n: 4,
          acao: 'Crie as macros das outras três telas.',
          detalhe: 'Abaixo do End Sub anterior, cole as três macros. Repare que o nome da aba Relatórios leva acento e que o nome do Sub, não: **AbrirRelatorios** sem acento, **Worksheets("Relatórios")** com acento.',
          codigo: "Public Sub AbrirVendas()\n    ThisWorkbook.Worksheets(\"Vendas\").Activate\nEnd Sub\n\nPublic Sub AbrirRelatorios()\n    ThisWorkbook.Worksheets(\"Relatórios\").Activate\nEnd Sub\n\nPublic Sub AbrirDashboard()\n    ThisWorkbook.Worksheets(\"Dashboard\").Activate\nEnd Sub",
          conferir: 'Depurar → Compilar Projeto VBA termina sem mensagem de erro.',
          erros: [
            {
              sintoma: 'Erro 9 - índice fora do intervalo ao rodar AbrirRelatorios',
              causa: 'O nome dentro de Worksheets("...") não é igual ao nome real da aba.',
              solucao: [
                'Volte ao Excel e confira a grafia exata da aba, com acento.',
                'Corrija o texto dentro das aspas no código.',
                'Compile e teste de novo com F5.',
              ],
            },
            {
              sintoma: 'As macros novas não aparecem na janela Atribuir Macro',
              causa: 'Foram declaradas como Private ou estão dentro de um UserForm.',
              solucao: [
                'Troque Private Sub por Public Sub.',
                'Mova o código para o modNavegacao.',
                'Lembre que procedimentos com parâmetros também não aparecem na lista.',
              ],
            },
          ],
        },
        {
          n: 5,
          acao: 'Crie SairDoSistema com confirmação.',
          detalhe: 'A caixa usa **vbQuestion + vbYesNo**: o usuário vê um ponto de interrogação e dois botões, Sim e Não. O arquivo só fecha se a resposta for **vbYes**. O título da caixa é **Encerrar PDV**.',
          codigo: "Public Sub SairDoSistema()\n    Dim resposta As VbMsgBoxResult\n    resposta = MsgBox(\"Deseja salvar e fechar o sistema?\", _\n                      vbQuestion + vbYesNo, \"Encerrar PDV\")\n    If resposta = vbYes Then\n        ThisWorkbook.Close SaveChanges:=True\n    End If\nEnd Sub",
          conferir: 'F5 na macro abre a caixa "Encerrar PDV" com os botões Sim e Não; clicar em Não mantém o arquivo aberto.',
          erros: [
            {
              sintoma: 'Cliquei em Não e o arquivo fechou mesmo assim',
              causa: 'A comparação está errada, como If resposta = vbNo ou If resposta <> vbNo.',
              solucao: [
                'Confira a linha: If resposta = vbYes Then.',
                'Se o fechamento estiver fora do If, mova-o para dentro.',
                'Teste as duas respostas antes de atribuir ao botão.',
              ],
            },
            {
              sintoma: 'Erro de compilação: esperado: =',
              causa: 'A resposta foi comparada com dois sinais de igual ou o sinal foi esquecido.',
              solucao: [
                'No VBA, atribuição e comparação usam um único sinal de igual.',
                'Reescreva a linha resposta = MsgBox(...).',
              ],
            },
          ],
          dica: 'Para testar o Sair sem fechar tudo: comente temporariamente a linha ThisWorkbook.Close, rode o teste, confira a caixa e depois descomente.',
        },
        {
          n: 6,
          acao: 'Atribua as macros aos cinco botões que já têm ação.',
          detalhe: 'Volte ao Excel com **ALT + F11**. Clique na borda de um botão, botão direito → **Atribuir Macro** → escolha a macro → OK. Mapa: CADASTRO DE PRODUTOS → **IrParaProdutos**; VENDAS → **AbrirVendas**; RELATÓRIOS → **AbrirRelatorios**; DASHBOARD → **AbrirDashboard**; SAIR → **SairDoSistema**. O ATUALIZAR fica sem macro até o bloco 5.',
          conferir: 'CADASTRO DE PRODUTOS, VENDAS, RELATÓRIOS, DASHBOARD e SAIR têm a macro correta; ATUALIZAR continua sem macro até o bloco 5.',
          erros: [
            {
              sintoma: 'A opção Atribuir Macro não aparece',
              causa: 'A forma está em modo de edição de texto ou o arquivo não é .xlsm.',
              solucao: [
                'Clique fora da forma e depois na borda dela.',
                'Confirme a extensão na barra de título.',
                'Se for .xlsx, use Salvar Como para .xlsm.',
              ],
            },
            {
              sintoma: 'A lista de macros está vazia ou incompleta',
              causa: 'A janela está filtrando por outra pasta de trabalho.',
              solucao: [
                'Em "Macros em:", escolha Esta Pasta de Trabalho.',
                'Confirme que os Subs são Public e estão no modNavegacao.',
                'Reabra a caixa Atribuir Macro.',
              ],
            },
          ],
        },
        {
          n: 7,
          acao: 'Teste as cinco ações já atribuídas.',
          detalhe: 'Clique numa célula vazia antes de cada teste, para sair do modo de seleção da forma. Teste CADASTRO, VENDAS, RELATÓRIOS e DASHBOARD e confira o destino. Volte para Inicio pela aba — o botão Início só existe no próximo bloco. Deixe o SAIR para o fim, porque ele fecha o arquivo. Não teste ATUALIZAR ainda: a macro será atribuída no bloco 5.',
          conferir: 'Os quatro botões de tela levam às abas certas, SAIR mostra a confirmação e ATUALIZAR segue sem macro até o bloco 5.',
          erros: [
            {
              sintoma: 'O botão só fica selecionado e nada acontece',
              causa: 'O clique aconteceu com a forma em modo de seleção.',
              solucao: [
                'Clique numa célula vazia.',
                'Clique no botão uma vez, com o botão esquerdo.',
                'Se continuar, confira a atribuição no passo 6.',
              ],
            },
            {
              sintoma: 'Dois botões abrem a mesma aba',
              causa: 'A mesma macro foi atribuída nos dois.',
              solucao: [
                'Abra Atribuir Macro no botão errado.',
                'Escolha a macro correspondente ao texto.',
                'Teste os dois de novo.',
              ],
            },
            {
              sintoma: 'Aparece "As macros foram desabilitadas"',
              causa: 'O arquivo foi baixado ou está em uma pasta não confiável.',
              solucao: [
                'Na barra amarela, clique em Habilitar Conteúdo.',
                'Se a barra não aparecer, feche o arquivo, botão direito → Propriedades → Desbloquear.',
                'Ou confie na pasta em Arquivo → Opções → Central de Confiabilidade.',
              ],
            },
          ],
        },
      ],
      checkpoint: {
        titulo: 'Navegação funcionando quando',
        itens: [
          'O modNavegacao começa com Option Explicit',
          'Existe uma única AbrirCadastroProdutos no projeto — a do Encontro 2',
          'Depurar → Compilar Projeto VBA não acusa erro',
          'As quatro telas abrem pelo menu, SAIR pede confirmação e ATUALIZAR aguarda a macro do bloco 5',
          'O SAIR pede confirmação com Sim e Não',
        ],
      },
    },

    {
      id: 'b4',
      numero: '4',
      titulo: 'Botão Início e hiperlinks: dois caminhos de volta',
      sub: 'Prática · 25 min',
      tipo: 'pratica',
      tempo: '25 min',
      porQue: 'Quem entra por um botão precisa de um caminho de volta. Sem ele, o operador fecha o arquivo e abre de novo só para voltar ao menu — e isso vira reclamação na primeira semana.',
      paragrafos: [
        'O PDV vai ter duas formas de navegação, e elas resolvem problemas diferentes. A **macro** executa uma ação: abre formulário, pede confirmação, verifica perfil, atualiza dados. O **hiperlink** salta: leva direto a uma aba ou célula e funciona mesmo com macros desabilitadas.',
        'Na prática, você usa as duas. O menu de ações é macro. O atalho para o manual, para a aba Versões ou para o dashboard é hiperlink — mais simples, sem código e resistente a bloqueio de VBA.',
      ],
      lista: [
        { titulo: 'Botão Início', texto: 'Uma forma pequena, sempre no mesmo canto, com a macro IrParaInicio. Presente em Produtos, Vendas, Relatórios e Dashboard.' },
        { titulo: 'Hiperlink em forma', texto: 'Botão direito → Link → Colocar neste documento → escolha a aba e a célula.' },
        { titulo: 'Hiperlink por fórmula', texto: '=HIPERLINK("#Dashboard!A1";"Abrir dashboard"). O # indica destino dentro do próprio arquivo.' },
      ],
      passos: [
        {
          n: 1,
          acao: 'Coloque o botão Início na aba Produtos.',
          detalhe: 'Vá para **Produtos**. Inserir → Formas → **Retângulo com Cantos Arredondados** pequeno (altura **0,8 cm**, largura **2 cm**), no canto superior direito, fora de qualquer tabela. Texto **Início**, fonte 10 negrito branco, preenchimento cinza escuro. Botão direito → Atribuir Macro → **IrParaInicio**.',
          conferir: 'O botão Início aparece no canto superior direito da aba Produtos e, ao clicar, leva ao menu.',
          erros: [
            {
              sintoma: 'O botão ficou por cima do cabeçalho da tabela',
              causa: 'A posição escolhida coincide com a área de dados.',
              solucao: [
                'Arraste a forma para uma coluna vazia à direita da tabela.',
                'Confira com o zoom em 100% se ela não cobre nenhum título.',
                'Mantenha a mesma posição relativa nas outras telas.',
              ],
            },
            {
              sintoma: 'O texto Início ficou cortado',
              causa: 'Largura pequena demais para a fonte.',
              solucao: [
                'Aumente a largura para 2,2 cm.',
                'Ou reduza a fonte para 9.',
                'Centralize o texto na forma.',
              ],
            },
          ],
        },
        {
          n: 2,
          acao: 'Copie o botão para as outras telas principais.',
          detalhe: 'CTRL + C na forma, vá para **Vendas**, CTRL + V. Repita em **Relatórios** e **Dashboard**. Mantenha o mesmo canto e a mesma distância da borda. Depois de colar, clique no botão de cada aba e confirme que ele volta para Inicio.',
          conferir: 'As quatro telas principais têm um botão Início na mesma posição, e todos funcionam.',
          erros: [
            {
              sintoma: 'O botão foi colado como imagem, sem macro',
              causa: 'A cópia foi feita como imagem (Colar como Imagem) em vez de copiar a forma.',
              solucao: [
                'Apague a imagem colada.',
                'Volte à aba Produtos, selecione a forma pela borda e copie com CTRL + C.',
                'Cole com CTRL + V normal, não com Colar Especial.',
              ],
            },
            {
              sintoma: 'No Dashboard o botão cobriu o gráfico',
              causa: 'A posição relativa caiu sobre a área do gráfico.',
              solucao: [
                'Arraste o botão para a faixa de título do dashboard.',
                'Se precisar, redimensione o gráfico para liberar o canto.',
                'Nunca deixe botão sobre gráfico: ele bloqueia o clique no gráfico.',
              ],
            },
          ],
        },
        {
          n: 3,
          acao: 'Crie um hiperlink interno em uma forma.',
          detalhe: 'Na aba Inicio, crie uma forma pequena abaixo da área de botões com o texto **Como usar**. Botão direito → **Link** (ou Hiperlink) → **Colocar neste documento** → selecione a planilha visível **Como usar** → em "Digite a referência da célula", **A1** → OK. Não aponte para Versões: essa aba técnica ficará oculta para OPERADOR.',
          conferir: 'Ao passar o mouse sobre a forma, aparece a mãozinha e o destino interno Como usar!A1, acessível aos dois perfis.',
          erros: [
            {
              sintoma: 'Não encontro a opção Colocar neste documento',
              causa: 'A janela aberta é outra ou o arquivo ainda não foi salvo.',
              solucao: [
                'Salve o arquivo como .xlsm.',
                'Abra Link → Inserir Hiperlink e clique em "Colocar neste documento", no painel esquerdo.',
                'Se o painel não aparecer, amplie a janela.',
              ],
            },
            {
              sintoma: 'O clique na forma não faz nada',
              causa: 'A forma está em modo de seleção ou o link não foi confirmado.',
              solucao: [
                'Clique numa célula vazia e depois na forma.',
                'Se o Excel pedir, segure CTRL ao clicar.',
                'Reabra Link e confira o destino.',
              ],
            },
          ],
        },
        {
          n: 4,
          acao: 'Crie um hiperlink por fórmula.',
          detalhe: 'Na célula **C20** da aba Inicio, digite a fórmula abaixo. Ela cria um texto clicável que leva à célula A1 do Dashboard. O **#** é o que diz ao Excel que o destino está dentro deste arquivo.',
          codigo: '=HIPERLINK("#Dashboard!A1";"Abrir dashboard")',
          conferir: 'A célula mostra "Abrir dashboard" em azul sublinhado e, ao clicar, salta para o Dashboard.',
          erros: [
            {
              sintoma: 'A fórmula dá erro ou o Excel recusa o texto',
              causa: 'A instalação usa vírgula como separador de argumentos.',
              solucao: [
                'Troque o ponto e vírgula por vírgula: =HIPERLINK("#Dashboard!A1","Abrir dashboard").',
                'Se o erro continuar, confira se as aspas são retas, não tipográficas.',
                'Copie a fórmula da célula de exemplo do gabarito.',
              ],
            },
            {
              sintoma: 'O link abre outro arquivo ou dá "Referência inválida"',
              causa: 'O # foi removido ou o nome da aba está errado.',
              solucao: [
                'Confira o início: "#Dashboard!A1".',
                'O nome da aba precisa ser idêntico ao da barra de abas.',
                'Teste com uma aba visível antes de apontar para aba oculta.',
              ],
            },
          ],
          dica: 'O hiperlink também aceita um nome de intervalo: "#minhaArea" leva direto ao intervalo nomeado, o que sobrevive a inserções de linha.',
        },
        {
          n: 5,
          acao: 'Decida quando usar macro e quando usar hiperlink.',
          detalhe: 'Use um critério só: **macro executa ação** — abrir formulário, pedir confirmação, verificar login, atualizar dados. **Hiperlink salta** para uma aba ou célula. O SAIR é macro porque precisa perguntar antes. O link **Como usar** é hiperlink porque só precisa levar à folha de apoio, visível aos dois perfis.',
          conferir: 'Você consegue justificar em uma frase por que cada botão do menu usa macro ou hiperlink.',
          erros: [
            {
              sintoma: 'Transformei o SAIR em hiperlink para outra aba',
              causa: 'A ideia era "voltar para o login".',
              solucao: [
                'Hiperlink não executa código, então não fecha nem salva nada.',
                'Volte a atribuir SairDoSistema à forma.',
                'Se quiser um atalho para o login, crie uma macro separada.',
              ],
            },
            {
              sintoma: 'O hiperlink não abre porque a aba está oculta',
              causa: 'Abas ocultas por VBA não podem ser destino de link.',
              solucao: [
                'Aponte o link do menu para a aba de apoio **Como usar**, que fica visível ao OPERADOR e ao ADMIN.',
                'Mantenha Versões fora dos hiperlinks do operador; ADMIN pode abrir essa aba pela barra de abas.',
              ],
            },
          ],
        },
        {
          n: 6,
          acao: 'Teste os hiperlinks com macros desabilitadas.',
          detalhe: 'Salve e feche o arquivo. Abra de novo e, quando o Excel perguntar, escolha **Desabilitar Macros**. Teste o hiperlink **Como usar** e a fórmula da célula C20. Depois feche **sem salvar**, reabra e clique em **Habilitar Conteúdo** para continuar o curso.',
          conferir: 'Com macros desabilitadas, os hiperlinks levam às abas e os botões de macro não fazem nada — exatamente o comportamento esperado.',
          erros: [
            {
              sintoma: 'A barra amarela de aviso não aparece',
              causa: 'A Central de Confiabilidade está configurada para desabilitar sem avisar.',
              solucao: [
                'Vá em Arquivo → Opções → Central de Confiabilidade → Configurações.',
                'Em Configurações de Macro, escolha "Desabilitar macros com notificação".',
                'Reabra o arquivo para ver a barra.',
              ],
            },
            {
              sintoma: 'Salvei o arquivo nesse modo e perdi configurações',
              causa: 'A alteração foi salva com as macros desabilitadas.',
              solucao: [
                'Restaure o backup da pasta Backup.',
                'Na próxima vez, feche com "Não salvar" ao terminar o teste.',
              ],
            },
          ],
        },
      ],
      checkpoint: {
        titulo: 'Dois caminhos prontos quando',
        itens: [
          'Produtos, Vendas, Relatórios e Dashboard têm botão Início funcionando',
          'O botão Início está na mesma posição relativa em todas as telas',
          'Existe uma forma com hiperlink interno para Como usar!A1, visível aos dois perfis',
          'A fórmula =HIPERLINK leva ao Dashboard',
          'Você sabe explicar macro x hiperlink em uma frase',
        ],
      },
    },

    {
      id: 'b5',
      numero: '5',
      titulo: 'Atualizar, padronizar e manter',
      sub: 'Prática · 35 min',
      tipo: 'pratica',
      tempo: '35 min',
      porQue: 'Atualização é a macro que mais deixa planilha travada em curso de VBA. E manutenção é o que separa um projeto de estudante de um sistema que outra pessoa consegue usar.',
      paragrafos: [
        'O botão ATUALIZAR faz o trabalho que o operador faria em quatro cliques: atualiza Tabelas Dinâmicas e conexões, recalcula tudo e avisa quando termina. Para isso ele desliga o redesenho da tela durante a execução — e é obrigação da macro ligar de volta, inclusive quando dá erro.',
        'A segunda parte do bloco é a manutenção: manual na própria tela, padrão visual, backup datado e registro de versões. Nada disso é código. É o que faz o sistema sobreviver ao primeiro mês de uso real.',
      ],
      lista: [
        { titulo: 'ScreenUpdating', texto: 'Desliga o redesenho enquanto a macro roda. Mais rápido e sem piscar — desde que volte a True no fim, inclusive no caminho de erro.' },
        { titulo: 'RefreshAll', texto: 'Atualiza todas as conexões e Tabelas Dinâmicas do arquivo de uma vez.' },
        { titulo: 'CalculateFull', texto: 'Força o recálculo de todas as fórmulas, mesmo as marcadas como manuais.' },
      ],
      passos: [
        {
          n: 1,
          acao: 'Crie AtualizarSistema no modNavegacao.',
          detalhe: 'No fim do módulo, cole o procedimento. O **On Error GoTo TrataErro** manda o código para o rótulo se algo falhar; o **Exit Sub** antes do rótulo impede que o caminho de sucesso caia no bloco de erro.',
          codigo: "Public Sub AtualizarSistema()\n    On Error GoTo TrataErro\n    Application.ScreenUpdating = False\n    ThisWorkbook.RefreshAll\n    Application.CalculateFull\n    Application.ScreenUpdating = True\n    MsgBox \"Atualização concluída.\", vbInformation, \"PDV\"\n    Exit Sub\nTrataErro:\n    Application.ScreenUpdating = True\n    MsgBox \"Não foi possível concluir a atualização: \" & _\n           Err.Description, vbExclamation, \"PDV\"\nEnd Sub",
          conferir: 'F5 na macro mostra "Atualização concluída" e a planilha volta ao normal, sem piscar durante a execução.',
          erros: [
            {
              sintoma: 'Depois da macro a planilha fica cinza e não responde',
              causa: 'A rotina terminou com ScreenUpdating = False, ou um erro pulou a linha que religa a tela.',
              solucao: [
                'Abra o editor e confira a linha Application.ScreenUpdating = True antes do MsgBox.',
                'Confirme que ela também existe dentro do rótulo TrataErro.',
                'Para destravar na hora, rode Application.ScreenUpdating = True no Immediate (CTRL + G).',
              ],
            },
            {
              sintoma: 'Aparecem duas mensagens: "concluída" e depois "não foi possível"',
              causa: 'Falta o Exit Sub antes do rótulo TrataErro.',
              solucao: [
                'Inclua Exit Sub logo depois do MsgBox de sucesso.',
                'Compile o projeto e teste de novo.',
              ],
            },
          ],
          dica: 'A dupla On Error GoTo + restauração no rótulo é o padrão para toda macro que mexe em Application. Vale para ScreenUpdating, DisplayAlerts, EnableEvents e Calculation.',
        },
        {
          n: 2,
          acao: 'Atribua a macro ao botão ATUALIZAR e ao botão do Dashboard.',
          detalhe: 'No menu, botão direito em **ATUALIZAR** → Atribuir Macro → **AtualizarSistema**. No Dashboard, crie a forma **Atualizar dados** ao lado do botão Início e atribua a mesma macro. Duas formas podem chamar a mesma macro: o que não pode é a mesma macro escrita duas vezes em módulos diferentes.',
          conferir: 'Os dois botões disparam a mesma rotina e a mensagem "Atualização concluída" aparece em ambos.',
          erros: [
            {
              sintoma: 'Copiei o código para um segundo módulo e agora tenho duas AtualizarSistema',
              causa: 'A duplicação parece inofensiva até o VBA acusar nome ambíguo.',
              solucao: [
                'Apague a cópia do segundo módulo.',
                'Mantenha a versão no modNavegacao.',
                'Compile e teste os dois botões.',
              ],
            },
            {
              sintoma: 'A macro roda, mas o Dashboard não muda',
              causa: 'A Tabela Dinâmica usa um intervalo fixo e os lançamentos novos ficaram fora da origem.',
              solucao: [
                'Clique na Tabela Dinâmica e abra Analisar → Alterar Fonte de Dados.',
                'Transforme a base em Tabela (CTRL + T) e aponte a origem para a tabela tbVendas.',
                'Rode AtualizarSistema de novo.',
              ],
            },
          ],
        },
        {
          n: 3,
          acao: 'Escreva a seção Como usar na aba Inicio.',
          detalhe: 'Abaixo da fórmula do hiperlink (a partir de **C22**), escreva **Como usar** em negrito, com a mesma cor do título. Nas linhas seguintes, as quatro frases: **Use Cadastro de Produtos para incluir ou revisar produtos.** / **Use Vendas para registrar os movimentos do dia.** / **Use Dashboard para acompanhar os indicadores.** / **Use Atualizar depois de novos lançamentos.**',
          conferir: 'A seção aparece sem rolar a tela e as quatro frases estão legíveis.',
          erros: [
            {
              sintoma: 'O texto sumiu atrás de uma forma',
              causa: 'Uma forma transparente ou sem preenchimento está sobre as células.',
              solucao: [
                'Abra o Painel de Seleção e localize a forma que cobre a área.',
                'Mova-a para baixo ou mande para trás.',
                'Confira com o zoom reduzido.',
              ],
            },
            {
              sintoma: 'As frases ficaram todas em uma célula só',
              causa: 'Foi usado Alt + ENTER para quebrar linha dentro da célula.',
              solucao: [
                'Separe cada frase em uma célula, uma por linha.',
                'Isso facilita a edição e mantém o texto legível.',
              ],
            },
          ],
        },
        {
          n: 4,
          acao: 'Padronize o visual das telas.',
          detalhe: 'Passe pelas telas com um checklist: título sempre no mesmo lugar e na mesma cor; botão de ação verde; botão de retorno cinza com o texto **Início**; **Sair** vermelho e separado; área de entrada clara; relatórios com títulos visíveis e valores em **R$**. Use o mesmo nome para a mesma ação: se o menu diz ATUALIZAR, o botão do Dashboard se chama **Atualizar dados** — não "Atualizar2".',
          conferir: 'Você aponta a mesma estrutura visual em Produtos, Vendas, Relatórios e Dashboard.',
          erros: [
            {
              sintoma: 'Uma tela tem botão de Formulário e as outras têm Shape',
              causa: 'Tipos de controle foram misturados ao longo dos encontros.',
              solucao: [
                'Escolha Shapes como padrão do projeto.',
                'Substitua o botão de Formulário por uma forma com a mesma macro.',
                'Teste depois da troca.',
              ],
            },
            {
              sintoma: 'Valores do relatório aparecem sem formato',
              causa: 'A coluna está como número geral.',
              solucao: [
                'Selecione a coluna e use Formatar Células → Moeda.',
                'Confira o separador decimal da sua configuração regional.',
              ],
            },
          ],
        },
        {
          n: 5,
          acao: 'Gere o backup automático antes de mexer em proteção.',
          detalhe: 'Com o arquivo aberto e salvo como **.xlsm**, execute **SalvarBackup** (ALT+F8). A macro cria a subpasta **Backup** se necessário e salva **PDV_yyyy-mm-dd_hh-nn-ss.xlsm**; se já existir, acrescenta **_001**, **_002** etc. Registre na aba Versões o nome completo mostrado. Nunca teste uma proteção nova no único arquivo existente.',
          conferir: 'A pasta Backup contém a cópia anterior e a nova. O caminho/nome exibido pela macro corresponde ao arquivo criado e registrado em Versões.',
          erros: [
            {
              sintoma: 'A macro informa que a pasta de trabalho ainda não foi salva',
              causa: 'SaveCopyAs precisa de um caminho real para criar a subpasta Backup.',
              solucao: [
                'Salve a pasta de trabalho como .xlsm em uma pasta local.',
                'Execute SalvarBackup novamente e confirme o caminho mostrado.',
              ],
            },
            {
              sintoma: 'O backup ficou sem macro',
              causa: 'O arquivo foi salvo como .xlsx antes de copiar.',
              solucao: [
                'Abra o backup e confira a extensão.',
                'Refaça a cópia a partir do .xlsm.',
                'Confirme que o modNavegacao está lá (ALT + F11).',
              ],
            },
            {
              sintoma: 'O nome do backup já existia',
              causa: 'A rotina detectou um arquivo com o mesmo carimbo de data/hora e escolheu um sufixo numérico livre.',
              solucao: [
                'Confira o sufixo _001, _002 etc. no nome retornado.',
                'Não renomeie sobre um arquivo já existente.',
              ],
            },
          ],
        },
        {
          n: 6,
          acao: 'Registre a versão 1.1.',
          detalhe: 'Volte para a aba **Versões** e escreva a linha **1.1**: data de hoje, **Menu de navegação, botões e atualização**, seu nome e o nome exato do arquivo informado pela macro, incluindo eventual sufixo.',
          conferir: 'A aba tem as linhas 1.0 e 1.1, e a coluna Backup aponta para arquivos que existem na pasta.',
          erros: [
            {
              sintoma: 'A data ficou como texto alinhado à esquerda',
              causa: 'Foi digitada com espaço ou com separador diferente.',
              solucao: [
                'Use CTRL + ; ou digite no formato dd/mm/aaaa.',
                'Formate a coluna como Data Curta.',
              ],
            },
            {
              sintoma: 'Apaguei a linha 1.0 sem querer',
              causa: 'A linha nova foi digitada por cima da antiga.',
              solucao: [
                'Desfaça com CTRL + Z.',
                'Da próxima vez, clique com o botão direito na linha e use Inserir.',
              ],
            },
          ],
        },
        {
          n: 7,
          acao: 'Revise a organização do código.',
          detalhe: 'Confira o modNavegacao: nomes de ação (IrParaInicio, AbrirVendas, AtualizarSistema), **Option Explicit** na primeira linha e nenhuma macro duplicada em outro módulo. Rode **Depurar → Compilar Projeto VBA**. Se renomear uma aba depois, use **CTRL + F** no editor e procure o nome antigo antes de rodar qualquer coisa.',
          conferir: 'A compilação passa sem erro e o módulo tem exatamente as macros planejadas.',
          erros: [
            {
              sintoma: 'Compilar acusa "nome ambíguo detectado"',
              causa: 'Duas macros públicas com o mesmo nome em módulos diferentes.',
              solucao: [
                'Use CTRL + F e procure o nome acusado.',
                'Mantenha uma versão só, no modNavegacao.',
                'Atualize a macro atribuída aos botões.',
              ],
            },
            {
              sintoma: 'Depois de renomear uma aba, os botões dão Erro 9',
              causa: 'O nome dentro de Worksheets("...") ficou desatualizado.',
              solucao: [
                'Procure o nome antigo com CTRL + F.',
                'Corrija todas as ocorrências.',
                'Compile e teste cada botão.',
              ],
            },
          ],
        },
      ],
      checkpoint: {
        titulo: 'Manutenção em dia quando',
        itens: [
          'AtualizarSistema restaura ScreenUpdating nos dois caminhos',
          'O menu e o Dashboard têm botão de atualização funcionando',
          'A aba Inicio tem a seção Como usar com quatro frases',
          'As quatro telas seguem o mesmo padrão visual',
          'A pasta Backup tem uma cópia datada e a aba Versões registra a 1.1',
        ],
      },
    },

    {
      id: 'b6',
      numero: '6',
      titulo: 'Teste final: o sistema na mão do operador',
      sub: 'Prática · 25 min',
      tipo: 'pratica',
      tempo: '25 min',
      porQue: 'Até aqui quem testou foi quem construiu, sabendo onde clicar. O teste que vale é o do operador: sem ALT + F11, sem barra de abas e sem você por perto para explicar.',
      paragrafos: [
        'Feche o Editor VBA antes de começar. O teste precisa ser feito como o usuário vai usar — na tela, com mouse e caixa de diálogo, não no código.',
        'Rode o roteiro duas vezes: uma como **OPERADOR** e outra como **ADMIN**. O que muda não é só a permissão: é o caminho que cada um percorre dentro do sistema. Anote qualquer comportamento estranho na aba Versões ou num bloco de notas; memória não serve como registro.',
      ],
      passos: [
        {
          n: 1,
          acao: 'Saia do editor e reabra o arquivo.',
          detalhe: 'Feche o Editor VBA (**ALT + Q**). Salve, feche o Excel e abra **MeuPrimeiroPDV_E5.xlsm** de novo, clicando em **Habilitar Conteúdo**. Faça login como **OPERADOR**.',
          conferir: 'O login aparece antes de qualquer tela e você entra com o perfil OPERADOR.',
          erros: [
            {
              sintoma: 'O login não aparece ao abrir',
              causa: 'A chamada está no Workbook_Open e os eventos estão desativados, ou a macro foi desabilitada.',
              solucao: [
                'Confira a barra amarela e clique em Habilitar Conteúdo.',
                'No editor, veja se o formulário está chamado no evento Open de ThisWorkbook.',
                'Se EnableEvents estiver False em alguma macro, ela precisa religar antes de terminar.',
              ],
            },
            {
              sintoma: 'A senha do OPERADOR é recusada',
              causa: 'Senha cadastrada com outra grafia, CAPS LOCK ativo ou usuário inativo.',
              solucao: [
                'Confira o teclado e tente digitar a senha em um campo de texto visível.',
                'Entre como ADMIN e revise o cadastro na aba Usuários.',
                'Confirme que o perfil está ativo.',
              ],
            },
          ],
        },
        {
          n: 2,
          acao: 'Faça a rodada de navegação como OPERADOR.',
          detalhe: 'Comece na aba Inicio. Clique em **CADASTRO DE PRODUTOS**, use o botão **Início** para voltar. Abra **VENDAS**, volte. Abra **DASHBOARD**, clique em **Atualizar dados** e espere a mensagem. Use o hiperlink **Como usar** para abrir a folha de apoio. A aba técnica Versões fica oculta para OPERADOR.',
          conferir: 'Todos os caminhos funcionam sem usar a barra de abas e sem abrir o editor VBA.',
          erros: [
            {
              sintoma: 'O botão não responde para o OPERADOR, mas funciona para você',
              causa: 'A planilha está protegida e a forma ficou bloqueada pela proteção.',
              solucao: [
                'Desproteja a planilha com a senha de manutenção.',
                'Selecione a forma e desmarque Bloqueado em Formatar Forma → Proteção.',
                'Proteja de novo e teste.',
              ],
            },
            {
              sintoma: 'A atualização demora e parece travada',
              causa: 'Conexão externa lenta ou Tabela Dinâmica com origem grande.',
              solucao: [
                'Aguarde a mensagem: com ScreenUpdating desligado a tela não se redesenha.',
                'Se passar de um minuto, ESC interrompe e o tratamento de erro restaura a tela.',
                'Otimize a origem da Tabela Dinâmica.',
              ],
            },
          ],
        },
        {
          n: 3,
          acao: 'Confira a restrição de abas técnicas.',
          detalhe: 'Clique com o botão direito na barra de abas e veja o que **Reexibir** mostra. Usuários, LogAcessos e Versões devem continuar fora do alcance do OPERADOR. Anote o que apareceu.',
          conferir: 'Com OPERADOR, nenhuma aba técnica aparece na barra nem no menu Reexibir.',
          erros: [
            {
              sintoma: 'A aba Usuários está visível para o OPERADOR',
              causa: 'A rotina de login não ocultou a aba para esse perfil.',
              solucao: [
                'Abra o módulo de login e confira o trecho que define xlSheetVisible e xlSheetHidden.',
                'Teste a rotina com o perfil OPERADOR.',
                'Se precisar esconder de vez, use xlSheetVeryHidden.',
              ],
            },
            {
              sintoma: 'O Reexibir lista uma aba com nome esquisito',
              causa: 'Sobrou uma planilha de teste no arquivo.',
              solucao: [
                'Renomeie ou exclua a aba de teste.',
                'Faça backup antes de excluir.',
              ],
            },
          ],
        },
        {
          n: 4,
          acao: 'Feche pelo botão Sair.',
          detalhe: 'Clique em **SAIR** e confirme a caixa **Encerrar PDV** com **Sim**. O arquivo deve fechar salvando, sem uma segunda pergunta sobre salvar. Depois reabra e faça login como **ADMIN**.',
          conferir: 'O arquivo fechou pela confirmação e reabriu normalmente, sem caixa extra de salvamento.',
          erros: [
            {
              sintoma: 'Cliquei em Não e o arquivo fechou mesmo assim',
              causa: 'A comparação usa vbNo ou o fechamento está fora do If.',
              solucao: [
                'Confira a linha If resposta = vbYes Then.',
                'Mova ThisWorkbook.Close para dentro do bloco.',
                'Teste as duas respostas.',
              ],
            },
            {
              sintoma: 'Aparece "Deseja salvar as alterações?" depois da nossa caixa',
              causa: 'Outra macro fecha o arquivo sem SaveChanges, ou há alterações feitas depois do Close.',
              solucao: [
                'Procure outra chamada de Close no projeto com CTRL + F.',
                'Mantenha apenas a de SairDoSistema, com SaveChanges:=True.',
              ],
            },
          ],
        },
        {
          n: 5,
          acao: 'Faça a rodada como ADMIN.',
          detalhe: 'Repita o roteiro: menu, telas, atualizar, hiperlink. Acrescente o que é exclusivo do perfil: abra **Usuários**, **LogAcessos** e **Versões** e confirme que o log registrou os dois logins de hoje.',
          conferir: 'ADMIN vê as três abas técnicas e o LogAcessos tem as entradas dos dois perfis.',
          erros: [
            {
              sintoma: 'O LogAcessos não registrou nada',
              causa: 'A rotina de log está depois de um Exit Sub ou depende de uma variável não preenchida.',
              solucao: [
                'Abra o módulo de login e confira a ordem das instruções.',
                'Garanta que o registro acontece antes do Unload do formulário.',
                'Teste com um login novo.',
              ],
            },
            {
              sintoma: 'ADMIN também não vê a aba Usuários',
              causa: 'A comparação de perfil usa texto diferente, como Admin em vez de ADMIN.',
              solucao: [
                'Padronize o perfil em maiúsculas no cadastro.',
                'Use UCase no código ao comparar.',
                'Teste os dois perfis depois da correção.',
              ],
            },
          ],
        },
        {
          n: 6,
          acao: 'Registre a entrega e anote o que apareceu.',
          detalhe: 'Volte para **Versões** e registre a linha **1.2**: data, **Teste final OPERADOR e ADMIN aprovado**, seu nome e o arquivo de backup. Qualquer comportamento estranho vai para uma coluna **Observações** ou para um bloco de notas — nunca para a memória.',
          conferir: 'A aba Versões tem as três linhas e você sabe exatamente qual arquivo entregar.',
          erros: [
            {
              sintoma: 'Não lembro o que mudou entre 1.1 e 1.2',
              causa: 'O registro ficou para depois.',
              solucao: [
                'Registre no momento da alteração, não no fim do dia.',
                'Use a coluna Alteração com uma frase objetiva.',
              ],
            },
            {
              sintoma: 'A versão registrada não corresponde ao arquivo entregue',
              causa: 'O nome do arquivo não acompanha a versão.',
              solucao: [
                'Renomeie a cópia com a mesma versão registrada.',
                'Atualize a coluna Backup na aba Versões.',
              ],
            },
          ],
        },
      ],
      checkpoint: {
        titulo: 'Sistema pronto para entrega quando',
        itens: [
          'O login abre antes de qualquer tela',
          'O menu leva a todas as telas e o botão Início volta em todas',
          'Atualizar funciona sem congelar a tela',
          'OPERADOR não vê abas técnicas e ADMIN vê',
          'O SAIR fecha com confirmação e a aba Versões registra a entrega',
        ],
      },
    },
  ],

  atividadesTela: [
    {
      id: 'm5.a1',
      tipo: 'quiz',
      titulo: 'Macro ou hiperlink?',
      enunciado: 'Você precisa que o botão ATUALIZAR execute RefreshAll, recalcule as fórmulas e avise quando terminar. Um colega sugere transformar o botão em hiperlink para a aba Dashboard, porque "é mais simples". Qual é a decisão correta?',
      alternativas: [
        { texto: 'Usar macro: atualizar é uma ação, não um salto para outro lugar', correta: true, feedback: 'Isso. Hiperlink navega; só a macro executa RefreshAll e mostra mensagem.' },
        { texto: 'Usar hiperlink, porque é mais rápido de configurar', correta: false, feedback: 'Rápido de configurar e incapaz de fazer o trabalho: o link não atualiza nada.' },
        { texto: 'Usar hiperlink, porque funciona mesmo com macros desabilitadas', correta: false, feedback: 'Essa é uma vantagem do hiperlink, mas nesse modo nenhuma ação é executada.' },
        { texto: 'Tanto faz, os dois chegam ao mesmo resultado', correta: false, feedback: 'Não chegam. O hiperlink só troca de tela; a macro atualiza e informa o resultado.' },
      ],
      explicacao: 'O critério é simples: **macro executa ação** (atualizar, confirmar, validar login, abrir formulário) e **hiperlink salta** para uma aba ou célula. Um menu completo usa os dois, cada um no seu papel.',
    },
    {
      id: 'm5.a2',
      tipo: 'ligar',
      titulo: 'Cada botão com a sua macro',
      enunciado: 'Ligue cada botão do menu Inicio à macro que ele deve chamar.',
      pares: [
        { a: 'CADASTRO DE PRODUTOS', b: 'IrParaProdutos' },
        { a: 'VENDAS', b: 'AbrirVendas' },
        { a: 'RELATÓRIOS', b: 'AbrirRelatorios' },
        { a: 'DASHBOARD', b: 'AbrirDashboard' },
        { a: 'ATUALIZAR', b: 'AtualizarSistema' },
        { a: 'SAIR', b: 'SairDoSistema' },
      ],
      explicacao: 'Repare que nenhum botão chama AbrirCadastroProdutos: esse nome já pertence à macro do Encontro 2, que abre o frmCadastroProdutos. Um nome, uma macro.',
    },
    {
      id: 'm5.a3',
      tipo: 'achar-erro',
      titulo: 'A tela que fica congelada',
      enunciado: 'Esta rotina de atualização funciona, mas depois dela a planilha fica cinza e não redesenha. Clique na linha onde o problema começa.',
      linhas: [
        { texto: 'Public Sub AtualizarSistema()', erro: false },
        { texto: '    On Error GoTo TrataErro', erro: false },
        { texto: '    Application.ScreenUpdating = False', erro: false },
        { texto: '    ThisWorkbook.RefreshAll', erro: false },
        { texto: '    Application.CalculateFull', erro: false },
        { texto: '    MsgBox "Atualização concluída.", vbInformation, "PDV"', erro: true, porque: 'A mensagem de sucesso aparece sem restaurar **Application.ScreenUpdating = True** antes — e, sem um **Exit Sub**, o código ainda cai no rótulo TrataErro. A tela fica congelada até você religar o redesenho.' },
        { texto: '    Exit Sub', erro: false },
        { texto: 'TrataErro:', erro: false },
        { texto: '    Application.ScreenUpdating = True', erro: false },
        { texto: '    MsgBox "Não foi possível concluir: " & Err.Description, vbExclamation, "PDV"', erro: false },
        { texto: 'End Sub', erro: false },
      ],
      explicacao: 'O caminho de sucesso precisa da mesma restauração do caminho de erro: **Application.ScreenUpdating = True** antes do MsgBox e **Exit Sub** para não executar o bloco de erro depois. Para destravar na hora, rode Application.ScreenUpdating = True no Immediate (CTRL + G).',
    },
    {
      id: 'm5.a4',
      tipo: 'completar',
      titulo: 'Complete a rotina de atualização',
      enunciado: 'Preencha as lacunas para que a macro atualize tudo e nunca deixe a tela congelada.',
      codigo: 'Public Sub AtualizarSistema()\n    On Error GoTo ___1___\n    Application.ScreenUpdating = ___2___\n    ThisWorkbook.___3___\n    Application.___4___\n    Application.ScreenUpdating = True\n    MsgBox "Atualização concluída.", vbInformation, "PDV"\n    Exit Sub\nTrataErro:\n    Application.ScreenUpdating = True\n    MsgBox "Falha na atualização: " & Err.Description, vbExclamation, "PDV"\nEnd Sub',
      lacunas: [
        { id: 1, correta: 'TrataErro', opcoes: ['TrataErro', 'Fim', 'Sair'] },
        { id: 2, correta: 'False', opcoes: ['False', 'True', 'Nothing'] },
        { id: 3, correta: 'RefreshAll', opcoes: ['RefreshAll', 'CalculateFull', 'Activate'] },
        { id: 4, correta: 'CalculateFull', opcoes: ['CalculateFull', 'RefreshAll', 'Calculate'] },
      ],
      explicacao: 'A ordem é esta: desligar o redesenho (**False**), atualizar conexões e Tabelas Dinâmicas (**RefreshAll**), recalcular todas as fórmulas (**CalculateFull**) e religar o redesenho com **True**. O rótulo **TrataErro** é o destino do On Error GoTo e também precisa restaurar ScreenUpdating.',
    },
    {
      id: 'm5.a5',
      tipo: 'quiz',
      titulo: 'Erro 9 no botão RELATÓRIOS',
      enunciado: 'O botão RELATÓRIOS está atribuído a AbrirRelatorios, mas ao clicar aparece "Erro 9 - índice fora do intervalo" e o VBA destaca a linha ThisWorkbook.Worksheets("Relatorios").Activate. A aba existe na barra, escrita Relatórios. Qual é a correção?',
      alternativas: [
        { texto: 'Corrigir o nome no código para "Relatórios", com acento, igual ao nome real da aba', correta: true, feedback: 'Exato. O VBA compara o texto letra por letra, incluindo acento.' },
        { texto: 'Renomear a aba para Relatorios, sem acento', correta: false, feedback: 'Funcionaria, mas quebraria fórmulas, hiperlinks e outras macros que já usam o nome com acento.' },
        { texto: 'Trocar Worksheets("Relatorios") por ActiveSheet', correta: false, feedback: 'Isso esconde o erro: o botão passaria a ativar qualquer aba que estivesse ativa, sem controle.' },
        { texto: 'Criar uma nova aba chamada Relatorios', correta: false, feedback: 'Você passaria a ter duas abas parecidas e os dados ficariam divididos.' },
      ],
      explicacao: 'O **Erro 9** quase sempre é nome de aba divergente. O caminho é comparar o texto entre aspas no código com o nome exato na barra de abas — acento, maiúsculas e espaços. Depois de corrigir, compile o projeto e teste o botão.',
    },
  ],

  atividadesPlanilha: [
    {
      id: 'm5.p1',
      titulo: 'Menu completo com manual na tela',
      enunciado: 'Na aba Inicio, termine o menu: seis botões padronizados, um hiperlink interno e a seção Como usar. Depois teste cada botão sem usar a barra de abas.',
      requisitos: [
        'Título SISTEMA PDV e subtítulo Menu principal no topo',
        'Seis botões com o mesmo tamanho, fonte e alinhamento, com SAIR separado em vermelho',
        'Cada botão atribuído à macro correta do modNavegacao',
        'Uma forma com hiperlink interno para Como usar!A1 e a fórmula =HIPERLINK na célula C20',
        'Seção Como usar com as quatro frases, visível sem rolar a tela',
      ],
      dica: 'Antes de dar o menu por pronto, clique numa célula vazia, percorra os seis botões e volte. Se algum exigir dois cliques, a atribuição está errada.',
    },
    {
      id: 'm5.p2',
      titulo: 'Módulo de navegação sem nomes duplicados',
      enunciado: 'Revise o modNavegacao como se outra pessoa fosse manter o sistema depois de você.',
      requisitos: [
        'Option Explicit na primeira linha do módulo',
        'IrParaInicio, IrParaProdutos, AbrirVendas, AbrirRelatorios, AbrirDashboard, SairDoSistema e AtualizarSistema',
        'Nenhuma segunda AbrirCadastroProdutos: a única é a do Encontro 2',
        'Depurar → Compilar Projeto VBA sem erro',
        'Botão Início funcionando em Produtos, Vendas, Relatórios e Dashboard',
      ],
      dica: 'Para conferir duplicatas rápido: CTRL + F no editor, procure o nome da macro e veja em quantos módulos ela aparece.',
    },
    {
      id: 'm5.p3',
      titulo: 'Versões, backup e teste como operador',
      enunciado: 'Feche o ciclo de manutenção: registre a versão, garanta o backup e prove que o sistema funciona na mão de quem não construiu.',
      requisitos: [
        'Aba Versões com as linhas 1.0, 1.1 e 1.2 preenchidas',
        'Pasta Backup com pelo menos duas cópias, uma delas com data no nome',
        'Login como OPERADOR, navegação completa pelo menu e saída pelo botão Sair',
        'Abas técnicas ocultas para OPERADOR e visíveis para ADMIN',
        'LogAcessos com os registros dos dois perfis',
      ],
      dica: 'Anote os erros encontrados durante o teste numa coluna Observações da aba Versões. O próximo a mexer no arquivo vai agradecer.',
    },
  ],

  desafio: {
    titulo: 'Entregar um PDV operável',
    enunciado: 'Faça uma demonstração completa para outra pessoa, sem abrir o Editor VBA. Entregue uma cópia do arquivo e explique o fluxo como se ela fosse trabalhar com o sistema amanhã.',
    requisitos: [
      'O login abre ao iniciar e aceita os perfis OPERADOR e ADMIN',
      'A aba Inicio funciona como menu principal, com os seis botões padronizados',
      'Os botões navegam para as telas corretas e o botão Início volta de todas',
      'O cadastro de produtos abre e grava pelo menu',
      'O dashboard pode ser atualizado sem congelar a tela',
      'Pelo menos um hiperlink interno funciona, inclusive com macros desabilitadas',
      'O usuário comum não vê as abas técnicas; ADMIN acessa manutenção e auditoria',
      'A aba Versões registra a entrega e existe um backup anterior disponível',
      'O botão Sair encerra o arquivo com confirmação',
    ],
    criterios: [
      'A outra pessoa conclui o roteiro sozinha, sem pedir ajuda e sem usar ALT + F11',
      'Nenhum clique exige tentativa dupla e nenhuma tela trava',
      'Os erros encontrados foram anotados e corrigidos numa cópia de teste, não no arquivo entregue',
      'O arquivo entregue tem versão registrada e backup correspondente',
    ],
  },

  downloads: [
    {
      nome: 'PDV_M5_planilha.xlsx',
      descricao: 'Ponto de partida do Encontro 5: sete abas principais, folha de apoio Como usar e aba Versões com cabeçalhos e registro 1.0 de exemplo; a área de botões da aba Inicio já está delimitada.',
      arquivo: 'downloads/PDV_M5_planilha.xlsx',
      tipo: 'xlsx',
    },
    {
      nome: 'PDV_M5_gabarito.xlsx',
      descricao: 'Versão conferida: menu com seis botões, botão Início nas quatro telas, hiperlinks e aba Versões preenchida.',
      arquivo: 'downloads/PDV_M5_gabarito.xlsx',
      tipo: 'xlsx',
    },
    {
      nome: 'modPDV_Modulo5.bas',
      descricao: 'Módulo modNavegacao completo, com navegação, atualização e SalvarBackup que cria nomes únicos sem substituir cópias. Revisão estática; ainda não compilado nem executado no Excel.',
      arquivo: 'downloads/modPDV_Modulo5.bas',
      tipo: 'bas',
    },
    {
      nome: 'Apostila_Encontro5.docx',
      descricao: 'Texto original do encontro, com o roteiro de 3 horas, o diagnóstico de erros e a atividade final.',
      arquivo: 'downloads/Apostila_Encontro5.docx',
      tipo: 'docx',
    },
  ],

  videos: [
    {
      titulo: 'Menu de navegação no Excel com formas e macros',
      canal: 'Pense Solutions',
      url: 'https://www.youtube.com/results?search_query=menu+de+navegacao+no+excel+formas+macros+pense+solutions',
      trecho: '6 min',
      nota: 'Formas, atribuição de macro e hiperlinks entre abas — o mesmo caminho do bloco 2.',
    },
    {
      titulo: 'Hiperlink interno entre planilhas no Excel',
      canal: 'Hashtag Treinamentos',
      url: 'https://www.youtube.com/results?search_query=hiperlink+interno+entre+planilhas+no+excel+hashtag',
      trecho: '4 min',
      nota: 'Colocar neste documento e função HIPERLINK, para quando o link precisa ser uma fórmula.',
    },
  ],

  checklist: [
    'Conferi as sete abas principais e confirmei uma única aba Versões, sem duplicar a que já veio no arquivo de apoio',
    'Montei o menu com seis botões padronizados',
    'Criei o modNavegacao com Option Explicit',
    'Não dupliquei a macro AbrirCadastroProdutos',
    'Coloquei o botão Início em cada tela principal',
    'Criei hiperlink interno e por fórmula',
    'Criei a AtualizarSistema com tratamento de erro',
    'Escrevi a seção Como usar na aba Inicio',
    'Fiz backup datado e registrei a versão',
    'Testei como OPERADOR e como ADMIN',
  ],
};
