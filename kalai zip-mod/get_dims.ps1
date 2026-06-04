[Reflection.Assembly]::LoadWithPartialName('System.Drawing') | Out-Null
Get-ChildItem 'pictures/comapny images founder' -Filter *.jpeg | ForEach-Object {
    $img = [System.Drawing.Image]::FromFile($_.FullName)
    [PSCustomObject]@{
        Name = $_.Name
        Width = $img.Width
        Height = $img.Height
        AspectRatio = ($img.Width / $img.Height)
    }
    $img.Dispose()
}
