// This Worker has one destination. No GitHub credential or arbitrary GitHub
// response is ever returned to a browser.
import { sign } from 'node:crypto';
import { Buffer } from 'node:buffer';

const origin = 'https://sivateja997.github.io';
const repo = '/repos/Sivateja997/My_Startpage';
const file = repo + '/contents/data.json';
const limit = 950000;

function response(status, body) {
    return Response.json(body, {
        status,
        headers: {
            'Access-Control-Allow-Origin': origin,
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Cache-Control': 'no-store'
        }
    });
}

async function authenticate(request, keys) {
    const { device, signature, payload } = await request.json();
    if (!device || !keys.split(/[\s,]+/).includes(device)) return;
    const key = await crypto.subtle.importKey('raw', Buffer.from(device, 'base64url'),
        { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
    const valid = await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' },
        key, Buffer.from(signature, 'base64url'), new TextEncoder().encode(payload));
    if (!valid) return;
    const message = JSON.parse(payload);
    if (message.endpoint !== request.url || !Number.isFinite(message.time) ||
        Math.abs(Date.now() - message.time) > 120000) return;
    return message;
}

async function github(path, credential, method = 'GET', body) {
    return fetch('https://api.github.com' + path, {
        method,
        headers: {
            'User-Agent': 'My-Startpage-Sync',
            'Accept': 'application/vnd.github+json',
            'Authorization': 'Bearer ' + credential,
            'Content-Type': 'application/json'
        },
        redirect: 'manual',
        body: body && JSON.stringify(body)
    });
}

async function installationToken(env) {
    const now = Math.floor(Date.now() / 1000);
    const encode = value => Buffer.from(JSON.stringify(value)).toString('base64url');
    const header = encode({ alg: 'RS256', typ: 'JWT' });
    const claims = encode({ iat: now - 60, exp: now + 480, iss: env.APP_ID });
    const unsigned = header + '.' + claims;
    const signature = sign('RSA-SHA256', Buffer.from(unsigned), env.PRIVATE_KEY.replace(/\\n/g, '\n'));
    const jwt = unsigned + '.' + signature.toString('base64url');
    const installation = await github(repo + '/installation', jwt);
    if (!installation.ok) throw new Error('Installation unavailable');
    const { id } = await installation.json();
    const grant = await github('/app/installations/' + id + '/access_tokens', jwt, 'POST', {
        repositories: ['My_Startpage'], permissions: { contents: 'write' }
    });
    if (!grant.ok) throw new Error('Cannot get installation credentials');
    return (await grant.json()).token;
}

function validList(sites, main) {
    if (!Array.isArray(sites)) return false;
    const seen = new Set();
    return sites.every(site => {
        if (typeof site?.url !== 'string' || !URL.canParse(site.url)) return false;
        const url = new URL(site.url);
        if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password ||
            seen.has(url.href)) return false;
        seen.add(url.href);
        if (main && (typeof site.name !== 'string' || !site.name.trim())) return false;
        if (site.name !== undefined && typeof site.name !== 'string') return false;
        if (site.customImg !== undefined && (typeof site.customImg !== 'string' ||
            (site.customImg && !/^data:image\/(png|webp|jpeg);base64,[A-Za-z0-9+/]+=*$/.test(site.customImg)))) return false;
        return Object.keys(site).every(key => ['url', 'name', 'customImg'].includes(key));
    });
}

async function sync(message, env) {
    const { changes, sha } = message;
    if (changes && (!sha || !validList(changes.mainShortcuts, true) || !validList(changes.sbShortcuts, false))) {
        return response(400, { error: 'Invalid shortcut list.' });
    }
    const token = await installationToken(env);
    const current = await github(file + '?ref=main', token);
    if (!current.ok) throw new Error('Read failed');
    const snapshot = await current.json();
    if (!snapshot.sha || snapshot.encoding !== 'base64') throw new Error('File unavailable');
    const data = JSON.parse(Buffer.from(snapshot.content, 'base64').toString('utf8'));
    const lists = { mainShortcuts: data.mainShortcuts, sbShortcuts: data.sbShortcuts };
    if (!changes) return response(200, { sha: snapshot.sha, ...lists });

    // A retry after a lost response must not create a second commit.
    if (JSON.stringify(lists) === JSON.stringify(changes)) return response(200, { sha: snapshot.sha });
    const conflict = () => response(409, { error: 'The repository changed on another device.' });
    if (snapshot.sha !== sha) return conflict();
    data.mainShortcuts = changes.mainShortcuts;
    data.sbShortcuts = changes.sbShortcuts;
    const content = Buffer.from(JSON.stringify(data, null, 2) + '\n');
    if (content.length > limit) return response(413, { error: 'Shortcut images exceed the file limit.' });
    const result = await github(file, token, 'PUT', {
        branch: 'main', sha, message: 'Update start page shortcuts', content: content.toString('base64')
    });
    if (result.status === 409) return conflict();
    if (!result.ok) throw new Error('Write failed');
    return response(200, { sha: (await result.json()).content.sha });
}

export default {
    async fetch(request, env) {
        if (request.headers.get('Origin') !== origin) return new Response(null, { status: 403 });
        if (request.method === 'OPTIONS') return response(200, {});
        if (request.method !== 'POST') return response(405, {});
        if (Number(request.headers.get('content-length')) > 1100000) return response(413, {});
        const message = await authenticate(request, env.DEVICE_KEYS || '').catch(() => null);
        if (!message) return response(403, { error: 'Check the approved device ID and device clock.' });
        try {
            return await sync(message, env);
        } catch {
            return response(502, { error: 'Check GitHub App installation, keys and Contents access.' });
        }
    }
};
