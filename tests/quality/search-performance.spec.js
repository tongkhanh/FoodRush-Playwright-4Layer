const { performance } = require('node:perf_hooks');
const { test, expect } = require('../../fixtures/test');
const budget = require('../../resources/performance.json');

test('Search API đáp ứng ngân sách hiệu năng cục bộ', async ({ request }, info) => {
  test.skip(process.env.FOODRUSH_PERF !== '1', 'Run npm.cmd run test:performance');
  const warmup = await request.get('api/search-action.php');
  expect(warmup.ok()).toBe(true);
  const times = [];
  let errors = 0;
  for (let i = 0; i < budget.samples; i += budget.concurrency) {
    await Promise.all(Array.from({ length: Math.min(budget.concurrency, budget.samples - i) }, async () => {
      const start = performance.now();
      try {
        const response = await request.get('api/search-action.php', { params: { search: 'Pizza' } });
        if (!response.ok() || !(await response.json()).success) errors++;
      } catch { errors++; }
      times.push(performance.now() - start);
    }));
  }
  times.sort((a, b) => a - b);
  const p95 = Math.round(times[Math.ceil(times.length * 0.95) - 1]);
  await info.attach('local-performance', { body: JSON.stringify({ ...budget, actualP95Ms: p95, errors }), contentType: 'application/json' });
  expect(errors).toBeLessThanOrEqual(budget.maxErrors);
  expect(p95).toBeLessThanOrEqual(budget.p95Ms);
});
