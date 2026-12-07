const { spawnSync } = require('node:child_process');

// Reverse the normal lexical order while preserving the same isolated app and DB.
const files = [
  'tests/customer/profile.spec.js',
  'tests/customer/profile-ui.spec.js',
  'tests/customer/payment-methods.spec.js',
  'tests/customer/addresses.spec.js'
];
const result = spawnSync('powershell.exe', [
  '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', 'infra/run.ps1'
], {
  stdio: 'inherit',
  env: { ...process.env, FOODRUSH_FILE_SEQUENCE: JSON.stringify(files) }
});
if (result.error) console.error(result.error);
process.exitCode = result.status ?? 1;
