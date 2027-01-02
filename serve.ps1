$root = $PSScriptRoot
$port = 8771
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()
Write-Host "Serving $root on http://localhost:$port/"

$mime = @{
  ".html" = "text/html; charset=utf-8"; ".css" = "text/css; charset=utf-8"
  ".js" = "application/javascript; charset=utf-8"; ".json" = "application/json; charset=utf-8"
  ".png" = "image/png"; ".jpg" = "image/jpeg"; ".webp" = "image/webp"; ".ico" = "image/x-icon"
}

while ($listener.IsListening) {
  $context = $listener.GetContext()
  $req = $context.Request
  $res = $context.Response
  $path = $req.Url.LocalPath
  if ($path -eq "/") { $path = "/index.html" }
  $filePath = Join-Path $root ($path.TrimStart("/"))

  # Chỉ dùng khi sửa hình: bake.html gửi ảnh đã dựng về thư mục img.
  if ($req.HttpMethod -eq "POST") {
    if ($path -match '^/bake/([a-z0-9-]+\.webp)$') {
      $ten = $Matches[1]
      $ms = New-Object System.IO.MemoryStream
      $req.InputStream.CopyTo($ms)
      New-Item -ItemType Directory -Force (Join-Path $root "img") | Out-Null
      [System.IO.File]::WriteAllBytes((Join-Path $root "img\$ten"), $ms.ToArray())
    } else { $res.StatusCode = 403 }
  } elseif (Test-Path $filePath -PathType Leaf) {
    $ext = [System.IO.Path]::GetExtension($filePath)
    $contentType = $mime[$ext]
    if (-not $contentType) { $contentType = "application/octet-stream" }
    $bytes = [System.IO.File]::ReadAllBytes($filePath)
    $res.ContentType = $contentType
    $res.ContentLength64 = $bytes.Length
    $res.OutputStream.Write($bytes, 0, $bytes.Length)
  } else {
    $res.StatusCode = 404
  }
  $res.Close()
}
