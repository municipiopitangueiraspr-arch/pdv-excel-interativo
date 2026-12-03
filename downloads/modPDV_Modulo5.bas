Attribute VB_Name = "modNavegacao"
'==============================================================
' PDV no Excel - Modulo 5
' Usabilidade, menus e manutencao
'
' COMO IMPORTAR:
'   1. ALT + F11 no arquivo .xlsm
'   2. Arquivo > Importar Arquivo... > modPDV_Modulo5.bas
'   3. Atribua cada macro ao botao correspondente do menu
'
' IMPORTANTE: este modulo NAO cria AbrirCadastroProdutos.
' Esse nome ja existe no Modulo 2 (e abre o UserForm). Para
' evitar o erro "nome ambiguo detectado", o menu usa
' IrParaProdutos para ativar a aba.
'==============================================================
Option Explicit

Public Sub IrParaInicio()
    ThisWorkbook.Worksheets("Inicio").Activate
End Sub

' Ativa a aba Produtos (o Modulo 2 ja usa AbrirCadastroProdutos
' para abrir o formulario de cadastro)
Public Sub IrParaProdutos()
    ThisWorkbook.Worksheets("Produtos").Activate
End Sub

' Atalho opcional: abre direto o formulario do Modulo 2
Public Sub AbrirFormularioProdutos()
    frmCadastroProdutos.Show
End Sub

Public Sub AbrirVendas()
    ThisWorkbook.Worksheets("Vendas").Activate
End Sub

Public Sub AbrirRelatorios()
    ThisWorkbook.Worksheets("Relatórios").Activate
End Sub

Public Sub AbrirDashboard()
    ThisWorkbook.Worksheets("Dashboard").Activate
End Sub

Public Sub AbrirVersoes()
    ThisWorkbook.Worksheets("Versões").Activate
End Sub

Public Sub SairDoSistema()
    If MsgBox("Deseja salvar e fechar o sistema?", _
              vbQuestion + vbYesNo, "Encerrar PDV") = vbYes Then
        ThisWorkbook.Close SaveChanges:=True
    End If
End Sub

' Atualiza Tabelas Dinamicas, conexoes e recalcula formulas.
' O rotulo de erro garante que a tela nunca fique congelada:
' se algo falhar, ScreenUpdating volta a True antes do aviso.
Public Sub AtualizarSistema()
    On Error GoTo TrataErro

    Application.ScreenUpdating = False
    ThisWorkbook.RefreshAll
    Application.CalculateFull
    Application.ScreenUpdating = True

    MsgBox "Atualizacao concluida.", vbInformation, "PDV"
    Exit Sub

TrataErro:
    Application.ScreenUpdating = True
    MsgBox "Nao foi possivel concluir a atualizacao: " & _
           Err.Description, vbExclamation, "PDV"
End Sub

'--------------------------------------------------------------
' MANUTENCAO: confere se todas as abas do projeto existem
' Rode com F5 depois de importar o arquivo.
'--------------------------------------------------------------
Public Sub ConferirAbas()
    Dim abas As Variant
    Dim aba As Variant
    Dim faltando As String

    abas = Array("Inicio", "Produtos", "Vendas", "Relatórios", _
                 "Dashboard", "Usuários", "LogAcessos", "Versões")

    For Each aba In abas
        On Error Resume Next
        If ThisWorkbook.Worksheets(CStr(aba)) Is Nothing Then
            faltando = faltando & CStr(aba) & vbCrLf
        End If
        On Error GoTo 0
    Next aba

    If faltando = "" Then
        MsgBox "Todas as abas do projeto existem.", vbInformation, "Conferencia"
    Else
        MsgBox "Faltam estas abas:" & vbCrLf & vbCrLf & faltando, _
               vbExclamation, "Conferencia"
    End If
End Sub

'--------------------------------------------------------------
' BACKUP: salva uma copia datada na subpasta Backup
' (crie a pasta ao lado do arquivo antes de rodar)
'--------------------------------------------------------------
Public Sub SalvarBackup()
    Dim origem As String
    Dim destino As String
    Dim pasta As String

    origem = ThisWorkbook.FullName
    pasta = ThisWorkbook.Path & Application.PathSeparator & "Backup"
    destino = pasta & Application.PathSeparator & _
              "PDV_" & Format$(Now, "yyyy-mm-dd_hh-nn") & ".xlsm"

    On Error GoTo TrataErro
    If Dir$(pasta, vbDirectory) = "" Then MkDir pasta
    ThisWorkbook.SaveCopyAs destino
    MsgBox "Backup salvo em:" & vbCrLf & destino, vbInformation, "Backup"
    Exit Sub

TrataErro:
    MsgBox "Nao foi possivel salvar o backup: " & Err.Description, _
           vbExclamation, "Backup"
End Sub
