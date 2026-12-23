// --- 0. BUILT-IN DEFAULT SHORTCUTS & TABLISS 4K POOL (NEVER ALLOWS EMPTY SCREEN) ---
const DEFAULT_MAIN_SHORTCUTS = [
    { name: "1337x", url: "https://1337x.to", customImg: "" },
    { name: "Amazon", url: "https://www.amazon.com", customImg: "" },
    { name: "Apple TV", url: "https://tv.apple.com", customImg: "" },
    { name: "Cineby", url: "https://www.cineby.app", customImg: "" },
    { name: "Copart", url: "https://www.copart.com", customImg: "" },
    { name: "Credit Karma", url: "https://www.creditkarma.com", customImg: "" },
    { name: "Disney+", url: "https://www.disneyplus.com", customImg: "" },
    { name: "Equip-Bid", url: "https://www.equip-bid.com", customImg: "" },
    { name: "Evergy", url: "https://www.evergy.com/log-in", customImg: "" },
    { name: "Facebook", url: "https://www.facebook.com", customImg: "" },
    { name: "Gmail", url: "https://mail.google.com", customImg: "" },
    { name: "HBO Max", url: "https://play.max.com", customImg: "" },
    { name: "Hulu", url: "https://www.hulu.com", customImg: "" },
    { name: "KC Water", url: "https://my.kcwater.us/eportal/#/login", customImg: "" },
    { name: "Lucid Trading", url: "https://lucidtrading.com", customImg: "" },
    { name: "Netflix", url: "https://www.netflix.com", customImg: "" },
    { name: "Nyaa Anime", url: "https://nyaa.si", customImg: "" },
    { name: "Ola Movies", url: "https://v6.olamovies.mov/", customImg: "" },
    { name: "Outlook", url: "https://outlook.live.com", customImg: "" },
    { name: "PSA", url: "https://psa.wf", customImg: "" },
    { name: "RARBG Dump", url: "https://rarbgdump.com", customImg: "" },
    { name: "Seedr", url: "https://www.seedr.cc", customImg: "" },
    { name: "Spire", url: "https://myaccount.spireenergy.com/web/customer/registration/#/sign-in", customImg: "" },
    { name: "TamilMV", url: "https://www.1tamilmv.style", customImg: "" },
    { name: "Walmart", url: "https://www.walmart.com", customImg: "" },
    { name: "WhatsApp", url: "https://web.whatsapp.com", customImg: "" },
    { name: "YIFY Movies", url: "https://yts.gg/home", customImg: "" },
    { name: "YouTube", url: "https://www.youtube.com", customImg: "" },
    { name: "YouTube Music", url: "https://music.youtube.com", customImg: "" }
];

const DEFAULT_SB_SHORTCUTS = [
    { url: "https://messenger.com" },
    { url: "https://web.whatsapp.com" },
    { url: "https://open.spotify.com" }
];

