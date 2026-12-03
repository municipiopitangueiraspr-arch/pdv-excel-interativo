[CmdletBinding()]
param(
    [string]$StagingRoot,
    [string]$ManifestPath
)

$ErrorActionPreference = 'Stop'
$phase0Root = (Resolve-Path $PSScriptRoot).Path
$repoRoot = (Resolve-Path (Join-Path $phase0Root '..\..\..')).Path
if ([string]::IsNullOrWhiteSpace($ManifestPath)) {
    $ManifestPath = Join-Path $phase0Root 'phase1.sha256'
}
$manifestPath = (Resolve-Path $ManifestPath).Path

if (-not (Test-Path -LiteralPath $manifestPath -PathType Leaf)) {
    throw "Manifesto de baseline não encontrado: $manifestPath"
}

if ([string]::IsNullOrWhiteSpace($StagingRoot)) {
    $StagingRoot = Join-Path $phase0Root 'staging'
}
$runId = Get-Date -Format 'yyyyMMdd-HHmmss'
$runRoot = Join-Path $StagingRoot $runId
if (Test-Path -LiteralPath $runRoot) {
    throw "O destino já existe; não será sobrescrito: $runRoot"
}

$expectedHashes = @{}
foreach ($line in Get-Content -LiteralPath $manifestPath) {
    if ($line -match '^([A-Fa-f0-9]{64})\s+(.+)$') {
        $expectedHashes[$matches[2].Trim()] = $matches[1].ToLowerInvariant()
    }
}
if ($expectedHashes.Count -eq 0) {
    throw "Nenhum hash válido no manifesto: $manifestPath"
}

$items = @()
for ($i = 1; $i -le 5; $i++) {
    $items += [pscustomobject]@{ Module="M$i"; Role='exercise'; RelativePath="downloads/PDV_M${i}_planilha.xlsx"; TargetName="PDV_M${i}_planilha_ORIGINAL.xlsx" }
    $items += [pscustomobject]@{ Module="M$i"; Role='answer'; RelativePath="downloads/PDV_M${i}_gabarito.xlsx"; TargetName="PDV_M${i}_gabarito_REFERENCIA.xlsx" }
    $items += [pscustomobject]@{ Module="M$i"; Role='vba'; RelativePath="downloads/modPDV_Modulo${i}.bas"; TargetName="modPDV_Modulo${i}.bas" }
    $items += [pscustomobject]@{ Module="M$i"; Role='lesson'; RelativePath="data/mod${i}.js"; TargetName="mod${i}.js" }
    $items += [pscustomobject]@{ Module="M$i"; Role='apostila'; RelativePath="downloads/Apostila_Encontro${i}.docx"; TargetName="Apostila_Encontro${i}.docx" }
}

$verifiedCopies = @()
foreach ($item in $items) {
    $source = Join-Path $repoRoot ($item.RelativePath -replace '/', '\\')
    if (-not (Test-Path -LiteralPath $source -PathType Leaf)) {
        throw "Arquivo-fonte ausente: $source"
    }
    if (-not $expectedHashes.ContainsKey($item.RelativePath)) {
        throw "Arquivo não tem hash no baseline: $($item.RelativePath)"
    }

    $sourceHash = (Get-FileHash -LiteralPath $source -Algorithm SHA256).Hash.ToLowerInvariant()
    if ($sourceHash -ne $expectedHashes[$item.RelativePath]) {
        throw "Hash de origem divergiu do baseline: $($item.RelativePath). Pare e confira a versão do repositório."
    }

    $destinationDir = Join-Path (Join-Path $runRoot $item.Module) $item.Role
    New-Item -ItemType Directory -Path $destinationDir -Force | Out-Null
    $destination = Join-Path $destinationDir $item.TargetName
    Copy-Item -LiteralPath $source -Destination $destination
    $copyHash = (Get-FileHash -LiteralPath $destination -Algorithm SHA256).Hash.ToLowerInvariant()
    if ($copyHash -ne $sourceHash) {
        throw "Falha de integridade na cópia: $($item.RelativePath)"
    }

    $verifiedCopies += [pscustomobject]@{
        Module=$item.Module
        Role=$item.Role
        Source=$item.RelativePath
        StagedPath=$destination
        SHA256=$copyHash
    }
}

$instructions = @"
Staging criado: $runRoot
Os arquivos *_ORIGINAL.xlsx e *_REFERENCIA.xlsx continuam em formato .xlsx.
Abra a cópia de exercício no Microsoft Excel e use Salvar como > Pasta de trabalho habilitada para macro (*.xlsm).
Não apenas renomeie a extensão. Importe/cole módulos e eventos conforme $((Join-Path $phase0Root 'MONTAGEM_EXCEL.md')).
Este script não cria .xlsm, não abre o Excel e não executa nem compila macros.
"@
Set-Content -LiteralPath (Join-Path $runRoot 'LEIA-ME.txt') -Value $instructions -Encoding UTF8
$verifiedCopies | Export-Csv -LiteralPath (Join-Path $runRoot 'COPIAS_VERIFICADAS.csv') -NoTypeInformation -Encoding UTF8

Write-Host "Staging pronto; $($verifiedCopies.Count) cópias verificadas por SHA-256:" -ForegroundColor Green
Write-Host $runRoot
Write-Host 'Próximo passo: abrir cada cópia de exercício no Excel e salvar uma nova versão .xlsm; nenhum .xlsm foi criado por este script.'
