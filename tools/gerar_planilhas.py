"""Gera as planilhas de partida e gabarito de cada módulo do curso PDV no Excel."""

from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
from datetime import date
import os

OUT = os.path.join(os.path.dirname(__file__), "..", "downloads")

VERDE = "107C41"
VERDE_ESCURO = "0B5C30"
VERDE_CLARO = "E7F4EC"
CINZA = "F2F4F7"

HEADER_FILL = PatternFill("solid", fgColor=VERDE)
HEADER_FONT = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
TITULO_FONT = Font(name="Calibri", size=16, bold=True, color=VERDE_ESCURO)
SUB_FONT = Font(name="Calibri", size=11, color="475467")
BORDA = Border(bottom=Side(style="thin", color="D0D5DD"))


def cabecalho(ws, linha, colunas, larguras=None):
    for i, c in enumerate(colunas, start=1):
        cel = ws.cell(row=linha, column=i, value=c)
        cel.fill = HEADER_FILL
        cel.font = HEADER_FONT
        cel.alignment = Alignment(horizontal="left", vertical="center")
        cel.border = BORDA
    if larguras:
        for i, w in enumerate(larguras, start=1):
            ws.column_dimensions[get_column_letter(i)].width = w
    ws.row_dimensions[linha].height = 22
    ws.freeze_panes = ws.cell(row=linha + 1, column=1)


def titulo(ws, texto, subtitulo=""):
    ws["A1"] = texto
    ws["A1"].font = TITULO_FONT
    if subtitulo:
        ws["A2"] = subtitulo
        ws["A2"].font = SUB_FONT
    ws.sheet_view.showGridLines = False


def aba_como_usar(wb, modulo, lista):
    ws = wb.active if wb.active.max_row == 1 and wb.active["A1"].value is None else wb.create_sheet()
    ws.title = "Como usar"
    titulo(ws, f"PDV no Excel — Módulo {modulo}", "Planilha de apoio do curso interativo")
    ws.column_dimensions["A"].width = 4
    ws.column_dimensions["B"].width = 110
    r = 4
    for tipo, texto in lista:
        cel = ws.cell(row=r, column=2, value=texto)
        if tipo == "t":
            cel.font = Font(size=12, bold=True, color=VERDE_ESCURO)
        else:
            cel.font = Font(size=11)
            ws.cell(row=r, column=1, value="•").font = Font(size=11, color=VERDE)
        cel.alignment = Alignment(wrap_text=True, vertical="top")
        ws.row_dimensions[r].height = 30 if len(texto) > 90 else 18
        r += 1
    ws.sheet_properties.tabColor = VERDE
    return ws


def aba_pdv(wb):
    ws = wb.create_sheet("PDV", 0)
    ws.sheet_view.showGridLines = False
    ws["B2"] = "SISTEMA PDV"
    ws["B2"].font = Font(size=22, bold=True, color="FFFFFF")
    ws["B2"].fill = PatternFill("solid", fgColor=VERDE_ESCURO)
    ws["B2"].alignment = Alignment(horizontal="center", vertical="center")
    ws.merge_cells("B2:J3")
    ws.row_dimensions[2].height = 24
    ws.row_dimensions[3].height = 12
    for i, largura in zip("BCDEFGHIJ", [14, 14, 14, 14, 14, 14, 14, 14, 14]):
        ws.column_dimensions[i].width = largura
    ws["B5"] = "Área dos botões — desenhe aqui os Shapes (Inserir → Formas → Retângulo com Cantos Arredondados)"
    ws["B5"].font = Font(size=10, italic=True, color="667085")
    for linha in range(6, 11):
        for col in range(2, 11):
            ws.cell(row=linha, column=col).fill = PatternFill("solid", fgColor="FCFCFD")
    ws["B13"] = "Dica: o botão só executa algo depois de receber Atribuir Macro."
    ws["B13"].font = Font(size=10, color="B54708")
    ws.sheet_properties.tabColor = VERDE
    return ws


