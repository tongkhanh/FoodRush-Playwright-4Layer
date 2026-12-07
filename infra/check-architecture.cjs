const fs = require('node:fs');
const violations = [];
for (const directory of ['tests', 'core', 'fixtures']) {
  for (const name of fs.readdirSync(directory, { recursive: true })) {
    if (!/\.(?:c?js)$/.test(name)) continue;
    const file = directory + '/' + name;
    const contents = fs.readFileSync(file, 'utf8');
    if (/\.(?:locator|getBy[A-Z]\w*|\$\$?|waitForSelector|waitForTimeout)\s*\(/.test(contents)) {
      violations.push(file);
    }
  }
}
if (violations.length) {
  console.error('Selectors or fixed browser waits outside Page Objects:', violations);
  process.exitCode = 1;
} else {
  console.log('Architecture check passed.');
}
