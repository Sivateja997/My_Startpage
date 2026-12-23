import test from 'node:test';
import assert from 'node:assert/strict';
import { generateKeyPairSync, verify } from 'node:crypto';
import worker from '../worker/index.mjs';

const endpoint = 'https://startpage.example.workers.dev/';
const origin = 'https://sivateja997.github.io';
const app = generateKeyPairSync('rsa', {modulusLength: 2048});
const key = await crypto.subtle.generateKey({name: 'ECDSA', namedCurve: 'P-256'}, false, ['sign', 'verify']);
const device = Buffer.from(await crypto.subtle.exportKey('raw', key.publicKey)).toString('base64url');
const env = {
    DEVICE_KEYS: device,
    PRIVATE_KEY: app.privateKey.export({format: 'pem', type: 'pkcs1'}),
    APP_ID: '123'
};
const original = {prefs: {keep: true}, mainShortcuts: [], sbShortcuts: []};
const changes = {mainShortcuts: [{name: 'Café', url: 'https://example.org', customImg: 'data:image/webp;base64,AAAA'}], sbShortcuts: []};

async function send(fields, override = {}, from = origin) {
    const payload = JSON.stringify({endpoint, time: Date.now(), ...fields});
    const bytes = await crypto.subtle.sign({name: 'ECDSA', hash: 'SHA-256'}, key.privateKey, Buffer.from(payload));
    const body = JSON.stringify({device, payload, signature: Buffer.from(bytes).toString('base64url'), ...override});
    const request = new Request(endpoint, {method: 'POST', headers: {Origin: from}, body});
    return worker.fetch(request, env);
}

test('rejects foreign origins, unapproved browsers, bad signatures and stale requests before GitHub', async t => {
    const mock = t.mock.method(globalThis, 'fetch', () => { throw new Error('Unexpected request'); });
    assert.equal((await send({}, {}, 'https://elsewhere.example')).status, 403);
    assert.equal((await send({}, {device: 'other'})).status, 403);
    assert.equal((await send({}, {payload: '{}'})).status, 403);
    assert.equal((await send({time: 0})).status, 403);
    assert.equal((await send({sha: 'first', changes: {mainShortcuts: [{url: 'javascript:bad'}], sbShortcuts: []}})).status, 400);
    assert.equal(mock.mock.callCount(), 0);
});

test('scopes GitHub App writes to data.json and preserves preferences and concurrent changes', async t => {
    const repo = 'https://api.github.com/repos/Sivateja997/My_Startpage';
    let commits = 0;
    let saved = original;
    t.mock.method(globalThis, 'fetch', async (url, options) => {
        const auth = options.headers.Authorization;
        if (url === repo + '/installation') {
            const [header, claims, signature] = auth.slice(7).split('.');
            assert.ok(verify('RSA-SHA256', Buffer.from(header + '.' + claims), app.publicKey, Buffer.from(signature, 'base64url')));
            return Response.json({id: 42});
        }
        if (url === 'https://api.github.com/app/installations/42/access_tokens') {
            assert.deepEqual(JSON.parse(options.body), {repositories: ['My_Startpage'], permissions: {contents: 'write'}});
            return Response.json({token: 'installation-test'});
        }
        assert.equal(auth, 'Bearer installation-test');
        if (options.method === 'GET') {
            assert.equal(url, repo + '/contents/data.json?ref=main');
            return Response.json({sha: commits ? 'second' : 'first', encoding: 'base64',
                content: Buffer.from(JSON.stringify(saved)).toString('base64')});
        }
        assert.equal(url, repo + '/contents/data.json');
        assert.equal(options.method, 'PUT');
        const body = JSON.parse(options.body);
        assert.equal(body.sha, 'first');
        assert.equal(body.branch, 'main');
        saved = JSON.parse(Buffer.from(body.content, 'base64').toString());
        commits++;
        return Response.json({content: {sha: 'second'}});
    });
    assert.deepEqual(await (await send({})).json(), {sha: 'first', mainShortcuts: [], sbShortcuts: []});
    assert.deepEqual(await (await send({sha: 'first', changes})).json(), {sha: 'second'});
    assert.deepEqual(saved, {...original, ...changes});
    assert.equal((await send({sha: 'first', changes})).status, 200);
    assert.equal((await send({sha: 'first', changes: {mainShortcuts: [], sbShortcuts: []}})).status, 409);
    assert.equal(commits, 1);
});