def aba_produtos(wb, com_exemplos=True):
    ws = wb.create_sheet("Produtos")
    cabecalho(ws, 1, ["Código", "Descrição", "Categoria", "Preço", "Estoque", "Data do cadastro"],
              [12, 34, 16, 14, 12, 18])
    if com_exemplos:
        exemplos = [
            ("P001", "Água mineral 500 ml", "Bebidas", 3.50, 24),
            ("P002", "Café torrado 500 g", "Alimentos", 18.90, 12),
        ]
        for i, (cod, desc, cat, preco, est) in enumerate(exemplos, start=2):
            ws.cell(row=i, column=1, value=cod)
            ws.cell(row=i, column=2, value=desc)
            ws.cell(row=i, column=3, value=cat)
            ws.cell(row=i, column=4, value=preco).number_format = 'R$ #,##0.00'
            ws.cell(row=i, column=5, value=est)
            ws.cell(row=i, column=6, value=date(2026, 11, 27)).number_format = "dd/mm/yyyy"
    ws.sheet_properties.tabColor = "175CD3"
    return ws


VENDAS = [
    (date(2025, 1, 2), "V001", "P001", "Água mineral 500 ml", "Bebidas", 4, 3.50, "PIX", "Ana"),
    (date(2025, 1, 2), "V002", "P002", "Café torrado 500 g", "Alimentos", 2, 18.90, "Cartão", "Bruno"),
    (date(2025, 1, 3), "V003", "P003", "Sabonete", "Higiene", 6, 4.20, "Dinheiro", "Ana"),
    (date(2025, 1, 4), "V004", "P004", "Detergente", "Limpeza", 5, 2.80, "Cartão", "Carla"),
    (date(2025, 1, 5), "V005", "P005", "Suco de laranja", "Bebidas", 3, 7.50, "PIX", "Bruno"),
    (date(2025, 1, 8), "V006", "P006", "Arroz 5 kg", "Alimentos", 2, 29.90, "Cartão", "Ana"),
    (date(2025, 1, 10), "V007", "P007", "Shampoo", "Higiene", 3, 12.50, "PIX", "Carla"),
    (date(2025, 1, 13), "V008", "P008", "Desinfetante", "Limpeza", 4, 8.90, "Dinheiro", "Bruno"),
    (date(2025, 1, 17), "V009", "P009", "Refrigerante 2 L", "Bebidas", 5, 9.00, "Cartão", "Ana"),
    (date(2025, 1, 21), "V010", "P010", "Biscoito", "Alimentos", 8, 3.90, "PIX", "Carla"),
    (date(2025, 2, 2), "V011", "P011", "Creme dental", "Higiene", 4, 6.80, "Cartão", "Bruno"),
    (date(2025, 2, 6), "V012", "P012", "Sabão em pó", "Limpeza", 2, 16.90, "PIX", "Ana"),
]


def aba_vendas(wb):
    ws = wb.create_sheet("Vendas")
    cabecalho(ws, 1, ["Data", "Venda", "Código", "Produto", "Categoria", "Quantidade",
                      "Preço Unitário", "Total", "Pagamento", "Vendedor"],
              [12, 10, 10, 26, 14, 13, 15, 14, 13, 12])
    for i, (d, v, cod, prod, cat, qtd, preco, pag, vend) in enumerate(VENDAS, start=2):
        ws.cell(row=i, column=1, value=d).number_format = "dd/mm/yyyy"
        ws.cell(row=i, column=2, value=v)
        ws.cell(row=i, column=3, value=cod)
        ws.cell(row=i, column=4, value=prod)
        ws.cell(row=i, column=5, value=cat)
        ws.cell(row=i, column=6, value=qtd)
        ws.cell(row=i, column=7, value=preco).number_format = 'R$ #,##0.00'
        ws.cell(row=i, column=8, value=f"=F{i}*G{i}").number_format = 'R$ #,##0.00'
        ws.cell(row=i, column=9, value=pag)
        ws.cell(row=i, column=10, value=vend)
    ws.sheet_properties.tabColor = "F59E0B"
    return ws


