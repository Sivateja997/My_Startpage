# My Startpage

[Open the start page](https://sivateja997.github.io/My_Startpage/) and choose **Add site**. Right-click a shortcut or open its **…** menu to edit the address, set an image, or remove it. The sidebar has the same menu. In the editor, pick a built-in **Logo** or **Icon**, **Upload image**, or **Use default**. The preview updates immediately. Select **Save changes** to apply it.

For more choices, enter a website address and select **Find site logos**. This checks the website’s favicon and touch icon and asks Google for a favicon using the hostname only. Online icons are saved as links. Built-in choices and uploads work offline.

Drag to reorder. Removed shortcuts have an **Undo** action.

Changes save automatically in this browser, including across tabs and reloads. No account is required for local saves. **Customize → Export data.json** makes a backup before you clear site data or switch browsers.

## Organize shortcuts

Use **Customize → Organize shortcuts** to select links from the grid and sidebar. Enter a folder name and choose **Move to grid**, leave the folder blank to ungroup, or use **To sidebar**. You can also enter a folder when adding or editing a site. Select a folder above the grid to filter it. **Alt + Shift + 1–9** opens the corresponding visible grid shortcut.

- **Similar** compares both lists, ignoring differences such as `www.`, protocol, trailing slashes, and common tracking parameters. You choose which entries to keep.
- **Check links** contacts only the selected addresses after confirmation, including any private links you select. It sends HEAD requests without browser credentials or a referrer. A site may block these requests or hide its status, so the results are advisory. Nothing is removed automatically.
- **Deleted** can restore shortcuts you removed on this device during the last 30 days. Clearing site data also clears recovery copies.
- **GitHub history** lists up to 20 recent versions of `data.json`. Choose a version to review its shortcut count and sample names. Confirming replaces this profile’s non-private shortcuts. With publishing enabled this creates a new update on `main` without rewriting history.

When adding a site, paste the address to suggest a name and preview a matching built-in icon. The page derives suggestions locally from the hostname. **Find site logos** remains an explicit online lookup.

## Profiles and privacy

Switch **Personal** and **Work** at the top of Customize. Work starts empty and has its own [direct link](https://sivateja997.github.io/My_Startpage/?profile=work). Each profile keeps its own shortcuts, preferences, recovery list and GitHub connection. Personal uses the original lists in `data.json`. Publishing from Work adds a `work` section to that same public file.

Check **Private · local only** in the shortcut editor to exclude that link from publishing and exports. A small dot identifies private links. Switching a previously published link to private removes it from the next synced list. Previous commits remain public. Private links are still visible to people using this browser profile. Online logo URLs still contact the image host, so use a built-in icon or upload for local-only artwork.

## Appearance

**Customize → Appearance** adjusts icon size, row spacing, columns, font, accent and labels. Narrow screens limit column counts. Hover-only labels appear on keyboard focus and stay visible on touch screens. Animations respect reduced motion. Automatic brightness uses the wallpaper’s brighter areas to adjust shading, with a fallback shade for images that block sampling.

Appearance stays local by default. After connecting GitHub, **Share my look** publishes layout and wallpaper changes for this profile, including future uploaded images. Custom wallpapers are resized and re-encoded before publication. The shared appearance excludes the Unsplash key, weather location and GitHub credentials. Choose **Use GitHub look** in another browser to follow updates without a token. **Stop sharing** stops future updates on this device. It leaves existing public data and history intact.

## Offline use and new tabs

After one successful online visit over HTTPS or localhost, browsers with service workers can reopen the page offline with saved shortcuts and bundled artwork. External sites, remote images and live weather still need a connection. Choose **Update ready** when a new app version has downloaded. GitHub reads use conditional requests when an ETag is available.

To use the optional Chromium extension, download and extract the repository, open `chrome://extensions` or `edge://extensions`, enable Developer mode, choose **Load unpacked** and select the `extension` folder. The extension requests no permissions. It opens the hosted Personal page so new tabs use the same browser storage as the website. Work remains available from Customize. Disable or remove the extension to restore the previous new-tab behavior.

## Refresh metadata

Every browser can read the public shortcuts and logos from `data.json` on `main` without a token. The page shows cached shortcuts immediately, then checks GitHub on open, every five minutes while visible and when you return after a minute away. A browser without a GitHub snapshot can fall back to the hosted copy. If GitHub is unavailable after a successful check, the browser keeps its saved lists.

In **Customize → Refresh metadata** you can change the schedule to **On open only** or **Manually**. The panel shows when the last check succeeded and which copy it used.

- **Refresh shortcuts** checks GitHub immediately. It never publishes changes. A browser with pending uploads or a conflict must finish syncing first.
- **Icons & weather** reloads online icons and the current forecast if weather is enabled. Uploaded images and built-in logos stay unchanged.
- **Reset from GitHub** replaces this browser’s shortcuts and imports the preferences in the file after confirmation. This option is available when GitHub sync is disconnected. Export a backup first if you need to keep local edits.

Browsers without publishing enabled keep local additions and edits. Once a browser has a snapshot, it also remembers local removals and follows GitHub changes to unedited entries. The first refresh after upgrading may restore a previously removed link because older versions did not track the GitHub copy.

## GitHub sync

In **Customize → GitHub sync**, enter a [fine-grained GitHub token](https://github.com/settings/personal-access-tokens/new) limited to **Sivateja997/My_Startpage** with **Contents → Read and write**. Use a short expiration. The token must allow commits to `main`. No separate service is required.

Choose **Publish this browser’s shortcuts** to replace the GitHub lists, or **Use GitHub’s shortcuts** to replace this browser's lists. Export a backup first if you need both. After connecting, additions, edits, images, removals and undo automatically update the non-private shortcut lists for this profile in `data.json`. **Names, full URLs and images become public, including in Git history.** Keep sensitive links and images out of synced lists.

By default, re-enter the token after reloading the page. **Remember in this browser** opts into storing it encrypted in IndexedDB with a non-exportable key on the same device. Only enable this on a trusted browser and origin. Scripts on the same origin can use that key, including other GitHub Pages projects on the same host. **Disconnect** clears the saved credential and keeps local shortcuts. You can also [revoke a token on GitHub](https://github.com/settings/personal-access-tokens).

The footer shows sync status and opens the relevant settings. Offline edits retry when connected. Changes to different links merge against the last GitHub snapshot. If edits conflict or the original snapshot is missing, **Review changes** lets you choose which list to keep. A 403 error can indicate missing Contents write permission, branch protection or rate limiting.

## Development

Serve the site with `python3 -m http.server 3000 --bind 127.0.0.1`. No build is required. Run `python3 tests/test_startpage.py -v` with Playwright for Python and Chromium installed. The tests simulate GitHub responses and require no live token.

When releasing changes to the app shell, bump the cache version in `sw.js` and keep its asset list in sync with `index.html`. The worker only caches the listed static files.

The default wallpaper is bundled. Optional rotating photos come from Unsplash and weather from Open-Meteo. Inter, Lucide and Simple Icons licenses are in `assets/`.
