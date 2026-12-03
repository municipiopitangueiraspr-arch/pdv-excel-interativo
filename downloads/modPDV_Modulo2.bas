Attribute VB_Name = "modModulo2"
'==============================================================
' PDV no Excel - Modulo 2
' UserForms e criacao de cadastros
'
' COMO IMPORTAR E MONTAR:
'   1. Salve uma copia habilitada para macros como .xlsm; ALT + F11.
'   2. Importe este arquivo uma vez: ele cria somente o modulo padrao.
'   3. Crie frmCadastroProdutos e os 13 controles com os Names do roteiro.
'   4. Cole cada evento no codigo do UserForm, nao no modulo padrao.
'   5. Importar o .bas NAO cria o formulario, controles ou eventos.
'==============================================================
Option Explicit

' Abre a tela de cadastro de produtos.
' ATENCAO: este nome pertence a este modulo. No Modulo 5, o menu
' usa IrParaProdutos para ativar a aba, justamente para nao
' duplicar o nome e gerar o erro "nome ambiguo detectado".
Public Sub AbrirCadastroProdutos()
    frmCadastroProdutos.Show
End Sub

'--------------------------------------------------------------
' CODIGO DO FORMULARIO
' Copie os blocos abaixo para o modulo de codigo do
' frmCadastroProdutos (botao direito no formulario > Exibir Codigo).
' Nao cole este trecho no modulo padrao: procedimentos de
' UserForm so funcionam dentro do proprio formulario.
'--------------------------------------------------------------

' ---- BLOCO 1: inicializacao ---------------------------------
' Private Sub UserForm_Initialize()
'     txtCodigo.Value = ""
'     txtDescricao.Value = ""
'     txtPreco.Value = ""
'     txtEstoque.Value = ""
'     cboCategoria.Clear
'     cboCategoria.AddItem "Bebidas"
'     cboCategoria.AddItem "Alimentos"
'     cboCategoria.AddItem "Higiene"
'     cboCategoria.AddItem "Limpeza"
'     cboCategoria.AddItem "Outros"
' End Sub
'
' Private Sub UserForm_Activate()
'     txtCodigo.SetFocus
' End Sub

