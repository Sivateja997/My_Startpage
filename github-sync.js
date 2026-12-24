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
    let refreshError = false;
    let uploadError = false;
    const lookKey = 'My_Startpage:lookMode';
    const lookMode = () => profileStorage.getItem(lookKey);
    const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

    function indicator() {
        const state = config();
        const warning = ['Check sync', 'Review changes'].includes(summary.textContent);
        const label = !navigator.onLine ? 'Offline' : uploadError ? 'Sync failed' : warning ? summary.textContent :
            busy ? 'Syncing' : state?.pending ? 'Pending' : refreshError ? 'Check failed' :
            refreshing ? 'Checking' : state ? token ? 'Synced' : 'Reconnect' : 'Local';
        const button = element('sync-indicator');
        button.title = 'GitHub · ' + label;
        button.dataset.warning = String(warning || refreshError || !!state?.pending || !navigator.onLine);
        element('sync-label').textContent = workProfile ? 'Work · ' + label : label;
    }

    element('sync-indicator').onclick = event => {
        if (element('side-panel').inert) toggleMenu(event);
        const section = element(refreshError && !config()?.pending ? 'metadata-settings' : 'github-settings');
        section.open = true;
        section.scrollIntoView({ block: 'nearest' });
    };
    window.addEventListener('offline', indicator);
    window.addEventListener('online', indicator);


    function config() {
        return safeParse(profileStorage.getItem(storageKey), null);
    }

    function render(message = '') {
        const state = config();
        uploadError = !!(state?.pending && message);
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
        indicator();
        const mode = lookMode();
        element('look-state').textContent = mode === 'share' ? 'Appearance and wallpaper changes publish to public GitHub history.' :
            mode === 'follow' ? 'Following GitHub appearance on this profile.' : 'Local to this profile. Sharing publishes future wallpaper and layout changes.';
        element('stop-look').hidden = !mode;
        element('push-look').hidden = mode === 'share';
        element('pull-look').hidden = mode === 'follow';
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
        profileStorage.setItem(storageKey, JSON.stringify(state));
        await storeCredential(null).catch(() => {});
    }

    async function request(body, { url = endpoint + (body ? '' : '?ref=main'), etag } = {}) {
        if (body && !token) throw new Error('Reconnect before publishing changes.');
        const headers = { Accept: 'application/vnd.github+json' };
        if (token) headers.Authorization = 'Bearer ' + token;
        if (body) headers['Content-Type'] = 'application/json';
        if (etag) headers['If-None-Match'] = etag;
        const result = await fetch(url, {
            method: body ? 'PUT' : 'GET',
            headers,
            body: body ? JSON.stringify(body) : undefined,
            cache: 'no-store', redirect: 'error', credentials: 'omit', signal: AbortSignal.timeout(token ? 20000 : 6000)
        });
        if (result.status === 304 && etag) return null;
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
        const payload = await result.json();
        return { payload, etag: result.headers.get('ETag') };
    }

    function validateLists(data) {
        for (const list of [data.mainShortcuts, data.sbShortcuts]) {
            if (!Array.isArray(list) || list.some(site => !siteURL(site?.url))) {
                throw new Error('Invalid shortcut lists in data.json.');
            }
        }
        return data;
    }

    function decodeFile(file) {
        if (!file.sha || file.encoding !== 'base64' || !file.content) {
            throw new Error('Cannot read data.json. Check its format and size.');
        }
        const bytes = Uint8Array.from(atob(file.content), ch => ch.charCodeAt(0));
        return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
    }

    async function history() {
        const url = endpoint.split('/contents/')[0] + '/commits?sha=main&path=data.json&per_page=20';
        return (await request(null, { url })).payload;
    }

    async function atVersion(sha) {
        if (!/^[a-f0-9]{40}$/.test(sha)) throw new Error('Invalid commit.');
        const { payload } = await request(null, { url: endpoint + '?ref=' + sha });
        const file = decodeFile(payload);
        if (workProfile && !file.work) throw new Error('This version has no Work profile.');
        return validateLists(profileData(file));
    }

    async function readRemote(previous) {
        const response = await request(null, { etag: previous?.etag });
        if (!response) return { sha: previous.sha, data: previous, etag: previous.etag };
        const { payload, etag } = response;
        const file = decodeFile(payload);
        return { sha: payload.sha, data: validateLists(profileData(file)), file, etag };
    }

    async function writeRemote(remote, state, force) {
        const { data, sha, file } = remote;
        const local = structuredClone(publicLists());
        let lists = local;
        if (!force && state.sha !== sha) {
            const base = await dbGet(baselineKey);
            if (!base || base.sha !== state.sha || (state.lookPending && !same(base.appearance, data.appearance))) {
                throw Object.assign(new Error('GitHub also changed.'), { conflict: true });
            }
            lists = mergePublished(base, local, data);
        }
        const next = { ...data, ...lists };
        if (state?.lookPending && lookMode() === 'share') next.appearance = await sharedLook();
        const mergedFrom = same(lists, local) ? null : local;
        if (same(data, next)) return { sha, data, mergedFrom };
        // Preserve unrelated fields and the other profile exactly as received.
        const updated = workProfile ? { ...file, work: next } : next;
        const bytes = new TextEncoder().encode(JSON.stringify(updated, null, 2) + '\n');
        if (bytes.length > 950000) throw new Error('Reset some shortcut images to reduce the size of data.json.');
        let binary = '';
        for (const byte of bytes) binary += String.fromCharCode(byte);
        const { payload: result } = await request({
            branch: 'main', sha, message: 'Update start page shortcuts', content: btoa(binary)
        });
        if (!result.content?.sha) throw new Error('GitHub did not confirm the update.');
        return { sha: result.content.sha, data: next, mergedFrom };
    }

    function schedule(delay = 500) {
        clearTimeout(timer);
        if (token) timer = setTimeout(() => run(), delay);
    }

    function lookChanged() {
        if (lookMode() === 'share') changed(true);
    }

    function changed(look = false) {
        const state = config();
        if (!state) return;
        if (look) state.lookPending = true;
        state.pending = crypto.randomUUID();
        profileStorage.setItem(storageKey, JSON.stringify(state));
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
            ? 'Replace GitHub shortcuts for this profile with its non-private shortcuts? Names, full URLs and custom images become public in Git history.'
            : 'Replace non-private shortcuts in this profile with GitHub’s list? Future edits, removals and images will be public.')) return;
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
            const writing = mode === 'publish' || (!choosing && state.pending);
            const result = writing ? await writeRemote(remote, state, choosing) : remote;
            const { sha, data } = result;
            const unchanged = shortcutRevision === revision && same(config(), state);
            const downloaded = !!result.mergedFrom || (!writing && unchanged && (choosing || state.sha !== sha));
            if (downloaded) {
                // A local edit made during a merged PUT must retain the other
                // device's additions too, even before the next queued upload.
                const lists = result.mergedFrom && !unchanged
                    ? mergePublished(result.mergedFrom, publicLists(), data) : data;
                await applyShortcutData(lists, null, true, false);
            }
            if (lookMode() && data.appearance && (!state?.lookPending || mode === 'download') && same(config(), state)) {
                await useLook(data.appearance);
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
            const edited = shortcutRevision !== revision + Number(downloaded) || latest?.pending !== state?.pending;
            const pending = edited ? latest?.pending || crypto.randomUUID() : null;
            const lookPending = edited && latest?.lookPending;
            profileStorage.setItem(storageKey, JSON.stringify({ sha, pending, saved, lookPending }));
            await saveSnapshot(sha, data, result.etag);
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
                profileStorage.setItem(storageKey, JSON.stringify({ ...latest, conflict: true }));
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

    element('push-look').onclick = () => {
        if (!config() || !token) return showToast('Connect GitHub sync first.');
        if (!confirm('Publish this layout and wallpaper, including future uploaded images, to public GitHub history?')) return;
        profileStorage.setItem(lookKey, 'share');
        lookChanged();
    };
    element('pull-look').onclick = async () => {
        if (busy || refreshing || config()?.pending) return showToast('Finish syncing before changing appearance.');
        if (!confirm('Replace the current layout and wallpaper with the GitHub look and follow updates?')) return;
        try {
            const { data } = await readRemote();
            if (!data.appearance) return showToast('No appearance shared for this profile yet.');
            await useLook(data.appearance);
            profileStorage.setItem(lookKey, 'follow');
            render();
        } catch (error) { showToast(error.message); }
    };
    element('stop-look').onclick = () => {
        profileStorage.removeItem(lookKey);
        const state = config();
        if (state?.lookPending) {
            delete state.lookPending;
            profileStorage.setItem(storageKey, JSON.stringify(state));
        }
        render();
    };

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
        profileStorage.removeItem(storageKey);
        profileStorage.removeItem(lookKey);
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

    function saveSnapshot(sha, { mainShortcuts, sbShortcuts, appearance }, etag) {
        return dbSet(baselineKey, { sha, mainShortcuts, sbShortcuts, appearance, etag });
    }

    function lastCheck() {
        return safeParse(profileStorage.getItem(checkedKey), {});
    }

    function displayCheck() {
        const { source, time } = lastCheck();
        refreshStatus.textContent = time
            ? `${source} · Last checked ${new Date(time).toLocaleString(undefined, { dateStyle: 'short', timeStyle: 'short' })}`
            : 'No successful refresh yet.';
    }

    function recordCheck(source) {
        refreshError = false;
        profileStorage.setItem(checkedKey, JSON.stringify({ source, time: Date.now() }));
        displayCheck();
    }

    async function readForRefresh(state, allowHostedCopy, previous) {
        try {
            return await readRemote(previous);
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
            return { sha: null, data: validateLists(profileData(await res.json())) };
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
        indicator();
        refreshButton.disabled = reset.disabled = true;
        refreshStatus.textContent = 'Checking GitHub…';
        try {
            const previous = await dbGet(baselineKey);
            const { sha, data, etag } = await readForRefresh(state, !previous?.sha && !state && !replace,
                firstVisit || replace ? null : previous);
            if (shortcutRevision !== revision || JSON.stringify(config()) !== JSON.stringify(state)) {
                refreshStatus.textContent = 'Local changes kept. Refresh again when ready.';
                return;
            }
            if (replace || firstVisit || !sha || previous?.sha !== sha || (state && state.sha !== sha)) {
                await applyShortcutData(data, previous, replace || firstVisit || !!state, replace || firstVisit);
                if (state && JSON.stringify(config()) === JSON.stringify(state)) {
                    profileStorage.setItem(storageKey, JSON.stringify({ ...state, sha }));
                }
                if (lookMode() && !same(previous?.appearance, data.appearance)) await useLook(data.appearance);
                await saveSnapshot(sha, data, etag);
            }
            recordCheck(sha ? 'GitHub' : 'Hosted copy');
            if (manual) showToast(sha ? 'Shortcuts refreshed from GitHub' : 'Using the hosted copy. GitHub is unavailable.');
        } catch (error) {
            refreshError = true;
            const reason = error instanceof TypeError ? 'Check your network connection.' : error.message;
            refreshStatus.textContent = 'Refresh failed. Kept saved shortcuts. ' + reason;
        } finally {
            refreshing = false;
            indicator();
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

    frequency.onchange = () => profileStorage.setItem(frequencyKey, frequency.value);
    refreshButton.onclick = () => check({ manual: true });
    reset.onclick = () => {
        if (confirm('Replace this browser’s shortcuts and preferences with the latest GitHub data.json?')) {
            check({ manual: true, replace: true });
        }
    };
    window.addEventListener('online', resume);
    window.addEventListener('storage', event => {
        const key = storageEventKey(event);
        if (key === checkedKey) displayCheck();
        if (key === lookKey) render();
        if (key === frequencyKey) frequency.value = event.newValue || 'auto';
        if (key !== storageKey) return;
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
        frequency.value = profileStorage.getItem(frequencyKey) || 'auto';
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
        changed, start, history, atVersion, lookChanged
    };
})();
