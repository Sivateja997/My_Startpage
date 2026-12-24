// Only send the credential to this repository's Contents API.
const githubSync = (() => {
    const endpoint = 'https://api.github.com/repos/Sivateja997/My_Startpage/contents/data.json';
    const storageKey = 'My_Startpage:tokenSync';
    const element = id => document.getElementById(id);
    const summary = element('sync-summary');
    const status = element('sync-status');
    const setup = element('token-setup');
    const input = element('github-token');
    const remember = element('remember-token');
    const reconnect = element('reconnect');
    const source = element('sync-source');
    const retry = element('retry-button');
    const disconnect = element('disconnect-button');
    const publish = element('publish-device');
    const download = element('use-remote');
    const refreshButton = element('refresh-shortcuts');
    const refreshStatus = element('refresh-status');
    const reset = element('reload-defaults');
    const frequency = element('refresh-frequency');
    const frequencyKey = 'My_Startpage:refreshFrequency';
    const baselineKey = 'My_Startpage:repositoryLists';
    const checkedKey = 'My_Startpage:lastChecked';
    const secure = window.isSecureContext && ['https:', 'http:'].includes(location.protocol);
    let token = '';
    let timer;
    let busy = false;
    let refreshing = false;

    function config() {
        return safeParse(localStorage.getItem(storageKey), null);
    }

    function render(message = '') {
        const state = config();
        setup.hidden = !!token;
        input.disabled = !secure || busy;
        remember.disabled = !secure || busy;
        reconnect.hidden = !state || !!state.conflict;
        source.hidden = !!state && !state.conflict;
        disconnect.hidden = !state;
        retry.hidden = !token || !message || !!state?.conflict;
        reset.hidden = !!state;
        refreshButton.disabled = reset.disabled = busy || refreshing;
        for (const button of [retry, reconnect, publish, download]) button.disabled = busy || !secure;
        disconnect.disabled = busy;
        summary.textContent = busy ? 'Syncing…' : state?.conflict ? 'Review changes' :
            state && !token ? 'Reconnect' : state?.pending ? 'Changes pending' :
            state ? (message ? 'Check sync' : 'Enabled') : 'This browser';
        status.textContent = !secure ? 'Use HTTPS or localhost to connect.' : message || (state?.conflict ?
            'GitHub changed too. Choose which list to keep. Export a backup first to keep both.' :
            state && !token ? 'Reconnect to resume automatic sync. Local changes are saved.' :
            state?.pending ? 'Saved here. Will retry automatically.' :
            state ? 'Shortcut changes sync automatically to GitHub.' : '');
    }

    // Never use the general storage helper's localStorage fallback for tokens.
    // A same-origin script can use this key, so remembering is opt-in.
    async function storeCredential(value) {
        let record;
        if (value) {
            const key = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
            const iv = crypto.getRandomValues(new Uint8Array(12));
            const ciphertext = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(value));
            record = { key, iv, ciphertext };
        }
        const db = await openDB();
        await new Promise((resolve, reject) => {
            const tx = db.transaction(DB_STORE, 'readwrite');
            const store = tx.objectStore(DB_STORE);
            if (record) store.put(record, storageKey);
            else store.delete(storageKey);
            tx.oncomplete = resolve;
            tx.onabort = () => reject(tx.error);
        });
    }

    async function restoreCredential() {
        const { key, iv, ciphertext } = await dbGet(storageKey);
        const bytes = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ciphertext);
        return new TextDecoder().decode(bytes);
    }

    async function forgetRejectedToken(state) {
        token = '';
        if (!state?.saved) return;
        state.saved = false;
        localStorage.setItem(storageKey, JSON.stringify(state));
        await storeCredential(null).catch(() => {});
    }

    async function request(body) {
        if (body && !token) throw new Error('Reconnect before publishing changes.');
        const headers = { Accept: 'application/vnd.github+json' };
        if (token) headers.Authorization = 'Bearer ' + token;
        if (body) headers['Content-Type'] = 'application/json';
        const result = await fetch(endpoint + (body ? '' : '?ref=main'), {
            method: body ? 'PUT' : 'GET',
            headers,
            body: body ? JSON.stringify(body) : undefined,
            cache: 'no-store', redirect: 'error', credentials: 'omit', signal: AbortSignal.timeout(token ? 20000 : 6000)
        });
        if (!result.ok) {
            if (!token) {
                const limited = [403, 429].includes(result.status);
                throw new Error(limited ? 'GitHub rate limit reached. Retry later.' : 'GitHub returned ' + result.status);
            }
            const messages = {
                401: 'Token rejected or expired. Enter a valid fine-grained token.',
                403: 'Check Contents → Read and write for My_Startpage, branch rules and GitHub rate limits.',
                404: 'Check token access to Sivateja997/My_Startpage and data.json on main.',
                422: 'GitHub rejected this update. Check the file and branch rules.',
                429: 'GitHub rate limit reached. Retry later.'
            };
            const error = new Error(messages[result.status] || 'GitHub returned ' + result.status);
            error.conflict = result.status === 409;
            error.auth = [401, 403, 404].includes(result.status);
            throw error;
        }
        return result.json();
    }

    function validateLists(data) {
        for (const list of [data.mainShortcuts, data.sbShortcuts]) {
            if (!Array.isArray(list) || list.some(site => !siteURL(site?.url))) {
                throw new Error('Invalid shortcut lists in data.json.');
            }
        }
        return data;
    }

    async function readRemote() {
        const file = await request();
        if (!file.sha || file.encoding !== 'base64' || !file.content) {
            throw new Error('Cannot read data.json. Check its format and size.');
        }
        const bytes = Uint8Array.from(atob(file.content), ch => ch.charCodeAt(0));
        const data = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
        return { sha: file.sha, data: validateLists(data) };
    }

    async function writeRemote(remote, expectedSha) {
        const { data, sha } = remote;
        // Retrying after a lost response should not commit the same lists twice.
        if (JSON.stringify(data.mainShortcuts) === JSON.stringify(mainShortcuts) &&
            JSON.stringify(data.sbShortcuts) === JSON.stringify(sbShortcuts)) return sha;
        if (sha !== expectedSha) {
            throw Object.assign(new Error('GitHub also changed.'), { conflict: true });
        }
        // Preserve other fields from GitHub. Browser settings never enter the commit.
        const updated = { ...data, mainShortcuts, sbShortcuts };
        const bytes = new TextEncoder().encode(JSON.stringify(updated, null, 2) + '\n');
        if (bytes.length > 950000) throw new Error('Reset some shortcut images to reduce the size of data.json.');
        let binary = '';
        for (const byte of bytes) binary += String.fromCharCode(byte);
        const result = await request({
            branch: 'main', sha, message: 'Update start page shortcuts', content: btoa(binary)
        });
        if (!result.content?.sha) throw new Error('GitHub did not confirm the update.');
        return result.content.sha;
    }

    function schedule(delay = 500) {
        clearTimeout(timer);
        if (token) timer = setTimeout(() => run(), delay);
    }

    function changed() {
        const state = config();
        if (!state) return;
        state.pending = crypto.randomUUID();
        localStorage.setItem(storageKey, JSON.stringify(state));
        render();
        if (!state.conflict) schedule();
    }

    function run(mode = 'auto') {
        if (busy || !secure) return;
        if (navigator.locks) return navigator.locks.request(storageKey, () => sync(mode));
        return sync(mode);
    }

    async function sync(mode) {
        const state = config();
        const choosing = mode === 'publish' || mode === 'download';
        const connecting = !token;
        if (mode === 'auto' && (!state || connecting || state.conflict)) return;
        if (connecting && !input.value.trim()) return render('Enter your fine-grained GitHub token.');
        if (choosing && !confirm(mode === 'publish'
            ? 'Replace GitHub shortcuts with ALL shortcuts in this browser? Names, full URLs and custom images become public in Git history.'
            : 'Replace shortcuts in this browser with GitHub’s list? Future edits, removals and images will be public.')) return;
        if (connecting) {
            token = input.value.trim();
            input.value = '';
        }
        busy = true;
        render();
        const revision = shortcutRevision;
        let errorMessage = '';
        try {
            const remote = await readRemote();
            if (revision !== shortcutRevision || JSON.stringify(state) !== JSON.stringify(config())) {
                if (connecting) token = '';
                if (choosing) errorMessage = 'Shortcuts changed during setup. Please choose again.';
                return;
            }
            let sha = remote.sha;
            if (mode === 'publish' || (!choosing && state.pending)) {
                sha = await writeRemote(remote, choosing ? remote.sha : state.sha);
            } else if (choosing || state.sha !== sha) {
                mainShortcuts = remote.data.mainShortcuts;
                sbShortcuts = remote.data.sbShortcuts;
                sortShortcutsAlphabetically();
                renderGrids();
                if (!await persistShortcuts(false)) throw new Error('Could not store shortcuts locally.');
            }
            let saved = state?.saved;
            if (connecting) {
                saved = false;
                if (remember.checked || state?.saved) {
                    try {
                        await storeCredential(remember.checked ? token : null);
                        saved = remember.checked;
                    } catch {
                        errorMessage = 'Browser storage unavailable. Connected for this page only.';
                    }
                }
            }
            const latest = config();
            if (state && !latest) { token = ''; return; }
            // Only acknowledge the revision sent. New edits during a PUT stay pending.
            const downloaded = mode === 'download' || (!choosing && !state.pending && state.sha !== remote.sha);
            const edited = shortcutRevision !== revision + Number(downloaded) || latest?.pending !== state?.pending;
            const pending = edited ? latest?.pending || crypto.randomUUID() : null;
            localStorage.setItem(storageKey, JSON.stringify({ sha, pending, saved }));
            if (!edited) await saveSnapshot(sha, { mainShortcuts, sbShortcuts });
            recordCheck('GitHub');
            if (choosing || connecting) showToast('Automatic GitHub sync enabled');
            const toast = document.querySelector('.toast[data-sync]');
            if (toast && !edited) toast.textContent = 'Saved to GitHub';
        } catch (err) {
            errorMessage = err instanceof TypeError ? 'Check your network connection.' : err.message;
            const latest = config();
            if (err.auth) await forgetRejectedToken(latest);
            else if (connecting) token = '';
            if (err.conflict && latest) {
                localStorage.setItem(storageKey, JSON.stringify({ ...latest, conflict: true }));
                errorMessage = '';
                showToast('GitHub also changed. Review both lists in Customize → GitHub sync.');
            } else if (latest?.pending) {
                const toast = document.querySelector('.toast[data-sync]');
                if (toast) toast.textContent = 'Saved here. Check Customize → GitHub sync.';
                schedule(60000);
            }
        } finally {
            busy = false;
            render(errorMessage);
            const latest = config();
            if (!errorMessage && latest?.pending && !latest.conflict) schedule();
        }
    }

    publish.onclick = () => run('publish');
    download.onclick = () => run('download');
    reconnect.onclick = () => run('reconnect');
    retry.onclick = () => run();
    disconnect.onclick = async () => {
        if (config()?.pending && !confirm('Disconnect? Unsent changes will stay in this browser.')) return;
        clearTimeout(timer);
        token = input.value = '';
        remember.checked = false;
        const saved = config()?.saved;
        localStorage.removeItem(storageKey);
        render();
        if (saved) {
            try { await storeCredential(null); }
            catch { render('Could not remove the saved token. Clear site data or revoke it in GitHub.'); }
        }
    };
    window.addEventListener('pagehide', () => {
        clearTimeout(timer);
        token = input.value = '';
        render();
    });
    window.addEventListener('pageshow', event => { if (event.persisted) start(); });

    function saveSnapshot(sha, { mainShortcuts, sbShortcuts }) {
        return dbSet(baselineKey, { sha, mainShortcuts, sbShortcuts });
    }

    function lastCheck() {
        return safeParse(localStorage.getItem(checkedKey), {});
    }

    function displayCheck() {
        const { source, time } = lastCheck();
        refreshStatus.textContent = time
            ? `${source} · Last checked ${new Date(time).toLocaleString(undefined, { dateStyle: 'short', timeStyle: 'short' })}`
            : 'No successful refresh yet.';
    }

    function recordCheck(source) {
        localStorage.setItem(checkedKey, JSON.stringify({ source, time: Date.now() }));
        displayCheck();
    }

    async function readForRefresh(state, allowHostedCopy) {
        try {
            return await readRemote();
        } catch (error) {
            if (error.auth && state && JSON.stringify(config()) === JSON.stringify(state)) {
                // An expired publishing token should not block public reads.
                await forgetRejectedToken(state);
                render(error.message);
                return readRemote();
            }
            // Pages can lag behind main. Never roll back an API snapshot.
            if (!allowHostedCopy) throw error;
            const res = await fetch('./data.json?refresh=' + Date.now(), {
                cache: 'no-store', signal: AbortSignal.timeout(6000)
            });
            if (!res.ok) throw error;
            return { sha: null, data: validateLists(await res.json()) };
        }
    }

    // A refresh can only read. Leave queued edits to the authenticated sync path.
    async function refresh({ firstVisit = false, replace = false, manual = false } = {}) {
        const state = config();
        if (busy || refreshing || (state && replace)) return;
        if (state?.pending || state?.conflict) {
            refreshStatus.textContent = 'Local changes are pending. Finish GitHub sync before refreshing.';
            return;
        }
        const revision = shortcutRevision;
        refreshing = true;
        refreshButton.disabled = reset.disabled = true;
        refreshStatus.textContent = 'Checking GitHub…';
        try {
            const previous = await dbGet(baselineKey);
            const { sha, data } = await readForRefresh(state, !previous?.sha && !state && !replace);
            if (shortcutRevision !== revision || JSON.stringify(config()) !== JSON.stringify(state)) {
                refreshStatus.textContent = 'Local changes kept. Refresh again when ready.';
                return;
            }
            if (replace || firstVisit || !sha || previous?.sha !== sha || (state && state.sha !== sha)) {
                await applyShortcutData(data, previous, replace || firstVisit || !!state, replace || firstVisit);
                if (state && JSON.stringify(config()) === JSON.stringify(state)) {
                    localStorage.setItem(storageKey, JSON.stringify({ ...state, sha }));
                }
                await saveSnapshot(sha, data);
            }
            recordCheck(sha ? 'GitHub' : 'Hosted copy');
            if (manual) showToast(sha ? 'Shortcuts refreshed from GitHub' : 'Using the hosted copy. GitHub is unavailable.');
        } catch (error) {
            const reason = error instanceof TypeError ? 'Check your network connection.' : error.message;
            refreshStatus.textContent = 'Refresh failed. Kept saved shortcuts. ' + reason;
        } finally {
            refreshing = false;
            refreshButton.disabled = reset.disabled = busy;
        }
    }

    function check(options) {
        if (navigator.locks) return navigator.locks.request(storageKey, () => refresh(options));
        return refresh(options);
    }

    function resume() {
        if (config()?.pending) schedule();
        else if (frequency.value === 'auto' && Date.now() - (lastCheck().time || 0) >= 60000) check();
    }

    frequency.onchange = () => localStorage.setItem(frequencyKey, frequency.value);
    refreshButton.onclick = () => check({ manual: true });
    reset.onclick = () => {
        if (confirm('Replace this browser’s shortcuts and preferences with the latest GitHub data.json?')) {
            check({ manual: true, replace: true });
        }
    };
    window.addEventListener('online', resume);
    window.addEventListener('storage', event => {
        if (event.key === checkedKey) displayCheck();
        if (event.key === frequencyKey) frequency.value = event.newValue || 'auto';
        if (event.key !== storageKey) return;
        const state = config();
        if (!state) token = '';
        render();
        if (state?.pending && !state.conflict) schedule(2000);
    });
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) resume();
    });
    setInterval(() => {
        if (!document.hidden) resume();
    }, 300000);

    async function start(firstVisit = false) {
        frequency.value = localStorage.getItem(frequencyKey) || 'auto';
        displayCheck();
        let message = '';
        if (secure && config()?.saved) {
            try { token = await restoreCredential(); }
            catch { message = 'Could not read the saved token. Reconnect to resume.'; }
        }
        render(message);
        if (config()?.pending) schedule(0);
        else if (firstVisit || frequency.value !== 'manual') check({ firstVisit });
    }

    return {
        get enabled() { return !!config(); },
        get connected() { return !!token; },
        changed, start
    };
})();
