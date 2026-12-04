param([Parameter(Mandatory=$true)][string]$Cartella)
$ErrorActionPreference = 'Stop'
if (-not [type]::GetTypeFromProgID('Excel.Application')) { throw 'Microsoft Excel desktop non è installato.' }
$path = (Resolve-Path $Cartella).Path
$excel = New-Object -ComObject Excel.Application
$excel.DisplayAlerts = $false
$book = $null
function Verifica([bool]$condition, [string]$label) {
    if (-not $condition) { throw $label }
    Write-Output "PASS $label"
}
try {
    $book = $excel.Workbooks.Open($path, 0, $true)
    Write-Output ("Microsoft Excel " + $excel.Version + " build " + $excel.Build)
    Verifica ($book.Worksheets.Count -eq 31) '31 fogli'
    $dash = $book.Worksheets.Item('Dashboard')
    Verifica ($dash.ChartObjects().Count -eq 2) 'Due grafici nella Dashboard'
    $excel.CalculateFullRebuild()
    Verifica (($dash.Range('B6').Value2 -eq 75) -and ($dash.Range('B7').Value2 -eq 61) -and ($dash.Range('B8').Value2 -eq 14)) 'Base G1, 75 punti e 61 errori'
    $dash.Range('B2').Value2 = '1'
    $dash.Range('B3').Value2 = '3'
    $excel.CalculateFullRebuild()
    Verifica (($dash.Range('B6').Value2 -eq 4) -and ($dash.Range('B7').Value2 -eq 2) -and ($dash.Range('B8').Value2 -eq 2)) 'Set 1 e atleta 3, 4 punti e 2 errori'
    $tab = $book.Worksheets.Item('Tabellino')
    $total = 0
    for ($i=2; $i -le $tab.UsedRange.Rows.Count; $i++) {
        if ([string]$tab.Cells.Item($i,1).Value2 -eq '3') { $total = $tab.Cells.Item($i,4).Value2 }
    }
    Verifica ($total -eq 11) '11 azioni selezionate'
} finally {
    if ($book) { $book.Close($false) }
    $excel.Quit()
    [void][Runtime.InteropServices.Marshal]::FinalReleaseComObject($excel)
}