' ---- BLOCO 2: botao Salvar ----------------------------------
' Private Sub cmdSalvar_Click()
'     Dim ws As Worksheet
'     Dim proximaLinha As Long
'     Dim ultimaOcupada As Long
'     Dim linha As Long
'     Dim coluna As Long
'     Dim linhaOcupada As Boolean
'     Dim estoqueValor As Double
'
'     Set ws = ThisWorkbook.Worksheets("Produtos")
'
'     If Trim(txtCodigo.Value) = "" Then
'         MsgBox "Informe o codigo do produto.", vbExclamation
'         txtCodigo.SetFocus
'         Exit Sub
'     End If
'     If Trim(txtDescricao.Value) = "" Then
'         MsgBox "Informe a descricao do produto.", vbExclamation
'         txtDescricao.SetFocus
'         Exit Sub
'     End If
'     If cboCategoria.Value = "" Then
'         MsgBox "Selecione uma categoria.", vbExclamation
'         cboCategoria.SetFocus
'         Exit Sub
'     End If
'     If Not IsNumeric(txtPreco.Value) Then
'         MsgBox "Digite um preco numerico.", vbExclamation
'         txtPreco.SetFocus
'         Exit Sub
'     End If
'     If Trim$(CStr(txtEstoque.Value)) = "" Then
'         MsgBox "Informe a quantidade de estoque.", vbExclamation
'         txtEstoque.SetFocus
'         Exit Sub
'     End If
'     If Not IsNumeric(Trim$(CStr(txtEstoque.Value))) Then
'         MsgBox "Digite uma quantidade de estoque numerica.", vbExclamation
'         txtEstoque.SetFocus
'         Exit Sub
'     End If
'     estoqueValor = CDbl(Trim$(CStr(txtEstoque.Value)))
'     If estoqueValor < 0 Then
'         MsgBox "O estoque nao pode ser negativo.", vbExclamation
'         txtEstoque.SetFocus
'         Exit Sub
'     End If
'     If estoqueValor <> Fix(estoqueValor) Then
'         MsgBox "Digite uma quantidade inteira de estoque.", vbExclamation
'         txtEstoque.SetFocus
'         Exit Sub
'     End If
'
'     If CodigoJaExiste(Trim$(CStr(txtCodigo.Value))) Then
'         MsgBox "Esse codigo ja esta cadastrado.", vbExclamation
'         txtCodigo.SetFocus
'         Exit Sub
'     End If
'
'     ultimaOcupada = 1
'     For coluna = 1 To 6
'         ultimaOcupada = Application.Max(ultimaOcupada, ws.Cells(ws.Rows.Count, coluna).End(xlUp).Row)
'     Next coluna
'
'     proximaLinha = 0
'     For linha = 2 To ultimaOcupada
'         If IsError(ws.Cells(linha, 1).Value) Then
'             MsgBox "A celula A" & linha & " contem um erro. Corrija o codigo antes de cadastrar.", vbExclamation
'             txtCodigo.SetFocus
'             Exit Sub
'         End If
'         If Len(Trim$(CStr(ws.Cells(linha, 1).Value))) = 0 Then
'             linhaOcupada = False
'             For coluna = 2 To 6
'                 If IsError(ws.Cells(linha, coluna).Value) Then
'                     linhaOcupada = True
'                 ElseIf Not IsEmpty(ws.Cells(linha, coluna).Value) Then
'                     If Len(Trim$(CStr(ws.Cells(linha, coluna).Value))) > 0 Then linhaOcupada = True
'                 End If
'             Next coluna
'             If linhaOcupada Then
'                 MsgBox "A linha " & linha & " tem dados em B:F, mas o codigo em A esta vazio. Corrija essa linha antes de cadastrar.", vbExclamation, "Cadastro incompleto"
'                 txtCodigo.SetFocus
'                 Exit Sub
'             End If
'             proximaLinha = linha
'             Exit For
'         End If
'     Next linha
'     If proximaLinha = 0 Then proximaLinha = ultimaOcupada + 1
'
'     ws.Cells(proximaLinha, 1).Value = txtCodigo.Value
'     ws.Cells(proximaLinha, 2).Value = txtDescricao.Value
'     ws.Cells(proximaLinha, 3).Value = cboCategoria.Value
'     ws.Cells(proximaLinha, 4).Value = CDbl(txtPreco.Value)
'     ws.Cells(proximaLinha, 5).Value = CLng(estoqueValor)
'     ws.Cells(proximaLinha, 6).Value = Date
'     ws.Cells(proximaLinha, 4).NumberFormat = "R$ #,##0.00"
'
'     MsgBox "Produto cadastrado com sucesso!", vbInformation
'     Call LimparCampos
' End Sub

' ---- BLOCO 3: limpar -----------------------------------------
' Private Sub LimparCampos()
'     txtCodigo.Value = ""
'     txtDescricao.Value = ""
'     cboCategoria.Value = ""
'     txtPreco.Value = ""
'     txtEstoque.Value = ""
'     txtCodigo.SetFocus
' End Sub
'
' Private Sub cmdLimpar_Click()
'     Call LimparCampos
' End Sub

' ---- BLOCO 4: fechar -----------------------------------------
' Private Sub cmdFechar_Click()
'     Unload Me
' End Sub

'--------------------------------------------------------------
' VERIFICACAO UTIL
' Confere se o codigo digitado ja existe na planilha antes de
' gravar. Rode com o formulario aberto, depois de preencher.
'--------------------------------------------------------------
Public Function CodigoJaExiste(ByVal codigo As String) As Boolean
    Dim ws As Worksheet
    Dim linha As Long
    Dim ultima As Long

    Set ws = ThisWorkbook.Worksheets("Produtos")
    ultima = ws.Cells(ws.Rows.Count, "A").End(xlUp).Row

    For linha = 2 To ultima
        If Not IsError(ws.Cells(linha, 1).Value) Then
            If StrComp(CStr(ws.Cells(linha, 1).Value), codigo, vbTextCompare) = 0 Then
                CodigoJaExiste = True
                Exit Function
            End If
        End If
    Next linha
End Function
