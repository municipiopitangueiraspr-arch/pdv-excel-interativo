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
' Premissa do arquivo distribuido: nao ha consultas/conexoes
' assincronas. Se adicionar alguma, aguarde sua conclusao antes
' de considerar AtualizarRelatorios concluida.
'==============================================================
Option Explicit

Public Const ABA_VENDAS As String = "Vendas"
Public Const ABA_DASH As String = "Dashboard"

' Atualiza tabelas/conexoes existentes e recalcula o dashboard.
' O arquivo distribuido nao contem conexoes assincronas; se uma
' for adicionada, RefreshAll pode retornar antes de sua conclusao.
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

' Conta registros em A:J, aponta lacunas/campos incompletos e dados fora da tabela.
' Valida tbVendas quando existe; antes disso, exige os cabecalhos em A:J.
Private Function ValidarAbaVendas(ByRef ws As Worksheet, ByVal validarBaseCompleta As Boolean) As Boolean
    Dim cabecalhos As Variant
    Dim coluna As Long
    Dim esperado As String

    Set ws = Nothing
    On Error Resume Next
    Set ws = ThisWorkbook.Worksheets(ABA_VENDAS)
    On Error GoTo 0
    If ws Is Nothing Then
        MsgBox "A aba 'Vendas' nao foi encontrada. Restaure ou renomeie a aba e tente novamente.", vbExclamation, "Aba Vendas ausente"
        Exit Function
    End If

    If validarBaseCompleta Then
        cabecalhos = Array("Data", "Venda", "Código", "Produto", "Categoria", _
                           "Quantidade", "Preço Unitário", "Total", "Pagamento", "Vendedor")
        For coluna = 1 To 10
            esperado = CStr(cabecalhos(coluna - 1))
            If IsError(ws.Cells(1, coluna).Value) Then
                MsgBox "O cabecalho em Vendas!" & ws.Cells(1, coluna).Address(False, False) & " contem um erro. Restaure: " & esperado, vbExclamation, "Cabecalho invalido"
                Exit Function
            ElseIf StrComp(CStr(ws.Cells(1, coluna).Value), esperado, vbTextCompare) <> 0 Then
                MsgBox "Cabecalho inesperado em Vendas!" & ws.Cells(1, coluna).Address(False, False) & ". Esperado: " & esperado & ". Corrija antes de conferir a base.", vbExclamation, "Cabecalho invalido"
                Exit Function
            End If
        Next coluna
    Else
        If IsError(ws.Range("H1").Value) Then
            MsgBox "Vendas!H1 contem um erro. Restaure o cabecalho Total antes de conferir a soma.", vbExclamation, "Cabecalho invalido"
            Exit Function
        ElseIf StrComp(CStr(ws.Range("H1").Value), "Total", vbTextCompare) <> 0 Then
            MsgBox "O cabecalho Vendas!H1 deve ser Total. Corrija-o antes de conferir a soma.", vbExclamation, "Cabecalho invalido"
            Exit Function
        End If
    End If
    ValidarAbaVendas = True
End Function

