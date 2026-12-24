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
const DB_NAME = profilePrefix + 'MyStartpageDB';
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
            tx.oncomplete = () => resolve(true);
            tx.onabort = () => reject(tx.error);
        });
    } catch (e) {
        try {
            profileStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
            return true;
        } catch { return false; }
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
        return safeParse(profileStorage.getItem(key), null);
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
    ...safeParse(profileStorage.getItem('myPrefs'), {})
};

let weatherPrefs = {
    lat: 38.9136,
    lon: -94.3788,
    name: "Lee's Summit",
    unit: "fahrenheit",
    ...safeParse(profileStorage.getItem('myWeatherPrefs'), {})
};

let localMain = safeParse(profileStorage.getItem('myShortcuts'), null);
let mainShortcuts = (Array.isArray(localMain)) ? localMain : workProfile ? [] : [...DEFAULT_MAIN_SHORTCUTS];

let localSb = safeParse(profileStorage.getItem('mySbShortcuts'), null);
let sbShortcuts = (Array.isArray(localSb)) ? localSb : workProfile ? [] : [...DEFAULT_SB_SHORTCUTS];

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
    'hibid.com': 'gavel', 'instagram.com': 'instagram', 'x.com': 'x',
    'reddit.com': 'reddit', 'twitch.tv': 'twitch', 'discord.com': 'discord',
    'paypal.com': 'paypal', 'linkedin.com': 'linkedin',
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
    setTimeout(() => toast.remove(), 4500);
    return toast;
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
async function fetchWeather(force = false) {
    const { name, lat, lon, unit } = weatherPrefs;
    document.getElementById('weather-loc-name').textContent = name;
    document.querySelector('#weather-dropdown button').textContent =
        unit === 'fahrenheit' ? 'Switch to Celsius' : 'Switch to Fahrenheit';
    const query = new URLSearchParams({
        latitude: lat, longitude: lon, current_weather: true, timezone: 'auto',
        daily: 'temperature_2m_max,temperature_2m_min', temperature_unit: unit
    }).toString();
    if (!prefs.weatherOn || (!force && query === lastForecast)) return;
    lastForecast = query;
    const symbol = document.querySelector('#w-icon use');
    const temp = document.getElementById('w-temp');
    const condition = document.getElementById('w-cond');
    const range = document.getElementById('w-highlow');
    try {
        const res = await fetch('https://api.open-meteo.com/v1/forecast?' + query, {signal: AbortSignal.timeout(8000), cache: force ? 'no-store' : 'default'});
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
    let state = safeParse(profileStorage.getItem('myTablissState'), {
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
                    profileStorage.setItem('myTablissState', JSON.stringify(state));
                    return { url: state.liveUrl, credit: state.liveCredit };
                }
            } catch (e) {}
        }
        state.index = ( (state.index || 0) + 1 ) % TABLISS_WALLPAPERS.length;
        state.liveUrl = null;
        state.liveCredit = null;
        state.lastChanged = now;
        profileStorage.setItem('myTablissState', JSON.stringify(state));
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
        adjustBrightness(scene.url);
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
    githubSync.lookChanged();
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
    profileStorage.setItem('myPrefs', JSON.stringify(prefs));
    githubSync.lookChanged();
}

// --- 5. SHORTCUTS & RENDERING ---
function siteURL(value) {
    try {
        const url = new URL(value);
        if (['http:', 'https:'].includes(url.protocol) && !url.username && !url.password) return url;
    } catch { /* Ignore invalid entries in imported files. */ }
    return null;
}

function shortcutIcon(site, domain, refresh = false) {
    if (typeof site.customImg === 'string' && site.customImg.startsWith('logo:')) return bundledLogo(site.customImg);
    if (!site.customImg && (prefs.svgIcons || site.private)) return icon(ICONS[domain] || 'globe');
    const img = new Image();
    img.alt = '';
    img.draggable = false;
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    const src = /^(data:image\/|https:\/\/)/i.test(site.customImg)
        ? site.customImg
        : 'https://www.google.com/s2/favicons?domain=' + encodeURIComponent(domain) + '&sz=64';
    const fresh = refresh && src.startsWith('https://') && siteURL(src);
    if (fresh) fresh.searchParams.set('_refresh', Date.now());
    img.onerror = () => {
        // Some image hosts reject extra parameters on signed links.
        if (fresh && img.src === fresh.href) img.src = src;
        else img.replaceWith(icon(ICONS[domain] || 'globe'));
    };
    img.src = fresh ? fresh.href : src;
    return img;
}

