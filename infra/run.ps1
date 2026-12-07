param([Parameter(ValueFromRemainingArguments=$true)][string[]]$TestArgs)
$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath (Split-Path -Parent $PSScriptRoot)
$settings = (Get-Content -Raw resources/config.json | ConvertFrom-Json).local
$source = if ($env:FOODRUSH_SOURCE) { $env:FOODRUSH_SOURCE } else { $settings.source }
$xampp = if ($env:FOODRUSH_XAMPP) { $env:FOODRUSH_XAMPP } else { $settings.xampp }
$mysql = Join-Path $xampp 'mysql'
$php = Join-Path $xampp 'php/php.exe'
if (!(Test-Path 'node_modules/.bin/playwright.cmd')) { throw 'Run npm install first.' }
$tempRoot = [IO.Path]::GetFullPath([IO.Path]::GetTempPath())
$run = Join-Path $tempRoot ('foodrush-e2e-' + [Guid]::NewGuid().ToString('N'))
$app = Join-Path $run 'app'
$data = Join-Path $run 'mysql'
function Get-FreePort {
  $listener = [Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback, 0)
  $listener.Start()
  try { return $listener.LocalEndpoint.Port } finally { $listener.Stop() }
}
function Wait-Port($port, $process) {
  for ($attempt=0; $attempt -lt 100; $attempt++) {
    if ($process.HasExited) { throw "Service exited on port $port." }
    $client = [Net.Sockets.TcpClient]::new()
    try { $client.Connect('127.0.0.1', $port); return }
    catch { Start-Sleep -Milliseconds 150 }
    finally { $client.Dispose() }
  }
  throw "Service failed to start on port $port."
}
$dbPort = Get-FreePort
$webPort = Get-FreePort
while ($webPort -eq $dbPort) { $webPort = Get-FreePort }
$db = $web = $null
$exitCode = 1
try {
  New-Item -ItemType Directory -Path $app -Force | Out-Null
  foreach ($entry in @('index.php','auth.php','logout.php','install.php','onboarding.html','api','includes','customer','merchant','admin','assets')) {
    Copy-Item -LiteralPath (Join-Path $source $entry) -Destination $app -Recurse
  }
  foreach ($entry in @('includes/db-connect.php','install.php')) {
    $config = Join-Path $app $entry
    $contents = [IO.File]::ReadAllText($config).Replace("'localhost'", "'127.0.0.1'")
    [IO.File]::WriteAllText($config, $contents, [Text.UTF8Encoding]::new($false))
  }
  if ($env:FOODRUSH_DEMO -eq '1') {
    $uploads = Join-Path $source 'uploads'
    if (Test-Path -LiteralPath $uploads -PathType Container) {
      Copy-Item -LiteralPath $uploads -Destination $app -Recurse
    }
  }
  New-Item -ItemType Directory -Force -Path (Join-Path $app 'uploads'), (Join-Path $run 'sessions') | Out-Null
  # Serialize only the MariaDB installer on this Windows host.
  $bootstrap = [Threading.Mutex]::new($false, 'Local\FoodRushPlaywrightMariaDbBootstrap')
  $locked = $false
  try {
    try { $locked = $bootstrap.WaitOne([TimeSpan]::FromSeconds(90)) }
    catch [Threading.AbandonedMutexException] { $locked = $true }
    if (!$locked) { throw 'Timed out waiting for MariaDB bootstrap.' }
    & "$mysql/bin/mysql_install_db.exe" "--datadir=$data" "--port=$dbPort" | Tee-Object -FilePath (Join-Path $run 'bootstrap.log')
    if ($LASTEXITCODE) { throw 'Could not initialize temporary MariaDB.' }
  } finally {
    if ($locked) { $bootstrap.ReleaseMutex() }
    $bootstrap.Dispose()
  }
  $db = Start-Process "$mysql/bin/mysqld.exe" -ArgumentList @('--no-defaults', ('--basedir="{0}"' -f $mysql), ('--datadir="{0}"' -f $data), "--port=$dbPort", '--bind-address=127.0.0.1', '--console') -WindowStyle Hidden -PassThru -RedirectStandardError (Join-Path $run 'db.log')
  Wait-Port $dbPort $db
  $web = Start-Process $php -ArgumentList @('-c', ('"{0}"' -f (Join-Path $xampp 'php/php.ini')), '-d', "mysqli.default_port=$dbPort", '-d', ('session.save_path="{0}"' -f (Join-Path $run 'sessions')), '-S', "127.0.0.1:$webPort", '-t', ('"{0}"' -f $app)) -WindowStyle Hidden -PassThru -RedirectStandardError (Join-Path $run 'php.log')
  Wait-Port $webPort $web
  $env:FOODRUSH_TEST_URL = "http://127.0.0.1:$webPort/"
  $seed = Invoke-WebRequest -UseBasicParsing -Uri ($env:FOODRUSH_TEST_URL + 'install.php') -Method Post -Body @{ action = 'install' } -TimeoutSec 45
  if ($seed.Content -notmatch 'Installation Complete!') { throw 'FoodRush fixture installation failed.' }
  if ($env:FOODRUSH_FILE_SEQUENCE) {
    $exitCode = 0
    $sequenceRoot = if ($env:FOODRUSH_SEQUENCE_OUTPUT) { $env:FOODRUSH_SEQUENCE_OUTPUT } else { 'reports/isolation' }
    foreach ($stage in @((ConvertFrom-Json $env:FOODRUSH_FILE_SEQUENCE))) {
      if ($stage -is [string]) {
        $name = [IO.Path]::GetFileNameWithoutExtension($stage)
        $filters = @($stage)
      } else {
        $name = $stage.name
        $filters = @($stage.filters)
      }
      Write-Host "=== FoodRush: $name ==="
      $output = Join-Path $sequenceRoot $name
      $env:PLAYWRIGHT_HTML_OUTPUT_DIR = Join-Path $output 'html'
      $env:PLAYWRIGHT_JUNIT_OUTPUT_FILE = Join-Path $output 'junit.xml'
      & 'node_modules/.bin/playwright.cmd' test @filters --output (Join-Path $output 'results')
      if ($LASTEXITCODE) { $exitCode = $LASTEXITCODE }
    }
  } else {
    & 'node_modules/.bin/playwright.cmd' test @TestArgs
    $exitCode = $LASTEXITCODE
  }
} finally {
  foreach ($process in @($web,$db)) {
    if ($null -ne $process -and !$process.HasExited) {
      if ($process -eq $db) {
        & "$mysql/bin/mysqladmin.exe" --no-defaults --protocol=tcp --host=127.0.0.1 "--port=$dbPort" --user=root shutdown
      }
      if (!$process.HasExited) { Stop-Process -Id $process.Id -Force }
      $process.WaitForExit()
    }
  }
  if (Test-Path -LiteralPath $run) {
    $logDir = if ($env:FOODRUSH_SERVICE_LOG_DIR) { $env:FOODRUSH_SERVICE_LOG_DIR } else { 'test-results' }
    if ($exitCode -or $env:FOODRUSH_SERVICE_LOG_DIR) {
      New-Item -ItemType Directory -Force $logDir | Out-Null
      Get-ChildItem -LiteralPath $run -Filter '*.log' | Copy-Item -Destination $logDir
    }
    $resolved = (Resolve-Path -LiteralPath $run).Path
    if ([IO.Path]::GetDirectoryName($resolved) -eq $tempRoot.TrimEnd('\') -and [IO.Path]::GetFileName($resolved) -match '^foodrush-e2e-[0-9a-f]{32}$') {
      Remove-Item -LiteralPath $resolved -Recurse -Force
    }
  }
}
exit $exitCode


