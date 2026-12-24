// Keep the original keys for existing Personal profiles. Each tab stays on
// the profile in its URL, including while another tab is publishing.
const workProfile = new URLSearchParams(location.search).get('profile') === 'work';
const profilePrefix = workProfile ? 'My_Startpage:work:' : '';
const profileStorage = {
    getItem: key => localStorage.getItem(profilePrefix + key),
    setItem: (key, value) => localStorage.setItem(profilePrefix + key, value),
    removeItem: key => localStorage.removeItem(profilePrefix + key)
};
function storageEventKey(event) {
    return event.key?.startsWith(profilePrefix) ? event.key.slice(profilePrefix.length) : null;
}

function profileData(file) {
    return workProfile ? file.work ?? { mainShortcuts: [], sbShortcuts: [] } : file;
}

function publicLists() {
    const shared = site => !site.private;
    return {
        mainShortcuts: mainShortcuts.filter(shared),
        sbShortcuts: sbShortcuts.filter(shared)
    };
}

const shortcutId = site => siteURL(site?.url)?.href;

function keepPrivate(local, incoming) {
    const personal = local.filter(site => site.private);
    const hidden = new Set(personal.map(shortcutId));
    return incoming.filter(site => !hidden.has(shortcutId(site))).concat(personal);
}

// Reconcile independent edits using the GitHub file that both devices
// started from. Ambiguous changes must go through the review UI.
function mergePublished(base, local, remote) {
    const byAddress = list => new Map(list.map(site => [shortcutId(site), site]));
    const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
    const conflict = () => {
        throw Object.assign(new Error('Both devices edited the same shortcuts.'), { conflict: true });
    };
    if (!base) conflict();
    const result = {};
    for (const key of ['mainShortcuts', 'sbShortcuts']) {
        const original = byAddress(base[key]);
        const mine = byAddress(local[key]);
        const theirs = byAddress(remote[key]);
        const merged = new Map();
        for (const id of new Set([...mine.keys(), ...theirs.keys()])) {
            const before = original.get(id);
            const a = mine.get(id);
            const b = theirs.get(id);
            if (!same(a, before) && !same(b, before) && !same(a, b)) conflict();
            const chosen = same(a, before) ? b : a;
            if (chosen) merged.set(id, chosen);
        }
        // Respect an independent reorder on either device.
        const common = map => [...map.keys()].filter(id => original.has(id) && mine.has(id) && theirs.has(id));
        const order = common(original);
        const left = common(mine);
        const right = common(theirs);
        if (!same(order, left) && !same(order, right) && !same(left, right)) conflict();
        const first = same(order, left) ? theirs : mine;
        result[key] = [...new Set([...first.keys(), ...merged.keys()])]
            .filter(id => merged.has(id)).map(id => merged.get(id));
    }
    return result;
}