def aba_usuarios(wb):
    ws = wb.create_sheet("Usuários")
    cabecalho(ws, 1, ["Usuario", "Senha", "Perfil", "Ativo"], [18, 16, 16, 10])
    dados = [("ADMIN", "ADM2026", "ADMIN", "SIM"),
             ("OPERADOR", "OP2026", "OPERADOR", "SIM"),
             ("INATIVO", "IN2026", "OPERADOR", "NAO")]
    for i, linha in enumerate(dados, start=2):
        for j, valor in enumerate(linha, start=1):
            ws.cell(row=i, column=j, value=valor)
    ws.sheet_properties.tabColor = "B42318"
    return ws


def aba_log(wb):
    ws = wb.create_sheet("LogAcessos")
    cabecalho(ws, 1, ["DataHora", "Usuario", "Resultado", "Perfil"], [22, 18, 18, 16])
    ws.sheet_properties.tabColor = "B42318"
    return ws


def aba_dashboard(wb, com_formulas=True):
    ws = wb.create_sheet("Dashboard")
    ws.sheet_view.showGridLines = False
    ws["B2"] = "RELATÓRIO DE VENDAS – PDV"
    ws["B2"].font = Font(size=18, bold=True, color=VERDE_ESCURO)
    for i, largura in zip("BCDEFGH", [18, 12, 18, 12, 18, 12, 12]):
        ws.column_dimensions[i].width = largura
    cartoes = [("Faturamento total", "B4", "B5", '=SOMA(tbVendas[Total])'),
               ("Itens vendidos", "D4", "D5", '=SOMA(tbVendas[Quantidade])'),
               ("Tíquete médio", "F4", "F5", '=MÉDIA(tbVendas[Total])')]
    for nome, c_tit, c_val, formula in cartoes:
        ws[c_tit] = nome
        ws[c_tit].font = Font(size=10, bold=True, color="667085")
        ws[c_val] = formula if com_formulas else "—"
        ws[c_val].font = Font(size=20, bold=True, color=VERDE_ESCURO)
        if "Faturamento" in nome or "Tíquete" in nome:
            ws[c_val].number_format = 'R$ #,##0.00'
        for linha in range(4, 6):
            for col in range(ws[c_tit].column, ws[c_tit].column + 2):
                ws.cell(row=linha, column=col).fill = PatternFill("solid", fgColor=VERDE_CLARO)
    ws["B8"] = "Área reservada para os gráficos e as segmentações."
    ws["B8"].font = Font(size=10, italic=True, color="667085")
    ws.sheet_properties.tabColor = VERDE_ESCURO
    return ws


def aba_relatorios(wb):
    ws = wb.create_sheet("Relatórios")
    titulo(ws, "Área de apoio das Tabelas Dinâmicas",
           "Crie aqui as três tabelas: Categoria, Pagamento e Data. Mantenha espaço entre elas.")
    ws.column_dimensions["A"].width = 30
    ws.column_dimensions["B"].width = 16
    ws.sheet_properties.tabColor = "475467"
    return ws


def aba_inicio(wb):
    ws = wb.create_sheet("Inicio", 0)
    ws.sheet_view.showGridLines = False
    ws["C2"] = "SISTEMA PDV"
    ws["C2"].font = Font(size=24, bold=True, color=VERDE_ESCURO)
    ws["C3"] = "Menu principal"
    ws["C3"].font = Font(size=12, color="667085")
    ws["C10"] = "Como usar"
    ws["C10"].font = Font(size=12, bold=True, color=VERDE_ESCURO)
    frases = [
        "1. Use Cadastro de Produtos para incluir ou revisar produtos.",
        "2. Use Vendas para registrar os movimentos do dia.",
        "3. Use Dashboard para acompanhar os indicadores.",
        "4. Use Atualizar dados depois de novos lançamentos.",
    ]
    for i, f in enumerate(frases, start=11):
        ws.cell(row=i, column=3, value=f).font = Font(size=10)
    for i, largura in zip("BCDEFGHIJ", [3, 16, 14, 14, 14, 14, 14, 14, 14]):
        ws.column_dimensions[i].width = largura
    ws["C5"] = "Área dos botões do menu (C6:J18)"
    ws["C5"].font = Font(size=10, italic=True, color="667085")
    ws.sheet_properties.tabColor = VERDE
    return ws


