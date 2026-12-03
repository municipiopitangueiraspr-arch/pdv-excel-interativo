# Preparação de testes VBA — Fase 0

**Status:** preparação local realizada; montagem/execução em Excel está **bloqueada** até disponibilização de Windows com Excel desktop.
**Branch local de preparação:** `vba-phase0-prep` (não publicada no remoto).
**Baseline dos arquivos rastreados do curso:** commit `f16682d` (branch-base `main`, alinhada a `origin/main` no início da Fase 0).
**Data da captura:** 3 de dezembro de 2026.

## O que foi preparado

- Inventário e hashes SHA-256 dos insumos originais no commit-base; veja [`BASELINE.md`](BASELINE.md) e [`baseline.sha256`](baseline.sha256). Para o código/planilhas revisados da Fase 1, o staging usa [`phase1.sha256`](phase1.sha256), que substitui o manifesto operacional sem apagar a fotografia original.
- Fluxo único recomendado para montar cada cópia de teste e localização correta dos módulos padrão, UserForms e eventos; veja [`MONTAGEM_EXCEL.md`](MONTAGEM_EXCEL.md).
- Script PowerShell [`Prepare-VBATestCopies.ps1`](Prepare-VBATestCopies.ps1) para criar cópias isoladas dos insumos e confirmar integridade antes de abrir no Windows.
- Dados gerados por teste devem ficar em `staging/`, que está excluído do Git por `.gitignore` local.
- O pacote ZIP de Fase 0 tornou-se obsoleto após as alterações da Fase 1. Um novo pacote para montagem e validação das versões revisadas foi gerado como `pdv-vba-phase1-package.zip` no diretório de trabalho.

## O que não foi feito

- Nesta fase de preparação não se alterou o conteúdo; as alterações locais subsequentes da Fase 1 estão descritas em `testing/vba/phase1/IMPLEMENTACAO.md`.
- Não foi criado arquivo `.xlsm` nem se mudou extensão de `.xlsx` para `.xlsm`.
- Não foram importados módulos, criados UserForms, associados botões, compilado VBA ou executadas macros.
- A preparação não torna o login VBA uma proteção segura; usar somente dados fictícios.
- A branch de preparação e os novos arquivos ainda não foram commitados nem publicados no Git remoto.

## Bloqueio ambiental

O ambiente desta tarefa é Linux ARM64, com LibreOffice, sem Microsoft Excel nem Wine. LibreOffice não substitui compilação/teste no Excel. A Fase 0 só poderá fechar o Gate 0 quando uma pessoa com acesso ao Excel desktop executar o roteiro de [`MONTAGEM_EXCEL.md`](MONTAGEM_EXCEL.md), produzir cópias `.xlsm` de teste e registrar versão/resultado. Até lá, os diretórios de `staging/` e os `.xlsm` são intencionalmente ausentes.

## Como retomar no Windows

1. Transferir o pacote atualizado da Fase 1 ou a cópia de trabalho completa para um Windows com Excel. O ZIP antigo da Fase 0 não contém as correções posteriores. A branch `vba-phase0-prep` é local, não é possível obtê-la por `git clone` até ela ser publicada.
2. Extrair o ZIP mantendo a estrutura de diretórios. A pasta extraída deve conter, no mesmo nível, `data/`, `downloads/` e `testing/vba/phase0/`.
3. No PowerShell, executar `./testing/vba/phase0/Prepare-VBATestCopies.ps1` a partir da raiz extraída. O script valida hashes conforme `phase1.sha256` (ou manifesto escolhido) e copia fontes para um novo diretório `staging/<timestamp>/`; não altera os originais e **não** converte planilhas.
4. Seguir o fluxo por módulo em `MONTAGEM_EXCEL.md`: abrir a cópia `*_exercicio_ORIGINAL.xlsx` no Excel e usar **Salvar como > Pasta de trabalho habilitada para macro (*.xlsm)** com o nome de teste indicado. Nunca apenas renomear a extensão.
5. Montar os módulos/formulários/eventos indicados e registrar nomes e versão do Excel antes de iniciar a compilação e testes funcionais das fases seguintes.
6. Ao terminar, guardar `.xlsm`, capturas e logs em local privado fora do site público. Não versionar credenciais ou dados de alunos.
