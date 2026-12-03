Attribute VB_Name = "modModulo1"
'==============================================================
' PDV no Excel - Modulo 1
' Macros de teste da tela inicial
'
' COMO IMPORTAR:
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

' Equivalente ao que o gravador de macros gera
Public Sub EscreverMensagem()
    Range("A1").Select
    ActiveCell.FormulaR1C1 = "Minha primeira macro gravada!"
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
' Rode este procedimento com F5. Ele lista no Immediate
' (CTRL + G) o nome de cada botao e a macro esperada.
'--------------------------------------------------------------
Public Sub ConferirBotoes()
    Dim aba As Worksheet
    Dim forma As Shape

    Set aba = ThisWorkbook.Worksheets("PDV")

    Debug.Print "Botao" & vbTab & "Macro atribuida"
    For Each forma In aba.Shapes
        Debug.Print forma.Name & vbTab & forma.OnAction
    Next forma

    If aba.Shapes.Count = 0 Then
        MsgBox "Nenhum Shape encontrado na aba PDV.", vbExclamation
    End If
End Sub
