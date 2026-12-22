# Gerador do site SOFRETE (estatico). Uso:  powershell -ExecutionPolicy Bypass -File build.ps1
# Le src/pages + src/partials + src/config e escreve a pasta dist/ (conteudo que vai para o public_html).
# Este arquivo e propositalmente ASCII; acentos vem dos arquivos UTF-8 de src/.
param([switch]$Serve, [int]$Port = 4321, [string]$Base = "")   # -Base "/SoFrete" para GitHub Pages (subcaminho)
$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$src = Join-Path $root 'src'
$dist = Join-Path $root 'dist'
$utf8 = New-Object System.Text.UTF8Encoding($false)
function Read-Utf8($p) { [IO.File]::ReadAllText($p, $utf8) }
function Write-Utf8($p, $t) { $d = Split-Path $p -Parent; if (-not (Test-Path $d)) { New-Item -ItemType Directory -Force $d | Out-Null }; [IO.File]::WriteAllText($p, $t, $utf8) }

function Flatten($obj, $prefix, $into) {
  foreach ($prop in $obj.PSObject.Properties) {
    $key = if ($prefix) { "$prefix.$($prop.Name)" } else { $prop.Name }
    if ($prop.Value -is [System.Management.Automation.PSCustomObject]) { Flatten $prop.Value $key $into }
    else { $into[$key] = $prop.Value }
  }
}

# ---------- configuracao ----------
$flags = @{}; Flatten (Read-Utf8 (Join-Path $src 'config/secoes.json') | ConvertFrom-Json) '' $flags
$vars = @{}; Flatten (Read-Utf8 (Join-Path $src 'config/conteudo.json') | ConvertFrom-Json) '' $vars
$warn = New-Object System.Collections.ArrayList

$O = [string][char]0x00D3
$vars['M'] = '<span class="marca" role="img" aria-label="S' + $O + 'FRETE"><span aria-hidden="true"><b>S</b>' + $O + '<b>F</b>RETE</span></span>'
$vars['NOME'] = 'S' + $O + 'FRETE'
$Base = $Base.TrimEnd('/'); $vars['base'] = $Base
$vars['ver'] = (Get-Date).ToString('yyyyMMddHHmmss')   # versao nos arquivos: evita cache velho no navegador

