// Device enrollment is opt-in. The device signing key stays in IndexedDB.
// The Worker holds the GitHub App key and accepts signed shortcut requests.
const githubSync = (() => {
    const storageKey = 'My_Startpage:sync';
    const deviceKey = 'My_Startpage:device';
    const element = id => document.getElementById(id);
    const summary = element('sync-summary');
    const status = element('sync-status');
    const setup = element('device-setup');
    const source = element('sync-source');
    const endpoint = element('sync-endpoint');
    const retry = element('retry-button');
    const disconnect = element('disconnect-button');
    const publish = element('publish-device');
    const download = element('use-remote');
    const encode = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes)))
        .replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
    let identity;
    let timer;
    let busy = false;
    let lastCheck = 0;

    function config() {
        return safeParse(localStorage.getItem(storageKey), null);
    }

    function render(message = '') {
        const state = config();
        setup.hidden = !!state;
        source.hidden = !!state && !state.conflict;
        disconnect.hidden = !state;
        retry.hidden = !state || !message || !!state.conflict;
        element('reload-defaults').hidden = !!state;
        for (const button of [retry, disconnect, publish, download]) button.disabled = busy;
        summary.textContent = busy ? 'Syncing…' : state?.conflict ? 'Review changes' :
            state?.pending ? 'Changes pending' : state ? (message ? 'Check sync' : 'Enabled') : 'This browser';
        status.textContent = message || (state?.conflict ?
            'GitHub changed too. Choose which list to keep. Export a backup first to keep both.' :
            state?.pending ? 'Saved here. Will retry automatically.' :
            state ? 'Shortcut changes sync automatically to GitHub.' : '');
    }

    async function device() {
        if (identity) return identity;
        if (!window.isSecureContext || !window.indexedDB) throw new Error('Device setup needs HTTPS and browser storage.');
        const db = await openDB();
        let keys = await dbGet(deviceKey);
        if (!keys) {
            const generated = await crypto.subtle.generateKey(
                { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign', 'verify']);
            // In a race between tabs, keep the first device registered.
            await new Promise((resolve, reject) => {
                const tx = db.transaction(DB_STORE, 'readwrite');
                tx.objectStore(DB_STORE).add(generated, deviceKey);
                tx.oncomplete = resolve;
                tx.onabort = () => tx.error?.name === 'ConstraintError' ? resolve() : reject(tx.error);
            });
            keys = await dbGet(deviceKey);
        }
        const id = encode(await crypto.subtle.exportKey('raw', keys.publicKey));
        identity = { id, privateKey: keys.privateKey };
        return identity;
    }

    async function showDevice() {
        try {
            element('device-id').value = (await device()).id;
        } catch {
            render('Allow IndexedDB storage on the HTTPS site to register this browser.');
        }
    }

    async function request(url, change = {}) {
        const key = await device();
        const payload = JSON.stringify({ endpoint: url, time: Date.now(), ...change });
        const signature = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' },
            key.privateKey, new TextEncoder().encode(payload));
        const result = await fetch(url, {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ device: key.id, signature: encode(signature), payload }),
            redirect: 'error', credentials: 'omit', signal: AbortSignal.timeout(20000)
        });
        const data = await result.json();
        if (!result.ok || !data.sha) {
            const error = new Error(data.error || 'Sync failed. Check the Worker setup.');
            error.conflict = result.status === 409;
            throw error;
        }
        return data;
    }

    function schedule(delay = 500) {
        clearTimeout(timer);
        timer = setTimeout(() => run(), delay);
    }

    // A pending revision survives reloads. Only acknowledge the particular
    // revision sent, even if the user edits again while a write is in flight.
    function changed() {
        const state = config();
        if (!state) return;
        state.pending = crypto.randomUUID();
        localStorage.setItem(storageKey, JSON.stringify(state));
        render();
        if (!state.conflict) schedule();
    }

    // Serialize writes from multiple start-page tabs sharing this device.
    function run(mode = 'auto') {
        if (busy) return;
        if (navigator.locks) return navigator.locks.request(storageKey, () => sync(mode));
        return sync(mode);
    }

    async function sync(mode) {
        const state = config();
        const choosing = mode !== 'auto';
        if (!choosing && (!state || state.conflict)) return;
        const url = state?.url || endpoint.value.trim().toLowerCase().replace(/\/+$/, '') + '/';
        if (!/^https:\/\/[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev\/$/i.test(url)) {
            return render('Enter the HTTPS workers.dev address from your Cloudflare dashboard.');
        }
        if (choosing && !confirm(mode === 'publish'
            ? 'Replace GitHub shortcuts with ALL shortcuts in this browser? Names, full URLs and custom images become public in Git history.'
            : 'Replace shortcuts in this browser with GitHub’s list? Future edits, removals and images will be public.')) return;
        busy = true;
        render();
        const revision = shortcutRevision;
        let errorMessage = '';
        try {
            let remote;
            if (choosing || !state.pending) {
                remote = await request(url);
                if (revision !== shortcutRevision || JSON.stringify(state) !== JSON.stringify(config())) {
                    if (choosing) errorMessage = 'Shortcuts changed during setup. Please choose again.';
                    return;
                }
            }
            if (mode === 'publish' || (!choosing && state.pending)) {
                const changes = { mainShortcuts, sbShortcuts };
                remote = await request(url, { sha: remote?.sha || state.sha, changes });
                const latest = config();
                if (state && latest?.url !== state.url) return;
                const edited = revision !== shortcutRevision || latest?.pending !== state?.pending;
                localStorage.setItem(storageKey, JSON.stringify({
                    url, sha: remote.sha, pending: edited ? latest?.pending || crypto.randomUUID() : null
                }));
                if (!edited && !choosing) {
                    const toast = document.querySelector('.toast[data-sync]');
                    if (toast) toast.textContent = 'Saved to GitHub';
                }
            } else {
                if (!Array.isArray(remote.mainShortcuts) || !Array.isArray(remote.sbShortcuts)) {
                    throw new Error('The Worker did not return valid shortcut lists.');
                }
                if (choosing || state.sha !== remote.sha) {
                    mainShortcuts = remote.mainShortcuts;
                    sbShortcuts = remote.sbShortcuts;
                    sortShortcutsAlphabetically();
                    renderGrids();
                    if (!await persistShortcuts(false)) throw new Error('Could not store GitHub shortcuts locally.');
                    if (state && config()?.url !== state.url) return;
                    // A local edit can land during the IndexedDB transaction.
                    const pending = shortcutRevision !== revision + 1 ? crypto.randomUUID() : null;
                    localStorage.setItem(storageKey, JSON.stringify({ url, sha: remote.sha, pending }));
                }
            }
            lastCheck = Date.now();
            if (choosing) showToast('Automatic GitHub sync enabled');
        } catch (err) {
            errorMessage = err instanceof TypeError ? 'Check your network and Worker address.' : err.message;
            const latest = config();
            if (err.conflict && latest) {
                localStorage.setItem(storageKey, JSON.stringify({ ...latest, conflict: true }));
                errorMessage = '';
                showToast('GitHub also changed. Review both lists in Customize → GitHub sync.');
            } else if (latest?.pending) {
                const toast = document.querySelector('.toast[data-sync]');
                if (toast) toast.textContent = 'Saved here. GitHub sync will retry.';
                schedule(60000);
            }
        } finally {
            busy = false;
            render(errorMessage);
            const latest = config();
            if (!errorMessage && latest?.pending && !latest.conflict) schedule();
        }
    }

    element('github-settings').ontoggle = event => {
        if (event.target.open && !config()) showDevice();
    };
    element('copy-id').onclick = async () => {
        try {
            await navigator.clipboard.writeText((await device()).id);
            showToast('Public device ID copied');
        } catch { element('device-id').select(); }
    };
    publish.onclick = () => run('publish');
    download.onclick = () => run('download');
    retry.onclick = () => run();
    disconnect.onclick = () => {
        if (config()?.pending && !confirm('Stop syncing? Unsent changes will stay in this browser.')) return;
        clearTimeout(timer);
        localStorage.removeItem(storageKey);
        render();
        showDevice();
    };
    window.addEventListener('online', () => schedule());
    window.addEventListener('storage', event => {
        if (event.key !== storageKey) return;
        render();
        // Resume an edit even when the tab that made it was closed immediately.
        if (config()?.pending && !config().conflict) schedule(2000);
    });
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden && Date.now() - lastCheck > 60000) schedule();
    });
    setInterval(() => {
        if (!document.hidden && config()) schedule();
    }, 300000);

    // Called after local storage and IndexedDB have been restored.
    return {
        get enabled() { return !!config(); },
        changed,
        start() { render(); if (config()) schedule(0); }
    };
})();
