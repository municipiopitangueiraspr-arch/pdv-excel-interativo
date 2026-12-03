export const mod1 = {
  id: 'm1',
  numero: 1,
  titulo: 'VBA, macros, Shapes e organização visual',
  resumo: 'Transforme uma planilha comum numa tela de sistema: botões desenhados, macros funcionando e a primeira tela do seu PDV.',
  duracao: '3 horas',
  nivel: 'Começa do zero',
  projeto: 'Tela inicial do PDV com cinco botões que executam macros',
  cor: '#107C41',
  objetivos: [
    'Entender o que é VBA e o que é uma macro, sem decoreba',
    'Habilitar a guia Desenvolvedor e navegar pelo Editor VBA',
    'Criar macros escrevendo código e gravando ações',
    'Desenhar botões com Shapes, com padrão visual e alinhamento',
    'Montar a tela inicial do PDV e ligar cada botão a uma macro',
  ],
  antesDeComecar: [
    'Windows com Excel 2019 instalado (funciona no 2016 e no 365 com pequenas diferenças de menu)',
    'Cerca de 3 horas, em blocos de 30 minutos',
    'Uma pasta sua para guardar o projeto — vamos criar juntos no primeiro bloco',
  ],

  blocos: [
    {
      id: 'b1',
      numero: '1',
      titulo: 'Antes de começar: o ambiente certo',
      sub: 'Preparação · 15 min',
      tipo: 'pratica',
      tempo: '15 min',
      porQue: 'Um arquivo salvo no formato errado apaga todo o código quando você fecha o Excel. É o único erro deste módulo que não tem conserto depois.',
      paragrafos: [
        'Antes de escrever a primeira linha de código, três coisas precisam estar certas: uma pasta só para o projeto, o arquivo salvo como **.xlsm** e a janela do Excel em condições de trabalhar.',
        'O formato **.xlsx** é a planilha comum — ele não guarda código. O **.xlsm** é a "Pasta de Trabalho Habilitada para Macro". Se você salvar um projeto com macros em .xlsx, o Excel avisa e remove tudo.',
      ],
      passos: [
        {
          n: 1,
          acao: 'Crie uma pasta exclusiva para o projeto.',
          detalhe: 'Abra o Explorador de Arquivos, entre em **Documentos** e crie uma pasta chamada **MeuPrimeiroPDV**.',
          conferir: 'Você consegue abrir a pasta pelo Explorador de Arquivos e sabe o caminho dela.',
          erros: [
            {
              sintoma: 'Não encontro a pasta Documentos',
              causa: 'Ela pode estar dentro do OneDrive ou com nome traduzido.',
              solucao: [
                'Abra o Explorador de Arquivos e clique em "Este Computador".',
                'Procure "Documentos" ou "OneDrive > Documentos".',
                'Se preferir, crie a pasta na Área de Trabalho — o importante é ser um lugar fixo.',
              ],
            },
          ],
        },
        {
          n: 2,
          acao: 'Abra o Excel e crie uma Pasta de Trabalho em Branco.',
          detalhe: 'Na tela inicial do Excel, clique no modelo em branco. Feche outros arquivos que estiverem abertos para não se confundir.',
          conferir: 'A janela do Excel está aberta com uma planilha vazia e o título "Pasta1" na barra superior.',
          erros: [
            {
              sintoma: 'O Excel abre direto em outro arquivo',
              causa: 'Ele reabriu o último documento usado.',
              solucao: ['Clique em Arquivo → Novo → Pasta de Trabalho em Branco.'],
            },
          ],
        },
        {
          n: 3,
          acao: 'Salve imediatamente como MeuPrimeiroPDV.xlsm.',
          detalhe: 'Arquivo → Salvar Como → escolha a pasta do projeto → nome **MeuPrimeiroPDV** → no campo **Tipo**, selecione **Pasta de Trabalho Habilitada para Macro do Excel (*.xlsm)** → Salvar.',
          conferir: 'A barra de título mostra "MeuPrimeiroPDV.xlsm" — com o **m** no final.',
          erros: [
            {
              sintoma: 'Não encontro .xlsm na lista de tipos',
              causa: 'A lista mostra só os formatos recentes.',
              solucao: [
                'Clique na seta do campo Tipo e role a lista até o fim.',
                'Procure "Pasta de Trabalho Habilitada para Macro do Excel (*.xlsm)".',
                'Não use "Pasta de Trabalho do Excel (*.xlsx)".',
              ],
            },
            {
              sintoma: 'O arquivo ficou .xlsx',
              causa: 'O tipo padrão foi mantido.',
              solucao: [
                'Arquivo → Salvar Como novamente.',
                'Troque o Tipo para .xlsm antes de clicar em Salvar.',
                'Ao salvar, o Excel pode perguntar se quer manter o formato — clique em "Sim".',
              ],
            },
          ],
        },
        {
          n: 4,
          acao: 'Deixe a janela em condições de trabalho.',
          detalhe: 'Maximize o Excel, confirme que a faixa de opções está visível (se estiver escondida, pressione CTRL + F1) e ajuste o zoom para algo entre 90% e 110%, no canto inferior direito.',
          conferir: 'Você vê todas as guias (Página Inicial, Inserir, Layout, Fórmulas, Dados, Revisão, Exibir) e o zoom está confortável.',
          erros: [],
          dica: 'Salve com CTRL + S ao final de cada bloco. Custa um segundo e evita perder 40 minutos de trabalho.',
        },
      ],
      checkpoint: {
        titulo: 'Só siga quando',
        itens: [
          'O arquivo se chama MeuPrimeiroPDV.xlsm',
          'A pasta do projeto é conhecida por você',
          'A faixa de opções está visível',
        ],
      },
    },

    {
      id: 'b2',
      numero: '2',
      titulo: 'VBA, macros e módulos: o vocabulário',
      sub: 'Conceito + primeira macro · 35 min',
      tipo: 'pratica',
      tempo: '35 min',
      porQue: 'Sem esses três nomes claros, todo erro depois parece "o Excel bugou". Com eles, você sabe exatamente onde olhar.',
      paragrafos: [
        '**VBA** (Visual Basic for Applications) é a linguagem. O **Excel é o ambiente** onde o sistema roda — a planilha é a tela, o VBA é o que faz a tela responder.',
        'Uma **macro** é um conjunto de instruções que o Excel executa sozinho. Existem dois jeitos de criar: **escrevendo** o código ou **gravando** o que você faz (o Excel traduz suas ações em código).',
        'Um **módulo** é o lugar onde o código mora. Pense num caderno de seções: um módulo para produtos, um para vendas, um para relatórios. Organizar agora evita um arquivo impossível de manter depois.',
      ],
      lista: [
        { titulo: 'Sub ... End Sub', texto: 'Delimita uma macro: começa em Sub, termina em End Sub. O nome da macro não pode ter espaço.' },
        { titulo: 'MsgBox', texto: 'Comando que abre uma janela de mensagem. É o "olá, mundo" do VBA e a sua primeira prova de que o código roda.' },
      ],
      passos: [
        {
          n: 1,
          acao: 'Habilite a guia Desenvolvedor.',
          detalhe: 'Arquivo → Opções → Personalizar Faixa de Opções → na lista da direita, marque **Desenvolvedor** → OK.',
          conferir: 'A guia **Desenvolvedor** aparece na faixa de opções, depois de Exibir.',
          erros: [
            {
              sintoma: 'Não encontro "Opções"',
              causa: 'Você clicou em outra guia, não em Arquivo.',
              solucao: ['Clique em **Arquivo** (canto superior esquerdo) e depois em **Opções**, no rodapé do menu.'],
            },
            {
              sintoma: 'A guia não apareceu depois de marcar',
              causa: 'A janela foi fechada sem OK.',
              solucao: ['Repita o caminho e clique em **OK** — fechar no X descarta a alteração.'],
            },
          ],
        },
        {
          n: 2,
          acao: 'Abra o Editor do VBA.',
          detalhe: 'Com a guia Desenvolvedor ativa, clique em **Visual Basic** — ou use o atalho **ALT + F11**, que funciona de qualquer lugar do Excel.',
          conferir: 'Abriu uma janela cinza com três áreas: Project Explorer à esquerda, uma área branca grande e a Janela de Propriedades.',
          erros: [
            {
              sintoma: 'ALT + F11 não faz nada',
              causa: 'O foco está em outra janela do Windows.',
              solucao: [
                'Clique em uma célula da planilha para trazer o Excel para frente.',
                'Tente de novo com ALT + F11.',
                'Se ainda não abrir, use Desenvolvedor → Visual Basic.',
              ],
            },
            {
              sintoma: 'O painel da esquerda (Project Explorer) não aparece',
              causa: 'O painel está fechado.',
              solucao: ['No editor, vá em Exibir → Project Explorer, ou pressione **CTRL + R**.'],
            },
            {
              sintoma: 'A Janela de Propriedades sumiu',
              causa: 'Foi fechada sem querer.',
              solucao: ['Exibir → Janela Propriedades, ou pressione **F4**.'],
            },
          ],
          dica: 'Os três atalhos que você vai usar a vida toda: **ALT + F11** (vai e volta do editor), **CTRL + R** (projetos), **F4** (propriedades).',
        },
        {
          n: 3,
          acao: 'Crie o primeiro módulo.',
          detalhe: 'No Project Explorer, clique no nome do arquivo (VBAProject). Menu **Inserir → Módulo**. Vai aparecer a pasta **Modules** com o **Module1**.',
          conferir: 'Existe "Modules > Module1" na árvore e, à direita, uma área branca com "Option Explicit" ou vazia, pronta para digitar.',
          erros: [
            {
              sintoma: 'Inserir → Módulo está cinza',
              causa: 'Nenhum projeto está selecionado.',
              solucao: ['Clique uma vez sobre o nome do seu arquivo no Project Explorer e tente de novo.'],
            },
          ],
        },
        {
          n: 4,
          acao: 'Escreva e execute a primeira macro.',
          detalhe: 'Clique na área branca do Module1 e digite o código abaixo, exatamente como está. Depois pressione **F5** com o cursor dentro do procedimento.',
          codigo: 'Sub MinhaPrimeiraMacro()\n    MsgBox "Parabéns! Você criou sua primeira macro."\nEnd Sub',
          conferir: 'Apareceu uma janela com a mensagem "Parabéns! Você criou sua primeira macro." e um botão OK.',
          erros: [
            {
              sintoma: 'Janela de erro "Erro de compilação: esperado: fim de instrução"',
              causa: 'Faltou uma linha (End Sub) ou sobrou texto fora do código.',
              solucao: [
                'Compare com o modelo: três linhas, começando em Sub e terminando em End Sub.',
                'Apague tudo no módulo e cole de novo pelo botão "copiar" acima.',
                'Pressione F5 novamente.',
              ],
            },
            {
              sintoma: 'A mensagem não aparece e nada acontece',
              causa: 'O cursor está fora da macro (numa linha em branco, por exemplo).',
              solucao: ['Clique em qualquer linha **dentro** do Sub e pressione F5.'],
            },
            {
              sintoma: 'O código ficou amarelo e travou',
              causa: 'O VBA pausou num erro.',
              solucao: ['Clique no botão **Redefinir** (quadradinho azul) na barra do editor e corrija o código.'],
            },
          ],
          dica: 'Se o nome tivesse espaço ("Minha Primeira Macro"), o VBA recusaria. Nomes de macro usam letras, números e underline — nunca espaço, acento ou pontuação.',
        },
      ],
      checkpoint: {
        titulo: 'Marque o que já funciona',
        itens: [
          'A guia Desenvolvedor está visível',
          'Consigo abrir e fechar o editor com ALT + F11',
          'Existe um Module1 no meu projeto',
          'A mensagem da primeira macro apareceu',
        ],
      },
    },

    {
      id: 'b3',
      numero: '3',
      titulo: 'O gravador de macros: deixe o Excel escrever por você',
      sub: 'Prática · 25 min',
      tipo: 'pratica',
      tempo: '25 min',
      porQue: 'O gravador é a melhor forma de descobrir o código de um comando que você não sabe escrever. Grave uma vez, leia o código, aprenda a sintaxe.',
      paragrafos: [
        'Enquanto a gravação está ativa, o Excel registra cada ação compatível que você faz. No fim, ele gera o código sozinho. É assim que muita gente descobre, por exemplo, qual é o comando para formatar uma célula.',
        'O limite: o gravador registra **ações**, não **decisões**. Ele não cria "se o preço for maior que 10, avise". Para isso você edita o código depois — que é exatamente o próximo passo.',
        'Este é o caminho didático canônico: gravar e digitar as macros nos passos do roteiro. O arquivo **modPDV_Modulo1.bas** é um módulo completo opcional para quem preferir importar o conjunto pronto; **não o importe junto com a digitação das mesmas macros**, pois isso cria procedimentos duplicados.',
      ],
      passos: [
        {
          n: 1,
          acao: 'Inicie a gravação.',
          detalhe: 'Volte ao Excel (ALT + F11), guia Desenvolvedor → **Gravar Macro**. Preencha: Nome **EscreverMensagem**, Tecla de atalho em branco, Armazenar em **Esta Pasta de Trabalho**, Descrição "Macro para escrever uma mensagem na planilha". Clique em OK.',
          conferir: 'O botão Gravar Macro virou "Parar Gravação" e há um quadradinho indicando gravação ativa.',
          erros: [
            {
              sintoma: 'O nome foi recusado',
              causa: 'Tem espaço ou caractere especial.',
              solucao: ['Use exatamente **EscreverMensagem**, sem espaço e sem acento.'],
            },
          ],
        },
        {
          n: 2,
          acao: 'Faça a ação que será gravada.',
          detalhe: 'Clique na célula **A1**, digite **Minha primeira macro gravada!** e pressione ENTER.',
          conferir: 'O texto está na célula A1.',
          erros: [],
        },
        {
          n: 3,
          acao: 'Pare a gravação.',
          detalhe: 'Guia Desenvolvedor → **Parar Gravação**.',
          conferir: 'O botão voltou a se chamar "Gravar Macro".',
          erros: [],
          dica: 'Sempre pare a gravação antes de fazer qualquer outra coisa. Tudo o que você fizer com ela ativa entra no código.',
        },
        {
          n: 4,
          acao: 'Teste a macro gravada.',
          detalhe: 'Apague o conteúdo de A1 (selecione e DELETE). Depois Desenvolvedor → **Macros** → selecione EscreverMensagem → **Executar**.',
          conferir: 'O texto voltou para a célula A1 sozinho.',
          erros: [
            {
              sintoma: 'A macro não aparece na lista',
              causa: 'Foi gravada em outro local ou o código está em outro módulo.',
              solucao: [
                'Na janela Macros, troque "Macros em:" para **Todas as Pastas de Trabalho Abertas**.',
                'Se ainda não aparecer, abra o editor e confira se o procedimento está no Module1.',
              ],
            },
          ],
        },
        {
          n: 5,
          acao: 'Leia o código que o Excel escreveu.',
          detalhe: 'ALT + F11 → Module1 → procure o Sub EscreverMensagem.',
          codigo: 'Sub EscreverMensagem()\n    Range("A1").Select\n    ActiveCell.FormulaR1C1 = "Minha primeira macro gravada!"\nEnd Sub',
          conferir: 'Você reconhece a tradução das suas ações: selecionar A1 e escrever o texto na célula ativa.',
          erros: [
            {
              sintoma: 'O código está diferente do exemplo',
              causa: 'Versões e configurações do Excel geram pequenas variações.',
              solucao: ['Não se preocupe com diferenças de sintaxe. O que importa é identificar "selecionar" e "escrever".'],
            },
          ],
        },
      ],
      checkpoint: {
        titulo: 'Antes de seguir',
        itens: [
          'Gravei uma macro do começo ao fim',
          'Consegui executá-la pela janela Macros',
          'Localizei o código gerado no Module1',
        ],
      },
    },

    {
      id: 'b4',
      numero: '4',
      titulo: 'Shapes: botões que parecem botões',
      sub: 'Prática · 45 min',
      tipo: 'pratica',
      tempo: '45 min',
      porQue: 'Um Shape é só um desenho. Ele só faz alguma coisa quando você liga uma macro a ele. Separar as duas coisas na cabeça resolve metade dos "meu botão não funciona".',
      paragrafos: [
        'No Excel, **Shape** é qualquer forma gráfica: retângulo, círculo, seta, caixa de texto. Vamos usar retângulos com cantos arredondados para montar botões.',
        'Tudo o que fizermos aqui é **aparência**. A parte que faz funcionar vem no último bloco.',
      ],
      passos: [
        {
          n: 1,
          acao: 'Insira um retângulo com cantos arredondados.',
          detalhe: 'Guia **Inserir** → **Formas** → categoria Retângulos → **Retângulo com Cantos Arredondados**. Depois clique e arraste sobre a planilha para desenhar.',
          conferir: 'Apareceu um retângulo arredondado. Ao clicar nele, surgem alças (bolinhas) nas bordas.',
          erros: [
            {
              sintoma: 'Não consigo desenhar, só seleciono células',
              causa: 'A forma não ficou ativa na galeria.',
              solucao: ['Clique em Inserir → Formas e **clique na miniatura** do retângulo; só depois arraste na planilha.'],
            },
            {
              sintoma: 'A guia "Formato da Forma" não aparece',
              causa: 'Nenhuma forma está selecionada.',
              solucao: ['Clique uma vez na **borda** da forma (não no meio, onde fica o texto).'],
            },
          ],
        },
        {
          n: 2,
          acao: 'Escreva o texto do botão.',
          detalhe: 'Botão direito sobre a forma → **Editar Texto** → digite **PRODUTOS** → clique fora.',
          conferir: 'A palavra PRODUTOS aparece dentro do retângulo.',
          erros: [
            {
              sintoma: '"Editar Texto" não aparece no menu',
              causa: 'Você clicou numa célula, não na forma.',
              solucao: ['Clique na borda da forma e abra o botão direito novamente.'],
            },
          ],
        },
        {
          n: 3,
          acao: 'Dê cor ao botão.',
          detalhe: 'Com a forma selecionada, guia **Formato da Forma** → **Preenchimento da Forma** → escolha um verde escuro. Em **Contorno da Forma**, escolha **Sem Contorno**.',
          conferir: 'O botão está preenchido e sem borda aparente.',
          erros: [],
        },
        {
          n: 4,
          acao: 'Formate o texto.',
          detalhe: 'Botão direito → Editar Texto → selecione a palavra → guia **Página Inicial** → fonte **Segoe UI**, tamanho **12**, **Negrito**, cor **branca**, alinhamento **Centralizar**.',
          conferir: 'O texto está branco sobre o verde, centralizado e legível.',
          erros: [
            {
              sintoma: 'O texto sumiu',
              causa: 'A cor da fonte ficou igual à do preenchimento.',
              solucao: ['Selecione o texto e troque a cor da fonte para branco.'],
            },
          ],
          dica: 'Contraste é regra de acessibilidade, não estética: texto claro sobre fundo escuro ou o contrário. Verde médio com texto verde claro é ilegível para muita gente.',
        },
        {
          n: 5,
          acao: 'Padronize o tamanho.',
          detalhe: 'Com a forma selecionada, na guia Formato da Forma, grupo **Tamanho**: Altura **1,2** e Largura **4** (em centímetros).',
          conferir: 'Os campos mostram 1,2 cm de altura e 4 cm de largura.',
          erros: [
            {
              sintoma: 'Ao mudar a altura, a largura mudou sozinha',
              causa: 'A proporção está travada.',
              solucao: ['Mude a altura primeiro, confira, depois a largura. Se insistir, desmarque a proporção nas configurações da forma.'],
            },
          ],
        },
        {
          n: 6,
          acao: 'Duplique para criar os outros botões.',
          detalhe: 'Selecione o botão → **CTRL + C** → **CTRL + V** → arraste a cópia para o lado → botão direito → Editar Texto → troque para **VENDAS**. Repita para **RELATÓRIOS**, **USUÁRIOS** e **CONFIGURAÇÕES**.',
          conferir: 'Cinco botões com o mesmo tamanho, cor e fonte: PRODUTOS, VENDAS, RELATÓRIOS, USUÁRIOS e CONFIGURAÇÕES.',
          erros: [
            {
              sintoma: 'A cópia ficou em cima do original',
              causa: 'O Excel cola deslocando poucos pixels.',
              solucao: ['Arraste a cópia pela borda até a posição desejada.'],
            },
          ],
        },
        {
          n: 7,
          acao: 'Alinhe e distribua os botões.',
          detalhe: 'Clique no primeiro, segure **CTRL** e clique nos outros quatro. Guia Formato da Forma → **Alinhar** → **Alinhar ao Topo**. Depois **Alinhar** → **Distribuir Horizontalmente**.',
          conferir: 'Os cinco botões estão na mesma altura, com espaços iguais entre eles e sem sobreposição.',
          erros: [
            {
              sintoma: 'Só um botão fica selecionado',
              causa: 'O CTRL foi solto entre os cliques.',
              solucao: ['Clique no primeiro, **mantenha CTRL pressionado** até o último clique, e só então solte.'],
            },
            {
              sintoma: 'A distribuição ficou irregular',
              causa: 'Os botões das pontas não estavam posicionados antes.',
              solucao: ['Posicione o primeiro e o último manualmente e aplique Distribuir Horizontalmente de novo.'],
            },
          ],
        },
        {
          n: 8,
          acao: 'Dê nome interno aos botões.',
          detalhe: 'Página Inicial → **Localizar e Selecionar** → **Painel de Seleção**. Dê dois cliques no nome de cada forma e renomeie: **btnProdutos**, **btnVendas**, **btnRelatorios**, **btnUsuarios** e **btnConfiguracoes**.',
          conferir: 'O Painel de Seleção mostra os cinco nomes novos.',
          erros: [
            {
              sintoma: 'Não consigo editar o nome',
              causa: 'O duplo clique foi lento ou fora do nome.',
              solucao: ['Dê dois cliques rápidos exatamente sobre o texto do nome.'],
            },
          ],
          dica: 'O texto que o aluno lê (PRODUTOS) e o nome que o código usa (btnProdutos) são coisas diferentes. Trocar o texto não quebra código; trocar o nome interno, sim.',
        },
      ],
      checkpoint: {
        titulo: 'Confira antes de montar a tela',
        itens: [
          'Cinco botões com o mesmo tamanho e cor: PRODUTOS, VENDAS, RELATÓRIOS, USUÁRIOS e CONFIGURAÇÕES',
          'Textos legíveis e centralizados',
          'Botões alinhados e com espaçamento igual',
          'Nomes internos btnProdutos, btnVendas, btnRelatorios, btnUsuarios e btnConfiguracoes',
        ],
      },
    },

    {
      id: 'b5',
      numero: '5',
      titulo: 'Montando a tela do PDV',
      sub: 'Prática · 30 min',
      tipo: 'pratica',
      tempo: '30 min',
      porQue: 'O que separa "planilha com botões" de "sistema" é a moldura: sem grade, com cabeçalho e tudo no lugar. É o que faz o aluno sentir que está construindo algo de verdade.',
      passos: [
        {
          n: 1,
          acao: 'Renomeie a aba para PDV.',
          detalhe: 'Clique com o botão direito na aba da planilha → **Renomear** → digite **PDV** → ENTER.',
          conferir: 'A aba embaixo mostra "PDV".',
          erros: [
            {
              sintoma: 'O nome não aceita',
              causa: 'Pode haver espaço extra ou caractere inválido (: \\ / ? * [ ]).',
              solucao: ['Digite só **PDV**, sem espaços.'],
            },
          ],
        },
        {
          n: 2,
          acao: 'Oculte as linhas de grade.',
          detalhe: 'Guia **Exibir** → grupo Mostrar → desmarque **Linhas de Grade**.',
          conferir: 'A planilha ficou branca, sem as linhas cinzinha separando as células.',
          erros: [
            {
              sintoma: 'As linhas continuam aparecendo',
              causa: 'A opção foi desmarcada em outra pasta de trabalho.',
              solucao: ['Confirme que está na aba PDV e refaça Exibir → Linhas de Grade.'],
            },
          ],
          dica: 'Ocultar a grade não apaga nada: é só visualização.',
        },
        {
          n: 3,
          acao: 'Crie o cabeçalho.',
          detalhe: 'Inserir → Formas → **Retângulo** → arraste uma faixa horizontal no topo → Editar Texto → **SISTEMA PDV** → fonte grande (20), negrito, texto branco, preenchimento verde escuro. Altura aproximada: **1,5 cm**.',
          conferir: 'Uma faixa verde no topo com "SISTEMA PDV" em destaque.',
          erros: [
            {
              sintoma: 'O texto não cabe na faixa',
              causa: 'A altura da forma é pequena demais para a fonte.',
              solucao: ['Aumente a altura para 1,5 cm ou reduza a fonte para 16.'],
            },
          ],
        },
        {
          n: 4,
          acao: 'Posicione os cinco botões abaixo do cabeçalho.',
          detalhe: 'Arraste os botões para a região central, numa linha só, com espaço igual entre eles.',
          conferir: 'Cabeçalho em cima, cinco botões alinhados embaixo, tudo visível sem rolar a tela.',
          erros: [],
        },
        {
          n: 5,
          acao: 'Ajuste o zoom.',
          detalhe: 'Exibir → Zoom → **100%** → OK.',
          conferir: 'A tela inteira cabe na janela, sem cortar botões.',
          erros: [],
        },
      ],
      checkpoint: {
        titulo: 'Sua tela deve estar assim',
        itens: [
          'Aba chamada PDV',
          'Sem linhas de grade',
          'Cabeçalho SISTEMA PDV no topo',
          'Cinco botões alinhados e legíveis',
        ],
      },
    },

    {
      id: 'b6',
      numero: '6',
      titulo: 'Fazendo os botões funcionarem',
      sub: 'Prática · 30 min',
      tipo: 'pratica',
      tempo: '30 min',
      porQue: 'Aqui a aparência vira sistema. E aqui aparece o erro mais comum do curso: clicar no botão e ele só ficar selecionado.',
      paragrafos: [
        'Cada botão vai receber uma macro com uma mensagem. Parece pouco, mas é o mesmo mecanismo que, nos próximos módulos, vai abrir o cadastro de produtos e o dashboard.',
      ],
      passos: [
        {
          n: 1,
          acao: 'Crie a macro do botão PRODUTOS.',
          detalhe: 'ALT + F11 → Module1 → abaixo do último End Sub, digite:',
          codigo: 'Sub AbrirProdutos()\n    MsgBox "Você acessou o módulo de Produtos!"\nEnd Sub',
          conferir: 'Em Desenvolvedor → Macros, aparece AbrirProdutos na lista.',
          erros: [
            {
              sintoma: 'A macro não aparece na lista',
              causa: 'O código está dentro de outro Sub ou faltou End Sub.',
              solucao: ['Confira se o novo Sub começa depois do End Sub anterior e termina com End Sub.'],
            },
          ],
        },
        {
          n: 2,
          acao: 'Ligue a macro ao botão.',
          detalhe: 'Volte ao Excel (ALT + F11) → botão direito na **borda** do botão PRODUTOS → **Atribuir Macro** → escolha **AbrirProdutos** → OK.',
          conferir: 'A janela Atribuir Macro fechou sem erro.',
          erros: [
            {
              sintoma: '"Atribuir Macro" não aparece',
              causa: 'Você abriu o menu numa célula ou está editando o texto da forma.',
              solucao: ['Clique fora da forma, depois clique na borda e abra o botão direito.'],
            },
            {
              sintoma: 'A lista de macros está vazia',
              causa: 'As macros estão em outro módulo ou marcadas como Private.',
              solucao: ['Mova o procedimento para o Module1 e deixe como **Sub**, sem a palavra Private.'],
            },
          ],
        },
        {
          n: 3,
          acao: 'Teste o clique.',
          detalhe: 'Clique numa célula vazia (para "sair" do modo de seleção do botão) e depois clique em PRODUTOS.',
          conferir: 'A mensagem "Você acessou o módulo de Produtos!" aparece.',
          erros: [
            {
              sintoma: 'O botão só fica selecionado e nada acontece',
              causa: 'O botão ainda está em modo de seleção/edição.',
              solucao: [
                'Clique numa célula vazia qualquer.',
                'Clique no botão com o botão esquerdo, uma vez.',
                'Se continuar, confira se a macro está realmente atribuída (passo 2).',
              ],
            },
            {
              sintoma: 'Aparece "As macros foram desabilitadas"',
              causa: 'O arquivo foi bloqueado pela segurança do Windows.',
              solucao: [
                'Na faixa amarela, clique em **Habilitar Conteúdo** — mas só se o arquivo for seu.',
                'Se a barra não aparecer, feche o arquivo, botão direito → Propriedades → marque **Desbloquear**.',
              ],
            },
          ],
        },
        {
          n: 4,
          acao: 'Crie as macros dos outros quatro botões.',
          detalhe: 'No Module1, cole abaixo do que já existe:',
          codigo: 'Sub AbrirVendas()\n    MsgBox "Você acessou o módulo de Vendas!"\nEnd Sub\n\nSub AbrirRelatorios()\n    MsgBox "Você acessou o módulo de Relatórios!"\nEnd Sub\n\nSub AbrirUsuarios()\n    MsgBox "Você acessou o módulo de Usuários!"\nEnd Sub\n\nSub AbrirConfiguracoes()\n    MsgBox "Você acessou as configurações do PDV!"\nEnd Sub',
          conferir: 'As cinco macros aparecem na lista de Macros.',
          erros: [],
        },
        {
          n: 5,
          acao: 'Atribua e teste cada botão.',
          detalhe: 'Repita o passo 2 para VENDAS (AbrirVendas), RELATÓRIOS (AbrirRelatorios), USUÁRIOS (AbrirUsuarios) e CONFIGURAÇÕES (AbrirConfiguracoes). Teste um por um.',
          conferir: 'Os cinco botões mostram mensagens diferentes, sem erro.',
          erros: [
            {
              sintoma: 'Dois botões mostram a mesma mensagem',
              causa: 'A mesma macro foi atribuída nos dois.',
              solucao: ['Abra Atribuir Macro no botão errado e escolha a macro correta.'],
            },
          ],
        },
        {
          n: 6,
          acao: 'Salve, feche e reabra o arquivo.',
          detalhe: 'CTRL + S → feche o Excel → abra MeuPrimeiroPDV.xlsm de novo → habilite o conteúdo → teste os botões.',
          conferir: 'Depois de reabrir, os cinco botões continuam funcionando.',
          erros: [
            {
              sintoma: 'Depois de reabrir, as macros sumiram',
              causa: 'O arquivo foi salvo como .xlsx.',
              solucao: [
                'Salvar Como e escolha **.xlsm** — o código que você escreveu foi perdido e precisa ser reescrito.',
                'Da próxima vez, confira a extensão na barra de título antes de fechar.',
              ],
            },
          ],
          dica: 'Salvar, fechar e reabrir é o teste mais importante de todo o curso: é o que prova que o sistema é do aluno, não da sessão.',
        },
      ],
      checkpoint: {
        titulo: 'Módulo 1 concluído quando',
        itens: [
          'Os cinco botões abrem mensagens diferentes',
          'O arquivo continua .xlsm',
          'Tudo funciona depois de fechar e reabrir',
        ],
      },
    },
  ],

  atividadesTela: [
    {
      id: 'm1.a1',
      tipo: 'quiz',
      titulo: 'Shape ou macro?',
      enunciado: 'Você desenhou um botão bonito, escreveu "PRODUTOS" nele e clicou. O botão só ficou selecionado. O que está faltando?',
      alternativas: [
        { texto: 'Atribuir uma macro ao Shape', correta: true, feedback: 'Exato. O Shape é só o desenho; a macro é o que ele faz ao ser clicado.' },
        { texto: 'Salvar o arquivo como .xlsx', correta: false, feedback: 'Não — .xlsx é justamente o formato que apaga o código.' },
        { texto: 'Mudar a cor da fonte', correta: false, feedback: 'Aparência não faz nada acontecer. O clique precisa de uma macro.' },
        { texto: 'Criar outro módulo', correta: false, feedback: 'Módulo é onde o código mora, mas o Shape continua sem saber o que fazer.' },
      ],
      explicacao: 'Um Shape tem propriedades visuais. Para executar algo, ele precisa de **Atribuir Macro** no menu de contexto — e o clique de teste deve acontecer depois de clicar numa célula vazia, senão o botão entra em modo de seleção.',
    },
    {
      id: 'm1.a2',
      tipo: 'ligar',
      titulo: 'Os atalhos que você vai usar a vida toda',
      enunciado: 'Ligue cada atalho à ação que ele executa.',
      pares: [
        { a: 'ALT + F11', b: 'Abre e fecha o Editor do VBA' },
        { a: 'F5', b: 'Executa a macro onde está o cursor' },
        { a: 'CTRL + R', b: 'Mostra o Project Explorer' },
        { a: 'F4', b: 'Mostra a Janela de Propriedades' },
        { a: 'CTRL + S', b: 'Salva o arquivo' },
      ],
      explicacao: 'Esses cinco resolvem 90% da navegação no editor.',
    },
    {
      id: 'm1.a3',
      tipo: 'completar',
      titulo: 'Complete a estrutura de uma macro',
      enunciado: 'Preencha as lacunas para que a macro mostre uma mensagem na tela.',
      codigo: '___1___ BoasVindas()\n    ___2___ "Bem-vindo ao PDV!"\n___3___ ___4___',
      lacunas: [
        { id: 1, correta: 'Sub', opcoes: ['Sub', 'Function', 'Dim'] },
        { id: 2, correta: 'MsgBox', opcoes: ['MsgBox', 'Range', 'Cells'] },
        { id: 3, correta: 'End', opcoes: ['End', 'Exit', 'Stop'] },
        { id: 4, correta: 'Sub', opcoes: ['Sub', 'If', 'Loop'] },
      ],
      explicacao: 'Toda macro começa com **Sub nome()** e termina com **End Sub**. O comando que abre uma janela de mensagem é **MsgBox**.',
    },
    {
      id: 'm1.a4',
      tipo: 'achar-erro',
      titulo: 'Onde está o erro?',
      enunciado: 'Este código deveria mostrar uma mensagem, mas o VBA acusa erro de compilação. Clique na linha com problema.',
      linhas: [
        { texto: 'Sub AbrirProdutos()', erro: false },
        { texto: '    MsgBox "Você acessou o módulo de Produtos!"', erro: false },
        { texto: 'End Sub', erro: false },
        { texto: '', erro: false },
        { texto: 'Sub Abrir Vendas()', erro: true, porque: 'O nome da macro tem um **espaço** ("Abrir Vendas"). O VBA não aceita espaço no nome de um procedimento — deveria ser AbrirVendas.' },
        { texto: '    MsgBox "Você acessou o módulo de Vendas!"', erro: false },
        { texto: 'End Sub', erro: false },
      ],
      explicacao: 'Nomes de macro usam letras, números e underline. Sem espaço, sem acento, sem pontuação.',
    },
    {
      id: 'm1.a5',
      tipo: 'quiz',
      titulo: 'A extensão que salva o seu trabalho',
      enunciado: 'Você terminou a tela do PDV, salvou, fechou e abriu de novo: os botões continuam desenhados, mas não executam mais nada. Qual é a explicação mais provável?',
      alternativas: [
        { texto: 'O arquivo foi salvo como .xlsx', correta: true, feedback: 'Isso. O .xlsx não guarda o projeto VBA — os Shapes ficam, o código some.' },
        { texto: 'O Shape foi renomeado', correta: false, feedback: 'Renomear o Shape não apaga o código; só quebraria o código se ele citasse o nome.' },
        { texto: 'A guia Desenvolvedor foi desativada', correta: false, feedback: 'A guia é só uma interface; as macros continuam existindo sem ela.' },
        { texto: 'O módulo foi criado no arquivo errado', correta: false, feedback: 'Isso explicaria a ausência desde o início, não depois de funcionar.' },
      ],
      explicacao: 'Sempre confira a extensão na barra de título antes de fechar: **MeuPrimeiroPDV.xlsm**.',
    },
  ],

  atividadesPlanilha: [
    {
      id: 'm1.p1',
      titulo: 'Conferência dos cinco botões finais',
      enunciado: 'Na aba PDV, confira a tela final com os cinco botões PRODUTOS, VENDAS, RELATÓRIOS, USUÁRIOS e CONFIGURAÇÕES. Não crie um sexto botão TESTE.',
      requisitos: [
        'Existem exatamente cinco botões, sem duplicatas',
        'Todos têm 1,2 cm de altura e 4 cm de largura',
        'Os cinco textos estão legíveis, centralizados e alinhados',
        'O Painel de Seleção mostra btnProdutos, btnVendas, btnRelatorios, btnUsuarios e btnConfiguracoes',
      ],
      dica: 'Se o Painel de Seleção estiver vazio, confirme que você está na aba PDV. No módulo .bas opcional, ConferirBotoes verifica os cinco nomes internos e suas macros; se PDV estiver ausente, a rotina orienta a corrigir o nome.',
    },
    {
      id: 'm1.p2',
      titulo: 'Teste das cinco macros',
      enunciado: 'Teste cada botão da tela PDV e confirme que está ligado à macro correta: AbrirProdutos, AbrirVendas, AbrirRelatorios, AbrirUsuarios ou AbrirConfiguracoes.',
      requisitos: [
        'Cada botão mostra a mensagem correspondente ao seu texto',
        'Nenhuma macro está atribuída a dois botões diferentes',
        'Os cinco botões continuam funcionando depois de reabrir o arquivo',
      ],
      dica: 'Teste primeiro com F5 no editor e só depois pelo clique — assim você separa "erro de código" de "erro de atribuição".',
    },
    {
      id: 'm1.p3',
      titulo: 'Salvamento seguro',
      enunciado: 'Confira que o seu projeto sobrevive a um ciclo completo de fechar e abrir.',
      requisitos: [
        'O nome na barra de título termina em .xlsm',
        'Ao reabrir, o Excel pergunta sobre macros e você clica em Habilitar Conteúdo',
        'Os cinco botões funcionam depois de reabrir',
      ],
      dica: 'Se aparecer um aviso de que recursos serão removidos ao salvar, cancele: você está no formato errado.',
    },
  ],

  desafio: {
    titulo: 'A tela de abertura do seu PDV',
    enunciado: 'Monte a versão final da tela inicial, que vai ser a porta de entrada do sistema nos próximos quatro módulos.',
    requisitos: [
      'Cabeçalho SISTEMA PDV com destaque visual',
      'Cinco botões: PRODUTOS, VENDAS, RELATÓRIOS, USUÁRIOS e CONFIGURAÇÕES',
      'Todos com o mesmo tamanho, fonte e cor',
      'Todos alinhados e com espaçamento equilibrado',
      'Uma macro para cada botão, com mensagem específica',
      'Macros atribuídas e testadas, uma por uma',
      'Arquivo salvo em .xlsm e testado após reabrir',
    ],
    criterios: [
      'Ninguém precisa clicar duas vezes para o botão responder',
      'Nenhum texto está ilegível ou cortado',
      'O arquivo abre sem erro e sem pedir reparo',
    ],
  },

  downloads: [
    {
      nome: 'PDV_M1_planilha.xlsx',
      descricao: 'Planilha de partida: aba PDV com cabeçalho, cinco botões desenhados e a área de testes pronta.',
      arquivo: 'downloads/PDV_M1_planilha.xlsx',
      tipo: 'xlsx',
    },
    {
      nome: 'PDV_M1_gabarito.xlsx',
      descricao: 'Versão conferida da tela, para comparar quando algo não bate.',
      arquivo: 'downloads/PDV_M1_gabarito.xlsx',
      tipo: 'xlsx',
    },
    {
      nome: 'modPDV_Modulo1.bas',
      descricao: 'Módulo completo opcional pronto para importar; ConferirBotoes valida Shapes e macros. Não importar junto com a digitação manual das mesmas macros. Revisão estática; ainda não compilado nem executado no Excel.',
      arquivo: 'downloads/modPDV_Modulo1.bas',
      tipo: 'bas',
    },
    {
      nome: 'Apostila_Encontro1.docx',
      descricao: 'Texto original do encontro, para quem prefere ler em documento.',
      arquivo: 'downloads/Apostila_Encontro1.docx',
      tipo: 'docx',
    },
  ],

  videos: [
    {
      titulo: 'Como habilitar macros no Excel',
      canal: 'Hashtag Treinamentos',
      url: 'https://www.youtube.com/results?search_query=como+habilitar+macros+no+excel+hashtag+treinamentos',
      trecho: '4 min',
      nota: 'Habilitar conteúdo, modo protegido e noções de segurança.',
    },
    {
      titulo: 'Cadastro automático com macros no Excel',
      canal: 'Hashtag Treinamentos',
      url: 'https://www.youtube.com/results?search_query=cadastro+automatico+com+macros+no+excel+hashtag',
      trecho: '02:15–08:00',
      nota: 'Gravar macro, inserir botão, atribuir macro e testar.',
    },
  ],

  checklist: [
    'Habilitei a guia Desenvolvedor',
    'Criei o arquivo .xlsm na pasta do projeto',
    'Abri o Editor VBA e criei o Module1',
    'Executei uma macro escrita por mim',
    'Gravei uma macro e vi o código gerado',
    'Desenhei e formatei botões com Shapes',
    'Alinhei os botões e renomeei os objetos',
    'Montei o cabeçalho e ocultei a grade',
    'Criei uma macro para cada botão',
    'Atribuí as macros e testei uma por uma',
    'Salvei, fechei e reabri sem perder nada',
  ],
};
