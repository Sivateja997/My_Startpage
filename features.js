const ui = id => document.getElementById(id);
let currentFolder = '';

function drawFolders() {
    const folders = [...new Set(mainShortcuts.map(site => site?.folder).filter(Boolean))].sort();
    const nav = ui('folders');
    if (!folders.includes(currentFolder)) currentFolder = '';
    nav.hidden = !folders.length || !prefs.shortcutsOn;
    ui('folder-list').replaceChildren(...folders.map(name => new Option(name, name)));
    nav.replaceChildren(...['', ...folders].map(folder => {
        const button = document.createElement('button');
        button.textContent = folder || 'All';
        button.setAttribute('aria-pressed', folder === currentFolder);
        button.onclick = () => { currentFolder = folder; renderGrids(); };
        return button;
    }));
}

// Similarity is advisory only. Distinct queries and protocols can be meaningful.
function similarKey(url) {
    const address = siteURL(url);
    if (!address) return null;
    for (const name of [...address.searchParams.keys()]) {
        if (/^(utm_|fbclid$|gclid$)/i.test(name)) address.searchParams.delete(name);
    }
    address.searchParams.sort();
    return address.host.replace(/^www\./, '') + address.pathname.replace(/\/+$/, '') + address.search;
}

function suggestSite() {
    const value = addressField.value.trim();
    const address = siteURL(/^https?:\/\//i.test(value) ? value : 'https://' + value);
    const name = ui('new-site-name');
    const domain = address?.hostname.replace(/^www\./, '') || '';
    const brand = BRANDS[ICONS[domain]];
    if (!activeSite && targetList === 'main' && (!name.value || name.value === name.dataset.suggestion)) {
        const words = domain.split('.')[0].replace(/[-_]/g, ' ');
        name.value = name.dataset.suggestion = brand?.[0] || words.replace(/\b\w/g, ch => ch.toUpperCase());
    }
    const other = address && [...mainShortcuts, ...sbShortcuts].find(site =>
        site !== activeSite && similarKey(site.url) === similarKey(address.href));
    ui('similar-site').textContent = other ? 'Similar shortcut saved · ' + (other.name || other.url) : '';
}

// Save recovery records in the same event as the local shortcut cache.
// Closing or reloading the tab immediately after Remove must not undo it.
const trashKey = 'My_Startpage:recentlyDeleted';
const month = 30 * 24 * 60 * 60 * 1000;
function deletedLinks() {
    const saved = safeParse(profileStorage.getItem(trashKey), []);
    const recent = saved.filter(item => item.time > Date.now() - month);
    if (recent.length !== saved.length) profileStorage.setItem(trashKey, JSON.stringify(recent));
    return recent;
}

function archive(entries) {
    const now = Date.now();
    const records = entries.map(({ site, type }) => ({ site, type, time: now, id: crypto.randomUUID() }));
    try {
        profileStorage.setItem(trashKey, JSON.stringify([...records, ...deletedLinks()]));
    } catch {
        if (!confirm('Recovery storage is full. Remove these shortcuts without a 30-day recovery copy?')) return null;
    }
    return records;
}

function forgetDeleted(id) {
    profileStorage.setItem(trashKey, JSON.stringify(deletedLinks().filter(item => item.id !== id)));
}

function entries() {
    return ['main', 'sidebar'].flatMap(type => sitesFor(type).map(site => ({ site, type })));
}

function textElement(tag, label) {
    const el = document.createElement(tag);
    el.textContent = label;
    return el;
}

let libraryPage;
let libraryVersion = 0;
function openLibrary(page = 'all') {
    if (!ui('side-panel').inert) toggleMenu();
    if (!ui('library').open) ui('library').showModal();
    drawLibrary(page);
}

function selectedEntries() {
    return Array.from(ui('library-list').querySelectorAll('input:checked'), input => input.entry);
}

async function drawLibrary(page) {
    const version = ++libraryVersion;
    const info = ui('library-info');
    const list = ui('library-list');
    libraryPage = page;
    for (const button of ui('library-tabs').children) {
        button.setAttribute('aria-pressed', button.dataset.page === page);
    }
    ui('check-all').checked = false;
    ui('bulk-actions').hidden = ['history', 'trash'].includes(page);
    list.replaceChildren();
    if (page === 'history') {
        info.textContent = 'Getting recent versions of data.json…';
        try {
            const commits = await githubSync.history();
            if (version !== libraryVersion) return;
            info.textContent = 'Preview a version before restoring this profile’s shortcuts.';
            for (const commit of commits) {
                const button = textElement('button', new Date(commit.commit.author.date).toLocaleString() +
                    ' · ' + commit.sha.slice(0, 7));
                button.onclick = async () => {
                    const revision = shortcutRevision;
                    button.disabled = true;
                    try {
                        const data = await githubSync.atVersion(commit.sha);
                        if (libraryVersion !== version || !ui('library').open) return;
                        const links = [...data.mainShortcuts, ...data.sbShortcuts];
                        const title = links.slice(0, 6).map(site => site.name || site.url).join(', ');
                        const action = githubSync.enabled ? ' This also publishes to GitHub.' : '';
                        if (revision !== shortcutRevision) throw new Error('Shortcuts changed. Preview again.');
                        if (!confirm(`Restore ${data.mainShortcuts.length} grid and ${data.sbShortcuts.length} sidebar shortcuts? ${title}\nPrivate shortcuts stay local.${action}`)) return;
                        await applyShortcutData(data, null, true, false);
                        githubSync.changed();
                        ui('library').close();
                        showToast('Shortcuts restored');
                    } catch (error) { info.textContent = error.message; }
                    finally { button.disabled = false; }
                };
                list.append(button);
            }
        } catch { if (libraryVersion === version) info.textContent = 'History unavailable. Retry when GitHub is reachable.'; }
        return;
    }
    let items = entries();
    info.textContent = 'Alt + Shift + 1–9 opens a visible grid shortcut. Only selected links are checked.';
    if (page === 'similar') {
        const counts = new Map();
        for (const { site } of items) {
            const key = similarKey(site.url);
            counts.set(key, (counts.get(key) || 0) + 1);
        }
        items = items.filter(({site}) => counts.get(similarKey(site.url)) > 1);
        items.sort((a,b) => similarKey(a.site.url).localeCompare(similarKey(b.site.url)));
        info.textContent = items.length ? 'Review matching addresses before removing any.' : 'No similar shortcuts found.';
    } else if (page === 'trash') {
        items = deletedLinks();
        if (version !== libraryVersion) return;
        info.textContent = items.length ? 'Recover shortcuts removed here within the last 30 days.' : 'No recently deleted shortcuts.';
    }
    for (const entry of items) {
        const { site, type } = entry;
        const row = document.createElement('label');
        const detail = document.createElement('span');
        const group = type === 'sidebar' ? 'Sidebar' : site.folder || 'Grid';
        detail.append(textElement('strong', site.name || siteURL(site.url)?.hostname),
            textElement('small', group + (site.private ? ' · Private' : '') + ' · ' + site.url));
        row.append(detail);
        if (page === 'trash') {
            const restore = textElement('button', 'Restore');
            restore.onclick = async () => {
                const list = sitesFor(type);
                if (list.some(s => shortcutId(s) === shortcutId(site))) {
                    info.textContent = 'This address is already saved.';
                    return;
                }
                restore.disabled = true;
                list.push(site);
                sortShortcutsAlphabetically();
                renderGrids();
                if (await persistShortcuts(!site.private)) forgetDeleted(entry.id);
                drawLibrary(page);
            };
            row.append(restore);
        } else {
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.entry = entry;
            checkbox.onchange = () => { ui('check-all').checked = selectedEntries().length === items.length; };
            row.prepend(checkbox);
            entry.status = textElement('small', '');
            row.append(entry.status);
        }
        list.append(row);
    }
}

async function changeSelection(action) {
    const selected = selectedEntries();
    const info = ui('library-info');
    if (!selected.length) { info.textContent = 'Select shortcuts first.'; return; }
    const stale = () => selected.some(({site, type}) => !sitesFor(type).includes(site));
    if (stale()) return drawLibrary(libraryPage);
    const folder = ui('move-folder').value.trim();
    if (action === 'delete') {
        if (!confirm(`Remove ${selected.length} shortcuts? Recover them here for 30 days.`)) return;
        if (!archive(selected)) return;
    } else {
        const addresses = new Set(sitesFor(action).map(shortcutId));
        for (const { site, type } of selected) {
            if (type === action) continue;
            if (addresses.has(shortcutId(site))) {
                info.textContent = 'Move canceled. An address already exists in the destination.';
                return;
            }
            addresses.add(shortcutId(site));
        }
    }
    for (const { site, type } of selected) {
        const list = sitesFor(type);
        if (action !== type) list.splice(list.indexOf(site), 1);
        if (action === 'delete') continue;
        if (action === 'main' && folder) site.folder = folder;
        else delete site.folder;
        if (action !== type) sitesFor(action).push(site);
    }
    sortShortcutsAlphabetically();
    currentFolder = '';
    renderGrids();
    await persistShortcuts(selected.some(entry => !entry.site.private));
    drawLibrary(libraryPage);
}

// Only check explicitly selected links. Browsers hide cross-origin status
// codes without CORS, so an opaque response cannot prove a link is healthy.
async function checkSelected() {
    const queue = selectedEntries();
    const info = ui('library-info');
    if (!queue.length) { info.textContent = 'Select shortcuts first.'; return; }
    if (!confirm('Contact each selected address to check availability? Private addresses are included if selected.')) return;
    const version = libraryVersion;
    const check = async () => {
        while (queue.length && libraryVersion === version && ui('library').open) {
            const {site, status} = queue.shift();
            status.textContent = 'Checking…';
            const url = siteURL(site.url);
            if (!url) { status.textContent = 'Invalid address'; continue; }
            const options = { method: 'HEAD', credentials: 'omit', referrerPolicy: 'no-referrer',
                cache: 'no-store', signal: AbortSignal.timeout(6000), redirect: 'manual' };
            try {
                const res = await fetch(url, options).catch(() => fetch(url, { ...options, mode: 'no-cors' }));
                status.textContent = !res.status ? 'Unverified' : res.ok ? 'Reachable' : 'Check · HTTP ' + res.status;
            } catch { status.textContent = 'Unavailable or blocked'; }
        }
    };
    info.textContent = 'Unverified means the browser hid the response. No links will be removed.';
    ui('check-links').disabled = true;
    await Promise.all([check(), check(), check()]);
    ui('check-links').disabled = false;
}

const layoutDefaults = { iconSize: 30, rowGap: 32, columns: 10, font: 'inter',
    accent: '#ffd3b8', hoverLabels: false, autoDim: false };
const fonts = { inter: 'Inter, sans-serif', system: 'system-ui', serif: 'Georgia, serif', mono: 'monospace' };
const wallpaperFields = ['wpOn', 'wpMode', 'wpFreq', 'wpDim', 'wpBlur'];
const appearanceKeys = [...Object.keys(layoutDefaults), ...wallpaperFields];
let brightnessRequest = 0;

function applyLayout() {
    const root = document.documentElement.style;
    for (const [key, fallback] of Object.entries(layoutDefaults)) {
        const field = ui(key);
        if (field.type === 'checkbox') field.checked = prefs[key] ?? fallback;
        else field.value = prefs[key] ?? fallback;
    }
    // Keep the responsive CSS defaults until the user adjusts a slider.
    for (const [id, key, unit] of [['size', 'iconSize', 'px'], ['gap', 'rowGap', 'px'], ['columns', 'columns', '']]) {
        const value = ui(key).value + unit;
        ui(id + '-out').textContent = prefs[key] == null ? 'Auto' : value;
        root.setProperty('--user-' + id, prefs[key] == null ? '' : value);
    }
    document.body.style.fontFamily = fonts[ui('font').value] || fonts.inter;
    document.body.classList.toggle('hover-labels', !!prefs.hoverLabels);
    const accent = ui('accent').value;
    const rgb = accent.slice(1).match(/../g).map(hex => parseInt(hex, 16));
    const light = rgb[0] * .299 + rgb[1] * .587 + rgb[2] * .114;
    root.setProperty('--accent', accent);
    root.setProperty('--on-accent', light > 145 ? '#102234' : '#fff');
    root.setProperty('--highlight', light > 145 ? accent : 'color-mix(in srgb, ' + accent + ', white 55%)');
}

async function adjustBrightness(src) {
    const request = ++brightnessRequest;
    const overlay = ui('bg-overlay');
    overlay.style.removeProperty('--readability');
    if (!prefs.autoDim || !src) return;
    let dim = .32;
    try {
        const image = new Image();
        image.crossOrigin = 'anonymous';
        image.referrerPolicy = 'no-referrer';
        image.src = src;
        await image.decode();
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 16;
        const context = canvas.getContext('2d');
        context.drawImage(image, 0, 0, 16, 16);
        const pixels = context.getImageData(0, 0, 16, 16).data;
        const luminance = [];
        for (let i = 0; i < pixels.length; i += 4) {
            luminance.push((pixels[i] * .2126 + pixels[i+1] * .7152 + pixels[i+2] * .0722) / 255);
        }
        dim = Math.max(0, luminance.sort((a,b) => a-b)[204] - .34);
    } catch { /* Cross-origin photos without CORS use a moderate shade. */ }
    if (request === brightnessRequest) overlay.style.setProperty('--readability', dim);
}

// Share only explicitly chosen presentation fields. Never copy the full
// preferences object, live image query strings, credentials or location.
async function sharedLook() {
    const look = {};
    for (const key of appearanceKeys) if (prefs[key] !== undefined) look[key] = prefs[key];
    if (look.wpMode === 'custom') {
        const source = await dbGet('myWallpaper');
        if (!source || !source.startsWith('data:image/')) throw new Error('Choose a local image before sharing.');
        const image = new Image();
        image.src = source;
        await image.decode();
        const canvas = document.createElement('canvas');
        const scale = Math.min(1, 1600 / Math.max(image.naturalWidth, image.naturalHeight));
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
        look.wallpaper = canvas.toDataURL('image/webp', .78);
    } else if (look.wpMode === 'tabliss') {
        const state = safeParse(profileStorage.getItem('myTablissState'), {});
        look.index = state.index || 0;
        if (state.liveUrl) {
            const live = siteURL(state.liveUrl);
            if (live?.origin === 'https://images.unsplash.com') look.photo = live.origin + live.pathname;
        }
    }
    return look;
}

async function useLook(look) {
    if (!look) return;
    for (const key of Object.keys(layoutDefaults)) delete prefs[key];
    for (const key of appearanceKeys) {
        if (typeof look[key] === typeof (layoutDefaults[key] ?? prefs[key])) prefs[key] = look[key];
    }
    if (look.wpMode === 'custom' && /^data:image\/(webp|png|jpeg);base64,/.test(look.wallpaper)) {
        if (!await dbSet('myWallpaper', look.wallpaper)) throw new Error('Could not store the shared wallpaper.');
    } else if (look.wpMode === 'tabliss') {
        const live = siteURL(look.photo);
        profileStorage.setItem('myTablissState', JSON.stringify({
            index: Number.isInteger(look.index) && TABLISS_WALLPAPERS[look.index] ? look.index : 0,
            liveUrl: live?.origin === 'https://images.unsplash.com' ? live.href : null,
            liveCredit: 'Unsplash', lastChanged: Date.now()
        }));
    }
    profileStorage.setItem('myPrefs', JSON.stringify(prefs));
    syncToggles();
    await updateUI();
}

function initFeatures() {
    ui('profile').value = workProfile ? 'work' : 'personal';
    if (workProfile) {
        document.title = 'Work · My Startpage';
        ui('sync-indicator').setAttribute('aria-label', 'GitHub sync status for Work');
    }
    ui('site-private').onchange = event => {
        ui('privacy-note').hidden = !event.target.checked;
    };
    ui('profile').onchange = event => {
        const url = new URL(location.href);
        if (event.target.value === 'work') url.searchParams.set('profile', 'work');
        else url.searchParams.delete('profile');
        location.assign(url);
    };
    ui('organize').onclick = () => openLibrary();
    ui('history-btn').onclick = () => openLibrary('history');
    ui('library').onclose = () => { libraryVersion++; };
    for (const button of ui('library-tabs').children) button.onclick = () => drawLibrary(button.dataset.page);
    ui('check-all').onchange = event => {
        for (const item of ui('library-list').querySelectorAll('input')) item.checked = event.target.checked;
    };
    ui('move-links').onclick = () => changeSelection('main');
    ui('move-sidebar').onclick = () => changeSelection('sidebar');
    ui('delete-links').onclick = () => changeSelection('delete');
    ui('check-links').onclick = checkSelected;
    addressField.addEventListener('input', suggestSite);
    deletedLinks();
    for (const key of Object.keys(layoutDefaults)) {
        const field = ui(key);
        field.oninput = () => {
            prefs[key] = field.type === 'checkbox' ? field.checked : field.type === 'range' ? Number(field.value) : field.value;
            applyLayout();
            if (key === 'autoDim') updateUI();
        };
        field.onchange = savePreferences;
    }
    ui('reset-layout').onclick = () => {
        for (const key of Object.keys(layoutDefaults)) delete prefs[key];
        savePreferences();
        updateUI();
    };
    document.addEventListener('keydown', event => {
        if (!event.altKey || !event.shiftKey || event.ctrlKey || event.metaKey || event.repeat ||
            !/^Digit[1-9]$/.test(event.code) || event.target.closest('input,select,textarea,[contenteditable]') ||
            !ui('side-panel').inert || document.querySelector('dialog[open]') || draftImage !== null) return;
        const link = document.querySelectorAll('#shortcut-grid a')[Number(event.code.at(-1)) - 1];
        if (link && link.offsetWidth && getComputedStyle(link).visibility === 'visible') {
            event.preventDefault();
            link.click();
        }
    });
    setupOffline();
}

async function setupOffline() {
    if (!('serviceWorker' in navigator) || !window.isSecureContext) return;
    const button = ui('update-app');
    try {
        const registration = await navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' });
        const announce = () => {
            if (!registration.waiting || !navigator.serviceWorker.controller) return;
            button.hidden = false;
            button.onclick = () => {
                navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true });
                registration.waiting?.postMessage('activate');
            };
        };
        announce();
        registration.addEventListener('updatefound', () => {
            registration.installing?.addEventListener('statechange', announce);
        });
        setInterval(() => {
            if (!document.hidden && navigator.onLine) registration.update().catch(() => {});
        }, 3600000);
    } catch { /* Browsers may disable service workers in private mode. */ }
}
