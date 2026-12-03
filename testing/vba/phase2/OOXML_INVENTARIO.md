# Inventário estático OOXML — conexões e consultas

**Data da inspeção:** 3 de dezembro de 2026 (ambiente Linux; hashes recalculados após a edição final das planilhas M5).
**Método:** leitura somente da estrutura ZIP/XML OOXML dos XLSX distribuídos; não abriu os arquivos no Excel, não executou RefreshAll e não comprova comportamento em runtime.

## `downloads/PDV_M3_planilha.xlsx`

- SHA-256: `44dd0524f569637f39831e3e737e3ece87de613dab8f27c35c07056d75e81211`
- `xl/connections.xml`, diretórios `queryTables` e `externalLinks`: nenhum encontrado.
- Partes XML/RELS com referências a `queryTable`, `connectionId`, `externalLink` ou `connections.xml`: nenhuma referência encontrada.
- Partes PivotCache/PivotTable (contexto): nenhuma parte encontrada.

## `downloads/PDV_M3_gabarito.xlsx`

- SHA-256: `d8943ea48b70b96228d629deae228aeb628aeb8cceb95ca7440dbfa007f5b0ee`
- `xl/connections.xml`, diretórios `queryTables` e `externalLinks`: nenhum encontrado.
- Partes XML/RELS com referências a `queryTable`, `connectionId`, `externalLink` ou `connections.xml`: nenhuma referência encontrada.
- Partes PivotCache/PivotTable (contexto): nenhuma parte encontrada.

## `downloads/PDV_M5_planilha.xlsx`

- SHA-256: `5f660539e1025325dee76d81146f4f6d4f6d1d1c263e22637399b5df98f12244`
- `xl/connections.xml`, diretórios `queryTables` e `externalLinks`: nenhum encontrado.
- Partes XML/RELS com referências a `queryTable`, `connectionId`, `externalLink` ou `connections.xml`: nenhuma referência encontrada.
- Partes PivotCache/PivotTable (contexto): nenhuma parte encontrada.

## `downloads/PDV_M5_gabarito.xlsx`

- SHA-256: `3b9b3897fcf47afc750cdf54fd3e20b563875206a20ce4c7474fd900b9ecb234`
- `xl/connections.xml`, diretórios `queryTables` e `externalLinks`: nenhum encontrado.
- Partes XML/RELS com referências a `queryTable`, `connectionId`, `externalLink` ou `connections.xml`: nenhuma referência encontrada.
- Partes PivotCache/PivotTable (contexto): nenhuma parte encontrada.

## Interpretação limitada

- Para os arquivos M3 fornecidos, não foi encontrada conexão/consulta assíncrona no pacote distribuído. M3-F4 fica **não aplicável ao pacote atual**, com evidência estática; se conexão assíncrona for adicionada, `RefreshAll` precisa ser adaptada e testada no Excel antes de afirmar conclusão.
- Para os arquivos M5 fornecidos, também não foram encontradas conexões/consultas assíncronas no pacote distribuído. Isso não comprova comportamento funcional; M5-F5 permanece **pendente de validação funcional** se o fluxo usar conexões adicionadas pelo usuário ou configuração diferente.
- Nenhuma conclusão de execução Excel foi derivada deste inventário.