# ---------- limpar e copiar public/ ----------
# Videos grandes (.mp4/.webm) nao sao apagados nem recopiados se nao mudaram (o servidor/navegador pode estar usando).
New-Item -ItemType Directory -Force $dist | Out-Null
$video = @('.mp4', '.webm')
foreach ($try in 1..5) {   # tenta de novo: antivirus/indexador as vezes seguram o arquivo por instantes
  try { Get-ChildItem $dist -Recurse -File -Force | Where-Object { $video -notcontains $_.Extension } | Remove-Item -Force -ErrorAction Stop; break }
  catch { if ($try -eq 5) { throw }; Start-Sleep -Milliseconds 700 }
}
$pub = Join-Path $root 'public'
Get-ChildItem $pub -Recurse -File -Force | ForEach-Object {
  $rel = $_.FullName.Substring($pub.Length).TrimStart('\')
  $to = Join-Path $dist $rel
  New-Item -ItemType Directory -Force (Split-Path $to -Parent) | Out-Null
  if (($video -contains $_.Extension) -and (Test-Path $to) -and ((Get-Item $to).Length -eq $_.Length)) { return }
  Copy-Item $_.FullName $to -Force
}
# remove do dist videos que sairam de public/
Get-ChildItem $dist -Recurse -File -Force | Where-Object { $video -contains $_.Extension } | ForEach-Object {
  if (-not (Test-Path (Join-Path $pub $_.FullName.Substring($dist.Length).TrimStart('\')))) { Remove-Item $_.FullName -Force -ErrorAction SilentlyContinue }
}

# ---------- filme: so entra se o arquivo existir ----------
$filme = Read-Utf8 (Join-Path $root 'public/filme/filme.json') | ConvertFrom-Json
$flags['filme.secao'] = $false
if ($filme.tipo -eq 'youtube' -and $filme.id) { $flags['filme.secao'] = $true }
elseif ($filme.tipo -eq 'arquivo' -and (Test-Path (Join-Path $root ('public' + $filme.arquivo)))) { $flags['filme.secao'] = $true }
else { [void]$warn.Add("Filme ausente ($($filme.arquivo)): secao do filme NAO entra no site. Coloque o arquivo em public/filme/ e gere de novo.") }
$flags['og.imagem'] = Test-Path (Join-Path $root 'public/marca/og-sofrete.png')
if (-not $flags['og.imagem']) { [void]$warn.Add('public/marca/og-sofrete.png ausente: sem imagem de compartilhamento (Open Graph).') }

# ---------- motor de templates ----------
function Render($t) {
  for ($i = 0; $i -lt 10 -and $t -match '\{\{inc:([\w-]+)\}\}'; $i++) {
    $t = [regex]::Replace($t, '\{\{inc:([\w-]+)\}\}', { param($m) Read-Utf8 (Join-Path $src "partials/$($m.Groups[1].Value).html") })
  }
  # blocos condicionais (aceita aninhamento simples repetindo ate estabilizar)
  for ($i = 0; $i -lt 5; $i++) {
    $t = [regex]::Replace($t, '(?s)<!--if:([\w.]+)-->(.*?)<!--/if:\1-->', { param($m)
      $k = $m.Groups[1].Value
      if (-not $flags.ContainsKey($k)) { throw "Chave desconhecida em secoes.json: $k" }
      if ($flags[$k] -eq $true) { $m.Groups[2].Value } else { '' } })
  }
  $t = [regex]::Replace($t, '\{\{([\w.]+)\}\}', { param($m)
    $k = $m.Groups[1].Value
    if (-not $vars.ContainsKey($k)) { throw "Variavel desconhecida: {{$k}}" }
    [string]$vars[$k] })
  $t
}

function Strip-Tags($s) { ([regex]::Replace($s, '<[^>]+>', '') -replace '\s+', ' ').Trim() }
function Json-Esc($s) { $s.Replace('\', '\\').Replace('"', '\"') }

$layout = Read-Utf8 (Join-Path $src 'layout.html')
$siteUrl = $vars['site.url']
$pages = Get-ChildItem (Join-Path $src 'pages') -Filter *.html
$sitemap = @()

foreach ($pg in $pages) {
  $raw = Read-Utf8 $pg.FullName
  $meta = @{}
  foreach ($m in [regex]::Matches($raw, '^<!--(title|desc):(.*?)-->\r?\n', 'Multiline')) { $meta[$m.Groups[1].Value] = $m.Groups[2].Value.Trim() }
  $body = [regex]::Replace($raw, '^(<!--(title|desc):.*?-->\r?\n)+', '')
  $name = $pg.BaseName
  $path = if ($name -eq 'index') { '/' } elseif ($name -eq '404') { '/404.html' } else { "/$name/" }
  $out = if ($name -eq 'index') { 'index.html' } elseif ($name -eq '404') { '404.html' } else { "$name/index.html" }

  $content = Render $body
  $faq = ''
  $items = [regex]::Matches($content, '(?s)<summary>(.*?)</summary>\s*<div class="faq-r"><p>(.*?)</p>')
  if ($items.Count -gt 0) {
    $ents = foreach ($it in $items) { '{"@type":"Question","name":"' + (Json-Esc (Strip-Tags $it.Groups[1].Value)) + '","acceptedAnswer":{"@type":"Answer","text":"' + (Json-Esc (Strip-Tags $it.Groups[2].Value)) + '"}}' }
    $faq = '<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[' + ($ents -join ',') + ']}</script>'
  }
  $isHome = ($name -eq 'index')
  $local = @{
    'page.title' = $meta['title']; 'page.desc' = $meta['desc']; 'page.canonical' = ($siteUrl + $(if ($name -eq '404') { '/' } else { $path }))
    'page.robots' = $(if ($name -eq '404') { 'noindex' } else { 'index,follow' })
    'page.body' = $content; 'page.faqld' = $faq; 'page.org' = $(if ($isHome) { '1' } else { '' })
  }
  $html = $layout
  $html = Render $html
  foreach ($k in $local.Keys) { $html = $html.Replace("[[$k]]", [string]$local[$k]) }
  if ($html -match '\[\[page\.') { throw "Marcador nao resolvido em $name" }
  if ($Base) { $html = [regex]::Replace($html, '(href|src|action)="/(?!/)', '$1="' + $Base + '/') }
  Write-Utf8 (Join-Path $dist $out) $html
  if ($name -ne '404') { $sitemap += $siteUrl + $path }
}

if ($Base) { $cssf = Join-Path $dist "css/site.css"; Write-Utf8 $cssf ((Read-Utf8 $cssf).Replace("url(/", "url(" + $Base + "/")) }
Write-Utf8 (Join-Path $dist 'sitemap.xml') ('<?xml version="1.0" encoding="UTF-8"?>' + "`n" + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + "`n" + (($sitemap | ForEach-Object { "  <url><loc>$_</loc></url>" }) -join "`n") + "`n</urlset>`n")
Write-Utf8 (Join-Path $dist 'robots.txt') "User-agent: *`nAllow: /`nSitemap: $siteUrl/sitemap.xml`n"

# ---------- conferencias do PRD (secao 14) ----------
$errors = New-Object System.Collections.ArrayList
$htmls = Get-ChildItem $dist -Recurse -Include *.html, *.json, *.xml, *.svg, *.js, *.css
foreach ($f in $htmls) {
  $c = Read-Utf8 $f.FullName
  $rel = $f.FullName.Substring($dist.Length)
  if ($f.Extension -in '.html', '.json', '.xml') {
    $probe = [regex]::Replace($c, '(?s)<script type="application/ld\+json">.*?</script>', '')
    foreach ($p in @('@', 'wa.me', 'tel:', 'mailto:', '(11)')) {
      if ($probe.Contains($p)) { [void]$errors.Add("D4: contato publicado ('$p') em $rel") }
    }
  }
  if ($f.Extension -eq '.html') {
    $txt = [regex]::Replace($c, '(?s)<(script|style)[^>]*>.*?</\1>', '')
    $txt = [regex]::Replace($txt, '<[^>]+>', ' ')
    if ($txt -cmatch 'Sofrete(?! Internet)' -or $txt -cmatch 'SoFrete' -or $txt -cmatch ('S' + $O + ' FRETE') -or $txt -cmatch 'SOFRETE') { [void]$errors.Add("Grafia do nome fora do padrao em $rel") }
    if ($c -match '(?i)concorrente|garantimos o pagamento|todas pagam') { [void]$errors.Add("Regra de texto violada em $rel") }
  }
}
foreach ($w in $warn) { Write-Host "AVISO: $w" -ForegroundColor Yellow }
if ($errors.Count -gt 0) { foreach ($e in $errors) { Write-Host "ERRO: $e" -ForegroundColor Red }; exit 1 }
Write-Host "OK: $($pages.Count) paginas geradas em dist/ (conferencias D4 e grafia do nome passaram)." -ForegroundColor Green

# ---------- servidor local simples (um runspace por pedido; suporta Range para video) ----------
if ($Serve) {
  $mime = @{ '.html' = 'text/html; charset=utf-8'; '.css' = 'text/css'; '.js' = 'text/javascript'; '.json' = 'application/json'; '.svg' = 'image/svg+xml'; '.woff2' = 'font/woff2'; '.png' = 'image/png'; '.jpg' = 'image/jpeg'; '.webp' = 'image/webp'; '.mp4' = 'video/mp4'; '.vtt' = 'text/vtt'; '.xml' = 'application/xml'; '.txt' = 'text/plain' }
  $handler = {
    param($ctx, $dist, $mime, $base)
    $fs = $null
    try {
      $u = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath)
      if ($base -and $u.StartsWith($base)) { $u = $u.Substring($base.Length) }
      $fp = Join-Path $dist ($u.TrimStart('/') -replace '/', '\')
      if ((Test-Path $fp -PathType Container)) { $fp = Join-Path $fp 'index.html' }
      if (-not (Test-Path $fp -PathType Leaf)) { $ctx.Response.StatusCode = 404; $fp = Join-Path $dist '404.html' }
      $ext = [IO.Path]::GetExtension($fp)
      $ctx.Response.ContentType = $(if ($mime[$ext]) { $mime[$ext] } else { 'application/octet-stream' })
      $ctx.Response.AddHeader('Accept-Ranges', 'bytes')
      $fs = [IO.File]::Open($fp, 'Open', 'Read', 'ReadWrite'); $len = $fs.Length; $ini = 0; $fim = $len - 1
      $rg = $ctx.Request.Headers['Range']
      if ($rg -match 'bytes=(\d*)-(\d*)') {
        if ($Matches[1] -ne '') { $ini = [long]$Matches[1] }
        if ($Matches[2] -ne '') { $fim = [Math]::Min([long]$Matches[2], $len - 1) }
        if ($Matches[1] -eq '' -and $Matches[2] -ne '') { $ini = [Math]::Max(0, $len - [long]$Matches[2]); $fim = $len - 1 }
        $ctx.Response.StatusCode = 206
        $ctx.Response.AddHeader('Content-Range', "bytes $ini-$fim/$len")
      }
      $n = $fim - $ini + 1; $ctx.Response.ContentLength64 = $n
      [void]$fs.Seek($ini, 'Begin'); $buf = New-Object byte[] 65536
      while ($n -gt 0) { $r = $fs.Read($buf, 0, [int][Math]::Min($buf.Length, $n)); if ($r -le 0) { break }; $ctx.Response.OutputStream.Write($buf, 0, $r); $n -= $r }
    } catch { } finally { if ($fs) { $fs.Dispose() }; try { $ctx.Response.Close() } catch { } }
  }
  $pool = [runspacefactory]::CreateRunspacePool(1, 16); $pool.Open()
  $l = New-Object System.Net.HttpListener
  $l.Prefixes.Add("http://localhost:$Port/"); $l.Start()
  Write-Host "Site em http://localhost:$Port/  (Ctrl+C para parar)"
  while ($l.IsListening) {
    $ctx = $l.GetContext()
    $ps = [powershell]::Create(); $ps.RunspacePool = $pool
    [void]$ps.AddScript($handler).AddArgument($ctx).AddArgument($dist).AddArgument($mime).AddArgument($Base)
    [void]$ps.BeginInvoke()
  }
}
