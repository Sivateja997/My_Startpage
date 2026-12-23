// Only additions explicitly queued from the Add site dialog can be published.
// Keep the credential out of storage, backups, URLs and repository content.
const githubSync = (() => {
    const endpoint = 'https://api.github.com/repos/Sivateja997/My_Startpage/contents/data.json';
    const key = 'My_Startpage:pendingAdditions';
    const form = document.getElementById('github-connect');
    const tokenInput = document.getElementById('github-token');
    const connect = document.getElementById('connect-button');
    const retry = document.getElementById('retry-button');
    const disconnect = document.getElementById('disconnect-button');
    const status = document.getElementById('sync-status');
    const summary = document.getElementById('sync-summary');
    const list = document.getElementById('pending-sites');
    let token = '';
    let busy = false;
    let pending = [];
    // Another start-page tab can queue links too. Only publish additions
    // reviewed here on Connect/Retry or made here while connected.
    let approved = new Set();
    function readQueue() {
        try {
            const saved = JSON.parse(localStorage.getItem(key) || '[]');
            if (!Array.isArray(saved)) return;
            pending = saved.filter(entry =>
                ['mainShortcuts', 'sbShortcuts'].includes(entry?.list) && typeof entry.url === 'string'
            ).map(entry => pending.find(old => old.list === entry.list && old.url === entry.url
                && old.name === entry.name) || entry);
        } catch { /* A malformed queue must not break local shortcuts. */ }
    }
    readQueue();
    window.addEventListener('storage', event => {
        if (event.key !== key) return;
        readQueue();
        render();
    });

    function render() {
        form.hidden = !!token;
        connect.disabled = busy || tokenInput.disabled;
        disconnect.hidden = !token;
        disconnect.disabled = busy || tokenInput.disabled;
        retry.hidden = !token || busy || !pending.length;
        summary.textContent = busy ? 'Syncing…' : pending.length ? pending.length + ' pending' : token ? 'Connected' : 'Local only';
        connect.textContent = pending.length ? 'Connect & sync ' + pending.length : 'Connect';
        list.replaceChildren();
        for (const entry of pending) {
            const row = document.createElement('div');
            row.textContent = (entry.name || 'Sidebar') + ' · ' + entry.url;
            const cancel = document.createElement('button');
            cancel.textContent = 'Unqueue';
            cancel.disabled = busy;
            cancel.onclick = event => {
                event.stopPropagation();
                remove(entry.list, entry.url);
            };
            row.append(cancel);
            list.append(row);
        }
    }

    function saveQueue() {
        try {
            localStorage.setItem(key, JSON.stringify(pending));
        } catch {
            showToast('Sync queue could not be saved. Keep this page open to retry.');
        }
        render();
    }

    function remove(list, url) {
        const index = pending.findIndex(entry => entry.list === list && entry.url === url);
        if (index < 0) return false;
        approved.delete(pending[index]);
        pending.splice(index, 1);
        saveQueue();
        return true;
    }

    function add(list, site) {
        const entry = { list, name: site.name, url: site.url };
        pending.push(entry);
        if (token) approved.add(entry);
        saveQueue();
        if (token) sync();
        else showToast('Saved locally. Connect in Customize → GitHub sync to publish.');
    }

    async function request(body) {
        const response = await fetch(endpoint + (body ? '' : '?ref=main'), {
            method: body ? 'PUT' : 'GET',
            headers: {
                Accept: 'application/vnd.github+json',
                Authorization: 'Bearer ' + token,
                'Content-Type': 'application/json'
            },
            body: body ? JSON.stringify(body) : undefined,
            credentials: 'omit',
            cache: 'no-store',
            redirect: 'error',
            signal: AbortSignal.timeout(15000)
        });
        if (response.status === 409 && body) return null;
        if (!response.ok) {
            const reasons = {
                401: 'Token rejected. Reconnect with a valid token.',
                403: 'Check Contents write access, branch rules and GitHub rate limits.',
                404: 'Check repository access and data.json on main.',
                422: 'GitHub rejected the update. Check the file and branch rules.'
            };
            if (response.status === 401) token = '';
            throw new Error(reasons[response.status] || 'GitHub returned ' + response.status);
        }
        return response.json();
    }

    function encode(data) {
        const bytes = new TextEncoder().encode(JSON.stringify(data, null, 2) + '\n');
        let binary = '';
        for (const byte of bytes) binary += String.fromCharCode(byte);
        return btoa(binary);
    }

    async function publish(batch) {
        // Re-read after a conflicting commit and merge against the new SHA.
        for (let attempt = 0; attempt < 3; attempt++) {
            const file = await request();
            if (!file.sha || file.encoding !== 'base64' || !file.content) {
                throw new Error('Cannot read data.json. Check its size and format.');
            }
            const bytes = Uint8Array.from(atob(file.content), char => char.charCodeAt(0));
            const data = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
            let changed = false;
            for (const entry of batch) {
                if (!pending.includes(entry)) continue;
                const sites = data[entry.list];
                const url = siteURL(entry.url);
                if (!Array.isArray(sites) || !url) throw new Error('Invalid shortcut data. Check data.json and queued URLs.');
                if (sites.some(site => siteURL(site?.url)?.href === url.href)) continue;
                sites.push(entry.list === 'mainShortcuts'
                    ? { name: entry.name, url: entry.url, customImg: '' }
                    : { url: entry.url });
                changed = true;
            }
            if (!changed) return;
            const result = await request({
                branch: 'main', sha: file.sha, message: 'Add start page shortcuts', content: encode(data)
            });
            if (result) return;
        }
        throw new Error('Concurrent updates to data.json. Retry sync.');
    }

    async function sync() {
        if (busy || !token) return;
        busy = true;
        status.textContent = 'Checking data.json…';
        render();
        try {
            const publishing = approved.size > 0;
            do {
                const batch = pending.filter(entry => approved.has(entry));
                await publish(batch);
                for (const entry of batch) approved.delete(entry);
                pending = pending.filter(entry => !batch.includes(entry));
                saveQueue();
            } while (pending.some(entry => approved.has(entry)));
            status.textContent = publishing ? 'Shortcuts synced to main.' : 'Connected for this page session.';
            showToast(publishing ? 'Saved to GitHub' : 'Connected to GitHub');
        } catch (error) {
            status.textContent = error instanceof TypeError ? 'Check your network and retry.' : error.message;
            showToast(pending.length ? 'Saved locally. Check Customize → GitHub sync.' : 'Could not connect to GitHub');
            if (!pending.length) token = '';
        } finally {
            busy = false;
            render();
        }
    }

    function syncReviewed() {
        approved = new Set(pending);
        sync();
    }

    form.onsubmit = event => {
        event.preventDefault();
        if (busy || tokenInput.disabled) return;
        token = tokenInput.value.trim();
        tokenInput.value = '';
        syncReviewed();
    };
    disconnect.onclick = () => {
        token = '';
        approved.clear();
        status.textContent = '';
        render();
    };
    retry.onclick = syncReviewed;
    window.addEventListener('pagehide', () => {
        token = '';
        approved.clear();
        status.textContent = '';
        tokenInput.value = '';
        render();
    });
    if (!window.isSecureContext || !['http:', 'https:'].includes(location.protocol)) {
        tokenInput.disabled = true;
        tokenInput.placeholder = 'Use HTTPS or localhost to connect';
    }
    render();
    function queued(list, url) {
        return pending.some(entry => entry.list === list && entry.url === url);
    }
    return { add, remove, queued, get connected() { return !!token; } };
})();
