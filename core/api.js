const { expect } = require('@playwright/test');
const { roles, password } = require('../data/seed');

async function post(request, endpoint, action, fields = {}, multipart = false) {
  const response = await request.post('api/' + endpoint + '.php', {
    [multipart ? 'multipart' : 'form']: { ...(action ? { action } : {}), ...fields }
  });
  expect(response.ok(), endpoint).toBeTruthy();
  const body = await response.text();
  try { return JSON.parse(body); }
  catch { throw new Error(endpoint + '/' + action + ' returned non-JSON: ' + body.slice(0, 600)); }
}

async function success(...args) {
  const body = await post(...args);
  expect(body.success, JSON.stringify(body)).toBe(true);
  return body;
}

async function login(request, role) {
  return success(request, 'auth-action', 'login', { email: roles[role] ?? role, password });
}

module.exports = { post, success, login };
