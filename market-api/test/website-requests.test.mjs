import test from 'node:test';
import assert from 'node:assert/strict';
import { websiteRequestHandler } from '../website-requests.js';

const lead = { contact: '@example', project: 'Каталог', consent: true };
async function submit(handler, body) {
  const res = {
    code: 200, set() {}, status(code) { this.code = code; return this; },
    json(data) { return { code: this.code, ...data }; }
  };
  return handler({ body }, res);
}

test('invalid input never reaches the owner', async () => {
  const handler = websiteRequestHandler(() => assert.fail('Unexpected delivery'));
  for (const body of [null, { ...lead, contact: ' ' }, { ...lead, consent: false }, { ...lead, project: 'x'.repeat(1501) }]) {
    assert.equal((await submit(handler, body)).code, 400);
  }
});

test('one receipt for simultaneous enquiries and a retry', async () => {
  const messages = [];
  const handler = websiteRequestHandler(async text => { messages.push(text); return { message_id: 1 }; });
  const results = await Promise.all([submit(handler, lead), submit(handler, lead)]);
  assert.ok(results.every(result => result.ok));
  assert.ok((await submit(handler, lead)).ok);
  assert.equal(messages.length, 1);
  assert.match(messages[0], /разработку сайта для Артема Грязева/);
  assert.match(messages[0], /@example/);
  assert.match(messages[0], /Каталог/);
});

test('retry succeeds after missing receipt; project is optional', async () => {
  let calls = 0;
  const handler = websiteRequestHandler(async () => ++calls === 1 ? {} : { message_id: 2 });
  const body = { contact: '+7 (000) 000-00-00', consent: true };
  assert.equal((await submit(handler, body)).code, 503);
  assert.equal((await submit(handler, body)).ok, true);
});