function sortShortcutsAlphabetically(sites = mainShortcuts) {
    if (!prefs.manualSort && Array.isArray(sites)) {
        sites.sort((a, b) => String(a.name || '').toLowerCase().localeCompare(String(b.name || '').toLowerCase()));
    }
}

async function resetSort() {
    prefs.manualSort = false;
    savePreferences();
    sortShortcutsAlphabetically();
    renderGrids();
    if (await persistShortcuts()) showToast("Shortcuts sorted alphabetically");
}

let shortcutRevision = 0;
async function persistShortcuts(publish = true) {
    shortcutRevision++;
    const cached = [];
    for (const [key, value] of [['myShortcuts', mainShortcuts], ['mySbShortcuts', sbShortcuts]]) {
        try {
            profileStorage.setItem(key, JSON.stringify(value));
            cached.push(true);
        } catch {
            profileStorage.removeItem(key);
            cached.push(false);
        }
    }
    const writes = Promise.all([dbSet('myShortcuts', mainShortcuts), dbSet('mySbShortcuts', sbShortcuts)]);
    // Mark the cached edit before navigation can interrupt the database writes.
    if (publish && cached.every(Boolean)) githubSync.changed();
    const stored = await writes;
    if (stored.some((ok, i) => !ok && !cached[i])) {
        showToast('Browser storage is full. Export your shortcuts before leaving.');
        return false;
    }
    if (publish && !cached.every(Boolean)) githubSync.changed();
    return true;
}

// Keep already-open start page tabs up to date without triggering new writes.
window.addEventListener('storage', event => {
    if (!['myShortcuts', 'mySbShortcuts'].includes(storageEventKey(event))) return;
    const list = safeParse(profileStorage.getItem(storageEventKey(event)), null);
    if (!Array.isArray(list)) return;
    shortcutRevision++;
    if (storageEventKey(event) === 'myShortcuts') mainShortcuts = list;
    else sbShortcuts = list;
    renderGrids();
});

let activeSite = null;
let draftImage = null;
let targetList = 'main';
const contextMenu = document.getElementById('context-menu');
let draggedIndex = null;
let draggedType = null;

