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
    Dim ws As Worksheet

    abas = Array("Inicio", "Produtos", "Vendas", "Relatórios", _
                 "Dashboard", "Usuários", "LogAcessos", "Versões")

    For Each aba In abas
        Set ws = Nothing
        On Error Resume Next
        Set ws = ThisWorkbook.Worksheets(CStr(aba))
        On Error GoTo 0
        If ws Is Nothing Then faltando = faltando & CStr(aba) & vbCrLf
    Next aba

    If faltando = "" Then
        MsgBox "Todas as abas do projeto existem.", vbInformation, "Conferencia"
    Else
        MsgBox "Faltam estas abas:" & vbCrLf & vbCrLf & faltando, _
               vbExclamation, "Conferencia"
    End If
End Sub

'--------------------------------------------------------------
' BACKUP: cria a subpasta Backup se necessario e salva copia
' datada com segundos; se houver colisao, acrescenta _001, _002...
' SaveCopyAs deixa o arquivo de trabalho atual aberto.
'--------------------------------------------------------------
Public Sub SalvarBackup()
    Dim destino As String
    Dim pasta As String
    Dim nomeBase As String
    Dim sufixo As Long
    Dim atributosArquivo As Long

    On Error GoTo TrataErro
    If Len(ThisWorkbook.Path) = 0 Then
        MsgBox "Salve primeiro a pasta como arquivo .xlsm em uma pasta local e tente novamente.", vbExclamation, "Backup"
        Exit Sub
    End If

    pasta = ThisWorkbook.Path & Application.PathSeparator & "Backup"
    If Dir$(pasta, vbDirectory) = "" Then MkDir pasta

    nomeBase = "PDV_" & Format$(Now, "yyyy-mm-dd_hh-nn-ss")
    atributosArquivo = vbNormal Or vbReadOnly Or vbHidden Or vbSystem
    destino = pasta & Application.PathSeparator & nomeBase & ".xlsm"
    If Len(Dir$(destino, atributosArquivo)) > 0 Then
        sufixo = 1
        Do
            destino = pasta & Application.PathSeparator & nomeBase & "_" & Format$(sufixo, "000") & ".xlsm"
            sufixo = sufixo + 1
        Loop While Len(Dir$(destino, atributosArquivo)) > 0
    End If

    ThisWorkbook.SaveCopyAs destino
    If Len(Dir$(destino)) = 0 Then Err.Raise vbObjectError + 513, "SalvarBackup", "O arquivo de destino nao foi encontrado apos SaveCopyAs."
    MsgBox "Backup salvo em:" & vbCrLf & destino, vbInformation, "Backup"
    Exit Sub

TrataErro:
    MsgBox "Nao foi possivel salvar o backup: " & Err.Description, _
           vbExclamation, "Backup"
End Sub
