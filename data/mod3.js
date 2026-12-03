export const mod3 = {
  id: 'm3',
  numero: 3,
  titulo: 'Relatórios dinâmicos e dashboards',
  resumo: 'Transforme uma base de vendas em um painel que responde sozinho: três Tabelas Dinâmicas, dois gráficos, três segmentações e um dashboard que se atualiza.',
  duracao: '3 horas',
  nivel: 'Intermediário',
  projeto: 'Dashboard de vendas do PDV, com indicadores, gráficos e filtros conectados',
  cor: '#107C41',
  objetivos: [
    'Preparar uma base de vendas limpa, com uma única linha de cabeçalho',
    'Transformar um intervalo em Tabela do Excel e dar nome a ela',
    'Criar Tabelas Dinâmicas que respondem perguntas diferentes',
    'Trocar Soma por Contagem e Média para ler o mesmo dado de outro jeito',
    'Agrupar datas por mês e montar um gráfico de evolução',
    'Inserir segmentações e conectá-las a mais de um relatório',
    'Montar um dashboard legível e atualizar tudo com um comando',
  ],
  antesDeComecar: [
    'O arquivo MeuPrimeiroPDV.xlsm dos Encontros 1 e 2, com a aba Produtos preenchida',
    'Excel 2019 em português, no Windows',
    'Cerca de 3 horas, em seis blocos de 15 a 45 minutos',
    'Uma cópia de segurança do arquivo antes de começar — este módulo mexe na estrutura da pasta de trabalho',
  ],

  blocos: [
    {
      id: 'b1',
      numero: '1',
      titulo: 'Preparar a base: dez colunas que respondem perguntas',
      sub: 'Preparação · 30 min',
      tipo: 'pratica',
      tempo: '30 min',
      porQue: 'Tabela Dinâmica não conserta dado torto: ela espalha o erro para todos os relatórios de uma vez. Trinta minutos aqui economizam uma tarde de diagnóstico depois.',
      paragrafos: [
        'Nos encontros anteriores você construiu a tela do PDV e o cadastro de produtos. Agora os dados vão começar a trabalhar. Tudo o que faremos daqui para a frente — Tabelas Dinâmicas, gráficos, segmentações e dashboard — depende de uma única coisa: a base estar organizada como uma tabela de verdade.',
        'Base organizada significa quatro regras. **Uma linha de cabeçalho**, na linha 1, com um nome em cada coluna. **Nenhuma célula mesclada**. **Um registro por linha**, sem linhas em branco no meio. E **um tipo de dado por coluna**: data na coluna de data, número na coluna de número, texto na coluna de texto.',
        'Vamos usar dez colunas: Data, Venda, Código, Produto, Categoria, Quantidade, Preço Unitário, Total, Pagamento e Vendedor. É uma base pequena, de doze registros, mas com todas as dimensões que um relatório de verdade precisa: tempo, produto, categoria, forma de pagamento e vendedor.',
        'A coluna **Total** é calculada, não digitada: `=F2*G2`, arrastada até a linha 13. Isso importa porque, quando a base virar Tabela, a fórmula vai se repetir sozinha em cada linha nova.',
      ],
      lista: [
        { titulo: 'Uma linha de cabeçalho', texto: 'Se houver um título na linha 1 e o cabeçalho na linha 2, a Tabela Dinâmica trata o título como nome de campo. O nome da planilha já serve para identificar a aba.' },
        { titulo: 'Sem células mescladas', texto: 'Mescla desalinha as colunas e o Excel perde a correspondência entre cabeçalho e dado.' },
        { titulo: 'Um registro por linha', texto: 'Linha em branco no meio da base faz o Excel encerrar a leitura ali e ignorar tudo o que vem depois.' },
        { titulo: 'Um tipo de dado por coluna', texto: 'Data como data, número como número. Texto no lugar de número é a causa mais frequente de "Contagem de Total" no lugar de soma.' },
      ],
      passos: [
        {
          n: 1,
          acao: 'Abra o arquivo do projeto e salve uma cópia de trabalho.',
          detalhe: 'Abra **MeuPrimeiroPDV.xlsm** e use Arquivo → Salvar Como para gravar uma cópia chamada **MeuPrimeiroPDV_M3.xlsm**, na mesma pasta do projeto. Mantenha o tipo **Pasta de Trabalho Habilitada para Macro do Excel (*.xlsm)**.',
          conferir: 'A barra de título mostra "MeuPrimeiroPDV_M3.xlsm". O arquivo original continua intacto na pasta.',
          erros: [
            {
              sintoma: 'Apareceu um aviso de que recursos serão removidos ao salvar',
              causa: 'O tipo selecionado é .xlsx, que não guarda macros.',
              solucao: [
                'Clique em Cancelar no aviso.',
                'Arquivo → Salvar Como e troque o Tipo para .xlsm.',
                'Salve de novo e confira o "m" no final do nome.',
              ],
            },
            {
              sintoma: 'A cópia foi salva em Downloads ou em Documentos',
              causa: 'O Excel lembrou da última pasta usada.',
              solucao: [
                'Na janela Salvar Como, navegue até a pasta MeuPrimeiroPDV.',
                'Salve novamente com o mesmo nome e confirme a substituição.',
              ],
            },
          ],
          dica: 'Trabalhar na cópia é hábito profissional, não excesso de zelo: se o dashboard der errado, você volta ao arquivo do Encontro 2 sem refazer nada.',
        },
        {
          n: 2,
          acao: 'Crie a aba Vendas e digite os dez cabeçalhos.',
          detalhe: 'Clique no "+" ao lado das abas para inserir uma planilha, clique com o botão direito na nova aba → **Renomear** → digite **Vendas**. Na linha 1, digite um cabeçalho por célula, de A1 a J1, exatamente como no código abaixo.',
          codigo: 'Data\nVenda\nCódigo\nProduto\nCategoria\nQuantidade\nPreço Unitário\nTotal\nPagamento\nVendedor',
          conferir: 'A linha 1 tem dez títulos, um por célula, sem célula vazia entre eles e sem nenhuma mesclagem.',
          erros: [
            {
              sintoma: 'A aba não aceita o nome Vendas',
              causa: 'Já existe uma aba com esse nome ou há espaço sobrando.',
              solucao: [
                'Confira as abas na parte de baixo da tela.',
                'Renomeie a antiga ou use outro nome para a nova.',
                'Digite apenas Vendas, sem espaço antes ou depois.',
              ],
            },
            {
              sintoma: 'Um cabeçalho ficou quebrado em duas linhas dentro da célula',
              causa: 'A tecla ALT + ENTER foi pressionada sem querer, ou a coluna está estreita.',
              solucao: [
                'Clique na célula e confira a Barra de Fórmulas: o texto deve estar numa linha só.',
                'Se houver quebra, apague e digite de novo.',
                'Para apenas melhorar a leitura, aumente a largura da coluna com duplo clique na divisa.',
              ],
            },
          ],
          dica: 'Nomes de coluna sem acento e sem símbolo evitam problemas quando a base for exportada. **Preço Unitário** é a única exceção que vale a pena manter legível, porque o aluno vai arrastá-la para a Tabela Dinâmica.',
        },
        {
          n: 3,
          acao: 'Digite os doze registros de exemplo, a partir da linha 2.',
          detalhe: 'Preencha as colunas A a G e I e J com os valores abaixo. A coluna H recebe fórmula no próximo passo. Use vírgula como separador decimal, porque o Excel está em português.',
          codigo: '02/01/2025 | V001 | P001 | Água mineral 500 ml | Bebidas | 4 | 3,50 | PIX | Ana\n02/01/2025 | V002 | P002 | Café torrado 500 g | Alimentos | 2 | 18,90 | Cartão | Bruno\n03/01/2025 | V003 | P003 | Sabonete | Higiene | 6 | 4,20 | Dinheiro | Ana\n04/01/2025 | V004 | P004B | Detergente | Limpeza | 5 | 2,80 | Cartão | Carla\n05/01/2025 | V005 | P004 | Suco de laranja | Bebidas | 3 | 7,50 | PIX | Bruno\n08/01/2025 | V006 | P005 | Arroz 5 kg | Alimentos | 2 | 29,90 | Cartão | Ana\n10/01/2025 | V007 | P006 | Shampoo | Higiene | 3 | 12,50 | PIX | Carla\n13/01/2025 | V008 | P007 | Desinfetante | Limpeza | 4 | 8,90 | Dinheiro | Bruno\n17/01/2025 | V009 | P008 | Refrigerante 2 L | Bebidas | 5 | 9,00 | Cartão | Ana\n21/01/2025 | V010 | P009 | Biscoito | Alimentos | 8 | 3,90 | PIX | Carla\n02/02/2025 | V011 | P010 | Creme dental | Higiene | 4 | 6,80 | Cartão | Bruno\n06/02/2025 | V012 | P011 | Sabão em pó | Limpeza | 2 | 16,90 | PIX | Ana',
          conferir: 'A linha 5 (V004) mostra P004B em Código, Detergente em Produto, Limpeza em Categoria, 5 em Quantidade, 2,80 em Preço Unitário, Cartão em Pagamento e Carla em Vendedor.',
          erros: [
            {
              sintoma: 'A data apareceu como 02-jan ou 45323 em vez de 02/01/2025',
              causa: 'A célula está formatada como texto ou com outro formato de data.',
              solucao: [
                'Selecione a coluna Data e aplique Formato de Número → Data Curta.',
                'Se continuar estranho, confira se a célula não começa com apóstrofo.',
                'Se preciso, digite de novo a data com barras: 02/01/2025.',
              ],
            },
            {
              sintoma: 'Os valores da linha do Detergente escorregaram uma coluna para a direita',
              causa: 'O código do produto ficou vazio e todo o restante andou: a categoria caiu em Código, a quantidade em Categoria e assim por diante.',
              solucao: [
                'Apague a linha 5 inteira, de A5 até J5.',
                'Digite de novo na ordem: 04/01/2025, V004, P004B, Detergente, Limpeza, 5, 2,80, Cartão, Carla.',
                'Antes de seguir, confira que Pagamento está na coluna I e Vendedor na J.',
              ],
            },
            {
              sintoma: 'A categoria apareceu como "Bebida" em uma linha e "Bebidas" em outra',
              causa: 'Foi digitada manualmente com pequena diferença.',
              solucao: [
                'Escolha o padrão da apostila e corrija a linha divergente.',
                'Use a alça de preenchimento ou a lista suspensa para repetir o valor exato.',
              ],
            },
          ],
          dica: 'A linha do Detergente na apostila veio com o código do produto vazio e os valores escorregados de coluna — corrigimos aqui para P004B. Esse desalinhamento é a causa mais comum de relatório errado: a Tabela Dinâmica não reclama, ela simplesmente soma quantidade como se fosse preço e mostra um total que ninguém consegue explicar. Antes de criar qualquer relatório, leia a base inteira, linha por linha, e confira se cada valor está debaixo do cabeçalho certo.',
        },
        {
          n: 4,
          acao: 'Calcule a coluna Total com fórmula e arraste até a linha 13.',
          detalhe: 'Em **H2**, digite `=F2*G2` e pressione ENTER. Selecione H2, dê um duplo clique no quadradinho do canto inferior direito da célula (a alça de preenchimento) e a fórmula desce até H13.',
          codigo: '=F2*G2',
          conferir: 'H2 mostra 14,00 e H13 mostra 33,80. A soma da coluna dá 383,60.',
          erros: [
            {
              sintoma: 'O resultado apareceu como 0',
              causa: 'Quantidade ou Preço estão vazios ou foram digitados como texto.',
              solucao: [
                'Clique na célula de Quantidade e veja se o valor está alinhado à direita (número) ou à esquerda (texto).',
                'Corrija o valor e apague qualquer apóstrofo antes do número.',
                'Volte à célula do Total e confirme a fórmula na Barra de Fórmulas.',
              ],
            },
            {
              sintoma: 'Apareceu #VALOR! na coluna Total',
              causa: 'Uma das células da linha contém texto onde deveria haver número.',
              solucao: [
                'Clique na célula com #VALOR! e leia a fórmula.',
                'Confira F e G daquela linha: "5 un" ou "R$ 2,80" digitado como texto quebra a multiplicação.',
                'Digite apenas o número: 5 e 2,80.',
              ],
            },
            {
              sintoma: 'O duplo clique na alça não desceu a fórmula',
              causa: 'A coluna ao lado tem uma célula vazia no meio, e o Excel para ali.',
              solucao: [
                'Preencha a célula vazia da linha correspondente.',
                'Ou selecione H2:H13 e use Página Inicial → Preencher → Para Baixo.',
              ],
            },
          ],
          dica: 'A soma da coluna Total é o seu número de controle deste módulo: **383,60**. Toda Tabela Dinâmica sem filtro tem que fechar nesse valor. Se um relatório não fechar, o problema está na base, não no relatório.',
        },
        {
          n: 5,
          acao: 'Transforme o intervalo em Tabela com Ctrl + T.',
          detalhe: 'Clique em qualquer célula preenchida da base e pressione **Ctrl + T**. Na janela Criar Tabela, confirme que o intervalo cobre A1:J13 e que **Minha tabela tem cabeçalhos** está marcado. Clique em OK.',
          conferir: 'A base ganhou cores alternadas e setas de filtro em cada cabeçalho. A guia **Design da Tabela** apareceu na faixa de opções.',
          erros: [
            {
              sintoma: 'A janela avisa que os cabeçalhos não foram detectados',
              causa: 'Existe uma célula vazia ou um texto diferente na linha 1.',
              solucao: [
                'Clique em Cancelar.',
                'Confira se todas as dez células de A1 a J1 estão preenchidas.',
                'Selecione A1:J13 manualmente e use Ctrl + T de novo.',
              ],
            },
            {
              sintoma: 'A Tabela foi criada só com parte das colunas',
              causa: 'O cursor estava numa região isolada, e o Excel detectou apenas o bloco em volta.',
              solucao: [
                'Desfaça com Ctrl + Z.',
                'Selecione A1:J13 inteiro antes de pressionar Ctrl + T.',
              ],
            },
          ],
        },
        {
          n: 6,
          acao: 'Dê o nome tbVendas à Tabela.',
          detalhe: 'Com a Tabela selecionada, vá em **Design da Tabela** → caixa **Nome da Tabela** (canto esquerdo) → apague "Tabela1" e digite **tbVendas** → ENTER.',
          conferir: 'A caixa Nome da Tabela mostra tbVendas. Na caixa Nome (à esquerda da Barra de Fórmulas) aparece tbVendas quando você clica dentro da base.',
          erros: [
            {
              sintoma: 'O nome foi recusado',
              causa: 'Contém espaço, acento ou começa com número.',
              solucao: [
                'Use exatamente tbVendas, tudo junto.',
                'Evite nomes como "Tabela Vendas" ou "tb Vendas".',
              ],
            },
            {
              sintoma: 'A guia Design da Tabela não aparece',
              causa: 'O clique foi feito fora da Tabela.',
              solucao: [
                'Clique em uma célula dentro da base, entre A1 e J13.',
                'A guia Design da Tabela surge à direita, depois de Exibir.',
              ],
            },
          ],
          dica: 'Nome de Tabela é o endereço que o resto do arquivo usa. É por ele que a Tabela Dinâmica sabe onde estão os dados e por ele que a fórmula `=SOMA(tbVendas[Total])` encontra a coluna. Trocar o nome depois quebra tudo que aponta para ela.',
        },
        {
          n: 7,
          acao: 'Formate Data e valores e faça a conferência final da base.',
          detalhe: 'Selecione a coluna **Data** e aplique **Data Curta**. Selecione **Preço Unitário** e **Total** (segure CTRL para selecionar as duas) e aplique **Moeda** com duas casas. Confira a soma de Total na barra de status ou numa célula temporária com `=SOMA(H2:H13)`.',
          codigo: '=SOMA(H2:H13)',
          conferir: 'As datas aparecem como 02/01/2025, os valores como R$ 3,50, a soma confere 383,60 e a Tabela tem exatamente 12 linhas de dados.',
          erros: [
            {
              sintoma: 'A soma deu 383,6 mas algum valor aparece com quatro casas decimais',
              causa: 'O formato da célula não limita as casas.',
              solucao: [
                'Selecione a coluna e abra Formatar Células (Ctrl + 1).',
                'Escolha Moeda e defina 2 casas decimais.',
              ],
            },
            {
              sintoma: 'A soma não fecha com 383,60',
              causa: 'Algum registro está duplicado, faltando ou com valor digitado errado.',
              solucao: [
                'Confira se a Tabela tem 12 linhas, de 2 a 13.',
                'Compare linha por linha com a lista do passo 3.',
                'Corrija a linha divergente e recalcule a soma.',
              ],
            },
          ],
          dica: 'A soma temporária pode ficar numa célula fora da Tabela, como L1. Apague depois: número solto no meio da planilha é o começo do próximo problema.',
        },
      ],
      checkpoint: {
        titulo: 'Base pronta quando',
        itens: [
          'A aba Vendas tem dez colunas com cabeçalhos únicos na linha 1',
          'Existem 12 registros, sem linha em branco no meio',
          'A linha do Detergente está alinhada, com P004B em Código',
          'A Tabela se chama tbVendas e mostra setas de filtro',
          'A soma de Total fecha em 383,60',
        ],
      },
    },

    {
      id: 'b2',
      numero: '2',
      titulo: 'Três perguntas, três Tabelas Dinâmicas',
      sub: 'Prática · 45 min',
      tipo: 'pratica',
      tempo: '45 min',
      porQue: 'Cada Tabela Dinâmica responde uma pergunta de gestão. Montar as três agora, na mesma origem, é o que permite conectar os filtros depois.',
      paragrafos: [
        'Uma Tabela Dinâmica trabalha com **campos**, não com células. Cada cabeçalho da base vira um campo que você arrasta para uma das quatro áreas: **Filtros**, **Colunas**, **Linhas** e **Valores**. O Excel costuma colocar texto em Linhas e número em Valores, mas quem decide é você.',
        'Vamos montar três relatórios com a mesma origem, a tabela **tbVendas**: faturamento por categoria, quantidade por forma de pagamento e evolução do faturamento ao longo do tempo. Três perguntas diferentes, um único conjunto de dados.',
        'Todos os três vão morar na mesma planilha de apoio, chamada **Relatórios**. Isso não é organização estética: é o que permite que as segmentações do quinto bloco controlem os três ao mesmo tempo.',
      ],
      lista: [
        { titulo: 'Linhas', texto: 'O que aparece em cada linha do resumo. Categoria, Pagamento e Data entram aqui.' },
        { titulo: 'Valores', texto: 'O número que será calculado. Por padrão, o Excel tenta Soma; em campos de texto, ele usa Contagem.' },
        { titulo: 'Colunas', texto: 'Uma segunda dimensão, exibida na horizontal. Usaremos no desafio final.' },
        { titulo: 'Filtros', texto: 'Um filtro fixo no topo do relatório. Para o dashboard, preferimos segmentações no lugar dele.' },
      ],
      passos: [
        {
          n: 1,
          acao: 'Crie a primeira Tabela Dinâmica a partir de tbVendas.',
          detalhe: 'Clique em qualquer célula da tabela tbVendas → **Inserir** → **Tabela Dinâmica**. Na janela, confirme que **Tabela/Intervalo** mostra `tbVendas` e escolha **Nova Planilha**. Clique em OK.',
          conferir: 'Uma planilha nova foi criada, com o painel **Campos da Tabela Dinâmica** aberto à direita e uma área vazia para o relatório.',
          erros: [
            {
              sintoma: 'O painel de campos não apareceu',
              causa: 'O painel foi fechado ou está recolhido.',
              solucao: [
                'Clique em qualquer célula da área da Tabela Dinâmica.',
                'Na guia Análise de Tabela Dinâmica, clique em Lista de Campos.',
                'Ou clique com o botão direito na Tabela Dinâmica e escolha Mostrar Lista de Campos.',
              ],
            },
            {
              sintoma: 'A origem mostra um intervalo como $A$1:$J$13 em vez de tbVendas',
              causa: 'A base não estava em formato de Tabela quando você criou a Dinâmica.',
              solucao: [
                'Cancele a criação.',
                'Volte à aba Vendas, selecione a base e aplique Ctrl + T com o nome tbVendas.',
                'Crie a Tabela Dinâmica de novo.',
              ],
            },
          ],
          dica: 'Sempre crie a Dinâmica com o cursor **dentro** da tabela. O Excel então oferece o nome tbVendas na origem, e não um intervalo fixo — diferença que decide se o relatório cresce com a base.',
        },
        {
          n: 2,
          acao: 'Monte o relatório de faturamento por categoria.',
          detalhe: 'No painel de campos, arraste **Categoria** para a área **Linhas** e **Total** para a área **Valores**.',
          conferir: 'O relatório mostra quatro linhas (Alimentos, Bebidas, Higiene, Limpeza) e um Total Geral de 383,60.',
          erros: [
            {
              sintoma: 'Apareceu "Contagem de Total" e os valores são 3, 3, 3, 3',
              causa: 'O Excel interpretou a coluna como texto ou escolheu Contagem por padrão.',
              solucao: [
                'Clique na seta do campo em Valores e escolha Configurações do Campo de Valor.',
                'Selecione Soma e clique em OK.',
                'Se Soma não resolver, volte à base e confira se a coluna H tem números, não texto.',
              ],
            },
            {
              sintoma: 'O campo Categoria caiu em Colunas, não em Linhas',
              causa: 'A área de destino estava deslocada no momento do arraste.',
              solucao: [
                'Arraste o campo de volta para fora do painel para removê-lo.',
                'Solte-o exatamente sobre a caixa Linhas.',
              ],
            },
          ],
        },
        {
          n: 3,
          acao: 'Renomeie a planilha para Relatórios e organize o espaço.',
          detalhe: 'Botão direito na aba da planilha criada → **Renomear** → digite **Relatórios**. Arraste o bloco da primeira Dinâmica para começar em **B3** e reserve pelo menos 12 linhas e 6 colunas livres à direita e abaixo.',
          conferir: 'A aba se chama Relatórios e o relatório está em B3, com espaço em branco em volta.',
          erros: [
            {
              sintoma: 'A opção Renomear está cinza',
              causa: 'A pasta de trabalho está protegida ou a planilha está em modo de edição de célula.',
              solucao: [
                'Pressione ESC para sair da edição.',
                'Revisão → Desproteger Planilha, se estiver protegida.',
              ],
            },
          ],
          dica: 'Deixe uma coluna inteira de respiro entre as Tabelas Dinâmicas. Quando as segmentações e os gráficos chegarem, você vai agradecer por não ter relatório colado em relatório.',
        },
        {
          n: 4,
          acao: 'Crie a segunda Tabela Dinâmica: quantidade por forma de pagamento.',
          detalhe: 'Volte à aba **Vendas**, clique dentro de tbVendas → Inserir → Tabela Dinâmica → **Nova Planilha** → OK. Arraste **Pagamento** para **Linhas** e **Quantidade** para **Valores**. Depois recorte o relatório (Ctrl + X no bloco inteiro) e cole na aba **Relatórios**, começando em **H3**.',
          conferir: 'O relatório mostra Cartão 18, Dinheiro 10 e PIX 20, com Total Geral 48.',
          erros: [
            {
              sintoma: 'Apareceu Soma de Total em vez de Soma de Quantidade',
              causa: 'O campo Total foi arrastado por engano.',
              solucao: [
                'Remova o campo da área Valores arrastando-o para fora do painel.',
                'Arraste Quantidade para Valores.',
              ],
            },
            {
              sintoma: 'Ao recortar, a Tabela Dinâmica perdeu a formatação',
              causa: 'Foi colado em modo de valores.',
              solucao: [
                'Use Ctrl + V normal, sem colar especial.',
                'Se preciso, reaplique o estilo em Design.',
              ],
            },
          ],
        },
        {
          n: 5,
          acao: 'Crie a terceira Tabela Dinâmica: evolução do faturamento por mês.',
          detalhe: 'De novo a partir de tbVendas, em Nova Planilha: arraste **Data** para **Linhas** e **Total** para **Valores**. Clique com o botão direito em uma das datas do relatório → **Agrupar** → marque **Meses** e **Anos** → OK. Mova o relatório para a aba Relatórios, começando em **B22**.',
          conferir: 'O relatório mostra Jan/2025 com 322,60 e Fev/2025 com 61,00, com Total Geral 383,60.',
          erros: [
            {
              sintoma: 'O relatório lista uma linha para cada dia, e o Agrupar está cinza',
              causa: 'A coluna Data contém texto, não datas de verdade.',
              solucao: [
                'Volte à aba Vendas e selecione a coluna Data.',
                'Dados → Texto para Colunas → Avançar → Avançar → escolha Data (DMA) → Concluir.',
                'Atualize a Tabela Dinâmica e tente Agrupar de novo.',
              ],
            },
            {
              sintoma: 'Apareceu um grupo "(em branco)" no relatório',
              causa: 'Existe uma linha da base com a data vazia.',
              solucao: [
                'Clique na célula em branco e veja a qual registro ela pertence.',
                'Preencha a data ou remova o registro incompleto.',
                'Atualize a Tabela Dinâmica.',
              ],
            },
          ],
          dica: 'Se o Excel já agrupou por meses sozinho, mantenha: versões recentes fazem isso automaticamente. O importante é o eixo mostrar meses, não datas individuais.',
        },
        {
          n: 6,
          acao: 'Confira a coerência dos três relatórios.',
          detalhe: 'Compare os totais gerais com o número de controle da base: faturamento por categoria deve fechar em 383,60; quantidade por pagamento em 48; evolução mensal em 383,60. Anote os três números.',
          conferir: 'Os três relatórios fecham com a base e nenhum mostra "(em branco)" ou erro.',
          erros: [
            {
              sintoma: 'Um relatório fecha diferente dos outros',
              causa: 'Uma das Tabelas Dinâmicas foi criada a partir de outra origem ou ficou com filtro aplicado.',
              solucao: [
                'Clique na Dinâmica divergente e abra Análise de Tabela Dinâmica → Alterar Fonte de Dados.',
                'Confirme que a origem é tbVendas.',
                'Clique em Limpar Filtro e em Atualizar.',
              ],
            },
          ],
        },
      ],
      checkpoint: {
        titulo: 'Três relatórios no lugar quando',
        itens: [
          'A aba Relatórios tem três Tabelas Dinâmicas separadas',
          'Faturamento por Categoria fecha em 383,60',
          'Quantidade por Pagamento fecha em 48',
          'A evolução mostra Jan/2025 e Fev/2025',
          'Nenhum relatório exibe "(em branco)"',
        ],
      },
    },

    {
      id: 'b3',
      numero: '3',
      titulo: 'Soma, Contagem e Média: o mesmo dado, três respostas',
      sub: 'Prática · 30 min',
      tipo: 'pratica',
      tempo: '30 min',
      porQue: 'Quem só sabe somar transforma toda pergunta em soma. Trocar o resumo é o que separa "relatório bonito" de "relatório que responde".',
      paragrafos: [
        'O mesmo campo pode responder perguntas diferentes, dependendo do resumo escolhido. **Total em Soma** mostra faturamento. **Venda em Contagem** mostra quantas vendas aconteceram. **Total em Média** mostra o tíquete médio — o valor médio de cada linha de venda.',
        'Há uma diferença que confunde muita gente: **Contagem** conta linhas, inclusive as que têm texto; **CONT.VALORES** conta apenas células não vazias; **CONT.NÚM** conta apenas números. Numa base bem preenchida, Contagem e CONT.VALORES dão o mesmo resultado. Numa base com buraco, não dão.',
        'Também vamos ordenar e filtrar dentro da própria Tabela Dinâmica. É um recurso rápido para explorar, mas com um cuidado: filtro esquecido dentro da Dinâmica é a origem de metade dos "meu dashboard está errado".',
      ],
      lista: [
        { titulo: 'Soma', texto: 'Total de faturamento ou de itens. É o resumo padrão para valores monetários e quantidades.' },
        { titulo: 'Contagem', texto: 'Número de linhas do grupo. Serve para contar vendas, não para somar dinheiro.' },
        { titulo: 'Média', texto: 'Soma dividida pela quantidade de linhas. É o tíquete médio quando aplicada ao campo Total.' },
        { titulo: 'Nome Personalizado', texto: 'O rótulo que aparece no relatório. "Média de Total" é feio; "Tíquete médio" explica.' },
      ],
      passos: [
        {
          n: 1,
          acao: 'Adicione Total uma segunda vez em Valores.',
          detalhe: 'Clique na Tabela Dinâmica de faturamento por categoria. No painel de campos, arraste **Total** para a área **Valores** de novo, abaixo do campo que já está lá.',
          conferir: 'O relatório passou a ter duas colunas de valores: Soma de Total e Soma de Total2.',
          erros: [
            {
              sintoma: 'A segunda coluna não apareceu',
              causa: 'O campo foi solto na mesma posição do primeiro e o Excel apenas o moveu.',
              solucao: [
                'Arraste o campo existente para fora do painel para removê-lo.',
                'Arraste Total duas vezes, uma de cada vez, soltando na parte de baixo da caixa Valores.',
              ],
            },
          ],
        },
        {
          n: 2,
          acao: 'Troque o segundo resumo para Média e renomeie como Tíquete médio.',
          detalhe: 'Clique na seta do campo **Soma de Total2** em Valores → **Configurações do Campo de Valor** → escolha **Média** → no campo **Nome Personalizado**, digite **Tíquete médio** → **Formato de Número** → Moeda, 2 casas → OK.',
          conferir: 'A segunda coluna mostra o rótulo "Tíquete médio" com valores em reais, como R$ 42,93 para Alimentos.',
          erros: [
            {
              sintoma: 'Apareceu "Média de Total" em vez de Tíquete médio',
              causa: 'O nome foi digitado na caixa errada ou a janela foi fechada sem OK.',
              solucao: [
                'Abra Configurações do Campo de Valor de novo.',
                'Digite o nome no campo Nome Personalizado, no topo da janela.',
                'Clique em OK — fechar no X descarta.',
              ],
            },
            {
              sintoma: 'Os valores mostram quatro casas decimais',
              causa: 'O formato de número não foi aplicado.',
              solucao: [
                'Volte em Configurações do Campo de Valor → Formato de Número.',
                'Escolha Moeda, 2 casas decimais e OK.',
              ],
            },
            {
              sintoma: 'Ao renomear, apareceu um erro dizendo que já existe um campo com esse nome',
              causa: 'O nome digitado é igual a um cabeçalho da base, como "Total".',
              solucao: [
                'Use um nome diferente do cabeçalho: Tíquete médio.',
                'Confirme e formate o valor.',
              ],
            },
          ],
          dica: 'Média de Total não é a média dos preços unitários: é a média do valor de cada linha de venda, já multiplicada pela quantidade. Com 12 linhas e 383,60 de faturamento, o tíquete médio é 31,97.',
        },
        {
          n: 3,
          acao: 'Crie um relatório de Contagem de Vendas.',
          detalhe: 'Na mesma Tabela Dinâmica, arraste **Venda** para **Valores**. Se aparecer "Soma de Venda", abra Configurações do Campo de Valor e escolha **Contagem**. Renomeie para **Nº de vendas**.',
          conferir: 'A nova coluna mostra 3 em cada categoria e 12 no Total Geral — o número de linhas de venda.',
          erros: [
            {
              sintoma: 'A coluna mostra 0 em todas as linhas',
              causa: 'Venda contém códigos de texto, como V001 a V012. Se o resumo foi configurado como Soma, o tipo de cálculo não corresponde ao campo; use Contagem.',
              solucao: [
                'Abra Configurações do Campo de Valor.',
                'Troque Soma por Contagem e confirme; não altere os códigos de venda para números.',
              ],
            },
            {
              sintoma: 'A Contagem mostra números diferentes de 3 por categoria',
              causa: 'Alguma célula da coluna Venda está vazia ou com texto diferente.',
              solucao: [
                'Confira a coluna B da base, linhas 2 a 13.',
                'Preencha as vazias e atualize a Tabela Dinâmica.',
              ],
            },
          ],
        },
        {
          n: 4,
          acao: 'Ordene as categorias do maior para o menor faturamento.',
          detalhe: 'Clique na seta do rótulo **Categoria** dentro da Tabela Dinâmica → **Classificar do Maior para o Menor** → escolha **Soma de Total**.',
          conferir: 'A ordem passou a ser Alimentos (128,80), Higiene (89,90), Limpeza (83,40) e Bebidas (81,50).',
          erros: [
            {
              sintoma: 'A ordem ficou alfabética',
              causa: 'Foi usada a classificação de A a Z.',
              solucao: [
                'Abra a seta de Categoria de novo.',
                'Escolha Classificar do Maior para o Menor e confirme o campo Soma de Total.',
              ],
            },
          ],
        },
        {
          n: 5,
          acao: 'Teste um filtro e limpe antes de seguir.',
          detalhe: 'Na seta de Categoria, desmarque tudo e marque apenas **Bebidas** e **Alimentos** → OK. Depois use **Análise de Tabela Dinâmica** → **Limpar** → **Limpar Filtros**.',
          conferir: 'Com o filtro, o Total Geral caiu para 210,30. Depois de limpar, voltou a 383,60.',
          erros: [
            {
              sintoma: 'O total filtrado não bate com a soma das duas categorias',
              causa: 'Ainda há um filtro ativo em outro campo.',
              solucao: [
                'Confira as setas de todos os rótulos da Dinâmica.',
                'Use Limpar Filtros e aplique o teste de novo.',
              ],
            },
            {
              sintoma: 'Não encontrei o botão Limpar',
              causa: 'A guia exibida é Design, não Análise de Tabela Dinâmica.',
              solucao: [
                'Clique dentro da Dinâmica e troque para a guia Análise de Tabela Dinâmica.',
                'Em Ações, clique em Limpar → Limpar Filtros.',
              ],
            },
          ],
          dica: 'Antes de montar gráfico ou dashboard, limpe todos os filtros. Um filtro esquecido dentro da Dinâmica viaja para o gráfico e para o painel, e o aluno jura que o Excel está somando errado.',
        },
      ],
      checkpoint: {
        titulo: 'Resumos configurados quando',
        itens: [
          'A Dinâmica de categoria tem Soma de Total, Tíquete médio e Nº de vendas',
          'O tíquete médio geral é 31,97 e o nº de vendas é 12',
          'As categorias estão ordenadas do maior para o menor',
          'Todos os filtros estão limpos, com total de 383,60',
        ],
      },
    },

    {
      id: 'b4',
      numero: '4',
      titulo: 'Dois gráficos que se mexem com o filtro',
      sub: 'Prática · 30 min',
      tipo: 'pratica',
      tempo: '30 min',
      porQue: 'Um Gráfico Dinâmico continua ligado à Tabela Dinâmica: quando o relatório muda, o desenho muda junto. É o que dá vida ao dashboard.',
      paragrafos: [
        'Um gráfico comum é um retrato: ele mostra o que os dados eram no momento em que foi criado. Um **Gráfico Dinâmico** é uma janela: ele mostra o que a Tabela Dinâmica está exibindo agora, inclusive depois de um filtro.',
        'Para o dashboard vamos usar dois gráficos com papéis diferentes. O **gráfico de colunas** compara categorias entre si — pergunta "qual vende mais". O **gráfico de linha** mostra evolução no tempo — pergunta "como isso mudou de um mês para o outro". Trocar os dois de lugar é o erro de visualização mais comum.',
        'Antes de mover qualquer coisa para o dashboard, os gráficos ficam na aba Relatórios, perto das Tabelas Dinâmicas que os alimentam.',
      ],
      lista: [
        { titulo: 'Colunas', texto: 'Bom para comparar categorias entre si. "Qual categoria faturou mais" é uma pergunta de colunas.' },
        { titulo: 'Linha', texto: 'Bom para mostrar evolução no tempo. "Como o faturamento mudou de janeiro para fevereiro" é uma pergunta de linha.' },
        { titulo: 'Gráfico Dinâmico', texto: 'Gráfico criado a partir de uma Tabela Dinâmica. Ele acompanha filtros e atualizações do relatório; um gráfico comum, não.' },
        { titulo: 'Botões de campo', texto: 'Os botões cinza que aparecem dentro do gráfico. No dashboard, oculte todos: quem filtra é a segmentação.' },
      ],
      passos: [
        {
          n: 1,
          acao: 'Crie o gráfico de colunas do faturamento por categoria.',
          detalhe: 'A Tabela Dinâmica anterior tem Soma de Total, Tíquete médio e Nº de vendas. Para não misturar reais, tíquete e contagem no mesmo gráfico, crie uma segunda Tabela Dinâmica a partir de **tbVendas**, em uma área vazia da aba **Relatórios** (por exemplo, **K3**, se estiver livre). Coloque **Categoria** em Linhas e somente **Total** em Valores; confirme que o resumo é **Soma**. Clique nessa nova Dinâmica → **Inserir** → **Gráfico Dinâmico** → **Colunas Agrupadas** → OK.',
          conferir: 'Apareceu um gráfico com uma única série de faturamento e quatro colunas, uma por categoria. A nova Tabela Dinâmica contém apenas Categoria e Soma de Total.',
          erros: [
            {
              sintoma: 'O gráfico saiu vazio',
              causa: 'A seleção pegou a área errada, fora da Tabela Dinâmica.',
              solucao: [
                'Apague o gráfico.',
                'Clique numa célula com valor dentro da Dinâmica e insira de novo.',
              ],
            },
            {
              sintoma: 'As colunas mostram quantidade de linhas, não faturamento',
              causa: 'O gráfico foi criado a partir da Dinâmica errada ou de um campo de valor diferente de Soma de Total.',
              solucao: [
                'Confira o título do eixo de valores.',
                'Recrie o gráfico a partir da Dinâmica que tem Soma de Total.',
              ],
            },
          ],
        },
        {
          n: 2,
          acao: 'Dê título ao gráfico e limpe os botões de campo.',
          detalhe: 'Clique no título do gráfico e digite **Faturamento por categoria**. Clique com o botão direito em qualquer botão cinza dentro do gráfico → **Ocultar todos os botões de campo no gráfico**.',
          conferir: 'O gráfico exibe o título novo e não tem mais os botões de Categoria e de valores.',
          erros: [
            {
              sintoma: 'Os botões continuam no gráfico',
              causa: 'O clique direito foi feito no gráfico, não no botão.',
              solucao: [
                'Clique exatamente sobre o botão cinza.',
                'Escolha Ocultar todos os botões de campo no gráfico.',
              ],
            },
            {
              sintoma: 'O título ficou com o texto antigo colado',
              causa: 'O texto foi digitado ao lado, não dentro da caixa de título.',
              solucao: [
                'Apague o título e escreva de novo sobre a caixa.',
                'Ou use Layout → Título do Gráfico → Título Acima do Gráfico.',
              ],
            },
          ],
        },
        {
          n: 3,
          acao: 'Crie o gráfico de linha da evolução mensal.',
          detalhe: 'Clique dentro da Tabela Dinâmica de Data → **Inserir** → **Gráfico Dinâmico** → **Linha com Marcadores** → OK. Mude o título para **Evolução do faturamento**.',
          conferir: 'O gráfico mostra dois pontos no eixo horizontal, rotulados Jan e Fev (ou Jan/2025 e Fev/2025), com a linha subindo ou descendo conforme os valores.',
          erros: [
            {
              sintoma: 'O eixo horizontal mostra datas dia a dia',
              causa: 'A Dinâmica não está agrupada por mês.',
              solucao: [
                'Volte à Dinâmica e agrupe a Data por Meses e Anos.',
                'Atualize a Dinâmica: o gráfico acompanha.',
              ],
            },
            {
              sintoma: 'A linha ficou como uma série de colunas estreitas',
              causa: 'O tipo escolhido foi Colunas, não Linha.',
              solucao: [
                'Clique no gráfico e use Design → Alterar Tipo de Gráfico.',
                'Escolha Linha com Marcadores e confirme.',
              ],
            },
          ],
          dica: 'Com apenas dois meses, a linha é quase reta e parece inútil. Mantenha: quando a base crescer, é ela que vai mostrar a tendência. O dashboard é feito para o futuro da base, não para os doze registros de hoje.',
        },
        {
          n: 4,
          acao: 'Teste o vínculo entre gráfico e filtro.',
          detalhe: 'Na nova Tabela Dinâmica dedicada ao gráfico de faturamento, filtre **Categoria** para mostrar apenas **Bebidas**. Observe o gráfico de colunas. Limpe o filtro nessa mesma Dinâmica e observe de novo.',
          conferir: 'Com o filtro, o gráfico mostra uma única coluna. Ao limpar, as quatro voltam.',
          erros: [
            {
              sintoma: 'O gráfico não muda quando a Dinâmica é filtrada',
              causa: 'O gráfico é comum, não Dinâmico, ou foi criado a partir de outra Dinâmica.',
              solucao: [
                'Clique no gráfico e confira em Análise de Gráfico Dinâmico qual tabela está indicada.',
                'Se não houver essa guia, apague e crie de novo com Inserir → Gráfico Dinâmico.',
              ],
            },
          ],
        },
        {
          n: 5,
          acao: 'Padronize cores e remova o excesso.',
          detalhe: 'Selecione o gráfico de colunas → **Design** → escolha um estilo com bom contraste. Repita no gráfico de linha. Clique nos elementos que não acrescentam informação (linhas de grade horizontais, legenda) e apague com DELETE.',
          conferir: 'Os dois gráficos usam a mesma paleta, os títulos são legíveis e não sobrou legenda inútil.',
          erros: [
            {
              sintoma: 'Apaguei o gráfico inteiro sem querer',
              causa: 'O DELETE foi aplicado com o gráfico selecionado, não com o elemento.',
              solucao: [
                'Use Ctrl + Z imediatamente.',
                'Selecione o elemento com um clique único antes de apagar.',
              ],
            },
          ],
          dica: 'Dois gráficos com a mesma cor para o mesmo tipo de dado já é meio caminho do dashboard. Cor diferente para a mesma categoria só confunde.',
        },
        {
          n: 6,
          acao: 'Posicione os gráficos na aba Relatórios.',
          detalhe: 'Arraste o gráfico de colunas para a direita do primeiro relatório e o de linha para baixo do terceiro. Redimensione com as alças dos cantos, mantendo os dois com a mesma largura aproximada.',
          conferir: 'Os gráficos não cobrem nenhuma Tabela Dinâmica e cabem na tela com zoom em 100%.',
          erros: [
            {
              sintoma: 'O gráfico ficou atrás da Tabela Dinâmica',
              causa: 'Objetos sobrepostos na mesma área.',
              solucao: [
                'Arraste o gráfico para uma área livre.',
                'Confira com Ctrl + clique se algum objeto ficou escondido.',
              ],
            },
            {
              sintoma: 'O gráfico encolheu demais e os rótulos sumiram',
              causa: 'Redimensionamento sem conferir o texto.',
              solucao: [
                'Aumente a largura do gráfico.',
                'Se necessário, reduza o tamanho da fonte dos rótulos.',
              ],
            },
          ],
        },
      ],
      checkpoint: {
        titulo: 'Gráficos prontos quando',
        itens: [
          'Existe um gráfico de colunas com o título Faturamento por categoria',
          'Existe um gráfico de linha com o título Evolução do faturamento',
          'O eixo do gráfico de linha mostra meses',
          'Os dois reagem ao filtro da Tabela Dinâmica',
          'Nenhum gráfico está sobreposto a um relatório',
        ],
      },
    },

    {
      id: 'b5',
      numero: '5',
      titulo: 'Segmentações: filtros que qualquer um entende',
      sub: 'Prática · 25 min',
      tipo: 'pratica',
      tempo: '25 min',
      porQue: 'Uma segmentação mostra o estado atual do filtro sem abrir menu nenhum. É a peça que transforma relatório em painel.',
      paragrafos: [
        'Segmentação de dados é um filtro em forma de botões. Em vez de abrir a seta de Categoria e procurar o item numa lista, o usuário vê todos os valores e clica. O botão selecionado fica destacado — e o relatório inteiro responde.',
        'A limitação que precisa ficar clara: uma segmentação só pode ser conectada a Tabelas Dinâmicas que compartilham **a mesma origem**. Como as três foram criadas a partir de tbVendas, todas aceitam as mesmas segmentações. Se uma tivesse sido criada de um intervalo copiado, ficaria de fora.',
        'Vamos criar três segmentações — Categoria, Pagamento e Vendedor — e ligar cada uma às três Tabelas Dinâmicas pela janela **Conexões de Relatório**.',
      ],
      lista: [
        { titulo: 'Segmentação de dados', texto: 'Painel de botões que filtra uma Tabela Dinâmica ou uma Tabela. Mostra o estado do filtro sem abrir menu.' },
        { titulo: 'Conexões de Relatório', texto: 'A janela onde você marca quais Tabelas Dinâmicas aquela segmentação controla. Sem isso, ela filtra só a dona do painel.' },
        { titulo: 'Mesma origem', texto: 'Condição para compartilhar segmentação. Todas as Dinâmicas precisam nascer de tbVendas.' },
        { titulo: 'Seleção múltipla', texto: 'CTRL + clique marca mais de um item. Precisa estar habilitada nas Configurações da Segmentação de Dados.' },
      ],
      passos: [
        {
          n: 1,
          acao: 'Insira as três segmentações.',
          detalhe: 'Clique dentro da Tabela Dinâmica de categoria → **Análise de Tabela Dinâmica** → **Inserir Segmentação de Dados** → marque **Categoria**, **Pagamento** e **Vendedor** → OK.',
          conferir: 'Apareceram três painéis de botões, um para cada campo, com todos os itens visíveis.',
          erros: [
            {
              sintoma: 'A janela de inserção não lista os campos',
              causa: 'O clique foi feito fora da Tabela Dinâmica.',
              solucao: [
                'Clique numa célula com valor dentro da Dinâmica.',
                'Abra Inserir Segmentação de Dados de novo.',
              ],
            },
            {
              sintoma: 'Apareceram apenas duas segmentações',
              causa: 'Uma das caixas não foi marcada na janela.',
              solucao: [
                'Selecione a Dinâmica e insira a que faltou.',
                'Confira o nome do campo no topo do painel.',
              ],
            },
          ],
        },
        {
          n: 2,
          acao: 'Posicione e formate as segmentações.',
          detalhe: 'Arraste as três para a área livre abaixo dos relatórios, lado a lado, na ordem Categoria, Pagamento e Vendedor. Em **Opções**, ajuste o número de colunas dos botões para caber em uma linha e aplique um estilo de bom contraste.',
          conferir: 'As três segmentações têm títulos legíveis, botões alinhados e nenhuma está em cima de um relatório.',
          erros: [
            {
              sintoma: 'Os botões estão em duas colunas desalinhadas',
              causa: 'A quantidade de colunas da segmentação está maior que o necessário.',
              solucao: [
                'Clique na segmentação e abra Opções.',
                'Defina Colunas como 1 para uma lista vertical, ou 4 para uma linha horizontal.',
              ],
            },
            {
              sintoma: 'A segmentação não se move',
              causa: 'O clique foi nos botões, não na borda do painel.',
              solucao: [
                'Clique na borda superior do painel e arraste.',
                'Ou use as teclas de seta com o painel selecionado.',
              ],
            },
          ],
        },
        {
          n: 3,
          acao: 'Conecte a segmentação de Categoria às três Tabelas Dinâmicas.',
          detalhe: 'Botão direito na segmentação **Categoria** → **Conexões de Relatório** → marque as três Tabelas Dinâmicas → OK.',
          conferir: 'A janela mostra as três marcadas. Ao clicar em Bebidas, os três relatórios passam a mostrar apenas bebidas.',
          erros: [
            {
              sintoma: 'Só uma Tabela Dinâmica aparece na lista',
              causa: 'As outras foram criadas a partir de outra origem, como um intervalo fixo.',
              solucao: [
                'Recrie as Dinâmicas ausentes a partir de tbVendas.',
                'Volte em Conexões de Relatório e marque as três.',
              ],
            },
            {
              sintoma: 'Aparece um erro dizendo que a conexão não é possível',
              causa: 'A segmentação pertence a um campo que não existe na outra origem.',
              solucao: [
                'Confira se o campo tem exatamente o mesmo nome na base: Categoria, com C maiúsculo.',
                'Corrija o cabeçalho e atualize as Dinâmicas.',
              ],
            },
          ],
        },
        {
          n: 4,
          acao: 'Repita a conexão para Pagamento e Vendedor.',
          detalhe: 'Faça o mesmo procedimento nas outras duas segmentações, marcando sempre as três Tabelas Dinâmicas.',
          conferir: 'Cada segmentação tem três conexões marcadas.',
          erros: [
            {
              sintoma: 'Uma segmentação filtra só dois relatórios',
              causa: 'A terceira caixa não foi marcada.',
              solucao: [
                'Abra Conexões de Relatório naquela segmentação.',
                'Marque a Dinâmica que ficou de fora e confirme.',
              ],
            },
          ],
        },
        {
          n: 5,
          acao: 'Teste os filtros, inclusive a seleção múltipla.',
          detalhe: 'Clique em **Bebidas** e observe os três relatórios e os dois gráficos. Depois segure **CTRL** e clique em **Alimentos** para selecionar dois itens. Por fim, clique no ícone de **Limpar Filtro** (o funil com um X) no canto da segmentação.',
          conferir: 'Com Bebidas, o total cai para 81,50. Com Bebidas e Alimentos, sobe para 210,30. Ao limpar, volta a 383,60 e todos os botões aparecem neutros.',
          erros: [
            {
              sintoma: 'Os gráficos não mudaram junto com os relatórios',
              causa: 'Os gráficos não estão ligados às Tabelas Dinâmicas filtradas.',
              solucao: [
                'Selecione cada gráfico e confira a tabela de origem.',
                'Se preciso, recrie o gráfico a partir da Dinâmica correta.',
              ],
            },
            {
              sintoma: 'O CTRL + clique não selecionou dois itens',
              causa: 'A opção de seleção múltipla está desativada.',
              solucao: [
                'Com a segmentação selecionada, abra Opções.',
                'Clique em Configurações da Segmentação de Dados e marque Seleção Múltipla.',
              ],
            },
          ],
          dica: 'Segmentação é filtro, não fórmula: ela não altera a base nem a tabela tbVendas. Os cartões do dashboard, porém, não são afetados por ela — são fórmulas diretas sobre a tabela. Guarde essa diferença, ela volta no bloco 6.',
        },
        {
          n: 6,
          acao: 'Padronize o tamanho das segmentações.',
          detalhe: 'Selecione as três com CTRL + clique → **Formatar** → **Alinhar** → **Alinhar ao Topo** e depois **Distribuir Horizontalmente**. Ajuste a altura para o mesmo valor nas três.',
          conferir: 'As três segmentações estão na mesma linha, com espaçamento igual e mesma altura.',
          erros: [
            {
              sintoma: 'Só uma segmentação fica selecionada',
              causa: 'O CTRL foi solto entre os cliques.',
              solucao: [
                'Clique na primeira e mantenha CTRL pressionado até a última.',
                'Depois aplique Alinhar ao Topo.',
              ],
            },
          ],
        },
      ],
      checkpoint: {
        titulo: 'Segmentações funcionando quando',
        itens: [
          'Existem três segmentações: Categoria, Pagamento e Vendedor',
          'Cada uma tem Conexões de Relatório marcadas nas três Dinâmicas',
          'Clicar em Bebidas altera os três relatórios e os dois gráficos',
          'Limpar Filtro devolve o total de 383,60',
          'As três estão alinhadas e sem sobrepor relatórios',
        ],
      },
    },

    {
      id: 'b6',
      numero: '6',
      titulo: 'Montar o dashboard e provar que ele atualiza',
      sub: 'Prática · 45 min',
      tipo: 'pratica',
      tempo: '45 min',
      porQue: 'Dashboard não é enfeite: é a tela onde a decisão acontece. E ele só vale se continuar certo depois que a base crescer.',
      paragrafos: [
        'Um dashboard precisa responder às perguntas mais importantes sem obrigar ninguém a navegar por cinco abas. Título, três indicadores, dois gráficos e três segmentações já formam um painel útil — mais do que isso costuma atrapalhar.',
        'Os cartões são fórmulas diretas sobre a tabela, com referência estruturada: `=SOMA(tbVendas[Total])`. A vantagem aparece no fim: quando você adicionar uma linha à Tabela, o intervalo cresce sozinho e o cartão se recalcula sem você mexer em nada.',
        'A Tabela Dinâmica, ao contrário, é um retrato: ela não percebe linhas novas até receber **Atualizar**. Por isso o teste final é duplo — o cartão atualiza na hora, o relatório precisa de **Atualizar Tudo**.',
      ],
      lista: [
        { titulo: 'Título', texto: 'Diz o que o painel mostra. Uma faixa só, no topo, sem competir com os números.' },
        { titulo: 'Cartões', texto: 'Indicadores calculados por fórmula direta sobre tbVendas. Não são afetados por segmentação.' },
        { titulo: 'Gráficos', texto: 'Dois já bastam: comparação entre categorias e evolução no tempo.' },
        { titulo: 'Segmentações', texto: 'Os filtros do usuário. Ficam no topo ou na lateral, longe dos gráficos.' },
        { titulo: 'Área de apoio', texto: 'As Tabelas Dinâmicas ficam na aba Relatórios. Elas alimentam os gráficos mesmo invisíveis.' },
      ],
      passos: [
        {
          n: 1,
          acao: 'Crie a aba Dashboard com o título.',
          detalhe: 'Insira uma planilha nova, renomeie para **Dashboard**. Em **B2**, digite **RELATÓRIO DE VENDAS – PDV**, fonte 20, negrito, cor verde-escura. Selecione B2:H2, mescle e centralize.',
          conferir: 'O título ocupa a faixa superior, centralizado, sem cortar texto.',
          erros: [
            {
              sintoma: 'A opção Mesclar e Centralizar está cinza',
              causa: 'A planilha está protegida ou em modo de edição de célula.',
              solucao: [
                'Pressione ESC.',
                'Se houver proteção, use Revisão → Desproteger Planilha.',
              ],
            },
            {
              sintoma: 'O título ficou cortado',
              causa: 'A largura das colunas é menor que o texto.',
              solucao: [
                'Mescle B2:H2 antes de centralizar.',
                'Ou reduza a fonte para 18.',
              ],
            },
          ],
          dica: 'Mesclar é aceitável aqui porque o título não entra em cálculo nenhum. Nunca faça isso na base de dados: célula mesclada em coluna de dados é o caminho mais curto para uma Tabela Dinâmica errada.',
        },
        {
          n: 2,
          acao: 'Monte os três cartões de indicadores.',
          detalhe: 'Em **B4**, **D4** e **F4**, escreva os títulos **Faturamento total**, **Itens vendidos** e **Tíquete médio**. Em **B5**, **D5** e **F5**, digite as fórmulas do código abaixo.',
          codigo: 'B5: =SOMA(tbVendas[Total])\nD5: =SOMA(tbVendas[Quantidade])\nF5: =MÉDIA(tbVendas[Total])',
          conferir: 'B5 mostra 383,60; D5 mostra 48; F5 mostra 31,97.',
          erros: [
            {
              sintoma: 'Apareceu #NOME? na célula',
              causa: 'O nome tbVendas foi digitado errado ou a Tabela não existe com esse nome.',
              solucao: [
                'Confira na aba Vendas o Nome da Tabela em Design da Tabela.',
                'Corrija a fórmula: =SOMA(tbVendas[Total]), com colchetes retos.',
                'Confirme que o Excel está em português: SOMA e MÉDIA, não SUM e AVERAGE.',
              ],
            },
            {
              sintoma: 'A fórmula foi aceita, mas o resultado é 0',
              causa: 'A coluna Total da Tabela contém texto ou está vazia.',
              solucao: [
                'Volte à aba Vendas e confira a coluna H.',
                'Corrija os valores e observe o cartão recalcular.',
              ],
            },
            {
              sintoma: 'O tíquete médio mostra muitas casas decimais',
              causa: 'Formato de número não aplicado.',
              solucao: [
                'Selecione B5 e F5 e aplique Moeda com 2 casas.',
                'Deixe D5 como número inteiro.',
              ],
            },
          ],
          dica: 'As fórmulas usam o **nome da coluna entre colchetes**, e não o endereço H2:H13. É isso que faz o cartão acompanhar linhas novas sem nenhuma manutenção.',
        },
        {
          n: 3,
          acao: 'Formate os cartões como cartões.',
          detalhe: 'Selecione B4:B5, D4:D5 e F4:F5 (com CTRL) e aplique uma borda fina e um preenchimento claro. Aumente a fonte dos valores para 18 e deixe os títulos em negrito, tamanho 10.',
          conferir: 'Os três blocos parecem cartões separados, com o valor em destaque e o título discreto acima.',
          erros: [
            {
              sintoma: 'As bordas ficaram diferentes em cada cartão',
              causa: 'A formatação foi aplicada em blocos separados.',
              solucao: [
                'Selecione os três intervalos com CTRL.',
                'Aplique a borda uma única vez, com todos selecionados.',
              ],
            },
          ],
        },
        {
          n: 4,
          acao: 'Leve gráficos e segmentações para o Dashboard.',
          detalhe: 'Na aba Relatórios, selecione cada objeto e use **Ctrl + X**, depois cole na aba Dashboard. Posicione o gráfico de colunas na parte superior central e o de linha abaixo dele. Coloque as três segmentações na lateral esquerda ou numa faixa no topo.',
          conferir: 'O Dashboard tem título, cartões, dois gráficos e três segmentações, sem sobreposição.',
          erros: [
            {
              sintoma: 'Ao recortar o gráfico, ele sumiu',
              causa: 'O Ctrl + X removeu o objeto e o Ctrl + V não foi aplicado na aba certa.',
              solucao: [
                'Use Ctrl + Z para desfazer.',
                'Copie com Ctrl + C, cole na aba Dashboard e só então apague o original.',
              ],
            },
            {
              sintoma: 'A segmentação ficou em cima do gráfico',
              causa: 'Posicionamento manual sem conferência.',
              solucao: [
                'Arraste a segmentação para a área livre.',
                'Aproxime o zoom para conferir as bordas.',
              ],
            },
          ],
          dica: 'Deixe as Tabelas Dinâmicas na aba Relatórios. Elas continuam alimentando os gráficos mesmo sem aparecer no dashboard — só não as exclua.',
        },
        {
          n: 5,
          acao: 'Ajuste a aparência e esconda a grade.',
          detalhe: 'Na aba Dashboard, vá em **Exibir** e desmarque **Linhas de Grade**. Confira tudo em zoom 100%. Use uma cor para os títulos, uma para os cartões e outra para os filtros.',
          conferir: 'A tela está branca, sem grade, com os objetos alinhados e nada cortado.',
          erros: [
            {
              sintoma: 'As linhas de grade continuam aparecendo',
              causa: 'A opção foi alterada em outra planilha.',
              solucao: [
                'Confirme que a aba ativa é Dashboard.',
                'Refaça Exibir → Linhas de Grade.',
              ],
            },
            {
              sintoma: 'O gráfico da linha ficou cortado na borda inferior',
              causa: 'Posição próxima ao limite da janela ou da área de impressão.',
              solucao: [
                'Arraste o gráfico para cima.',
                'Reduza a altura dos cartões para liberar espaço.',
              ],
            },
          ],
        },
        {
          n: 6,
          acao: 'Adicione um registro novo na base.',
          detalhe: 'Vá à aba Vendas e digite na primeira linha vazia abaixo da Tabela, a **linha 14**: data **10/02/2025**, venda **V013**, código **P001**, produto **Água mineral 500 ml**, categoria **Bebidas**, quantidade **10**, preço **3,50**, pagamento **PIX**, vendedor **Ana**. Confirme que a Tabela absorveu a linha e que a coluna Total se preencheu sozinha.',
          conferir: 'A linha 14 faz parte de tbVendas, com a fórmula `=F14*G14` e Total 35,00.',
          erros: [
            {
              sintoma: 'A linha ficou fora da Tabela, sem cores alternadas',
              causa: 'Foi digitada abaixo da última linha, fora do intervalo da Tabela.',
              solucao: [
                'Apague a linha digitada.',
                'Clique na última célula da Tabela e pressione TAB para criar a linha dentro dela.',
                'Digite os dados de novo.',
              ],
            },
            {
              sintoma: 'A coluna Total ficou vazia na linha nova',
              causa: 'A fórmula foi digitada como valor, não como coluna calculada.',
              solucao: [
                'Digite =F14*G14 na célula H14.',
                'Confirme que as outras linhas mantêm a mesma fórmula.',
              ],
            },
          ],
          dica: 'Se a Tabela não se estender ao digitar na linha de baixo, verifique em Opções → Verificação → AutoCorreção → AutoFormatação se "Incluir novos itens" está marcado. Sem isso, a Tabela fica congelada no tamanho antigo.',
        },
        {
          n: 7,
          acao: 'Atualize tudo e confira o dashboard.',
          detalhe: 'Clique em uma Tabela Dinâmica → **Análise de Tabela Dinâmica** → **Atualizar** → **Atualizar Tudo**. Confira os cartões, o total geral da Dinâmica de categoria e o gráfico de linha.',
          conferir: 'Faturamento total passou para 418,60; itens vendidos para 58; tíquete médio para 32,20; Bebidas passou a 116,50; e Fev/2025 mostra 96,00.',
          erros: [
            {
              sintoma: 'O cartão mudou, mas a Tabela Dinâmica não',
              causa: 'A Dinâmica ainda não foi atualizada.',
              solucao: [
                'Clique dentro da Dinâmica e use Atualizar → Atualizar Tudo.',
                'Confira o total geral de 418,60.',
              ],
            },
            {
              sintoma: 'O registro novo não aparece em nenhum relatório, nem depois de atualizar',
              causa: 'A origem da Dinâmica é um intervalo fixo que termina na linha 13.',
              solucao: [
                'Abra Alterar Fonte de Dados.',
                'Troque o intervalo por tbVendas.',
                'Atualize Tudo novamente.',
              ],
            },
            {
              sintoma: 'A segmentação continua mostrando o filtro antigo',
              causa: 'Um filtro ficou aplicado antes da atualização.',
              solucao: [
                'Clique em Limpar Filtro em cada segmentação.',
                'Confira o total geral sem filtro: 418,60.',
              ],
            },
          ],
          dica: 'Atualizar Tudo é o único comando que sincroniza as três Dinâmicas de uma vez. Atualizar sozinho mexe só na que está selecionada — e é assim que nasce um dashboard com números que não conversam entre si.',
        },
      ],
      checkpoint: {
        titulo: 'Módulo 3 concluído quando',
        itens: [
          'A aba Dashboard tem título, três cartões, dois gráficos e três segmentações',
          'Os cartões mostram 418,60, 58 e 32,20 depois do novo registro',
          'As Tabelas Dinâmicas e os gráficos refletem o registro V013',
          'Clicar numa segmentação altera os relatórios e os gráficos',
          'O arquivo continua salvo como .xlsm',
        ],
      },
    },
  ],

  atividadesTela: [
    {
      id: 'm3.a1',
      tipo: 'quiz',
      titulo: 'Soma, Contagem ou Média?',
      enunciado: 'Você quer mostrar, no dashboard, quantas vendas foram registradas no mês. Qual configuração de campo resolve isso?',
      alternativas: [
        { texto: 'Campo Venda em Valores, resumo Contagem', correta: true, feedback: 'Isso. Cada linha da base é uma venda; contar linhas é contar vendas.' },
        { texto: 'Campo Total em Valores, resumo Soma', correta: false, feedback: 'Soma de Total dá faturamento, não número de vendas.' },
        { texto: 'Campo Quantidade em Valores, resumo Soma', correta: false, feedback: 'Isso conta itens vendidos, não operações de venda.' },
        { texto: 'Campo Total em Valores, resumo Média', correta: false, feedback: 'Média dá tíquete médio. Ainda é valor, não quantidade de vendas.' },
      ],
      explicacao: '**Soma** responde "quanto", **Contagem** responde "quantas vezes" e **Média** responde "qual o valor típico". Os três podem aparecer na mesma Tabela Dinâmica, lado a lado, porque você pode arrastar o mesmo campo mais de uma vez para Valores.',
    },
    {
      id: 'm3.a2',
      tipo: 'ligar',
      titulo: 'Cada peça faz uma coisa',
      enunciado: 'Ligue cada elemento do módulo ao papel que ele cumpre no dashboard.',
      pares: [
        { a: 'Tabela tbVendas', b: 'Guarda os registros e cresce quando uma linha nova é digitada' },
        { a: 'Tabela Dinâmica', b: 'Resume os dados por categoria, pagamento ou mês' },
        { a: 'Gráfico Dinâmico', b: 'Desenha o que a Tabela Dinâmica está mostrando' },
        { a: 'Segmentação de dados', b: 'Filtra os relatórios com um clique, sem abrir menu' },
        { a: 'Conexões de Relatório', b: 'Liga uma segmentação a mais de uma Tabela Dinâmica' },
      ],
      explicacao: 'A ordem importa: sem Tabela não há Dinâmica; sem Dinâmica não há gráfico dinâmico; e a segmentação só filtra o que compartilha a mesma origem.',
    },
    {
      id: 'm3.a3',
      tipo: 'completar',
      titulo: 'Complete os três cartões',
      enunciado: 'Preencha as funções para que os cartões mostrem faturamento, itens vendidos e tíquete médio, sempre lendo a tabela tbVendas.',
      codigo: 'Faturamento total: =___1___(tbVendas[Total])\nItens vendidos: =___2___(tbVendas[Quantidade])\nTíquete médio: =___3___(tbVendas[Total])',
      lacunas: [
        { id: 1, correta: 'SOMA', opcoes: ['SOMA', 'MÉDIA', 'CONT.VALORES'] },
        { id: 2, correta: 'SOMA', opcoes: ['SOMA', 'MÉDIA', 'CONT.SE'] },
        { id: 3, correta: 'MÉDIA', opcoes: ['MÉDIA', 'SOMA', 'MÁXIMO'] },
      ],
      explicacao: 'Os três usam **referência estruturada**: o nome da Tabela seguido do nome da coluna entre colchetes. Assim, a fórmula acompanha o crescimento da Tabela sem precisar de ajuste manual.',
    },
    {
      id: 'm3.a4',
      tipo: 'achar-erro',
      titulo: 'Onde está o erro na criação da Dinâmica?',
      enunciado: 'Um aluno criou a primeira Tabela Dinâmica e as outras duas "copiando" os dados para outra planilha. Depois disso, a segmentação só filtrou um relatório. Clique na linha que explica o problema.',
      linhas: [
        { texto: 'Abrir a aba Vendas e selecionar A1:J13', erro: false },
        { texto: 'Inserir → Tabela Dinâmica → Nova Planilha', erro: false },
        { texto: 'Arrastar Categoria para Linhas e Total para Valores', erro: false },
        { texto: 'Copiar o resultado da Dinâmica para outra aba e criar a segunda Dinâmica a partir dele', erro: true, porque: 'A segunda Tabela Dinâmica foi criada sobre o **resultado** de outra, não sobre tbVendas. Origens diferentes não compartilham segmentação, e o relatório deixa de acompanhar a base.' },
        { texto: 'Inserir Segmentação de Dados com os campos Categoria, Pagamento e Vendedor', erro: false },
        { texto: 'Abrir Conexões de Relatório e marcar as tabelas', erro: false },
      ],
      explicacao: 'Todas as Tabelas Dinâmicas do dashboard devem nascer da **mesma origem**: a tabela tbVendas. Copiar o resultado de um relatório cria um retrato, e retrato não se atualiza.',
    },
    {
      id: 'm3.a5',
      tipo: 'quiz',
      titulo: 'O dashboard não mudou depois da venda nova',
      enunciado: 'Você digitou a venda V013 na base e os cartões mudaram na hora, mas as Tabelas Dinâmicas e os gráficos continuaram com os números antigos. Qual é a explicação?',
      alternativas: [
        { texto: 'A Tabela Dinâmica não se atualiza sozinha: é preciso usar Atualizar Tudo', correta: true, feedback: 'Exato. O cartão é fórmula e recalcula na hora; a Dinâmica é um retrato e só muda quando é atualizada.' },
        { texto: 'A fórmula dos cartões está errada', correta: false, feedback: 'Os cartões mudaram, então as fórmulas estão certas. O problema está nos relatórios.' },
        { texto: 'A segmentação está com filtro aplicado', correta: false, feedback: 'Isso reduziria os números, mas o sintoma aqui é ficar parado no valor antigo.' },
        { texto: 'A tabela tbVendas perdeu o nome', correta: false, feedback: 'Se o nome tivesse sido perdido, os cartões também quebrariam.' },
      ],
      explicacao: 'Use **Análise de Tabela Dinâmica → Atualizar → Atualizar Tudo** depois de qualquer mudança na base. Fórmula recalcula sozinha; Tabela Dinâmica, não.',
    },
  ],

  atividadesPlanilha: [
    {
      id: 'm3.p1',
      titulo: 'Um quarto relatório: faturamento por vendedor',
      enunciado: 'Na aba Relatórios, crie uma nova Tabela Dinâmica a partir de tbVendas, com **Vendedor** em Linhas e **Total** em Valores, resumido por Soma e formatado como moeda.',
      requisitos: [
        'A origem é tbVendas, não um intervalo copiado',
        'Vendedor está em Linhas e Total em Valores, com Soma',
        'Os valores estão em formato de moeda, com duas casas',
        'O relatório fecha em 383,60 antes do registro novo',
        'A Tabela Dinâmica está numa área livre, sem sobrepor as outras',
      ],
      dica: 'Antes de conferir, limpe todos os filtros das segmentações. Filtro ativo faz o relatório fechar num número menor e parece erro de fórmula.',
    },
    {
      id: 'm3.p2',
      titulo: 'Contagem de vendas por vendedor',
      enunciado: 'Ainda na nova Tabela Dinâmica, adicione o campo **Venda** em Valores com resumo **Contagem** e renomeie para **Nº de vendas**. Confira se a soma das contagens bate com o número de registros da base.',
      requisitos: [
        'A coluna de contagem aparece ao lado do faturamento',
        'O rótulo é Nº de vendas, não Contagem de Venda',
        'A soma das contagens por vendedor é igual ao número de linhas da Tabela',
        'O total geral mostra 12 antes de incluir a venda V013',
        'O formato é número inteiro, sem casas decimais',
      ],
      dica: 'Se a contagem mostrar números estranhos, confira se a coluna Venda tem célula vazia. Contagem conta linhas; célula vazia ainda é linha, mas indica base incompleta.',
    },
    {
      id: 'm3.p3',
      titulo: 'Cartão de vendas no dashboard',
      enunciado: 'No dashboard, adicione um quarto cartão chamado **Nº de vendas**, calculado com uma fórmula que conte as linhas de tbVendas usando a coluna Venda.',
      requisitos: [
        'O cartão está na mesma faixa dos outros três, alinhado',
        'A fórmula usa referência estruturada a tbVendas, sem intervalo fixo',
        'O valor mostrado é 13 depois de incluir a venda V013',
        'O formato é número inteiro, sem casas decimais',
        'O cartão não é afetado por filtro de segmentação, como os outros três',
      ],
      dica: 'A função natural aqui é CONT.VALORES sobre a coluna Venda. Ela dá 13 numa base completa; a diferença em relação a Contagem aparece só quando há célula vazia.',
    },
  ],

  desafio: {
    titulo: 'Faturamento por vendedor e categoria',
    enunciado: 'Monte uma análise que ainda não existe no dashboard: quanto cada vendedor faturou, separado por categoria. Depois transforme isso num gráfico e conecte a segmentação de Pagamento a essa nova Tabela Dinâmica.',
    requisitos: [
      'A base continua em formato de Tabela, com o nome tbVendas',
      'A nova Tabela Dinâmica tem Vendedor em Linhas, Categoria em Colunas e Total em Valores',
      'O valor está resumido por Soma e formatado como moeda',
      'O gráfico tem título explicativo, como Faturamento por vendedor e categoria',
      'O tipo de gráfico é adequado à comparação entre vendedores (colunas agrupadas ou barras)',
      'A segmentação de Pagamento está conectada a essa nova Tabela Dinâmica',
      'Ao clicar em um pagamento, o gráfico novo acompanha o filtro',
      'O dashboard continua legível, sem esconder os controles',
    ],
    criterios: [
      'Sem filtro, o total geral da nova Dinâmica é 418,60 depois do registro V013 (383,60 antes dele)',
      'Com Pagamento = PIX, o total cai para 174,00 (139,00 antes do registro V013)',
      'A soma das linhas de cada vendedor confere com o relatório de vendedor simples',
      'Nenhum aviso de campo com nome duplicado ou origem inválida',
      'O layout do dashboard não foi quebrado pela inclusão',
    ],
  },

  downloads: [
    {
      nome: 'PDV_M3_planilha.xlsx',
      descricao: 'Planilha de partida do módulo: aba Vendas com os dez cabeçalhos e a área de relatórios vazia, pronta para receber os registros.',
      arquivo: 'downloads/PDV_M3_planilha.xlsx',
      tipo: 'xlsx',
    },
    {
      nome: 'PDV_M3_gabarito.xlsx',
      descricao: 'Versão conferida: base tbVendas completa, três Tabelas Dinâmicas, dois gráficos, segmentações conectadas e o dashboard montado.',
      arquivo: 'downloads/PDV_M3_gabarito.xlsx',
      tipo: 'xlsx',
    },
    {
      nome: 'modPDV_Modulo3.bas',
      descricao: 'Módulo opcional com AtualizarRelatorios, ConferirBase e ConferirTotal. Valida a aba Vendas e cabeçalhos com orientação acionável; confere registros em A:J e soma Total (H). Os arquivos distribuídos não têm consultas/conexões assíncronas; se adicionar uma, aguarde-a terminar antes de considerar a atualização concluída. Revisão estática; ainda não compilado nem executado no Excel.',
      arquivo: 'downloads/modPDV_Modulo3.bas',
      tipo: 'bas',
    },
    {
      nome: 'Apostila_Encontro3.docx',
      descricao: 'Texto original do encontro, para quem prefere ler em documento ou imprimir.',
      arquivo: 'downloads/Apostila_Encontro3.docx',
      tipo: 'docx',
    },
  ],

  videos: [
    {
      titulo: 'Tabela Dinâmica do zero ao dashboard',
      canal: 'Hashtag Treinamentos',
      url: 'https://www.youtube.com/results?search_query=tabela+dinamica+do+zero+ao+dashboard+hashtag+treinamentos',
      trecho: 'primeiros 25 min',
      nota: 'A sequência completa: base em Tabela, campos, valores e gráfico. Use como revisão dos blocos 2 a 4.',
    },
    {
      titulo: 'Segmentação de dados conectada a vários relatórios',
      canal: 'YouTube',
      url: 'https://www.youtube.com/results?search_query=segmentacao+de+dados+conectar+varios+relatorios+excel',
      trecho: 'trecho sobre Conexões de Relatório',
      nota: 'Mostra a janela Conexões de Relatório na prática. Confira sempre se todas as Tabelas Dinâmicas nasceram de tbVendas.',
    },
  ],

  checklist: [
    'Criei a aba Vendas com as dez colunas',
    'Digitei os doze registros e corrigi a linha do Detergente',
    'Calculei Total com =F2*G2 até a linha 13',
    'Transformei a base em Tabela com o nome tbVendas',
    'Criei as três Tabelas Dinâmicas na aba Relatórios',
    'Troquei um resumo para Contagem e criei o Tíquete médio',
    'Criei os gráficos de colunas e de linha',
    'Inserei as três segmentações e conectei às três Dinâmicas',
    'Montei o Dashboard com título, cartões e gráficos',
    'Adicionei um registro novo e usei Atualizar Tudo',
  ],
};
