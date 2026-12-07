const { randomUUID } = require('node:crypto');
const { success } = require('./api');
const { password } = require('../data/seed');

async function registerCustomer(request) {
  const email = 'e2e-' + randomUUID() + '@example.test';
  // The local schema requires a unique phone value when more than one user registers.
  const phone = randomUUID().replace(/-/g, '').slice(0, 20);
  await success(request, 'auth-action', 'register', { name: 'FoodRush Test Customer', email, phone, password });
  return { email, phone };
}

module.exports = { registerCustomer };
