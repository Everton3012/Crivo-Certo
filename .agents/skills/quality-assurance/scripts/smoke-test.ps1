param(
  [int]$Port = 3015,
  [string]$BrandName = "Crivo Certo"
)

$ErrorActionPreference = "Stop"
$base = "http://127.0.0.1:$Port"
$proc = Start-Process -FilePath "node" -ArgumentList "node_modules\next\dist\bin\next","start","-p","$Port","-H","127.0.0.1" -PassThru -WindowStyle Hidden
$failures = @()

try {
  $ready = $false
  for ($i = 0; $i -lt 30; $i++) {
    try {
      $r = Invoke-WebRequest -Uri "$base/api/health" -UseBasicParsing -TimeoutSec 2
      if ($r.StatusCode -eq 200) { $ready = $true; break }
    } catch {
      Start-Sleep -Milliseconds 500
    }
  }
  if (-not $ready) {
    throw "Server did not become ready on port $Port"
  }

  $routes200 = @(
    "/",
    "/rankings",
    "/categorias",
    "/departamentos",
    "/departamentos/tecnologia-e-eletronicos",
    "/departamentos/casa-e-cozinha",
    "/departamentos/games-e-entretenimento",
    "/departamentos/automotivo",
    "/departamentos/casa-decoracao-e-moveis",
    "/departamentos/ferramentas-e-construcao",
    "/departamentos/esporte-e-lazer",
    "/explorar",
    "/explorar?tipo=air-fryer",
    "/casa-e-cozinha",
    "/casa-e-cozinha/melhores-air-fryers",
    "/escritorio/melhores-cadeiras-ergonomicas-home-office",
    "/ferramentas/melhores-parafusadeiras-e-furadeiras",
    "/esporte-e-corrida/melhores-tenis-de-corrida",
    "/teclados/melhor-teclado-ate-200",
    "/mouses/melhor-mouse-para-fps",
    "/headsets/melhor-headset-custo-beneficio",
    "/guias/como-escolher-air-fryer",
    "/comparativos/air-fryer-digital-ou-analogica",
    "/comparar",
    "/comparar/air-fryers-cesto-mondial-electrolux-oster-philips",
    "/para",
    "/para/apartamento-pequeno-cozinha-e-limpeza",
    "/para/top-3-essenciais-para-rotina-diaria",
    "/orcamento",
    "/orcamento/air-fryers-entrada-intermediaria-e-oven",
    "/alternativas",
    "/alternativas/alternativas-samsung-galaxy-a55-5g",
    "/analises",
    "/analises/mondial-afn-50-bi-ficha-tecnica",
    "/selecoes",
    "/selecoes/volta-as-aulas-e-faculdade",
    "/selecoes/presentes-uteis-para-casa-e-tecnologia",
    "/buscar?q=air+fryer",
    "/sobre",
    "/contato",
    "/divulgacao-de-afiliados",
    "/politica-editorial",
    "/politica-de-privacidade",
    "/politica-de-cookies",
    "/termos-de-uso",
    "/sitemap.xml",
    "/robots.txt",
    "/ads.txt",
    "/manifest.webmanifest",
    "/icon",
    "/apple-icon",
    "/opengraph-image",
    "/api/health",
    "/admin"
  )

  foreach ($p in $routes200) {
    try {
      $resp = Invoke-WebRequest -Uri "$base$p" -UseBasicParsing -TimeoutSec 5
      Write-Host "OK $($resp.StatusCode) $p ($($resp.Headers['Content-Type']))"
      if ($resp.StatusCode -ne 200) {
        $failures += "Expected 200 got $($resp.StatusCode) on $p"
      }

      $text = if ($resp.Content -is [byte[]]) {
        [System.Text.Encoding]::UTF8.GetString($resp.Content)
      } else {
        [string]$resp.Content
      }

      if ($p -eq "/admin" -or $p -eq "/api/health") {
        $xr = $resp.Headers["X-Robots-Tag"]
        if ($xr -notmatch "noindex") {
          $failures += "Missing X-Robots-Tag noindex on $p"
        }
      }

      if ($p -eq "/" -or $p -eq "/sobre" -or $p -eq "/casa-e-cozinha/melhores-air-fryers") {
        if ($text -notmatch [regex]::Escape($BrandName)) {
          $failures += "Missing '$BrandName' on $p"
        }
        if ($text -match "Afiliados ML") {
          $failures += "Leaked legacy brand 'Afiliados ML' on $p"
        }
      }

      if ($p -eq "/casa-e-cozinha/melhores-air-fryers") {
        if ($text -notmatch 'rel="noopener noreferrer nofollow sponsored"') {
          $failures += "Missing sponsored rel attribute on $p"
        }
      }

      if ($p -eq "/sobre" -and $text -match "adsbygoogle") {
        $failures += "Unexpected adsbygoogle on institutional page /sobre"
      }

      if ($p -eq "/" -and -not $env:NEXT_PUBLIC_ADSENSE_PUBLISHER_ID -and $text -match "pagead2\.googlesyndication\.com") {
        $failures += "Unexpected AdSense script on / without NEXT_PUBLIC_ADSENSE_PUBLISHER_ID"
      }

      if ($p -eq "/ads.txt" -and -not $env:NEXT_PUBLIC_ADSENSE_PUBLISHER_ID -and $text -match "(?m)^google\.com,") {
        $failures += "Unexpected active google.com record in /ads.txt without publisher ID"
      }

      if ($p -eq "/manifest.webmanifest" -and $text -notmatch [regex]::Escape($BrandName)) {
        $failures += "Missing '$BrandName' in /manifest.webmanifest"
      }
    } catch {
      $failures += "Request failed for $p : $($_.Exception.Message)"
    }
  }

  $routes404 = @(
    "/casa-e-cozinha/melhores-smartwatches-custo-beneficio",
    "/departamentos/slug-inexistente-404",
    "/comparar/slug-inexistente-404",
    "/para/slug-inexistente-404",
    "/orcamento/slug-inexistente-404",
    "/alternativas/slug-inexistente-404",
    "/analises/slug-inexistente-404",
    "/selecoes/slug-inexistente-404",
    "/rota-invalida-404"
  )
  foreach ($p in $routes404) {
    try {
      $resp = Invoke-WebRequest -Uri "$base$p" -UseBasicParsing -TimeoutSec 5
      $failures += "Expected 404 got $($resp.StatusCode) on $p"
    } catch {
      $code = [int]$_.Exception.Response.StatusCode
      Write-Host "OK $code $p"
      if ($code -ne 404) {
        $failures += "Expected 404 got $code on $p"
      }
    }
  }

  try {
    $resp = Invoke-WebRequest -Uri "$base/api/cron/check-catalog" -UseBasicParsing -TimeoutSec 5
    $failures += "Expected 503/401 got $($resp.StatusCode) on /api/cron/check-catalog"
  } catch {
    $code = [int]$_.Exception.Response.StatusCode
    Write-Host "OK $code /api/cron/check-catalog (fail-closed)"
    if ($code -ne 503 -and $code -ne 401) {
      $failures += "Expected 503/401 got $code on /api/cron/check-catalog"
    }
  }

  Write-Host "FAILURES COUNT: $($failures.Count)"
  foreach ($f in $failures) {
    Write-Host "FAIL: $f"
  }
  if ($failures.Count -gt 0) {
    exit 1
  }
} finally {
  if ($proc -and -not $proc.HasExited) {
    Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
  }
}
