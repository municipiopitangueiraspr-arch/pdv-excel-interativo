# Baseline da Fase 0

- **Commit-base do curso:** `f16682d` (`main`, alinhada a `origin/main` no início da preparação).
- **Branch local de trabalho:** `vba-phase0-prep`, criada a partir do commit-base para isolar a preparação; não publicada.
- **Arquivos-fonte inventariados:** `.bas` M1–M5, planilhas exercício/gabarito M1–M5, apostilas-fonte 1–5 e roteiros `data/mod1.js` a `data/mod5.js`.
- **Integridade:** `baseline.sha256` documenta a captura original do commit-base; o script de staging usa `phase1.sha256` por padrão e interrompe se algum dos 25 insumos revisados divergir. Para reproduzir a captura inicial, forneça explicitamente `-ManifestPath testing/vba/phase0/baseline.sha256`.
- **Estado do working tree no início da fase:** branch-base `main` sem alterações rastreadas; existiam dois documentos locais não rastreados da auditoria/plano (`auditoria-estatica-vba-2026-12-03.md` e `plano-de-acao-vba-2026-12-03.md`). Eles são relatórios, não fontes VBA, e não entram no manifesto de insumos.
- **Ambiente observado:** Linux ARM64; Microsoft Excel e Wine não encontrados; LibreOffice disponível. Não é ambiente válido para executar/compilar VBA em Excel.
- **Gate 0:** **bloqueado** até obter Windows com Excel desktop, executar o staging e criar cópias `.xlsm` pelo Excel. Não declarar o ambiente pronto antes desse passo.

`baseline.sha256` permanece a fotografia imutável dos insumos no commit-base. `phase1.sha256` é o manifesto operacional dos mesmos 25 arquivos após as alterações da Fase 1 e é o padrão usado pelo script de staging. A diferença entre manifestos documenta as revisões; nenhum deles substitui Git, cópia de segurança ou validação funcional. As alterações ainda são apenas locais e não foram publicadas.
