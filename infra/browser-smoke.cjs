const { spawnSync } = require('node:child_process');
const mode = process.argv[2];
const args = ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', 'infra/run.ps1'];
const targets = mode === 'performance' ? ['tests/quality/search-performance.spec.js'] :
  ['tests/auth/login.spec.js', 'tests/catalog/restaurants.spec.js', 'tests/customer/checkout.spec.js'];
const browsers = mode === 'performance' ? ['chromium'] : ['firefox', 'webkit'];
let failed = false;
for (const browser of browsers) {
  const output = 'reports/quality/' + (mode === 'performance' ? mode : browser);
  const result = spawnSync('powershell.exe', [...args, ...targets, '--output', output + '/results'], {
    stdio: 'inherit',
    env: { ...process.env, FOODRUSH_BROWSER: browser, FOODRUSH_PERF: mode === 'performance' ? '1' : '0',
      PLAYWRIGHT_HTML_OUTPUT_DIR: output + '/html', PLAYWRIGHT_JUNIT_OUTPUT_FILE: output + '/junit.xml' }
  });
  failed ||= result.status !== 0;
}
process.exitCode = failed ? 1 : 0;