def aba_versoes(wb, com_historico=True):
    ws = wb.create_sheet("Versões")
    cabecalho(ws, 1, ["Versão", "Data", "Alteração", "Responsável", "Backup"], [10, 14, 50, 20, 26])
    if com_historico:
        dados = [
            ("1.0", date(2026, 11, 20), "Menu inicial e navegação", "Professor", "arquivo do encontro 4"),
            ("1.1", date(2026, 11, 27), "Login, perfis e proteção", "Professor", "PDV_v1.0.xlsm"),
            ("1.2", date(2026, 12, 3), "Menu de navegação e botões", "Professor", "PDV_v1.1.xlsm"),
        ]
        for i, linha in enumerate(dados, start=2):
            for j, valor in enumerate(linha, start=1):
                cel = ws.cell(row=i, column=j, value=valor)
                if j == 2:
                    cel.number_format = "dd/mm/yyyy"
    ws.sheet_properties.tabColor = "475467"
    return ws


def aba_gabarito(wb, itens):
    ws = wb.create_sheet("Gabarito")
    titulo(ws, "Gabarito — o que deve estar verdadeiro", "Confira antes de pedir ajuda")
    ws.column_dimensions["A"].width = 4
    ws.column_dimensions["B"].width = 100
    r = 4
    for item in itens:
        ws.cell(row=r, column=1, value="☐").font = Font(size=12, color=VERDE)
        cel = ws.cell(row=r, column=2, value=item)
        cel.alignment = Alignment(wrap_text=True, vertical="top")
        ws.row_dimensions[r].height = 28 if len(item) > 80 else 18
        r += 1
    ws.sheet_properties.tabColor = "B54708"
    return ws


def salvar(wb, nome):
    caminho = os.path.join(OUT, nome)
    wb.save(caminho)
    print("gerado:", nome)


def m1():
    wb = Workbook()
    aba_como_usar(wb, 1, [
        ("t", "O que tem nesta planilha"),
        ("i", "A aba PDV traz o cabeçalho e a área reservada para você desenhar os botões. Os Shapes precisam ser criados por você: Inserir → Formas."),
        ("i", "Esta planilha é .xlsx e não guarda macros. Ao terminar de montar a tela, use Arquivo → Salvar Como → Pasta de Trabalho Habilitada para Macro (*.xlsm)."),
        ("t", "Roteiro rápido do módulo"),
        ("i", "1. Salve este arquivo como MeuPrimeiroPDV.xlsm na sua pasta do projeto."),
        ("i", "2. Desenhe os cinco botões na área indicada, todos com 1,2 cm de altura e 4 cm de largura."),
        ("i", "3. Renomeie os objetos no Painel de Seleção: btnProdutos, btnVendas, btnRelatorios, btnUsuarios, btnConfiguracoes."),
        ("i", "4. Crie uma macro para cada botão no Module1 (o arquivo .bas do módulo já vem pronto)."),
        ("i", "5. Atribua as macros, clique numa célula vazia e teste."),
        ("t", "Se algo não funcionar"),
        ("i", "Use o site do curso: cada passo tem um botão \"Não apareceu\" que abre a correção daquele passo específico."),
    ])
    aba_pdv(wb)
    salvar(wb, "PDV_M1_planilha.xlsx")

    wb = Workbook()
    aba_como_usar(wb, 1, [
        ("t", "Gabarito do Módulo 1"),
        ("i", "Esta é a mesma estrutura da planilha de partida, com o espaço dos botões já reservado e a conferência no fim."),
        ("i", "Os botões são objetos gráficos: eles não viajam no arquivo .xlsx. Desenhe-os seguindo as medidas do módulo."),
        ("i", "Para ver o código das macros, importe o arquivo modPDV_Modulo1.bas no editor VBA (ALT + F11 → Arquivo → Importar)."),
    ])
    aba_pdv(wb)
    aba_gabarito(wb, [
        "O arquivo está salvo como .xlsm, não .xlsx",
        "A aba se chama PDV e está sem linhas de grade",
        "O cabeçalho SISTEMA PDV está no topo, com texto branco sobre verde escuro",
        "Existem cinco botões (PRODUTOS, VENDAS, RELATÓRIOS, USUÁRIOS, CONFIGURAÇÕES) com 1,2 cm x 4 cm",
        "Todos os botões estão alinhados ao topo e distribuídos horizontalmente",
        "Os nomes internos aparecem no Painel de Seleção com prefixo btn",
        "Cada botão executa uma macro diferente ao ser clicado",
        "Depois de fechar e reabrir o arquivo, os botões continuam funcionando",
    ])
    salvar(wb, "PDV_M1_gabarito.xlsx")


