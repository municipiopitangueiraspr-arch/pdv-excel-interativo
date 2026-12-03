# PDV no Excel — curso interativo

Versão digital das cinco apostilas do curso **Desenvolvimento de um Sistema PDV no Excel**. No lugar do material impresso, cada encontro virou um módulo com diagnóstico por passo, checkpoints, atividades na tela, atividades na planilha e downloads.

## O que o aluno encontra

Cada módulo abre com objetivos, tempo estimado e o que vai estar pronto no final. Depois vêm os blocos de prática: cada passo tem a ação, o que conferir na tela e um botão de diagnóstico — *Consegui*, *Não apareceu* ou *Deu erro*. Ao escolher as duas últimas opções, o site mostra as causas prováveis e o que fazer, antes de o aluno chamar o professor. Um checkpoint no fim de cada bloco só libera o avanço quando todos os itens estão marcados.

Ao lado da prática ficam as atividades de tela (quiz, ligar colunas, achar o erro no código, completar lacunas), a atividade para fazer na planilha do aluno, as planilhas para baixar (versão de trabalho e gabarito), os módulos `.bas` de VBA e os vídeos de apoio.

## Acesso

Não há senha individual. O aluno digita o nome e o código da turma; o progresso fica registrado no Supabase e o professor acompanha o painel em `#/professor`.

A turma piloto já existe com o código **PDV2026**. O painel do professor usa o mesmo código e a senha **PDV2026** — troque antes de abrir para os alunos:

```sql
update config set valor = 'SUA_NOVA_SENHA' where chave = 'senha_professor';
```

Para criar outra turma, insira uma linha em `turmas` com um `codigo` novo.

## Publicação

O site está no GitHub Pages, servido pela branch `gh-pages`. O workflow `.github/workflows/pages.yml` copia `main` para `gh-pages` a cada push, então basta trabalhar na `main`.

Endereço: <https://municipiopitangueiraspr-arch.github.io/pdv-excel-interativo/>

## Estrutura

```
index.html                  página base (topbar, área do app, modal)
assets/css/styles.css       estilos
assets/js/db.js             chamadas RPC ao Supabase
assets/js/state.js          aluno, progresso local e fila offline
assets/js/ui.js             markdown mínimo, realce de VBA, modal, toast
assets/js/activities.js     motor das atividades de tela
assets/js/pages.js          páginas: início, entrada, módulo, dúvidas, glossário, professor
assets/js/app.js            roteador por hash e eventos
data/mod1.js … mod5.js      conteúdo dos cinco módulos
data/modulos.js             agregador
data/glossario.js           glossário do curso
downloads/                  planilhas, gabaritos, apostilas em .docx e módulos .bas
tools/gerar_planilhas.py    script que gera as planilhas de trabalho e os gabaritos
```

## Rodar localmente

Por usar ES modules, o site precisa de um servidor simples:

```
python3 -m http.server 8000
```

Depois abra `http://localhost:8000`.

## Banco de dados

O projeto usa um projeto Supabase com RLS ligada e acesso direto revogado para a chave pública: tudo passa por funções RPC (`fn_entrar`, `fn_salvar_progresso`, `fn_salvar_atividade`, `fn_registrar_duvida`, `fn_meu_progresso`, `fn_painel_alunos`, `fn_painel_travas`). A chave publicável fica em `assets/js/db.js` e só serve para chamar essas funções.

Sem conexão, o progresso continua sendo gravado no navegador do aluno e é enviado quando a internet volta.

## Ajustes aplicados em relação à apostila

O material corrige sete pontos que geravam dúvida em sala: o nome `AbrirCadastroProdutos` duplicado entre os módulos 2 e 5 (o menu passou a usar `IrParaProdutos`), a chamada de `PrepararAmbiente` antes da criação da aba Inicio, o `AplicarAcesso` com `Select Case` para permitir o perfil GERENTE, a linha V004 desalinhada na base de vendas, a criação da aba Inicio no módulo 4, a ordem entre desproteger a planilha e gravar pelo formulário, e os acentos nos nomes das abas.
