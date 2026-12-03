Attribute VB_Name = "modModulo1"
'==============================================================
' PDV no Excel - Modulo 1
' Macros de teste da tela inicial. Modulo completo opcional.
'
' IMPORTANTE: este .bas NAO deve ser importado junto com a digitacao
' manual das mesmas macros ensinada em data/mod1.js. Escolha um fluxo:
' didatico (digitar/Gravar no Excel) ou importar este modulo completo.
'
' COMO IMPORTAR (opcional; nao combinar com a digitacao das mesmas Subs):
'   1. Abra o arquivo .xlsm (nunca .xlsx)
'   2. ALT + F11 para abrir o Editor VBA
'   3. Arquivo > Importar Arquivo... > modPDV_Modulo1.bas
'   4. Volte ao Excel, clique com o botao direito em cada Shape
'      e use "Atribuir Macro" para ligar o botao a sua macro
'==============================================================
Option Explicit

' Primeira macro do curso: so mostra uma mensagem
Public Sub MinhaPrimeiraMacro()
    MsgBox "Parabens! Voce criou sua primeira macro."
End Sub

' Versao pronta opcional da macro ensinada/gravada no roteiro.
Public Sub EscreverMensagem()
    Dim aba As Worksheet

    On Error Resume Next
    Set aba = ThisWorkbook.Worksheets("PDV")
    On Error GoTo 0

    If aba Is Nothing Then
        MsgBox "A aba PDV nao foi encontrada nesta pasta de trabalho. Crie ou renomeie a aba para PDV e tente novamente.", vbExclamation, "Aba PDV ausente"
        Exit Sub
    End If

    aba.Range("A1").Value = "Minha primeira macro gravada!"
End Sub

' --- Macros ligadas aos botoes da tela do PDV ---

Public Sub AbrirProdutos()
    MsgBox "Voce acessou o modulo de Produtos!"
End Sub

Public Sub AbrirVendas()
    MsgBox "Voce acessou o modulo de Vendas!"
End Sub

Public Sub AbrirRelatorios()
    MsgBox "Voce acessou o modulo de Relatorios!"
End Sub

Public Sub AbrirUsuarios()
    MsgBox "Voce acessou o modulo de Usuarios!"
End Sub

' Desafio final do modulo: quinto botao
Public Sub AbrirConfiguracoes()
    MsgBox "Voce acessou as Configuracoes!"
End Sub

'--------------------------------------------------------------
' TESTE RAPIDO DE CONCLUSAO
' Rode com F5: valida a aba PDV, os cinco nomes de Shape e cada OnAction.
' Informa botoes ausentes/acoes divergentes; lista todos no Immediate (CTRL + G).
'--------------------------------------------------------------
Private Function NomeAcaoMacro(ByVal acao As String) As String
    Dim nome As String
    Dim posicao As Long

    nome = Trim$(acao)
    posicao = InStrRev(nome, "!")
    If posicao > 0 Then nome = Mid$(nome, posicao + 1)
    nome = Replace(nome, "'", "")
    posicao = InStrRev(nome, ".")
    If posicao > 0 Then nome = Mid$(nome, posicao + 1)
    NomeAcaoMacro = UCase$(Trim$(nome))
End Function

Public Sub ConferirBotoes()
    Dim aba As Worksheet
    Dim forma As Shape
    Dim esperado As Variant
    Dim item As Variant
    Dim esperados As Variant
    Dim quantidade As Long
    Dim macroEncontrada As String
    Dim detalhe As String

    On Error Resume Next
    Set aba = ThisWorkbook.Worksheets("PDV")
    On Error GoTo 0
    If aba Is Nothing Then
        MsgBox "A aba PDV nao foi encontrada nesta pasta de trabalho. Crie ou renomeie a aba para PDV e tente novamente.", vbExclamation, "Aba PDV ausente"
        Exit Sub
    End If

    esperados = Array( _
        Array("btnProdutos", "AbrirProdutos"), _
        Array("btnVendas", "AbrirVendas"), _
        Array("btnRelatorios", "AbrirRelatorios"), _
        Array("btnUsuarios", "AbrirUsuarios"), _
        Array("btnConfiguracoes", "AbrirConfiguracoes"))

    Debug.Print "Shape" & vbTab & "Macro atribuida" & vbTab & "Macro esperada"
    For Each forma In aba.Shapes
        Debug.Print forma.Name & vbTab & forma.OnAction
    Next forma

    For Each esperado In esperados
        quantidade = 0
        macroEncontrada = ""
        For Each forma In aba.Shapes
            If StrComp(forma.Name, CStr(esperado(0)), vbTextCompare) = 0 Then
                quantidade = quantidade + 1
                macroEncontrada = NomeAcaoMacro(forma.OnAction)
            End If
        Next forma

        If quantidade = 0 Then
            detalhe = detalhe & vbCrLf & "- Ausente: Shape " & CStr(esperado(0)) & "."
        ElseIf quantidade > 1 Then
            detalhe = detalhe & vbCrLf & "- Nome repetido: " & CStr(esperado(0)) & " aparece " & quantidade & " vezes."
        End If
        If quantidade > 0 And StrComp(macroEncontrada, UCase$(CStr(esperado(1))), vbTextCompare) <> 0 Then
            detalhe = detalhe & vbCrLf & "- " & CStr(esperado(0)) & " aponta para '" & macroEncontrada & "'; esperado: " & CStr(esperado(1)) & "."
        End If
    Next esperado

    If Len(detalhe) = 0 Then
        MsgBox "Os cinco Shapes esperados existem e cada um aponta para a macro correspondente. A lista detalhada esta no Immediate (CTRL + G).", vbInformation, "Conferencia dos botoes"
    Else
        MsgBox "Conferencia incompleta na aba PDV:" & detalhe & vbCrLf & vbCrLf & "Confira os nomes no Painel de Selecao e as atribuicoes em Atribuir Macro. A lista de Shapes esta no Immediate (CTRL + G).", vbExclamation, "Conferencia dos botoes"
    End If
End Sub