def m2():
    wb = Workbook()
    aba_como_usar(wb, 2, [
        ("t", "O que tem nesta planilha"),
        ("i", "A aba Produtos já tem os seis cabeçalhos e dois registros de exemplo, para você conferir o formato."),
        ("i", "O formulário (UserForm) é criado por você no editor VBA: ALT + F11 → Inserir → UserForm."),
        ("t", "Ordem recomendada"),
        ("i", "1. Crie o frmCadastroProdutos com os 12 controles nomeados exatamente como no módulo."),
        ("i", "2. Cole o código de Initialize, Salvar, Limpar e Fechar (ou importe o .bas e copie os trechos do formulário)."),
        ("i", "3. Abra pelo módulo padrão com AbrirCadastroProdutos e cadastre três produtos."),
        ("t", "Cuidado"),
        ("i", "Nome (Name) é o que o código usa; Caption é o que o aluno vê. Trocar um pelo outro é a causa número 1 de \"Sub ou Function não definida\"."),
    ])
    aba_pdv(wb)
    aba_produtos(wb, com_exemplos=True)
    salvar(wb, "PDV_M2_planilha.xlsx")

    wb = Workbook()
    aba_como_usar(wb, 2, [
        ("t", "Gabarito do Módulo 2"),
        ("i", "A aba Produtos traz cinco registros já no formato que o formulário deve gravar: código texto, descrição, categoria, preço em número com formato de moeda, estoque inteiro e data."),
        ("i", "Compare com o que o seu formulário gravou. Se o preço apareceu como texto (alinhado à esquerda), faltou CDbl."),
    ])
    aba_pdv(wb)
    ws = aba_produtos(wb, com_exemplos=False)
    exemplos = [
        ("P001", "Água mineral 500 ml", "Bebidas", 3.50, 24, date(2026, 11, 27)),
        ("P002", "Café torrado 500 g", "Alimentos", 18.90, 12, date(2026, 11, 27)),
        ("P003", "Sabonete", "Higiene", 4.20, 36, date(2026, 11, 27)),
        ("P004", "Detergente", "Limpeza", 2.80, 40, date(2026, 11, 27)),
        ("P005", "Suco de laranja", "Bebidas", 7.50, 15, date(2026, 11, 27)),
    ]
    for i, linha in enumerate(exemplos, start=2):
        for j, valor in enumerate(linha, start=1):
            cel = ws.cell(row=i, column=j, value=valor)
            if j == 4:
                cel.number_format = 'R$ #,##0.00'
            if j == 6:
                cel.number_format = "dd/mm/yyyy"
    aba_gabarito(wb, [
        "O formulário se chama frmCadastroProdutos e a janela mostra \"Cadastro de Produtos\"",
        "Os 12 controles existem com os nomes exatos (txtCodigo, cboCategoria, cmdSalvar...)",
        "O ComboBox tem as cinco categorias ao abrir o formulário",
        "O cursor começa no campo Código",
        "Salvar sem preencher mostra a mensagem \"Informe o código do produto\"",
        "Preço e estoque não numéricos são recusados com mensagem",
        "O registro é gravado na primeira linha vazia, sem sobrescrever o cabeçalho",
        "O preço aparece como R$ e o estoque como número inteiro",
        "Os campos são limpos depois de salvar",
        "Limpar apaga os campos sem fechar; Fechar encerra o formulário",
    ])
    salvar(wb, "PDV_M2_gabarito.xlsx")


