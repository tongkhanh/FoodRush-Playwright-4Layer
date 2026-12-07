const seed = require('../resources/seed.json');
const roles = {
  customer: process.env.FOODRUSH_CUSTOMER_EMAIL || seed.roles.customer,
  merchant: process.env.FOODRUSH_MERCHANT_EMAIL || seed.roles.merchant,
  admin: process.env.FOODRUSH_ADMIN_EMAIL || seed.roles.admin
};
const password = process.env.FOODRUSH_SEED_PASSWORD || seed.localSeedPassword;
const png = { name: seed.png.name, mimeType: seed.png.mimeType, buffer: Buffer.from(seed.png.base64, 'base64') };
module.exports = { account: seed.account, pizza: seed.pizza, png, roles, password };
