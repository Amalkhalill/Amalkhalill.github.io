// Needs a MongoDB: TEST_MONGODB_URI=mongodb://127.0.0.1:27017/portfolio_test npm test
// The database in that address is emptied, so its name must contain "test".
import assert from 'node:assert/strict';
import { after, before, beforeEach, test } from 'node:test';
import mongoose from 'mongoose';

process.env.MONGODB_URI = process.env.TEST_MONGODB_URI;
process.env.ADMIN_PASSWORD = 'test-password-1';
process.env.JWT_SECRET = 'x'.repeat(40);
process.env.ALLOWED_ORIGINS = 'https://site.test';
const { createApp } = await import('../src/app.js');
const { connect, disconnect, seedOnce } = await import('../src/db.js');
const { Message } = await import('../src/models/index.js');

let server;
let base;
let token;
const good = { name: 'Test Client', email: 'client@example.com', topic: 'Backend or API', body: 'I need an API for my shop.' };
const call = async (method, path, body, auth) => {
  const res = await fetch(base + path, {
    method,
    headers: { 'content-type': 'application/json', ...(auth && { authorization: `Bearer ${auth}` }) },
    body: body && JSON.stringify(body),
  });
  return { status: res.status, data: await res.json() };
};
const content = async () => (await call('GET', '/content')).data;

before(async () => {
  await connect();
  assert.match(mongoose.connection.name, /test/, 'use a test database');
  await mongoose.connection.dropDatabase();
  await disconnect();
  await connect();
  await seedOnce();
});
beforeEach(async () => { // a new app each time, so the rate limits start fresh
  server?.close();
  await Message.deleteMany();
  await new Promise((done) => { server = createApp().listen(0, done); });
  base = `http://127.0.0.1:${server.address().port}/api`;
  token = (await call('POST', '/admin/login', { password: 'test-password-1' })).data.token;
});
after(async () => { server.close(); await disconnect(); });

test('the site content comes in one request, in order', async () => {
  const { projects, skills, certificates } = await content();
  assert.deepEqual(projects.slice(0, 3).map((p) => p.slug), ['edulms', 'dealdrop', 'lab-chatbot']);
  assert.ok(skills.length > 10 && certificates.length === 3);
  assert.equal(projects[0]._id, undefined);
});

test('a message is saved, and the admin can read, update and delete it', async () => {
  assert.equal((await call('POST', '/messages', good)).status, 201);
  const [saved] = (await call('GET', '/admin/messages', null, token)).data;
  assert.equal(saved.email, good.email);
  assert.equal(saved.status, 'new');
  assert.ok(saved.createdAt);
  assert.equal((await call('PATCH', `/admin/messages/${saved.id}`, { status: 'done' }, token)).data.status, 'done');
  assert.equal((await call('DELETE', `/admin/messages/${saved.id}`, null, token)).status, 200);
  assert.equal((await call('DELETE', `/admin/messages/${saved.id}`, null, token)).status, 404);
});

test('bad input is refused with the field name', async () => {
  const res = await call('POST', '/messages', { ...good, email: 'nope', body: 'short' });
  assert.equal(res.status, 400);
  assert.deepEqual(Object.keys(res.data.fields).sort(), ['body', 'email']);
});

test('MongoDB operators in the input are refused', async () => {
  assert.equal((await call('POST', '/messages', { ...good, name: { $gt: '' } })).status, 400);
  assert.equal((await call('POST', '/admin/login', { password: { $ne: null } })).status, 401);
});

test('a bot that fills the hidden field is not saved', async () => {
  assert.equal((await call('POST', '/messages', { ...good, website: 'spam.test' })).status, 201);
  assert.equal(await Message.countDocuments(), 0);
});

test('the sixth message in an hour is refused', async () => {
  for (let i = 0; i < 5; i += 1) assert.equal((await call('POST', '/messages', good)).status, 201);
  assert.equal((await call('POST', '/messages', good)).status, 429);
});

test('admin routes need a login', async () => {
  for (const path of ['messages', 'projects', 'skills', 'certificates']) {
    assert.equal((await call('GET', `/admin/${path}`)).status, 401);
    assert.equal((await call('POST', `/admin/${path}`, {}, 'fake.token.here')).status, 401);
  }
  assert.equal((await call('POST', '/admin/login', { password: 'wrong' })).status, 401);
});

test('login attempts are limited', async () => {
  for (let i = 0; i < 8; i += 1) await call('POST', '/admin/login', { password: 'wrong' });
  assert.equal((await call('POST', '/admin/login', { password: 'test-password-1' })).status, 429);
});

test('the admin can add, change, hide and delete a project', async () => {
  const [first] = (await content()).projects;
  const { id, createdAt, ...fields } = first;
  const fresh = { ...fields, slug: 'new-one', title: 'New one', order: 9 };
  const made = await call('POST', '/admin/projects', fresh, token);
  assert.equal(made.status, 201);
  assert.equal((await call('POST', '/admin/projects', fresh, token)).status, 409);
  assert.equal((await call('PUT', `/admin/projects/${made.data.id}`, { ...fresh, title: 'Changed' }, token)).data.title, 'Changed');
  await call('PUT', `/admin/projects/${made.data.id}`, { ...fresh, visible: false }, token);
  assert.ok(!(await content()).projects.some((p) => p.slug === 'new-one'));
  assert.equal((await call('DELETE', `/admin/projects/${made.data.id}`, null, token)).status, 200);
});

test('unsafe links and unknown ids are refused', async () => {
  const { id, createdAt, ...fields } = (await content()).projects[0];
  assert.equal((await call('PUT', `/admin/projects/${id}`, { ...fields, live: 'javascript:alert(1)' }, token)).status, 400);
  assert.equal((await call('PUT', '/admin/projects/123', fields, token)).status, 404);
});

test('skills and certificates can be added, and deleted ones stay deleted after a restart', async () => {
  const skill = (await call('POST', '/admin/skills', { name: 'TypeScript', group: 'Frontend', order: 9 }, token)).data;
  assert.ok((await content()).skills.some((s) => s.name === 'TypeScript'));
  await call('DELETE', `/admin/skills/${skill.id}`, null, token);
  const [certificate] = (await content()).certificates;
  await call('DELETE', `/admin/certificates/${certificate.id}`, null, token);
  await seedOnce();
  const now = await content();
  assert.ok(!now.skills.some((s) => s.name === 'TypeScript'));
  assert.equal(now.certificates.length, 2);
});

test('only the portfolio site may call the API from a browser', async () => {
  const allowed = (origin) => fetch(`${base}/content`, { headers: { origin } }).then((r) => r.headers.get('access-control-allow-origin'));
  assert.equal(await allowed('https://site.test'), 'https://site.test');
  assert.equal(await allowed('https://other.test'), null);
});
