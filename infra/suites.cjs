const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const suites = require('../resources/suites.json');

process.chdir(path.resolve(__dirname, '..'));

function run(command, args, env = process.env) {
  return new Promise(resolve => {
    const child = spawn(command, args, { env, stdio: 'inherit', windowsHide: true });
    child.once('error', error => { console.error(error); resolve(1); });
    child.once('close', code => resolve(code ?? 1));
  });
}

async function main() {
  const selection = process.argv[2];
  if (selection && !Object.hasOwn(suites, selection)) throw new Error('Unknown suite: ' + selection);
  const names = selection ? [selection] : Object.keys(suites);
  const root = path.resolve('reports', 'parallel');
  fs.mkdirSync(root, { recursive: true });
  const destination = fs.mkdtempSync(path.join(root, 'run-'));
  console.log('Run output: ' + destination);

  async function execute(name) {
    const directory = path.join(destination, name);
    fs.mkdirSync(directory);
    return run('powershell.exe', [
      '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', 'infra/run.ps1',
      ...suites[name], '--output', path.join(directory, 'results')
    ], {
      ...process.env,
      FOODRUSH_SERVICE_LOG_DIR: path.join(directory, 'services'),
      FOODRUSH_REPORT_MODE: 'blob',
      PLAYWRIGHT_BLOB_OUTPUT_FILE: path.join(directory, name + '.zip'),
      PLAYWRIGHT_JUNIT_OUTPUT_FILE: path.join(directory, 'junit.xml')
    });
  }

  const results = await Promise.all(names.map(execute));
  const blobDirectory = path.join(destination, 'blobs');
  fs.mkdirSync(blobDirectory);
  for (const name of names) {
    const blob = path.join(destination, name, name + '.zip');
    if (fs.existsSync(blob)) fs.copyFileSync(blob, path.join(blobDirectory, name + '.zip'));
  }
  const missing = names.filter(name => !fs.existsSync(path.join(blobDirectory, name + '.zip')));
  fs.writeFileSync(path.join(destination, 'summary.json'), JSON.stringify({
    suites: names.map((name, index) => ({ name, exitCode: results[index], reportAvailable: !missing.includes(name) })),
    missingReports: missing
  }, null, 2));
  if (missing.length) console.error('Incomplete run; missing Playwright reports: ' + missing.join(', '));
  const merge = fs.readdirSync(blobDirectory).length ? await run(process.execPath, [
    require.resolve('@playwright/test/cli'), 'merge-reports', '--reporter=html', blobDirectory
  ], { ...process.env, PLAYWRIGHT_HTML_OUTPUT_DIR: path.join(destination, 'html'), PLAYWRIGHT_HTML_OPEN: 'never' }) : 1;
  console.log('Suite results: ' + names.map((name, index) => name + '=' + results[index]).join(', '));
  process.exitCode = merge || missing.length || results.some(code => code !== 0) ? 1 : 0;
}
main().catch(error => { console.error(error); process.exitCode = 1; });