Public Sub ConferirBase()
    Dim ws As Worksheet
    Dim lo As ListObject
    Dim candidata As ListObject
    Dim dados As Range
    Dim ultima As Long
    Dim primeiraLinhaTabela As Long, ultimaLinhaTabela As Long
    Dim linhaPlanilha As Long
    Dim r As Long, c As Long
    Dim registros As Long, incompletos As Long, lacunas As Long, foraTabela As Long
    Dim linhaVaziaAnterior As Boolean
    Dim linhaTemDados As Boolean, linhaCompleta As Boolean
    Dim detalhe As String
    Dim cabecalhos As Variant

    On Error GoTo TrataErro
    If Not ValidarAbaVendas(ws, True) Then Exit Sub

    cabecalhos = Array("Data", "Venda", "Código", "Produto", "Categoria", _
                       "Quantidade", "Preço Unitário", "Total", "Pagamento", "Vendedor")

    For Each candidata In ws.ListObjects
        If StrComp(candidata.Name, "tbVendas", vbTextCompare) = 0 Then
            Set lo = candidata
            Exit For
        End If
    Next candidata

    If Not lo Is Nothing Then
        If lo.ListColumns.Count <> 10 Then
            MsgBox "tbVendas deve conter as dez colunas A:J esperadas.", vbExclamation, "Conferencia"
            Exit Sub
        End If
        For c = 1 To 10
            If StrComp(CStr(lo.HeaderRowRange.Cells(1, c).Value), CStr(cabecalhos(c - 1)), vbTextCompare) <> 0 Then
                MsgBox "Cabecalho inesperado na coluna " & c & " de tbVendas. Esperado: " & cabecalhos(c - 1), vbExclamation, "Conferencia"
                Exit Sub
            End If
        Next c
        If lo.HeaderRowRange.Row <> 1 Then
            MsgBox "A tabela tbVendas deve comecar na linha 1, com cabecalhos em A1:J1.", vbExclamation, "Conferencia"
            Exit Sub
        End If
        primeiraLinhaTabela = lo.HeaderRowRange.Row + 1
        ultimaLinhaTabela = primeiraLinhaTabela - 1
        If Not lo.DataBodyRange Is Nothing Then
            ultimaLinhaTabela = lo.DataBodyRange.Row + lo.DataBodyRange.Rows.Count - 1
        End If
    End If

    ' Varre A:J mesmo quando ha ListObject para nao ignorar linhas digitadas abaixo dele.
    ultima = 1
    For c = 1 To 10
        ultima = Application.Max(ultima, ws.Cells(ws.Rows.Count, c).End(xlUp).Row)
    Next c
    If ultima < 2 Then
        MsgBox "A base de vendas esta vazia.", vbExclamation, "Conferencia"
        Exit Sub
    End If
    Set dados = ws.Range(ws.Cells(2, 1), ws.Cells(ultima, 10))

    For r = 1 To dados.Rows.Count
        linhaTemDados = False
        linhaCompleta = True
        For c = 1 To 10
            If IsError(dados.Cells(r, c).Value) Then
                linhaTemDados = True
                linhaCompleta = False
            ElseIf IsEmpty(dados.Cells(r, c).Value) Then
                linhaCompleta = False
            ElseIf Len(Trim$(CStr(dados.Cells(r, c).Value))) > 0 Then
                linhaTemDados = True
            Else
                linhaCompleta = False
            End If
        Next c

        If linhaTemDados Then
            linhaPlanilha = dados.Rows(r).Row
            If Not lo Is Nothing Then
                If linhaPlanilha < primeiraLinhaTabela Or linhaPlanilha > ultimaLinhaTabela Then foraTabela = foraTabela + 1
            End If
            If linhaVaziaAnterior Then lacunas = lacunas + 1
            registros = registros + 1
            If Not linhaCompleta Then
                incompletos = incompletos + 1
                detalhe = detalhe & "Linha " & dados.Rows(r).Row & " incompleta; "
            End If
            linhaVaziaAnterior = False
        Else
            If registros > 0 And r < dados.Rows.Count Then linhaVaziaAnterior = True
        End If
    Next r

    If lacunas > 0 Then detalhe = detalhe & lacunas & " grupo(s) de linhas vazias entre registros; "
    If foraTabela > 0 Then detalhe = detalhe & foraTabela & " registro(s) fora da tbVendas; "
    If incompletos > 0 Or lacunas > 0 Or foraTabela > 0 Then
        MsgBox "Registros preenchidos: " & registros & ". Foram detectadas inconsistencias: " & detalhe, vbExclamation, "Conferencia"
    ElseIf registros = 0 Then
        MsgBox "A base de vendas esta vazia.", vbExclamation, "Conferencia"
    Else
        MsgBox "A base tem " & registros & " registros completos, sem lacunas.", vbInformation, "Conferencia"
    End If
    Exit Sub

TrataErro:
    MsgBox "Nao foi possivel conferir a base: " & Err.Description, vbExclamation, "Conferencia"
End Sub

' Recalcula a soma da coluna Total (H) para comparar com o dashboard.
Public Sub ConferirTotal()
    Dim ws As Worksheet
    Dim ultima As Long
    Dim total As Double

    On Error GoTo TrataErro
    If Not ValidarAbaVendas(ws, False) Then Exit Sub
    ultima = ws.Cells(ws.Rows.Count, "H").End(xlUp).Row

    If ultima < 2 Then
        MsgBox "A base de vendas esta vazia; nao ha Total para somar.", vbExclamation, "Conferencia"
        Exit Sub
    End If

    total = Application.WorksheetFunction.Sum(ws.Range("H2:H" & ultima))
    MsgBox "Soma da coluna Total (H): " & Format$(total, "R$ #,##0.00"), _
           vbInformation, "Conferencia"
    Exit Sub

TrataErro:
    MsgBox "Nao foi possivel conferir o total: " & Err.Description, vbExclamation, "Conferencia"
End Sub
