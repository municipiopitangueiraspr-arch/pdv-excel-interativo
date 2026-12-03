Attribute VB_Name = "modRelatorios"
'==============================================================
' PDV no Excel - Modulo 3
' Relatorios dinamicos e dashboards
'
' COMO IMPORTAR:
'   1. ALT + F11 no arquivo .xlsm
'   2. Arquivo > Importar Arquivo... > modPDV_Modulo3.bas
'   3. Crie um botao "Atualizar relatorios" na aba Dashboard e
'      atribua a macro AtualizarRelatorios
'
' Este modulo NAO cria tabelas dinamicas: isso continua sendo
' feito pela interface (Inserir > Tabela Dinamica), porque e o
' caminho que o aluno precisa aprender. O codigo aqui cuida da
' atualizacao, da conferencia e da limpeza da base.
'==============================================================
Option Explicit

Public Const ABA_VENDAS As String = "Vendas"
Public Const ABA_DASH As String = "Dashboard"

' Atualiza todas as conexoes e recalcula o dashboard.
' O rotulo de erro garante que a tela nao fique congelada.
Public Sub AtualizarRelatorios()
    On Error GoTo TrataErro

    Application.ScreenUpdating = False
    ThisWorkbook.RefreshAll
    Application.CalculateFull
    Application.ScreenUpdating = True

    MsgBox "Relatorios atualizados.", vbInformation, "PDV"
    Exit Sub

TrataErro:
    Application.ScreenUpdating = True
    MsgBox "Nao foi possivel atualizar: " & Err.Description, _
           vbExclamation, "PDV"
End Sub

' Conta os registros da base e mostra o resultado.
' Serve para o aluno perceber que a Tabela Dinamica esta lendo
' a quantidade certa de linhas (o erro mais comum do modulo).
Public Sub ConferirBase()
    Dim ws As Worksheet
    Dim ultima As Long
    Dim registros As Long

    Set ws = ThisWorkbook.Worksheets(ABA_VENDAS)
    ultima = ws.Cells(ws.Rows.Count, "A").End(xlUp).Row

    If ultima < 2 Then
        MsgBox "A base de vendas esta vazia.", vbExclamation, "Conferencia"
        Exit Sub
    End If

    registros = ultima - 1
    MsgBox "A base tem " & registros & " registros (linhas 2 a " & _
           ultima & ")." & vbCrLf & _
           "Se a Tabela Dinamica mostrar outro numero, " & _
           "atualize a origem do dados.", vbInformation, "Conferencia"
End Sub

' Recalcula o total geral da base, para bater com o cartao
' de total do dashboard. Discrepancia indica linha fora da tabela.
Public Sub ConferirTotal()
    Dim ws As Worksheet
    Dim ultima As Long
    Dim total As Double

    Set ws = ThisWorkbook.Worksheets(ABA_VENDAS)
    ultima = ws.Cells(ws.Rows.Count, "A").End(xlUp).Row

    total = Application.WorksheetFunction.Sum(ws.Range("G2:G" & ultima))
    MsgBox "Soma da coluna Total (G): " & Format$(total, "R$ #,##0.00"), _
           vbInformation, "Conferencia"
End Sub