function renderList(container, sites, type, refreshIcons) {
    const main = type === 'main';
    const fragment = document.createDocumentFragment();
    sites.forEach((site, index) => {
        if (main && currentFolder && site?.folder !== currentFolder) return;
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
        link.title = name + (site.private ? ' · Private' : '');
        if (site.private) item.classList.add('private-link');
        link.draggable = false;
        link.append(shortcutIcon(site, domain, refreshIcons));
        const action = document.createElement('button');
        if (main) {
            item.dataset.name = name.toLowerCase();
            const label = document.createElement('span');
            label.className = 'shortcut-label';
            label.textContent = name;
            link.append(label);
        } else {
            link.setAttribute('aria-label', name);
        }
        item.oncontextmenu = event => openContextMenu(event, site, type);
        action.className = 'menu-trigger';
        action.setAttribute('aria-label', 'Options for ' + name);
        action.append(icon('ellipsis'));
        action.onclick = item.oncontextmenu;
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

function renderGrids(refreshIcons = false) {
    drawFolders();
    renderList(document.getElementById('shortcut-grid'), mainShortcuts, 'main', refreshIcons);
    renderList(document.getElementById('left-sidebar'), sbShortcuts, 'sidebar', refreshIcons);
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
    updateLockButtonUI();
}

async function updateUI() {
    applyLayout();
    drawFolders();
    adjustBrightness(null);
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
        let savedBg = await dbGet('myWallpaper') || profileStorage.getItem('myWallpaper') || 'none';
        if (savedBg && savedBg !== 'none') {
            bgLayer.style.backgroundImage = `url('${savedBg}')`;
            adjustBrightness(savedBg);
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

// --- 7. WEATHER ACTIONS ---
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
    profileStorage.setItem('myWeatherPrefs', JSON.stringify(weatherPrefs));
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
                profileStorage.setItem('myWeatherPrefs', JSON.stringify(weatherPrefs));
                fetchWeather();
                closeWeatherLocModal();
                showToast(`Weather set to ${weatherPrefs.name}`);
            } else { showToast("Location not found"); }
        } catch (e) { showToast("Error connecting to weather service"); }
    }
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

function sitesFor(type) {
    return type === 'main' ? mainShortcuts : sbShortcuts;
}

function openContextMenu(event, site, type) {
    event.preventDefault(); event.stopPropagation();
    document.querySelectorAll('.menu-trigger.active').forEach(b => b.classList.remove('active'));
    const triggerBtn = event.currentTarget && event.currentTarget.classList && event.currentTarget.classList.contains('menu-trigger') ? event.currentTarget : null;
    if (triggerBtn) triggerBtn.classList.add('active');

    activeSite = site;
    targetList = type;
    contextMenu.style.display = 'block';
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX || bounds.left;
    const y = event.clientY || bounds.bottom;
    contextMenu.style.left = Math.max(8, Math.min(x + 8, innerWidth - contextMenu.offsetWidth - 8)) + 'px';
    contextMenu.style.top = Math.max(8, Math.min(y + 8, innerHeight - contextMenu.offsetHeight - 8)) + 'px';
}

async function executeMenuAction(action) {
    const sc = activeSite;
    const type = targetList;
    const list = sitesFor(type);
    const idx = list.indexOf(sc);
    if (idx < 0) return;
    contextMenu.style.display = 'none';
    document.querySelectorAll('.menu-trigger.active').forEach(b => b.classList.remove('active'));

    if (action === 'new-tab') { window.open(sc.url, '_blank'); }
    else if (action === 'new-window') { window.open(sc.url, '_blank', 'height=800,width=1200'); }
    else if (action === 'private') { showToast("Use browser right-click > Open in New Private Window"); }
    else if (action === 'edit') openAddModal(type, sc);
    else if (action === 'image') document.getElementById('shortcut-image-input').click();
    else if (action === 'delete') {
        const records = archive([{ site: sc, type }]);
        if (!records) return;
        list.splice(idx, 1);
        renderGrids();
        if (!await persistShortcuts(!sc.private)) return;
        showToast(`Removed “${sc.name || sc.url}”`, async () => {
            const current = sitesFor(type);
            if (current.some(site => siteURL(site.url)?.href === siteURL(sc.url)?.href)) return;
            current.splice(idx, 0, sc);
            if (type === 'main') sortShortcutsAlphabetically();
            renderGrids();
            await persistShortcuts(!sc.private);
            forgetDeleted(records[0].id);
        });
    }
}

// Reuse the bundled SVG symbols. Save the selection as a short identifier
// in customImg so the same choice works in backups, GitHub and offline.
const BRANDS = {
    google: ['Google', '#6ea8ff'], youtube: ['YouTube', '#ff4040'],
    github: ['GitHub', '#ffffff'], gmail: ['Gmail', '#ff6961'],
    amazon: ['Amazon', '#ffae42'], spotify: ['Spotify', '#1ed760'],
    netflix: ['Netflix', '#ff3843'], facebook: ['Facebook', '#529dff'],
    whatsapp: ['WhatsApp', '#42de80'], instagram: ['Instagram', '#ff73a5'],
    x: ['X', '#ffffff'], reddit: ['Reddit', '#ff6a36'],
    discord: ['Discord', '#919aff'], twitch: ['Twitch', '#b17aff'],
    linkedin: ['LinkedIn', '#5cb5fa'], paypal: ['PayPal', '#53b9ff'],
    microsoftoutlook: ['Outlook', '#58b4ff'], messenger: ['Messenger', '#948cff'],
    appletv: ['Apple TV', '#ffffff'], disney: ['Disney+', '#78deef'],
    hulu: ['Hulu', '#1ce783'], max: ['Max', '#94abff'],
    youtubemusic: ['YouTube Music', '#ff4949'], walmart: ['Walmart', '#ffc220']
};
const SYMBOLS = {
    globe: 'Globe', 'map-pin': 'Location', 'mountain-snow': 'Mountains',
    'car-front': 'Car', gavel: 'Auction', 'badge-check': 'Verified',
    'chart-candlestick': 'Trading', zap: 'Energy', flame: 'Fire',
    droplet: 'Water', sprout: 'Plant', cat: 'Cat',
    clapperboard: 'Cinema', film: 'Film', projector: 'Projector',
    ticket: 'Ticket', popcorn: 'Popcorn', image: 'Photo',
    cloud: 'Cloud', sun: 'Sun', moon: 'Moon', magnet: 'Magnet',
    'hard-drive-download': 'Downloads', 'lock-keyhole': 'Lock'
};

function bundledLogo(value) {
    const [, style, name] = value.split(':');
    if (!Object.hasOwn(BRANDS, name) && !Object.hasOwn(SYMBOLS, name)) return icon('globe');
    const svg = icon(name);
    if (style === 'color') svg.style.color = BRANDS[name]?.[1] || 'var(--accent)';
    else svg.style.color = style === 'peach' ? 'var(--accent)' : 'white';
    return svg;
}

const logoGrid = document.getElementById('logo-options');
const siteLogos = document.getElementById('site-logos');
const findLogos = document.getElementById('find-logos');
const lookupStatus = document.getElementById('lookup-status');
const addressField = document.getElementById('new-site-url');
let logoHost = '';
let lookupVersion = 0;

function logoButton(value, label, artwork) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'logo-option';
    button.dataset.logo = value;
    button.title = label;
    button.setAttribute('aria-label', label);
    button.setAttribute('aria-pressed', draftImage === value);
    button.append(artwork);
    button.onclick = () => setDraftImage(value);
    return button;
}

function renderLogoGrid(group) {
    for (const button of document.querySelectorAll('.logo-filters button')) {
        button.setAttribute('aria-pressed', button.dataset.group === group);
    }
    const brands = group === 'brands';
    const options = brands ? BRANDS : SYMBOLS;
    logoGrid.replaceChildren(...Object.keys(options).map(name => {
        const value = 'logo:' + (brands ? 'color:' : 'white:') + name;
        return logoButton(value, brands ? BRANDS[name][0] : SYMBOLS[name], bundledLogo(value));
    }));
}

function updateLogoHost() {
    const value = addressField.value.trim();
    const url = siteURL(/^https?:\/\//i.test(value) ? value : 'https://' + value);
    const host = url?.hostname || '';
    if (host === logoHost) return;
    logoHost = host;
    lookupVersion++;
    lookupStatus.textContent = '';
    siteLogos.replaceChildren();
    const name = ICONS[host.replace(/^www\./, '')];
    if (Object.hasOwn(BRANDS, name) || Object.hasOwn(SYMBOLS, name)) {
        const title = BRANDS[name]?.[0] || SYMBOLS[name];
        // Offer two additional treatments of the site's mark, distinct from the grid.
        const styles = BRANDS[name] && BRANDS[name][1] !== '#ffffff' ? ['white', 'peach'] : ['peach'];
        for (const style of styles) {
            const logo = 'logo:' + style + ':' + name;
            siteLogos.append(logoButton(logo, title + ' · ' + style, bundledLogo(logo)));
        }
    }
    siteLogos.hidden = !siteLogos.childElementCount;
    findLogos.disabled = !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(host) || /\.(local|localhost|internal)$/i.test(host);
    refreshLogoPreview();
}

function refreshLogoPreview() {
    const domain = logoHost.replace(/^www\./, '');
    const preview = draftImage ? shortcutIcon({customImg: draftImage}, domain) : icon(ICONS[domain] || 'globe');
    document.getElementById('icon-preview').replaceChildren(preview);
    document.getElementById('clear-image').hidden = !draftImage;
    for (const button of document.querySelectorAll('.logo-option')) {
        button.setAttribute('aria-pressed', button.dataset.logo === draftImage);
    }
}

function setDraftImage(value) {
    draftImage = value;
    refreshLogoPreview();
}

for (const button of document.querySelectorAll('.logo-filters button')) {
    button.onclick = () => renderLogoGrid(button.dataset.group);
}
addressField.addEventListener('input', updateLogoHost);

// Do not make network requests while the user types. Only send the hostname,
// never the pasted path, query string or fragment. Ignore late results.
findLogos.onclick = async () => {
    const version = ++lookupVersion;
    findLogos.disabled = true;
    lookupStatus.textContent = 'Looking for site logos…';
    const sources = [
        ['Site icon', 'https://' + logoHost + '/favicon.ico'],
        ['Touch icon', 'https://' + logoHost + '/apple-touch-icon.png'],
        ['Google favicon', 'https://www.google.com/s2/favicons?domain=' + logoHost + '&sz=128']
    ];
    let found = 0;
    await Promise.all(sources.map(async ([label, src]) => {
        const image = new Image();
        image.alt = '';
        image.referrerPolicy = 'no-referrer';
        image.src = src;
        const timeout = setTimeout(() => image.removeAttribute('src'), 8000);
        try { await image.decode(); } catch { return; }
        finally { clearTimeout(timeout); }
        if (version !== lookupVersion || image.naturalWidth < 8) return;
        siteLogos.append(logoButton(src, label, image));
        siteLogos.hidden = false;
        found++;
    }));
    if (version !== lookupVersion) return;
    findLogos.disabled = !!found;
    lookupStatus.textContent = found ? '' : 'No site logos found. Pick a built-in logo or upload an image.';
};

async function applyCustomImage(event) {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    const site = activeSite;
    const type = targetList;
    const inEditor = draftImage !== null;
    const save = document.querySelector('#add-site-overlay .btn-save');
    if (inEditor) save.disabled = true;
    const src = URL.createObjectURL(file);
    try {
        const img = new Image();
        img.src = src;
        await img.decode();
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 128;
        const scale = 128 / Math.max(img.naturalWidth, img.naturalHeight);
        const width = img.naturalWidth * scale;
        const height = img.naturalHeight * scale;
        canvas.getContext('2d').drawImage(img, (128 - width) / 2, (128 - height) / 2, width, height);
        const image = canvas.toDataURL('image/webp', 0.86);
        if (inEditor) {
            if (draftImage !== null && activeSite === site) setDraftImage(image);
        } else if (sitesFor(type).includes(site)) {
            site.customImg = image;
            renderGrids();
            if (await persistShortcuts(!site.private)) showToast('Shortcut image saved');
        }
    } catch {
        showToast('Could not load that image. Try a different file.');
    } finally {
        URL.revokeObjectURL(src);
        save.disabled = false;
    }
}

function openAddModal(listType, site = null) {
    targetList = listType;
    activeSite = site;
    const main = listType === 'main';
    const name = document.getElementById('new-site-name');
    const url = document.getElementById('new-site-url');
    document.getElementById('modal-title').textContent = site ? 'Edit site' : main ? 'Add site' : 'Add to sidebar';
    name.value = site?.name || '';
    name.dataset.suggestion = '';
    ui('site-folder').hidden = !main;
    ui('site-folder').value = site?.folder || (site ? '' : currentFolder);
    ui('site-private').checked = !!site?.private;
    ui('privacy-note').hidden = !site?.private;
    ui('similar-site').textContent = '';
    name.parentElement.hidden = !main;
    url.value = site?.url || '';
    draftImage = site?.customImg || '';
    logoHost = null;
    updateLogoHost();
    const chosen = draftImage.startsWith('logo:') ? draftImage.split(':')[2] : null;
    renderLogoGrid(Object.hasOwn(SYMBOLS, chosen) ? 'symbols' : 'brands');
    document.getElementById('add-site-overlay').style.display = 'flex';
    (main ? name : url).focus();
}

function closeAddModal() {
    lookupVersion++;
    draftImage = null;
    document.getElementById('add-site-overlay').style.display = 'none';
}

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
    const list = sitesFor(targetList);
    if (draftImage === null || document.querySelector('#add-site-overlay .btn-save').disabled) return;
    if (activeSite && !list.includes(activeSite)) {
        return showToast('This shortcut changed in another tab. Reopen it to edit.');
    }
    if (list.some(site => site !== activeSite && siteURL(site?.url)?.href === parsed.href)) {
        return showToast('That address is already in this list');
    }
    const site = activeSite || {};
    const isPrivate = ui('site-private').checked;
    const publish = !isPrivate || !!activeSite && !site.private;
    if (activeSite?.private && !isPrivate && githubSync.enabled &&
        !confirm('Publish this private shortcut, its full address and image to public GitHub history?')) return;
    if (isPrivate) site.private = true;
    else delete site.private;
    const folder = ui('site-folder').value.trim();
    if (main && folder) site.folder = folder;
    else delete site.folder;
    if (main && currentFolder) currentFolder = folder;
    site.url = url;
    if (main) site.name = name;
    if (main || draftImage) site.customImg = draftImage;
    else delete site.customImg;
    if (!activeSite) list.push(site);
    if (main) sortShortcutsAlphabetically();
    renderGrids();
    closeAddModal();
    if (!await persistShortcuts(publish)) return;
    if (isPrivate) return showToast('Private shortcut saved locally');
    if (githubSync.connected) showToast('Saved locally · Syncing…').dataset.sync = '';
    else if (githubSync.enabled) showToast('Saved locally. Reconnect in GitHub sync to publish.');
    else showToast('Saved in this browser');
}

// --- 9. READ-ONLY REFRESH, BACKUPS AND RESTORE ---
// Use the previous GitHub lists to distinguish personal edits from cached
// records. URLs identify shortcuts. Keep local changes on a collision.
function mergeShortcuts(local, previous, incoming, defaults) {
    const id = site => siteURL(site?.url)?.href;
    const byURL = sites => new Map(sites.map(site => [id(site), site]));
    // Older browsers have no snapshot. Defaults help identify unchanged
    // entries, but absence from that cache does not prove a local deletion.
    const base = byURL(previous || defaults);
    const remote = byURL(incoming);
    const localURLs = new Set(local.map(id));
    const result = [];
    for (const site of local) {
        const key = id(site);
        const original = base.get(key);
        if (site.private || !original || site.folder !== original.folder || site.name !== original.name || (site.customImg || '') !== (original.customImg || '')) {
            result.push(site);
        } else if (remote.has(key)) {
            result.push(remote.get(key));
        }
    }
    for (const site of incoming) {
        const key = id(site);
        if (!localURLs.has(key) && (!previous || !base.has(key))) result.push(site);
    }
    return result;
}

async function applyShortcutData(data, previous, replace, loadSettings) {
    if (loadSettings) {
        if (data.prefs) {
            prefs = { ...prefs, ...data.prefs };
            savePreferences();
            updateClock();
        }
        if (data.weatherPrefs) {
            weatherPrefs = { ...weatherPrefs, ...data.weatherPrefs };
            profileStorage.setItem('myWeatherPrefs', JSON.stringify(weatherPrefs));
        }
        if (data.wallpaper && data.wallpaper !== 'none') await dbSet('myWallpaper', data.wallpaper);
        syncToggles();
        fetchWeather();
        updateUI();
    }
    const main = replace ? keepPrivate(mainShortcuts, data.mainShortcuts) : mergeShortcuts(
        mainShortcuts, previous?.mainShortcuts, data.mainShortcuts, DEFAULT_MAIN_SHORTCUTS);
    const sidebar = replace ? keepPrivate(sbShortcuts, data.sbShortcuts) : mergeShortcuts(
        sbShortcuts, previous?.sbShortcuts, data.sbShortcuts, DEFAULT_SB_SHORTCUTS);
    sortShortcutsAlphabetically(main);
    if (!replace && JSON.stringify(main) === JSON.stringify(mainShortcuts) &&
        JSON.stringify(sidebar) === JSON.stringify(sbShortcuts)) return;
    mainShortcuts = main;
    sbShortcuts = sidebar;
    renderGrids();
    if (!await persistShortcuts(false)) throw new Error('Could not save the refreshed shortcuts.');
}

document.getElementById('refresh-visuals').onclick = () => {
    renderGrids(true);
    fetchWeather(true);
    showToast(prefs.weatherOn ? 'Refreshing icons and weather…' : 'Refreshing icons…');
};

async function exportData() {
    const data = {
        prefs: { ...prefs, unsplashKey: undefined },
        weatherPrefs: weatherPrefs,
        wallpaper: await dbGet('myWallpaper') || profileStorage.getItem('myWallpaper') || 'none',
        ...publicLists()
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
    if (githubSync.enabled && !confirm('Import and publish these shortcuts and images to public GitHub history?')) return;
    const reader = new FileReader();
    reader.onload = async function(e) {
        try {
            const data = JSON.parse(e.target.result);
            if (data.prefs) {
                prefs = { ...prefs, ...data.prefs };
                savePreferences();
                updateClock();
            }
            if (data.weatherPrefs) { weatherPrefs = data.weatherPrefs; profileStorage.setItem('myWeatherPrefs', JSON.stringify(weatherPrefs)); }
            if (Array.isArray(data.mainShortcuts)) mainShortcuts = keepPrivate(mainShortcuts, data.mainShortcuts);
            if (Array.isArray(data.sbShortcuts)) sbShortcuts = keepPrivate(sbShortcuts, data.sbShortcuts);
            if (data.wallpaper) await dbSet('myWallpaper', data.wallpaper);
            if (await persistShortcuts()) window.location.reload();
        } catch(err) { showToast("Invalid JSON file"); }
    };
    reader.readAsText(file);
}

// --- 10. GLOBAL LISTENERS & INSTANT BOOTSTRAP ---
window.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        contextMenu.style.display = 'none';
        document.querySelectorAll('.menu-trigger.active').forEach(b => b.classList.remove('active'));
        document.getElementById('weather-dropdown').style.display = 'none';
        document.getElementById('weather-menu-btn').setAttribute('aria-expanded', 'false');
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
initFeatures();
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
    githubSync.start(!localMain && !localSb && !shortcutRevision);
})();
