Attribute VB_Name = "modModulo2"
'==============================================================
' PDV no Excel - Modulo 2
' UserForms e criacao de cadastros
'
' COMO IMPORTAR:
'   1. ALT + F11 no arquivo .xlsm
'   2. Arquivo > Importar Arquivo... > modPDV_Modulo2.bas
'   3. Crie o UserForm frmCadastroProdutos e cole o codigo
'      do formulario que esta no fim deste arquivo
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
'     txtCodigo.SetFocus
' End Sub

' ---- BLOCO 2: botao Salvar ----------------------------------
' Private Sub cmdSalvar_Click()
'     Dim ws As Worksheet
'     Dim proximaLinha As Long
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
'     If Not IsNumeric(txtEstoque.Value) Then
'         MsgBox "Digite uma quantidade de estoque numerica.", vbExclamation
'         txtEstoque.SetFocus
'         Exit Sub
'     End If
'
'     proximaLinha = ws.Cells(ws.Rows.Count, "A").End(xlUp).Row + 1
'     If proximaLinha < 2 Then proximaLinha = 2
'
'     ws.Cells(proximaLinha, 1).Value = txtCodigo.Value
'     ws.Cells(proximaLinha, 2).Value = txtDescricao.Value
'     ws.Cells(proximaLinha, 3).Value = cboCategoria.Value
'     ws.Cells(proximaLinha, 4).Value = CDbl(txtPreco.Value)
'     ws.Cells(proximaLinha, 5).Value = CLng(txtEstoque.Value)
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
        If StrComp(CStr(ws.Cells(linha, 1).Value), codigo, vbTextCompare) = 0 Then
            CodigoJaExiste = True
            Exit Function
        End If
    Next linha
End Function