def m3():
    wb = Workbook()
    aba_como_usar(wb, 3, [
        ("t", "O que tem nesta planilha"),
        ("i", "A aba Vendas já traz os 12 registros de exemplo e a fórmula =F*G na coluna Total. Os dados já estão alinhados nas colunas certas."),
        ("i", "A aba Dashboard tem o layout dos três cartões e as fórmulas prontas, usando a Tabela tbVendas."),
        ("t", "Ordem recomendada"),
        ("i", "1. Selecione a base de Vendas e transforme em Tabela com Ctrl + T. Renomeie para tbVendas."),
        ("i", "2. Crie as três Tabelas Dinâmicas na aba Relatórios."),
        ("i", "3. Crie os dois gráficos e as três segmentações; conecte a segmentação às três tabelas."),
        ("i", "4. Mova os gráficos para o Dashboard e teste o Atualizar Tudo."),
        ("t", "Detalhe importante"),
        ("i", "As fórmulas do Dashboard usam referência estruturada: se você renomear a tabela, elas param de funcionar."),
    ])
    aba_vendas(wb)
    aba_relatorios(wb)
    aba_dashboard(wb, com_formulas=True)
    salvar(wb, "PDV_M3_planilha.xlsx")

    wb = Workbook()
    aba_como_usar(wb, 3, [
        ("t", "Gabarito do Módulo 3"),
        ("i", "Aqui a base já está no formato de Tabela, com o nome tbVendas, e o Dashboard calcula os três indicadores direto da tabela."),
        ("i", "Abra o Gerenciador de Nomes (Fórmulas → Gerenciador de Nomes) e confira que tbVendas cobre A1:J13."),
        ("i", "Crie as Tabelas Dinâmicas a partir desta tabela: é o que garante que um novo registro apareça depois de Atualizar Tudo."),
    ])
    ws = aba_vendas(wb)
    from openpyxl.worksheet.table import Table, TableStyleInfo
    ref = f"A1:J{len(VENDAS) + 1}"
    tabela = Table(displayName="tbVendas", ref=ref)
    tabela.tableStyleInfo = TableStyleInfo(name="TableStyleMedium9", showRowStripes=True)
    ws.add_table(tabela)
    aba_relatorios(wb)
    aba_dashboard(wb, com_formulas=True)
    aba_gabarito(wb, [
        "A base está em Tabela com o nome tbVendas (A1:J13)",
        "A coluna Total tem fórmula =F*G e formato de moeda",
        "Existem três Tabelas Dinâmicas com a mesma origem tbVendas",
        "O resumo de faturamento por categoria está em Soma, não Contagem",
        "Existe pelo menos um resumo em Contagem ou Média",
        "As datas aparecem agrupadas por mês, não dia a dia",
        "Há dois Gráficos Dinâmicos com título",
        "As três segmentações filtram as três tabelas ao mesmo tempo",
        "Os três cartões do dashboard calculam pela tabela, não por intervalo fixo",
        "Ao digitar uma venda nova e usar Atualizar Tudo, o dashboard muda",
    ])
    salvar(wb, "PDV_M3_gabarito.xlsx")