const DEFAULT_WALLPAPER = { url: 'assets/blue-hour.webp', credit: 'Blue Hour' };
const TABLISS_WALLPAPERS = [
    DEFAULT_WALLPAPER,
    { url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2560&q=85", credit: "Bailey Zindel • Yosemite Valley" },
    { url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=2560&q=85", credit: "v2osk • Misty Highlands" },
    { url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=2560&q=85", credit: "David Marcu • Ciucaș Peak" },
    { url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2560&q=85", credit: "Pietro De Grandi • Pragser Wildsee" },
    { url: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=2560&q=85", credit: "Benjamin Voros • Starry Mountains" },
    { url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2560&q=85", credit: "Kalen Emsley • Mountain Valley" },
    { url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2560&q=85", credit: "Sean Oulashin • Tropical Coast" },
    { url: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=2560&q=85", credit: "Matt Hardy • Ocean Waves" },
    { url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=2560&q=85", credit: "Garrett Parker • Moraine Lake" },
    { url: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=2560&q=85", credit: "Sergei Akulich • Deep Forest" },
    { url: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=2560&q=85", credit: "Robert Lukeman • Green Crag" },
    { url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=2560&q=85", credit: "Lukasz Szmigiel • Sunlit Woods" },
    { url: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=2560&q=85", credit: "Mark Boss • Desert Dunes" },
    { url: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=2560&q=85", credit: "Blake Verdoorn • Multnomah Falls" },
    { url: "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?auto=format&fit=crop&w=2560&q=85", credit: "Quino Al • Golden Horizon" },
    { url: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=2560&q=85", credit: "Vincent Guth • Aurora Borealis" }
];

const MESH_GRADIENT = `
    radial-gradient(at 15% 15%, rgba(92, 85, 233, 0.22) 0px, transparent 50%),
    radial-gradient(at 85% 18%, rgba(144, 89, 255, 0.18) 0px, transparent 50%),
    radial-gradient(at 50% 85%, rgba(56, 189, 248, 0.12) 0px, transparent 55%)
`;

// Safe JSON parser that never crashes the script
function safeParse(str, fallback) {
    if (!str) return fallback;
    try {
        const parsed = JSON.parse(str);
        return (parsed !== null && parsed !== undefined) ? parsed : fallback;
    } catch (e) {
        return fallback;
    }
}

// --- 1. SAFE INDEXED-DB WITH TIMEOUT ---
const DB_NAME = 'MyStartpageDB';
const DB_STORE = 'settings';

let connection;
function openDB() {
    if (!connection) connection = connectDB().catch(error => {
        connection = null;
        throw error;
    });
    return connection;
}

function connectDB() {
    return new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error('DB timeout')), 1200);
        try {
            const req = indexedDB.open(DB_NAME, 1);
            req.onupgradeneeded = () => req.result.createObjectStore(DB_STORE);
            req.onsuccess = () => { clearTimeout(timer); resolve(req.result); };
            req.onerror = () => { clearTimeout(timer); reject(req.error); };
        } catch (err) {
            clearTimeout(timer);
            reject(err);
        }
    });
}

async function dbSet(key, value) {
    try {
        const db = await openDB();
        return await new Promise((resolve, reject) => {
            const tx = db.transaction(DB_STORE, 'readwrite');
            tx.objectStore(DB_STORE).put(value, key);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    } catch (e) {
        try { localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value)); } catch(err){}
    }
}

async function dbGet(key) {
    try {
        const db = await openDB();
        return await new Promise((resolve, reject) => {
            const tx = db.transaction(DB_STORE, 'readonly');
            const req = tx.objectStore(DB_STORE).get(key);
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
        });
    } catch (e) {
        return safeParse(localStorage.getItem(key), null);
    }
}

// --- 2. STATE INITIALIZATION ---
let prefs = {
    wpOn: true,
    wpMode: 'tabliss',
    wpFreq: '15min',
    wpBlur: 0,
    wpDim: 14,
    unsplashKey: '',
    weatherOn: true,
    shortcutsOn: true,
    sbOn: true,
    sbAuto: true,
    manualSort: false,
    svgIcons: true,
    use24h: false,
    searchEngine: 'google',
    ...safeParse(localStorage.getItem('myPrefs'), {})
};

let weatherPrefs = {
    lat: 38.9136,
    lon: -94.3788,
    name: "Lee's Summit",
    unit: "fahrenheit",
    ...safeParse(localStorage.getItem('myWeatherPrefs'), {})
};

let localMain = safeParse(localStorage.getItem('myShortcuts'), null);
let mainShortcuts = (Array.isArray(localMain)) ? localMain : [...DEFAULT_MAIN_SHORTCUTS];

let localSb = safeParse(localStorage.getItem('mySbShortcuts'), null);
let sbShortcuts = (Array.isArray(localSb)) ? localSb : [...DEFAULT_SB_SHORTCUTS];

const SEARCH_ENGINES = {
    google: { label: 'G', name: 'Google', url: 'https://www.google.com/search?q=' },
    ddg: { label: 'DDG', name: 'DuckDuckGo', url: 'https://duckduckgo.com/?q=' },
    youtube: { label: 'YT', name: 'YouTube', url: 'https://www.youtube.com/results?search_query=' },
    github: { label: 'GH', name: 'GitHub', url: 'https://github.com/search?q=' },
    perplexity: { label: 'AI', name: 'Perplexity', url: 'https://www.perplexity.ai/search?q=' }
};

const ICONS = {
    '1337x.to': 'magnet', 'amazon.com': 'amazon', 'tv.apple.com': 'appletv',
    'cineby.app': 'clapperboard', 'copart.com': 'car-front', 'creditkarma.com': 'badge-check',
    'disneyplus.com': 'disney', 'equip-bid.com': 'gavel', 'evergy.com': 'zap',
    'facebook.com': 'facebook', 'mail.google.com': 'gmail', 'play.max.com': 'max',
    'hulu.com': 'hulu', 'my.kcwater.us': 'droplet', 'kcwater.us': 'droplet',
    'lucidtrading.com': 'chart-candlestick', 'netflix.com': 'netflix', 'nyaa.si': 'cat',
    'v6.olamovies.mov': 'film', 'olamovies.top': 'film', 'outlook.live.com': 'microsoftoutlook',
    'psa.wf': 'projector', 'rarbgdump.com': 'hard-drive-download', 'seedr.cc': 'sprout',
    'spireenergy.com': 'flame', 'myaccount.spireenergy.com': 'flame',
    '1tamilmv.tf': 'popcorn', '1tamilmv.style': 'popcorn', 'walmart.com': 'walmart',
    'web.whatsapp.com': 'whatsapp', 'yts.mx': 'ticket', 'yts.gg': 'ticket',
    'youtube.com': 'youtube', 'music.youtube.com': 'youtubemusic', 'messenger.com': 'messenger',
    'open.spotify.com': 'spotify', 'github.com': 'github', 'google.com': 'google'
};

function icon(name) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const use = document.createElementNS(svg.namespaceURI, 'use');
    use.setAttribute('href', '#i-' + name);
    svg.setAttribute('aria-hidden', 'true');
    svg.append(use);
    return svg;
}

function showToast(message, undoCallback = null) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    container.innerHTML = '';
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;

    if (undoCallback) {
        const btn = document.createElement('button');
        btn.className = 'toast-undo-btn';
        btn.innerText = 'Undo';
        btn.onclick = () => { undoCallback(); toast.remove(); };
        toast.appendChild(btn);
    }
    container.appendChild(toast);
    setTimeout(() => { if (toast.parentElement) toast.remove(); }, 4500);
}

// --- 3. CLOCK & WEATHER (RUNS IMMEDIATELY) ---
function updateClock() {
    const now = new Date();
    let rawHours = now.getHours();
    let minutes = now.getMinutes();
    let ampm = rawHours >= 12 ? 'PM' : 'AM';
    let displayHours = rawHours;

    const ampmEl = document.getElementById('time-ampm');
    if (!prefs.use24h) {
        displayHours = rawHours % 12 || 12;
        ampmEl.style.display = 'inline';
        ampmEl.innerText = ampm;
    } else {
        displayHours = rawHours < 10 ? '0' + rawHours : rawHours;
        ampmEl.style.display = 'none';
    }

    minutes = minutes < 10 ? '0' + minutes : minutes;
    document.getElementById('time-h').innerText = `${displayHours}:${minutes}`;

    let greeting = 'Good evening';
    if (rawHours < 12) greeting = 'Good morning';
    else if (rawHours < 18) greeting = 'Good afternoon';

    const dateStr = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    document.getElementById('greeting').textContent = greeting;
    document.getElementById('date').textContent = dateStr;
}

function mapWmoWeather(code, isDay) {
    if (code === 0) return [isDay ? 'sun' : 'moon', 'Clear'];
    if (code < 3) return [isDay ? 'cloud-sun' : 'cloud-moon', 'Partly cloudy'];
    if (code === 3) return ['cloud', 'Overcast'];
    if (code < 50) return ['cloud-fog', 'Fog'];
    if (code < 60) return ['cloud-drizzle', 'Drizzle'];
    if (code < 70) return ['cloud-rain', 'Rain'];
    if (code < 80 || code === 85 || code === 86) return ['cloud-snow', 'Snow'];
    if (code < 90) return ['cloud-rain', 'Showers'];
    return ['cloud-lightning', 'Thunderstorm'];
}

let lastForecast;
async function fetchWeather() {
    const { name, lat, lon, unit } = weatherPrefs;
    document.getElementById('weather-loc-name').textContent = name;
    document.querySelector('#weather-dropdown button').textContent =
        unit === 'fahrenheit' ? 'Switch to Celsius' : 'Switch to Fahrenheit';
    const query = new URLSearchParams({
        latitude: lat, longitude: lon, current_weather: true, timezone: 'auto',
        daily: 'temperature_2m_max,temperature_2m_min', temperature_unit: unit
    }).toString();
    if (!prefs.weatherOn || query === lastForecast) return;
    lastForecast = query;
    const symbol = document.querySelector('#w-icon use');
    const temp = document.getElementById('w-temp');
    const condition = document.getElementById('w-cond');
    const range = document.getElementById('w-highlow');
    try {
        const res = await fetch('https://api.open-meteo.com/v1/forecast?' + query, {signal: AbortSignal.timeout(8000)});
        const {current_weather: current, daily} = await res.json();
        if (query !== lastForecast) return;
        const [key, description] = mapWmoWeather(current.weathercode, current.is_day !== 0);
        const high = Math.round(daily.temperature_2m_max[0]);
        const low = Math.round(daily.temperature_2m_min[0]);
        symbol.setAttribute('href', '#i-' + key);
        temp.textContent = Math.round(current.temperature) + (unit === 'fahrenheit' ? '°F' : '°C');
        condition.textContent = description;
        range.textContent = `↑ ${high}°   ↓ ${low}°`;
    } catch {
        if (query !== lastForecast) return;
        symbol.setAttribute('href', '#i-cloud-off');
        temp.textContent = range.textContent = '';
        condition.textContent = 'Weather unavailable';
    }
}
window.addEventListener('online', () => { lastForecast = null; fetchWeather(); });

// --- 4. TABLISS WALLPAPER ENGINE ---
function getRotationIntervalMs(freq) {
    if (freq === 'newtab') return 0;
    if (freq === '15min') return 15 * 60 * 1000;
    if (freq === 'hourly') return 60 * 60 * 1000;
    if (freq === 'daily') return 24 * 60 * 60 * 1000;
    return Infinity;
}

async function resolveTablissWallpaper(forceNext = false) {
    let state = safeParse(localStorage.getItem('myTablissState'), {
        index: -1,
        lastChanged: 0,
        liveUrl: null,
        liveCredit: null
    });

    const now = Date.now();
    const interval = getRotationIntervalMs(prefs.wpFreq);
    const shouldRotate = forceNext || (prefs.wpFreq !== 'locked' && (now - state.lastChanged >= interval));

    if (shouldRotate || state.lastChanged === 0) {
        if (prefs.unsplashKey && prefs.unsplashKey.trim().length > 10) {
            try {
                const res = await fetch(`https://api.unsplash.com/photos/random?collections=1053828&orientation=landscape&client_id=${prefs.unsplashKey.trim()}`);
                if (res.ok) {
                    const data = await res.json();
                    state.liveUrl = data.urls.full || data.urls.regular;
                    state.liveCredit = `${data.user.name} • Tabliss Official`;
                    state.lastChanged = now;
                    localStorage.setItem('myTablissState', JSON.stringify(state));
                    return { url: state.liveUrl, credit: state.liveCredit };
                }
            } catch (e) {}
        }
        state.index = ( (state.index || 0) + 1 ) % TABLISS_WALLPAPERS.length;
        state.liveUrl = null;
        state.liveCredit = null;
        state.lastChanged = now;
        localStorage.setItem('myTablissState', JSON.stringify(state));
    }

    if (state.liveUrl) return { url: state.liveUrl, credit: state.liveCredit };
    return TABLISS_WALLPAPERS[(state.index || 0) % TABLISS_WALLPAPERS.length];
}

function showLandscape(item) {
    const layer = document.getElementById('bg-layer');
    const credit = document.getElementById('tabliss-credit');
    const apply = scene => {
        layer.style.backgroundImage = `url("${scene.url}")`;
        credit.textContent = scene.credit;
    };
    pendingPhoto = null;
    if (item.url === DEFAULT_WALLPAPER.url) return apply(item);
    const photo = new Image();
    photo.onload = () => {
        if (prefs.wpOn && prefs.wpMode === 'tabliss' && photo === pendingPhoto) apply(item);
    };
    photo.onerror = () => {
        if (prefs.wpOn && prefs.wpMode === 'tabliss' && photo === pendingPhoto) apply(DEFAULT_WALLPAPER);
    };
    pendingPhoto = photo;
    photo.src = item.url;
}
let pendingPhoto;

async function nextTablissWallpaper() {
    showLandscape(await resolveTablissWallpaper(true));
}

function toggleLockWallpaper() {
    prefs.wpFreq = (prefs.wpFreq === 'locked') ? '15min' : 'locked';
    document.getElementById('wp-frequency').value = prefs.wpFreq;
    savePreferences();
    updateLockButtonUI();
    showToast(prefs.wpFreq === 'locked' ? 'Wallpaper locked' : 'Wallpaper rotation resumed');
}

function toggleZenMode() {
    const zen = document.body.classList.toggle('zen-mode');
    const btn = document.getElementById('zen-mode-btn');
    btn.querySelector('span').textContent = zen ? 'Exit Zen' : 'Zen';
    btn.querySelector('use').setAttribute('href', zen ? '#i-minimize' : '#i-maximize');
    btn.setAttribute('aria-label', zen ? 'Exit Zen' : 'Zen');
}

function updateLockButtonUI() {
    const locked = prefs.wpFreq === 'locked';
    const btn = document.getElementById('lock-wp-btn');
    btn.title = locked ? 'Resume rotation' : 'Lock wallpaper';
    btn.setAttribute('aria-label', btn.title);
    btn.setAttribute('aria-pressed', locked);
    btn.querySelector('use').setAttribute('href', locked ? '#i-lock-keyhole' : '#i-lock-keyhole-open');
}

function selectWallpaperMode(mode) {
    prefs.wpMode = mode;
    savePreferences();
    updateUI();
}

function updateModeHighlight() {
    ['tabliss', 'custom', 'mesh'].forEach(m => {
        const el = document.getElementById('mode-' + m);
        if (el) el.classList.toggle('active-mode', prefs.wpMode === m);
    });
    const isTabliss = prefs.wpOn && prefs.wpMode === 'tabliss';
    document.getElementById('tabliss-settings-group').style.display = isTabliss ? 'block' : 'none';
    document.getElementById('next-wp-btn').style.display = isTabliss ? 'flex' : 'none';
    document.getElementById('lock-wp-btn').style.display = isTabliss ? 'flex' : 'none';
    document.getElementById('tabliss-credit').style.display = isTabliss ? 'inline' : 'none';
}

function applyVisualFilters() {
    prefs.wpBlur = parseInt(document.getElementById('wp-blur').value, 10) || 0;
    prefs.wpDim = parseInt(document.getElementById('wp-dim').value, 10) || 0;
    document.getElementById('blur-val').innerText = `${prefs.wpBlur}px`;
    document.getElementById('dim-val').innerText = `${prefs.wpDim}%`;

    const bgLayer = document.getElementById('bg-layer');
    const bgOverlay = document.getElementById('bg-overlay');

    bgLayer.style.filter = prefs.wpBlur > 0 ? `blur(${prefs.wpBlur}px)` : 'none';
    bgLayer.style.transform = prefs.wpBlur > 0 ? 'scale(1.06)' : 'scale(1)';
    bgOverlay.style.setProperty('--dim', prefs.wpDim / 100);
}

function savePreferences() {
    localStorage.setItem('myPrefs', JSON.stringify(prefs));
}

// --- 5. SHORTCUTS & RENDERING ---
function siteURL(value) {
    try {
        const url = new URL(value);
        if (['http:', 'https:'].includes(url.protocol) && !url.username && !url.password) return url;
    } catch { /* Ignore invalid entries in imported files. */ }
    return null;
}

function shortcutIcon(site, domain) {
    if (!site.customImg && prefs.svgIcons) return icon(ICONS[domain] || 'globe');
    const img = new Image();
    img.alt = '';
    img.draggable = false;
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    img.onerror = () => img.replaceWith(icon(ICONS[domain] || 'globe'));
    img.src = /^(data:image\/|https:\/\/)/i.test(site.customImg)
        ? site.customImg
        : 'https://www.google.com/s2/favicons?domain=' + encodeURIComponent(domain) + '&sz=64';
    return img;
}

function sortShortcutsAlphabetically() {
    if (!prefs.manualSort && Array.isArray(mainShortcuts)) {
        mainShortcuts.sort((a, b) => String(a.name || '').toLowerCase().localeCompare(String(b.name || '').toLowerCase()));
    }
}

async function resetSort() {
    prefs.manualSort = false;
    savePreferences();
    sortShortcutsAlphabetically();
    await persistShortcuts();
    renderGrids();
    showToast("Shortcuts sorted alphabetically");
}

let shortcutRevision = 0;
async function persistShortcuts() {
    shortcutRevision++;
    try { localStorage.setItem('myShortcuts', JSON.stringify(mainShortcuts)); }
    catch { localStorage.removeItem('myShortcuts'); }
    try { localStorage.setItem('mySbShortcuts', JSON.stringify(sbShortcuts)); }
    catch { localStorage.removeItem('mySbShortcuts'); }
    await Promise.all([dbSet('myShortcuts', mainShortcuts), dbSet('mySbShortcuts', sbShortcuts)]);
}

let activeShortcutIndex = null;
let isEditing = false;
let targetList = 'main';
const contextMenu = document.getElementById('context-menu');
let draggedIndex = null;
let draggedType = null;

function renderList(container, sites, type) {
    const main = type === 'main';
    const fragment = document.createDocumentFragment();
    sites.forEach((site, index) => {
        const url = siteURL(site?.url);
        if (!url) return;
        const domain = url.hostname.replace(/^www\./, '');
        const name = String(site.name || domain);
        const item = document.createElement('div');
        item.className = main ? 'shortcut-wrapper' : 'sb-item-wrapper';
        item.draggable = true;
        item.ondragstart = event => handleDragStart(event, index, type);
        item.ondragover = handleDragOver;
        item.ondragleave = handleDragLeave;
        item.ondrop = event => handleDrop(event, index, type);
        item.ondragend = handleDragEnd;

        const link = document.createElement('a');
        link.className = main ? 'icon-box' : 'sb-icon';
        link.href = url.href;
        link.title = name;
        link.draggable = false;
        link.append(shortcutIcon(site, domain));
        const action = document.createElement('button');
        if (main) {
            item.dataset.name = name.toLowerCase();
            item.oncontextmenu = event => openContextMenu(event, index);
            const label = document.createElement('span');
            label.className = 'shortcut-label';
            label.textContent = name;
            link.append(label);
            action.className = 'menu-trigger';
            action.setAttribute('aria-label', 'Options for ' + name);
            action.append(icon('ellipsis'));
            action.onclick = item.oncontextmenu;
        } else {
            link.setAttribute('aria-label', name);
            action.className = 'sb-delete';
            action.setAttribute('aria-label', 'Remove ' + name);
            action.append(icon('x'));
            action.onclick = () => deleteSidebarShortcut(index);
        }
        item.append(link, action);
        fragment.append(item);
    });
    const add = document.createElement('button');
    add.className = main ? 'icon-box add-site' : 'sb-icon sb-add';
    add.setAttribute('aria-label', main ? 'Add site' : 'Add to sidebar');
    add.onclick = () => openAddModal(type);
    add.append(icon('plus'));
    if (main) add.append('Add site');
    fragment.append(add);
    container.replaceChildren(fragment);
}

function renderGrids() {
    renderList(document.getElementById('shortcut-grid'), mainShortcuts, 'main');
    renderList(document.getElementById('left-sidebar'), sbShortcuts, 'sidebar');
    filterShortcutsLive(document.getElementById('search-input').value);
}

// --- 6. UI CONTROLS & SETTINGS ---
function syncToggles() {
    document.getElementById('toggle-wp').checked = !!prefs.wpOn;
    document.getElementById('toggle-weather').checked = !!prefs.weatherOn;
    document.getElementById('toggle-shortcuts').checked = !!prefs.shortcutsOn;
    document.getElementById('toggle-sidebar').checked = !!prefs.sbOn;
    document.getElementById('toggle-sidebar-auto').checked = !!prefs.sbAuto;
    document.getElementById('toggle-svg-icons').checked = !!prefs.svgIcons;
    document.getElementById('toggle-24h').checked = !!prefs.use24h;
    document.getElementById('wp-frequency').value = prefs.wpFreq || '15min';
    document.getElementById('wp-blur').value = prefs.wpBlur || 0;
    document.getElementById('wp-dim').value = (prefs.wpDim !== undefined) ? prefs.wpDim : 14;
    document.getElementById('unsplash-key').value = prefs.unsplashKey || '';
    const eng = SEARCH_ENGINES[prefs.searchEngine] || SEARCH_ENGINES.google;
    displayEngine(eng);
    updateLockButtonUI();
}

async function updateUI() {
    document.getElementById('weather-widget').style.display = prefs.weatherOn ? 'block' : 'none';
    document.getElementById('shortcut-grid').style.display = prefs.shortcutsOn ? 'grid' : 'none';
    document.getElementById('wp-controls-box').style.display = prefs.wpOn ? 'block' : 'none';

    applyVisualFilters();
    updateModeHighlight();

    const sb = document.getElementById('left-sidebar');
    const hitbox = document.getElementById('sb-hitbox');
    sb.hidden = !prefs.sbOn;
    sb.classList.toggle('auto-hide', prefs.sbAuto);
    hitbox.hidden = !prefs.sbOn || !prefs.sbAuto;
    document.body.classList.toggle('pinned', prefs.sbOn && !prefs.sbAuto);

    const bgLayer = document.getElementById('bg-layer');
    if (!prefs.wpOn || prefs.wpMode === 'mesh') {
        bgLayer.style.backgroundImage = MESH_GRADIENT;
    } else if (prefs.wpMode === 'custom') {
        let savedBg = await dbGet('myWallpaper') || localStorage.getItem('myWallpaper') || 'none';
        if (savedBg && savedBg !== 'none') {
            bgLayer.style.backgroundImage = `url('${savedBg}')`;
        } else {
            bgLayer.style.backgroundImage = MESH_GRADIENT;
        }
    } else {
        const item = await resolveTablissWallpaper(false);
        showLandscape(item);
    }
}

function toggleMenu(event) {
    if (event) event.stopPropagation();
    const panel = document.getElementById('side-panel');
    panel.inert = !panel.classList.toggle('open');
    if (panel.inert) document.getElementById('github-token').value = '';
    else panel.querySelector('.close-btn').focus();
}

function applySettings() {
    const oldIcons = prefs.svgIcons;
    prefs.wpOn = document.getElementById('toggle-wp').checked;
    prefs.weatherOn = document.getElementById('toggle-weather').checked;
    prefs.shortcutsOn = document.getElementById('toggle-shortcuts').checked;
    prefs.sbOn = document.getElementById('toggle-sidebar').checked;
    prefs.sbAuto = document.getElementById('toggle-sidebar-auto').checked;
    prefs.svgIcons = document.getElementById('toggle-svg-icons').checked;
    prefs.use24h = document.getElementById('toggle-24h').checked;
    prefs.wpFreq = document.getElementById('wp-frequency').value;
    prefs.unsplashKey = document.getElementById('unsplash-key').value.trim();
    savePreferences();
    updateClock();
    updateLockButtonUI();
    updateUI();
    fetchWeather();
    if (oldIcons !== prefs.svgIcons) renderGrids();
}

function setCustomWallpaper(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = async function(e) {
            const imgData = e.target.result;
            await dbSet('myWallpaper', imgData);
            prefs.wpMode = 'custom';
            savePreferences();
            updateUI();
            showToast("Custom wallpaper applied");
        };
        reader.readAsDataURL(file);
    }
}

// --- 7. WEATHER & SEARCH ACTIONS ---
function toggleWeatherMenu(e) {
    e.stopPropagation();
    const dropdown = document.getElementById('weather-dropdown');
    const btn = document.getElementById('weather-menu-btn');
    const isOpen = dropdown.style.display === 'block';
    dropdown.style.display = isOpen ? 'none' : 'block';
    btn.setAttribute('aria-expanded', !isOpen);
}

function toggleWeatherUnit(e) {
    if (e) e.stopPropagation();
    weatherPrefs.unit = weatherPrefs.unit === 'fahrenheit' ? 'celsius' : 'fahrenheit';
    localStorage.setItem('myWeatherPrefs', JSON.stringify(weatherPrefs));
    fetchWeather();
    document.getElementById('weather-dropdown').style.display = 'none';
    document.getElementById('weather-menu-btn').setAttribute('aria-expanded', 'false');
}

function openWeatherLocModal(e) {
    if (e) e.stopPropagation();
    document.getElementById('weather-dropdown').style.display = 'none';
    document.getElementById('weather-menu-btn').setAttribute('aria-expanded', 'false');
    document.getElementById('new-weather-loc').value = '';
    document.getElementById('weather-loc-overlay').style.display = 'flex';
    document.getElementById('new-weather-loc').focus();
}

function closeWeatherLocModal() { document.getElementById('weather-loc-overlay').style.display = 'none'; }

async function saveWeatherLocation() {
    let loc = document.getElementById('new-weather-loc').value.trim();
    if (loc) {
        try {
            let res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(loc)}&count=1`);
            let data = await res.json();
            if (data.results && data.results.length > 0) {
                weatherPrefs.lat = data.results[0].latitude;
                weatherPrefs.lon = data.results[0].longitude;
                weatherPrefs.name = data.results[0].name;
                localStorage.setItem('myWeatherPrefs', JSON.stringify(weatherPrefs));
                fetchWeather();
                closeWeatherLocModal();
                showToast(`Weather set to ${weatherPrefs.name}`);
            } else { showToast("Location not found"); }
        } catch (e) { showToast("Error connecting to weather service"); }
    }
}

function toggleEngineMenu(e) {
    e.stopPropagation();
    const menu = document.getElementById('engine-dropdown');
    menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
    document.getElementById('engine-btn').setAttribute('aria-expanded', menu.style.display === 'block');
}

function displayEngine(engine) {
    const label = document.getElementById('engine-label');
    label.replaceChildren(engine === SEARCH_ENGINES.google ? icon('google') : engine.label);
    label.parentElement.title = engine.name;
}

function setSearchEngine(key) {
    prefs.searchEngine = key;
    savePreferences();
    displayEngine(SEARCH_ENGINES[key]);
    document.getElementById('engine-dropdown').style.display = 'none';
    document.getElementById('engine-btn').setAttribute('aria-expanded', 'false');
    document.getElementById('search-input').focus();
}

function filterShortcutsLive(query) {
    const q = String(query || '').trim().toLowerCase();
    const cards = document.querySelectorAll('#shortcut-grid .shortcut-wrapper[data-name]');
    cards.forEach(card => {
        if (!q || q.startsWith('!')) {
            card.classList.remove('dimmed', 'search-match');
        } else if (card.dataset.name.includes(q)) {
            card.classList.add('search-match');
            card.classList.remove('dimmed');
        } else {
            card.classList.add('dimmed');
            card.classList.remove('search-match');
        }
    });
}

function handleSearchKeydown(e) {
    if (e.altKey && e.key === 'Enter') {
        const match = document.querySelector('#shortcut-grid .shortcut-wrapper.search-match a');
        if (match) { e.preventDefault(); window.location.href = match.href; }
    }
}

function handleSearchSubmit(e) {
    e.preventDefault();
    let raw = document.getElementById('search-input').value.trim();
    if (!raw) return;

    let engineUrl = (SEARCH_ENGINES[prefs.searchEngine] || SEARCH_ENGINES.google).url;
    const bangs = {
        '!g ': SEARCH_ENGINES.google.url,
        '!ddg ': SEARCH_ENGINES.ddg.url,
        '!yt ': SEARCH_ENGINES.youtube.url,
        '!gh ': SEARCH_ENGINES.github.url,
        '!ai ': SEARCH_ENGINES.perplexity.url
    };

    for (const [prefix, url] of Object.entries(bangs)) {
        if (raw.toLowerCase().startsWith(prefix)) {
            engineUrl = url;
            raw = raw.slice(prefix.length).trim();
            break;
        }
    }
    window.location.href = engineUrl + encodeURIComponent(raw);
}

// --- 8. DRAG-AND-DROP & SHORTCUT CRUD ---
function handleDragStart(e, index, type) {
    draggedIndex = index; draggedType = type;
    e.dataTransfer.effectAllowed = "move";
    let el = e.target.closest('.shortcut-wrapper, .sb-item-wrapper');
    if (el) setTimeout(() => el.classList.add('dragging'), 0);
}
function handleDragOver(e) {
    e.preventDefault(); e.dataTransfer.dropEffect = "move";
    let el = e.target.closest('.shortcut-wrapper, .sb-item-wrapper');
    if (el && !el.classList.contains('dragging')) el.classList.add('drag-over');
}
function handleDragLeave(e) {
    let el = e.target.closest('.shortcut-wrapper, .sb-item-wrapper');
    if (el) el.classList.remove('drag-over');
}
async function handleDrop(e, targetIndex, type) {
    e.preventDefault();
    let el = e.target.closest('.shortcut-wrapper, .sb-item-wrapper');
    if (el) el.classList.remove('drag-over');

    if (draggedType === type && draggedIndex !== null && draggedIndex !== targetIndex) {
        if (type === 'main') {
            prefs.manualSort = true;
            savePreferences();
        }
        let list = (type === 'main') ? mainShortcuts : sbShortcuts;
        let draggedItem = list.splice(draggedIndex, 1)[0];
        list.splice(targetIndex, 0, draggedItem);
        renderGrids();
        await persistShortcuts();
    }
    draggedIndex = null; draggedType = null;
}
function handleDragEnd(e) {
    let el = e.target.closest('.shortcut-wrapper, .sb-item-wrapper');
    if (el) el.classList.remove('dragging');
    draggedIndex = null; draggedType = null;
}

async function deleteSidebarShortcut(index) {
    const removed = sbShortcuts.splice(index, 1)[0];
    githubSync.remove('sbShortcuts', removed.url);
    renderGrids();
    await persistShortcuts();
    showToast("Sidebar shortcut removed", async () => {
        sbShortcuts.splice(index, 0, removed);
        renderGrids();
        await persistShortcuts();
    });
}

function openContextMenu(event, index) {
    event.preventDefault(); event.stopPropagation();
    document.querySelectorAll('.menu-trigger.active').forEach(b => b.classList.remove('active'));
    const triggerBtn = event.currentTarget && event.currentTarget.classList && event.currentTarget.classList.contains('menu-trigger') ? event.currentTarget : null;
    if (triggerBtn) triggerBtn.classList.add('active');

    activeShortcutIndex = index;
    contextMenu.style.display = 'block';
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX || bounds.left;
    const y = event.clientY || bounds.bottom;
    contextMenu.style.left = Math.max(8, Math.min(x + 8, innerWidth - contextMenu.offsetWidth - 8)) + 'px';
    contextMenu.style.top = Math.max(8, Math.min(y + 8, innerHeight - contextMenu.offsetHeight - 8)) + 'px';
}

async function executeMenuAction(action) {
    if (activeShortcutIndex === null) return;
    const idx = activeShortcutIndex;
    let sc = mainShortcuts[idx];
    contextMenu.style.display = 'none';
    document.querySelectorAll('.menu-trigger.active').forEach(b => b.classList.remove('active'));

    if (action === 'new-tab') { window.open(sc.url, '_blank'); }
    else if (action === 'new-window') { window.open(sc.url, '_blank', 'height=800,width=1200'); }
    else if (action === 'private') { showToast("Use browser right-click > Open in New Private Window"); }
    else if (action === 'edit') {
        isEditing = true; targetList = 'main';
        document.getElementById('new-site-name').parentElement.hidden = false;
        document.getElementById('sync-choice').hidden = !githubSync.queued('mainShortcuts', sc.url);
        document.getElementById('sync-site').checked = true;
        document.getElementById('sync-label').textContent = 'Keep this updated shortcut in the GitHub queue';
        document.getElementById('modal-title').innerText = "Edit site";
        document.getElementById('new-site-name').value = sc.name;
        document.getElementById('new-site-url').value = sc.url;
        document.getElementById('add-site-overlay').style.display = 'flex';
        document.getElementById('new-site-name').focus();
    }
    else if (action === 'image') { document.getElementById('shortcut-image-input').click(); }
    else if (action === 'delete') {
        const removed = mainShortcuts.splice(idx, 1)[0];
        githubSync.remove('mainShortcuts', removed.url);
        renderGrids();
        await persistShortcuts();
        showToast(`Moved "${removed.name}" to Trash`, async () => {
            mainShortcuts.splice(idx, 0, removed);
            sortShortcutsAlphabetically();
            renderGrids();
            await persistShortcuts();
        });
    }
}

function applyCustomImage(event) {
    const file = event.target.files[0];
    if (file && activeShortcutIndex !== null) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const img = new Image();
            img.onload = async function() {
                const canvas = document.createElement('canvas');
                canvas.width = 128; canvas.height = 128;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, 128, 128);
                mainShortcuts[activeShortcutIndex].customImg = canvas.toDataURL('image/png');
                renderGrids();
                await persistShortcuts();
                showToast("Custom shortcut icon updated");
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
}

function openAddModal(listType) {
    isEditing = false; activeShortcutIndex = null; targetList = listType;
    document.getElementById('modal-title').innerText = listType === 'main' ? "Add site" : "Add to Sidebar";
    document.getElementById('new-site-name').value = '';
    document.getElementById('new-site-url').value = '';
    document.getElementById('new-site-name').parentElement.hidden = listType === 'sidebar';
    document.getElementById('sync-choice').hidden = false;
    document.getElementById('sync-site').checked = true;
    document.getElementById('sync-label').textContent = githubSync.connected
        ? 'Also publish this shortcut to GitHub (visible to repository readers)'
        : 'Queue for GitHub. Review and connect in Customize → GitHub sync.';
    document.getElementById('add-site-overlay').style.display = 'flex';
    if (listType === 'main') document.getElementById('new-site-name').focus();
    else document.getElementById('new-site-url').focus();
}

function closeAddModal() { document.getElementById('add-site-overlay').style.display = 'none'; }

function handleEnter(e, target) {
    if (e.key === 'Enter') {
        if (target === 'site') saveNewSite();
        else if (target === 'weather') saveWeatherLocation();
    }
}

async function saveNewSite() {
    const name = document.getElementById('new-site-name').value.trim();
    const value = document.getElementById('new-site-url').value.trim();
    const url = /^https?:\/\//i.test(value) ? value : 'https://' + value;
    const parsed = siteURL(url);
    if (!value || !parsed || /^(?!https?:)[a-z][\w+.-]*:(?!\d)/i.test(value)) {
        return showToast('Enter a valid HTTP or HTTPS address without credentials');
    }
    const main = targetList === 'main';
    if (main && !name) return showToast('Enter a name for this shortcut');
    const list = main ? mainShortcuts : sbShortcuts;
    if (list.some((site, i) => (!isEditing || i !== activeShortcutIndex) && siteURL(site?.url)?.href === parsed.href)) {
        return showToast('That address is already in this list');
    }
    const site = main ? { name, url, customImg: '' } : { url };
    const shouldSync = !document.getElementById('sync-choice').hidden && document.getElementById('sync-site').checked;
    if (isEditing) {
        githubSync.remove('mainShortcuts', list[activeShortcutIndex].url);
        Object.assign(list[activeShortcutIndex], { name, url });
    } else {
        list.push(site);
    }
    if (main) sortShortcutsAlphabetically();
    document.getElementById('search-input').value = '';
    renderGrids();
    closeAddModal();
    const saved = persistShortcuts();
    if (shouldSync) {
        githubSync.add(main ? 'mainShortcuts' : 'sbShortcuts', site);
    } else {
        showToast('Saved on this device');
    }
    await saved;
}

// --- 9. GITHUB `data.json` SYNC & EXPORT ---
function simpleHash(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) {
        h = ((h << 5) - h) + str.charCodeAt(i);
        h |= 0;
    }
    return String(h);
}

// A static host can lag behind a Contents API write. Remember which URLs
// came from the repository so background refreshes preserve local edits.
function mergeAdditions(local, incoming, previous) {
    const known = new Set(previous);
    for (const site of local) known.add(siteURL(site?.url)?.href);
    const merged = [...local];
    for (const site of incoming) {
        const href = siteURL(site?.url)?.href;
        if (href && !known.has(href)) {
            merged.push(site);
            known.add(href);
        }
    }
    return merged;
}

async function loadFromGitHubJSON(forceReload = false) {
    if (forceReload && !confirm('Replace local shortcuts and preferences with the hosted data.json?')) return;
    const revision = shortcutRevision;
    try {
        const res = await fetch('./data.json', { cache: 'no-cache' });
        if (!res.ok) throw new Error('Could not load data.json');
        const rawText = await res.text();
        const currentHash = simpleHash(rawText);
        const lastHash = localStorage.getItem('lastGitHubJsonHash');
        const previous = safeParse(localStorage.getItem('repoUrls'), {});
        if (!forceReload && lastHash === currentHash && previous.main) return;

        const data = JSON.parse(rawText);
        if (!Array.isArray(data.mainShortcuts) || !Array.isArray(data.sbShortcuts)) {
            throw new Error('Invalid shortcuts in data.json');
        }
        const urls = sites => sites.map(site => siteURL(site?.url)?.href);
        localStorage.setItem('repoUrls', JSON.stringify({
            main: urls(data.mainShortcuts), sidebar: urls(data.sbShortcuts)
        }));
        if (!forceReload && lastHash === currentHash) return;

        const fresh = !lastHash && !localMain && !localSb && !shortcutRevision;
        if ((forceReload || fresh) && revision === shortcutRevision) {
            mainShortcuts = data.mainShortcuts;
            sbShortcuts = data.sbShortcuts;
            if (data.prefs) {
                prefs = { ...prefs, ...data.prefs };
                savePreferences();
                updateClock();
            }
            if (data.weatherPrefs) {
                weatherPrefs = { ...weatherPrefs, ...data.weatherPrefs };
                localStorage.setItem('myWeatherPrefs', JSON.stringify(weatherPrefs));
            }
            if (data.wallpaper && data.wallpaper !== 'none') await dbSet('myWallpaper', data.wallpaper);
            syncToggles();
            fetchWeather();
            updateUI();
        } else {
            mainShortcuts = mergeAdditions(mainShortcuts, data.mainShortcuts, previous.main);
            sbShortcuts = mergeAdditions(sbShortcuts, data.sbShortcuts, previous.sidebar);
        }
        sortShortcutsAlphabetically();
        renderGrids();
        await persistShortcuts();
        localStorage.setItem('lastGitHubJsonHash', currentHash);
        if (forceReload) showToast('Reloaded hosted data.json');
    } catch {
        if (forceReload) showToast('Could not load data.json. Check the file and connection.');
    }
}

async function exportData() {
    const data = {
        prefs: { ...prefs, unsplashKey: undefined },
        weatherPrefs: weatherPrefs,
        wallpaper: await dbGet('myWallpaper') || localStorage.getItem('myWallpaper') || 'none',
        sbShortcuts: sbShortcuts,
        mainShortcuts: mainShortcuts
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", url);
    dlAnchorElem.setAttribute("download", "data.json");
    dlAnchorElem.click();
    URL.revokeObjectURL(url);
    showToast("Exported data.json");
}

async function importData(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async function(e) {
        try {
            const data = JSON.parse(e.target.result);
            if (data.prefs) {
                prefs = { ...prefs, ...data.prefs };
                savePreferences();
                updateClock();
            }
            if (data.weatherPrefs) { weatherPrefs = data.weatherPrefs; localStorage.setItem('myWeatherPrefs', JSON.stringify(weatherPrefs)); }
            if (Array.isArray(data.mainShortcuts)) mainShortcuts = data.mainShortcuts;
            if (Array.isArray(data.sbShortcuts)) sbShortcuts = data.sbShortcuts;
            if (data.wallpaper) await dbSet('myWallpaper', data.wallpaper);
            await persistShortcuts();
            window.location.reload();
        } catch(err) { showToast("Invalid JSON file"); }
    };
    reader.readAsText(file);
}

// --- 10. GLOBAL LISTENERS & INSTANT BOOTSTRAP ---
window.addEventListener('keydown', function(e) {
    const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
    if (e.key === '/' && activeTag !== 'input' && activeTag !== 'textarea') {
        e.preventDefault();
        if (document.body.classList.contains('zen-mode')) toggleZenMode();
        document.getElementById('search-input').focus();
    } else if (e.key === 'Escape') {
        contextMenu.style.display = 'none';
        document.querySelectorAll('.menu-trigger.active').forEach(b => b.classList.remove('active'));
        document.getElementById('weather-dropdown').style.display = 'none';
        document.getElementById('weather-menu-btn').setAttribute('aria-expanded', 'false');
        document.getElementById('engine-dropdown').style.display = 'none';
        document.getElementById('engine-btn').setAttribute('aria-expanded', 'false');
        if (!document.getElementById('side-panel').inert) toggleMenu();
        closeAddModal();
        closeWeatherLocModal();
    }
});

window.onclick = function(event) {
    contextMenu.style.display = 'none';
    document.querySelectorAll('.menu-trigger.active').forEach(b => b.classList.remove('active'));
    if (!event.target.closest('#weather-widget')) {
        document.getElementById('weather-dropdown').style.display = 'none';
        document.getElementById('weather-menu-btn').setAttribute('aria-expanded', 'false');
    }
    if (!event.target.closest('.search-container')) {
        document.getElementById('engine-dropdown').style.display = 'none';
        document.getElementById('engine-btn').setAttribute('aria-expanded', 'false');
    }
    const sidePanel = document.getElementById('side-panel');
    if (sidePanel.classList.contains('open') && !event.target.closest('#side-panel') && !event.target.closest('.customize-btn')) {
        toggleMenu();
    }
    if (event.target === document.getElementById('add-site-overlay')) closeAddModal();
    if (event.target === document.getElementById('weather-loc-overlay')) closeWeatherLocModal();
};

// 1. Synchronous Immediate Render (Guarantees page is never blank or frozen)
// Align refreshes with minute boundaries and resume immediately on return.
let clockTimer;
function scheduleClock() {
    clearTimeout(clockTimer);
    if (document.hidden) return;
    updateClock();
    clockTimer = setTimeout(scheduleClock, 60000 - Date.now() % 60000);
}
document.addEventListener('visibilitychange', scheduleClock);
scheduleClock();
syncToggles();
if (!prefs.manualSort) sortShortcutsAlphabetically();
renderGrids();
fetchWeather();
updateUI();

// The synchronous cache normally covers both lists. Read IndexedDB only
// for missing entries and never overwrite an edit made during startup.
(async function hydrateFromDB() {
    const [dbMain, dbSb] = await Promise.all([
        Array.isArray(localMain) ? null : dbGet('myShortcuts'),
        Array.isArray(localSb) ? null : dbGet('mySbShortcuts')
    ]);
    if (!shortcutRevision && (Array.isArray(dbMain) || Array.isArray(dbSb))) {
        if (Array.isArray(dbMain)) mainShortcuts = localMain = dbMain;
        if (Array.isArray(dbSb)) sbShortcuts = localSb = dbSb;
        sortShortcutsAlphabetically();
        renderGrids();
    }
    await loadFromGitHubJSON();
})();
