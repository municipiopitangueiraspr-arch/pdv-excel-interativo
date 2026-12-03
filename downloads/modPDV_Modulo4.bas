Attribute VB_Name = "modSeguranca"
'==============================================================
' PDV no Excel - Modulo 4
' Seguranca, login e controle de acesso
'
' COMO IMPORTAR:
'   1. ALT + F11 no arquivo .xlsm
'   2. Arquivo > Importar Arquivo... > modPDV_Modulo4.bas
'   3. Crie o UserForm frmLogin e cole o codigo do formulario
'      que esta no fim deste arquivo
'   4. Cole o evento Workbook_Open em EstaPasta_de_trabalho
'
' AVISO: login em VBA e controle de uso, nao seguranca
' corporativa. A senha fica no codigo e pode ser lida por quem
' tem acesso ao editor.
'==============================================================
Option Explicit

Public Const SENHA_ESTRUTURA As String = "PDV_E4#2026"

Public UsuarioLogado As String
Public PerfilLogado As String

' --- Abas por nivel de acesso ---
Private Const ABAS_OPERACAO As String = "Inicio,Dashboard,Produtos,Vendas,Relatórios"
Private Const ABAS_ADMIN As String = "Usuários,LogAcessos,Versões"

Public Sub MostrarLogin()
    frmLogin.Show
End Sub

' Deixa o arquivo fechado para o operador comum:
' so a Inicio e o Dashboard visiveis, o resto muito oculto.
Public Sub PrepararAmbiente()
    On Error Resume Next

    Dim aba As Variant

    ThisWorkbook.Unprotect Password:=SENHA_ESTRUTURA

    For Each aba In Split(ABAS_OPERACAO, ",")
        ThisWorkbook.Worksheets(Trim$(aba)).Visible = xlSheetVisible
    Next aba

    For Each aba In Split(ABAS_ADMIN, ",")
        ThisWorkbook.Worksheets(Trim$(aba)).Visible = xlSheetVeryHidden
    Next aba

    ThisWorkbook.Protect Password:=SENHA_ESTRUTURA, Structure:=True
    On Error GoTo 0
End Sub

' Libera as abas conforme o perfil autenticado.
' Diferente da apostila, usa Select Case: permite criar
' perfis intermediarios (GERENTE) sem repetir o mesmo bloco.
Public Sub AplicarAcesso(ByVal perfil As String)
    On Error Resume Next

    Dim aba As Variant

    ThisWorkbook.Unprotect Password:=SENHA_ESTRUTURA

    For Each aba In Split(ABAS_OPERACAO, ",")
        ThisWorkbook.Worksheets(Trim$(aba)).Visible = xlSheetVisible
    Next aba

    Select Case UCase$(Trim$(perfil))
        Case "ADMIN"
            For Each aba In Split(ABAS_ADMIN, ",")
                ThisWorkbook.Worksheets(Trim$(aba)).Visible = xlSheetVisible
            Next aba
        Case "GERENTE"
            ThisWorkbook.Worksheets("Versões").Visible = xlSheetVisible
            ThisWorkbook.Worksheets("Usuários").Visible = xlSheetVeryHidden
            ThisWorkbook.Worksheets("LogAcessos").Visible = xlSheetVeryHidden
        Case Else
            For Each aba In Split(ABAS_ADMIN, ",")
                ThisWorkbook.Worksheets(Trim$(aba)).Visible = xlSheetVeryHidden
            Next aba
    End Select

    ThisWorkbook.Worksheets("Inicio").Activate
    ThisWorkbook.Protect Password:=SENHA_ESTRUTURA, Structure:=True
    On Error GoTo 0
End Sub

' Grava cada tentativa: SUCESSO, RECUSADO ou NAO ENCONTRADO.
Public Sub RegistrarAcesso(ByVal usuario As String, _
                           ByVal resultado As String, _
                           ByVal perfil As String)
    Dim ws As Worksheet
    Dim proximaLinha As Long

    Set ws = ThisWorkbook.Worksheets("LogAcessos")
    proximaLinha = ws.Cells(ws.Rows.Count, "A").End(xlUp).Row + 1
    If proximaLinha < 2 Then proximaLinha = 2

    ws.Cells(proximaLinha, 1).Value = Now
    ws.Cells(proximaLinha, 2).Value = usuario
    ws.Cells(proximaLinha, 3).Value = resultado
    ws.Cells(proximaLinha, 4).Value = perfil
End Sub

'--------------------------------------------------------------
' EVENTO DE ABERTURA
' Cole este bloco em EstaPasta_de_trabalho (nao no modulo padrao)
'--------------------------------------------------------------
' Private Sub Workbook_Open()
'     Application.ScreenUpdating = False
'     PrepararAmbiente
'     frmLogin.Show
'     Application.ScreenUpdating = True
' End Sub

'--------------------------------------------------------------
' CODIGO DO FORMULARIO frmLogin
' Cole no modulo de codigo do proprio formulario.
' Propriedades: txtSenha.PasswordChar = *
'--------------------------------------------------------------
' Private Sub UserForm_Initialize()
'     txtUsuario.Value = ""
'     txtSenha.Value = ""
'     lblStatus.Caption = "Informe suas credenciais."
' End Sub
'
' Private Sub UserForm_Activate()
'     txtUsuario.SetFocus
' End Sub
'
' Private Sub cmdEntrar_Click()
'     Dim ws As Worksheet
'     Dim ultimaLinha As Long
'     Dim linha As Long
'     Dim usuario As String
'     Dim senha As String
'     Dim perfil As String
'     Dim ativo As String
'     Dim encontrado As Boolean
'
'     usuario = UCase(Trim(txtUsuario.Value))
'     senha = CStr(txtSenha.Value)
'     Set ws = ThisWorkbook.Worksheets("Usuarios")
'
'     If usuario = "" Then
'         lblStatus.Caption = "Digite o usuario."
'         txtUsuario.SetFocus
'         Exit Sub
'     End If
'     If senha = "" Then
'         lblStatus.Caption = "Digite a senha."
'         txtSenha.SetFocus
'         Exit Sub
'     End If
'
'     ultimaLinha = ws.Cells(ws.Rows.Count, "A").End(xlUp).Row
'
'     For linha = 2 To ultimaLinha
'         If UCase(Trim(ws.Cells(linha, 1).Value)) = usuario Then
'             encontrado = True
'             perfil = UCase(Trim(ws.Cells(linha, 3).Value))
'             ativo = UCase(Trim(ws.Cells(linha, 4).Value))
'             If CStr(ws.Cells(linha, 2).Value) = senha And ativo = "SIM" Then
'                 UsuarioLogado = usuario
'                 PerfilLogado = perfil
'                 RegistrarAcesso usuario, "SUCESSO", perfil
'                 AplicarAcesso perfil
'                 Unload Me
'                 Exit Sub
'             End If
'         End If
'     Next linha
'
'     If encontrado Then
'         RegistrarAcesso usuario, "RECUSADO", perfil
'         lblStatus.Caption = "Senha incorreta ou usuario inativo."
'     Else
'         RegistrarAcesso usuario, "NAO ENCONTRADO", ""
'         lblStatus.Caption = "Usuario nao cadastrado."
'     End If
'
'     txtSenha.Value = ""
'     txtSenha.SetFocus
' End Sub
'
' Private Sub cmdSair_Click()
'     ThisWorkbook.Close SaveChanges:=False
' End Sub