def m4():
    wb = Workbook()
    aba_como_usar(wb, 4, [
        ("t", "O que tem nesta planilha"),
        ("i", "As abas Usuários e LogAcessos já vêm com os cabeçalhos e os três usuários de teste (ADMIN, OPERADOR, INATIVO)."),
        ("i", "A aba Inicio existe, mesmo vazia: ela é obrigatória para o código de login funcionar."),
        ("t", "Antes de proteger"),
        ("i", "1. Faça uma cópia deste arquivo e trabalhe só na cópia."),
        ("i", "2. Desbloqueie as células que precisam receber dados e só depois proteja a planilha."),
        ("i", "3. Senhas de treinamento: estrutura PDV_E4#2026, planilhas planilha2026, ADMIN ADM2026."),
        ("t", "Se perder o acesso"),
        ("i", "Feche sem salvar e abra a cópia de segurança. Nunca teste proteção no único arquivo que você tem."),
    ])
    aba_inicio(wb)
    aba_dashboard(wb, com_formulas=False)
    aba_produtos(wb)
    aba_vendas(wb)
    aba_relatorios(wb)
    aba_usuarios(wb)
    aba_log(wb)
    salvar(wb, "PDV_M4_planilha.xlsx")

    wb = Workbook()
    aba_como_usar(wb, 4, [
        ("t", "Gabarito do Módulo 4"),
        ("i", "Estrutura completa das abas, na ordem em que o código de login espera encontrá-las."),
        ("i", "O módulo .bas traz o código de PrepararAmbiente, AplicarAcesso, RegistrarAcesso e o formulário de login."),
        ("i", "Para testar o Workbook_Open, salve, feche e abra o arquivo. F5 no editor não dispara esse evento."),
    ])
    aba_inicio(wb)
    aba_dashboard(wb, com_formulas=False)
    aba_produtos(wb)
    aba_vendas(wb)
    aba_relatorios(wb)
    aba_usuarios(wb)
    aba_log(wb)
    aba_versoes(wb, com_historico=False)
    aba_gabarito(wb, [
        "Existe uma cópia de segurança guardada separada do arquivo de trabalho",
        "A aba Inicio existe e está visível",
        "Usuários e LogAcessos existem com os cabeçalhos exatos",
        "O frmLogin tem txtUsuario, txtSenha, cmdEntrar, cmdSair e lblStatus",
        "O campo de senha mostra asteriscos (PasswordChar = *)",
        "ADMIN entra e vê Usuários e LogAcessos",
        "OPERADOR entra e não vê as abas técnicas",
        "INATIVO é recusado com mensagem de usuário inativo",
        "Cada tentativa é gravada no LogAcessos com data, usuário, resultado e perfil",
        "O arquivo abre já pedindo login e fecha pelo botão Sair",
    ])
    salvar(wb, "PDV_M4_gabarito.xlsx")


def m5():
    wb = Workbook()
    aba_como_usar(wb, 5, [
        ("t", "O que tem nesta planilha"),
        ("i", "Estrutura completa das abas, com a Inicio pronta para receber os botões do menu e a aba Versões já formatada."),
        ("t", "Ordem recomendada"),
        ("i", "1. Desenhe os seis botões do menu na área C6:J18."),
        ("i", "2. Atribua as macros de navegação (arquivo .bas do módulo)."),
        ("i", "3. Coloque um botão Início em cada tela principal."),
        ("i", "4. Crie o botão Atualizar dados com a macro AtualizarSistema."),
        ("i", "5. Registre a versão na aba Versões e faça o backup datado."),
        ("t", "Antes de entregar"),
        ("i", "Teste como OPERADOR e como ADMIN, sem abrir o editor VBA. Se precisar do editor para navegar, o menu ainda não está pronto."),
    ])
    aba_inicio(wb)
    aba_dashboard(wb, com_formulas=False)
    aba_produtos(wb)
    aba_vendas(wb)
    aba_relatorios(wb)
    aba_usuarios(wb)
    aba_log(wb)
    aba_versoes(wb)
    salvar(wb, "PDV_M5_planilha.xlsx")

    wb = Workbook()
    aba_como_usar(wb, 5, [
        ("t", "Gabarito do Módulo 5"),
        ("i", "Estrutura final do sistema, com a Inicio, o Dashboard, as abas técnicas e o histórico de versões."),
        ("i", "O arquivo .bas traz o módulo de navegação e a macro de atualização com tratamento de erro."),
    ])
    aba_inicio(wb)
    aba_dashboard(wb, com_formulas=False)
    aba_produtos(wb)
    aba_vendas(wb)
    aba_relatorios(wb)
    aba_usuarios(wb)
    aba_log(wb)
    aba_versoes(wb)
    aba_gabarito(wb, [
        "O login abre ao iniciar o arquivo",
        "A aba Inicio funciona como menu, sem precisar da barra de abas",
        "Os seis botões executam as ações corretas",
        "Cada tela principal tem um botão Início",
        "O botão Atualizar executa o RefreshAll e não deixa a tela congelada",
        "O hiperlink interno leva à aba certa",
        "OPERADOR não enxerga as abas técnicas",
        "ADMIN enxerga Usuários, LogAcessos e Versões",
        "A aba Versões registra a entrega com data e responsável",
        "Existe um backup anterior que ainda funciona",
        "O botão Sair pede confirmação antes de fechar",
    ])
    salvar(wb, "PDV_M5_gabarito.xlsx")


if __name__ == "__main__":
    m1(); m2(); m3(); m4(); m5()
