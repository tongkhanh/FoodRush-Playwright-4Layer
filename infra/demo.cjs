const { spawnSync } = require('node:child_process');

const args = process.argv.slice(2);
const full = args[0] === '--all';
const output = full ? 'reports/demo-full' : 'reports/demo';
const sequence = [
  { name: '01-login', filters: ['tests/auth/login.spec.js'] },
  { name: '02-account', filters: [
    'tests/auth/account-ui.spec.js', 'tests/auth/onboarding', 'tests/auth/permissions.spec.js',
    'tests/auth/registration.spec.js'
  ] },
  { name: '03-catalog', filters: ['tests/catalog'] },
  { name: '04-customer', filters: ['tests/customer'] },
  { name: '05-merchant', filters: ['tests/merchant'] },
  { name: '06-admin', filters: ['tests/admin'] }
];
const filters = full ? args.slice(1) : args.length ? args : ['tests/demo/customer-journey.spec.js'];
if (full) console.log('Full FoodRush demo: 73 regression cases across 6 ordered stages.');
const result = spawnSync('powershell.exe', [
  '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', 'infra/run.ps1',
  ...filters, '--output', output + '/results'
], {
  stdio: 'inherit',
  env: {
    ...process.env,
    FOODRUSH_DEMO: '1',
    ...(full ? { FOODRUSH_FILE_SEQUENCE: JSON.stringify(sequence), FOODRUSH_SEQUENCE_OUTPUT: output } : {}),
    FOODRUSH_BROWSER: 'chromium',
    FOODRUSH_BROWSER_CHANNEL: 'msedge',
    FOODRUSH_REPORT_MODE: 'html',
    PLAYWRIGHT_HTML_OUTPUT_DIR: output + '/html',
    PLAYWRIGHT_JUNIT_OUTPUT_FILE: output + '/junit.xml'
  }
});
if (result.error) console.error(result.error);
process.exitCode = result.status ?? 1;
