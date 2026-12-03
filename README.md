# PDV no Excel — curso interativo

Versão digital das cinco apostilas do curso **Desenvolvimento de um Sistema PDV no Excel**. No lugar do material impresso, cada encontro virou um módulo com diagnóstico por passo, checkpoints, atividades na tela, atividades na planilha e downloads.

## O que o aluno encontra

Cada módulo abre com objetivos, tempo estimado e o que vai estar pronto no final. Depois vêm os blocos de prática: cada passo tem a ação, o que conferir na tela e um botão de diagnóstico — *Consegui*, *Não apareceu* ou *Deu erro*. Ao escolher as duas últimas opções, o site mostra as causas prováveis e o que fazer, antes de o aluno chamar o professor. Um checkpoint no fim de cada bloco só libera o avanço quando todos os itens estão marcados.

Ao lado da prática ficam as atividades de tela (quiz, ligar colunas, achar o erro no código, completar lacunas), a atividade para fazer na planilha do aluno, as planilhas para baixar (versão de trabalho e gabarito), os módulos `.bas` de VBA e os vídeos de apoio.

## Acesso

Ao abrir o site, a pessoa escolhe entre aluno e professor. Nesta fase piloto, o aluno acessa diretamente o catálogo dos cinco módulos, sem nome, senha ou código de turma; o professor continua entrando com e-mail e senha próprios. O progresso, as respostas das atividades e as dúvidas do aluno ficam somente no armazenamento local do navegador e não são enviados ao banco de dados.

O painel do professor mantém as telas de gestão de cursos disponíveis, turmas, códigos de acesso e alunos. Como o acesso aberto não identifica os alunos e os dados de aprendizagem ficam locais, o painel não registra o progresso dos visitantes do piloto. O conteúdo dos módulos permanece definido em scripts na pasta `data/`; não existe painel de edição de conteúdo.

O cadastro de turmas e alunos permanece disponível no painel `#/professor`, e cada nova turma recebe código aleatório gerado no banco. Esses cadastros não são exigidos para acessar o material durante o piloto.

## Publicação

O site está no GitHub Pages, servido pela branch `gh-pages`. O workflow `.github/workflows/pages.yml` copia `main` para `gh-pages` a cada push, então basta trabalhar na `main`.

Endereço: <https://municipiopitangueiraspr-arch.github.io/pdv-excel-interativo/>

## Estrutura

```
index.html                  página base (topbar, área do app, modal)
assets/css/styles.css       estilos
assets/js/db.js             chamadas RPC ao Supabase
assets/js/state.js          aluno, progresso local e fila offline
assets/js/auth.js           sessão local do professor
assets/js/ui.js             markdown mínimo, realce de VBA, modal, toast
assets/js/activities.js     motor das atividades de tela
assets/js/pages.js          páginas: início, entrada, módulo, dúvidas, glossário, professor
assets/js/app.js            roteador por hash e eventos
migrations/                 migrações SQL de gestão e permissões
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

O projeto usa um projeto Supabase com acesso direto às tabelas revogado para a chave publicável. As RPCs validam tokens do aluno ou sessão docente. A senha do professor é armazenada com bcrypt; a sessão docente usa token opaco com validade limitada e não dá acesso direto às tabelas. As migrações desta pasta não contêm a senha inicial da conta docente.

O progresso não é sincronizado quando a internet volta: ele permanece somente no navegador em que foi realizado.

## Ajustes aplicados em relação à apostila

O material corrige sete pontos que geravam dúvida em sala: o nome `AbrirCadastroProdutos` duplicado entre os módulos 2 e 5 (o menu passou a usar `IrParaProdutos`), a chamada de `PrepararAmbiente` antes da criação da aba Inicio, o `AplicarAcesso` com `Select Case` para permitir o perfil GERENTE, a linha V004 desalinhada na base de vendas, a criação da aba Inicio no módulo 4, a ordem entre desproteger a planilha e gravar pelo formulário, e os acentos nos nomes das abas.
