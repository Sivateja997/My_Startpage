# My Startpage

[Open the start page](https://sivateja997.github.io/My_Startpage/) and choose **Add site**. Right-click a shortcut or open its **…** menu to edit the address, set an image, or remove it. The sidebar has the same menu. In the editor, pick a built-in **Logo** or **Icon**, **Upload image**, or **Use default**. The preview updates immediately. Select **Save changes** to apply it.

For more choices, enter a website address and select **Find site logos**. This checks the website’s favicon and touch icon and asks Google for a favicon using the hostname only. Online icons are saved as links. Built-in choices and uploads work offline.

Drag to reorder. Removed shortcuts have an **Undo** action.

Changes save automatically in this browser, including across tabs and reloads. No account is required for local saves. **Customize → Export data.json** makes a backup before you clear site data or switch browsers.

## Refresh metadata

Every browser can read the public shortcuts and logos from `data.json` on `main` without a token. The page shows cached shortcuts immediately, then checks GitHub on open, every five minutes while visible and when you return after a minute away. A browser without a GitHub snapshot can fall back to the hosted copy. If GitHub is unavailable after a successful check, the browser keeps its saved lists.

In **Customize → Refresh metadata** you can change the schedule to **On open only** or **Manually**. The panel shows when the last check succeeded and which copy it used.

- **Refresh shortcuts** checks GitHub immediately. It never publishes changes. A browser with pending uploads or a conflict must finish syncing first.
- **Icons & weather** reloads online icons and the current forecast if weather is enabled. Uploaded images and built-in logos stay unchanged.
- **Reset from GitHub** replaces this browser’s shortcuts and imports the preferences in the file after confirmation. This option is available when GitHub sync is disconnected. Export a backup first if you need to keep local edits.

Browsers without publishing enabled keep local additions and edits. Once a browser has a snapshot, it also remembers local removals and follows GitHub changes to unedited entries. The first refresh after upgrading may restore a previously removed link because older versions did not track the GitHub copy.

## GitHub sync

In **Customize → GitHub sync**, enter a [fine-grained GitHub token](https://github.com/settings/personal-access-tokens/new) limited to **Sivateja997/My_Startpage** with **Contents → Read and write**. Use a short expiration. The token must allow commits to `main`. No separate service is required.

Choose **Publish this browser’s shortcuts** to replace the GitHub lists, or **Use GitHub’s shortcuts** to replace this browser's lists. Export a backup first if you need both. After connecting, additions, edits, images, removals, and undo automatically update the two shortcut lists in `data.json`. **Names, full URLs and images become public, including in Git history.** Keep sensitive links and images out of synced lists.

By default, re-enter the token after reloading the page. **Remember in this browser** opts into storing it encrypted in IndexedDB with a non-exportable key on the same device. Only enable this on a trusted browser and origin. Scripts on the same origin can use that key, including other GitHub Pages projects on the same host. **Disconnect** clears the saved credential and keeps local shortcuts. You can also [revoke a token on GitHub](https://github.com/settings/personal-access-tokens).

Offline edits retry when connected. If GitHub changed in the meantime, **Review changes** lets you choose which list to keep. A 403 error can indicate missing Contents write permission, branch protection or rate limiting.

## Development

Serve the site with `python3 -m http.server 3000 --bind 127.0.0.1`. No build is required. Run `python3 tests/test_startpage.py -v` with Playwright for Python and Chromium installed. The tests simulate GitHub responses and require no live token.

The default wallpaper is bundled. Optional rotating photos come from Unsplash and weather from Open-Meteo. Inter, Lucide and Simple Icons licenses are in `assets/`.
