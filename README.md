# My Startpage

[Open the start page](https://sivateja997.github.io/My_Startpage/) and choose **Add site**. Right-click a shortcut or open its **…** menu to edit the address, set an image, or remove it. The sidebar has the same menu. Use **Choose image** in the editor to preview an icon or **Use default** to reset it. Drag to reorder. Removed shortcuts have an **Undo** action.

Changes save automatically in this browser, including across tabs and reloads. No account is required for local saves. **Customize → Export data.json** makes a backup before you clear site data or switch browsers.

## One-time owner setup

To also update GitHub automatically, set up a GitHub App and a Cloudflare Worker once. GitHub Pages is public and cannot safely hold a write credential. The Worker uses the App to update only the two shortcut lists in `Sivateja997/My_Startpage/data.json` on `main`. Each browser signs its requests with a non-exportable key stored in IndexedDB. There is no personal access token to paste or reconnect.

**Public data:** Everyone can read synced names, full addresses, and shortcut images, including old versions in Git history. Remove private links, sign-in URLs, and sensitive images before enabling sync. The Worker preserves other fields in the repository file. Browser-specific preferences, API keys and wallpapers aren't uploaded.

### 1. Create a GitHub App

1. Open [New GitHub App](https://github.com/settings/apps/new) under the repository owner. Choose a unique name and use `https://sivateja997.github.io/My_Startpage/` as the homepage.
2. Disable **Webhook → Active**. No callback, user authorization or webhook is required.
3. Under **Repository permissions**, grant **Contents → Read and write**. Leave the other permissions at their defaults. Choose **Only on this account** and create the app.
4. Note the numeric **App ID**. Under **Private keys**, select **Generate a private key**. Keep the downloaded PEM file outside this repository. The key grants write access to installed repositories.
5. Select **Install App**, choose your account, then **Only select repositories → My_Startpage**. Install. The app needs permission to commit directly to `main`.

### 2. Deploy the Worker

Use a Cloudflare account and a computer with Node.js 22 or newer. Download the merged repository and open a terminal in its root. Run these commands, following the browser login prompt.

```sh
cd worker
npx wrangler@4 login
npx wrangler@4 deploy
```

Copy the deployed address, for example `https://my-startpage-sync.yourname.workers.dev`. No secret belongs in the repository, the start page, a chat or a screenshot.

Open **Cloudflare → Workers & Pages → my-startpage-sync → Settings → Variables and Secrets**. Add these values and deploy the changes. Leave the Worker on its default HTTPS workers.dev address.

| Name | Type | Value |
| --- | --- | --- |
| `APP_ID` | Text | The numeric GitHub App ID, distinct from the client ID |
| `PRIVATE_KEY` | Secret | The complete downloaded PEM file contents, including the BEGIN and END lines and line breaks |
| `DEVICE_KEYS` | Text | Open the [live page](https://sivateja997.github.io/My_Startpage/) in your browser and select **Customize → GitHub sync → Copy ID**. Paste that public ID here. |

The Worker rejects unsigned requests and unapproved browsers. Never approve an ID supplied by someone else. Only use an origin where you trust all hosted scripts, since GitHub Pages projects on the same account share browser storage.

### 3. Enable your browser

1. Back in **Customize → GitHub sync**, paste your Worker URL. Make a backup before choosing the initial list.
2. Choose **Publish this browser’s shortcuts** to keep all the links and images currently in your browser, including previously queued additions. This replaces the repository's two lists. Or choose **Use GitHub’s shortcuts** to replace this browser's lists with the repository version.
3. After **Enabled** appears, try an edit. The page automatically commits changes after a short pause. [Check data.json](https://github.com/Sivateja997/My_Startpage/blob/main/data.json) to confirm. GitHub Pages deployments may take longer.

For another browser, append its ID to `DEVICE_KEYS` separated by a comma, deploy the variable change, enter the same Worker URL there and choose **Use GitHub’s shortcuts**. You only need to approve a browser again after clearing its site storage or switching profiles. **Stop syncing** keeps local shortcuts. Remove the matching ID in Cloudflare to revoke access. A previously used personal access token can be revoked in [GitHub settings](https://github.com/settings/personal-access-tokens) if it's no longer needed.

### Offline use and conflicts

- Pending edits retry when the connection returns, on reopening the page, or after a minute while the page is open. A visible page checks for changes every five minutes and on returning to a tab after a minute.
- **Review changes** means another device updated the file while you had unsent edits. Export a backup, then choose which complete list to keep. An outdated write will not silently replace newer repository content.
- If approval fails, check the public device ID, device clock, Worker address and GitHub App installation. The Worker accepts only this GitHub Pages origin. Shortcut images are resized to fit 128×128. If the repository file exceeds 950,000 bytes, reset some images and retry.
- **Reload data.json** is available when sync is off. It replaces browser shortcuts and preferences with the hosted file after confirmation.

## Development

Serve the repository as a static site with `python3 -m http.server 3000 --bind 127.0.0.1`. No frontend build is required. The default wallpaper is bundled. Optional rotating photos come from Unsplash and weather from Open-Meteo. Inter, Lucide and Simple Icons licenses are in `assets/`.

Run `python3 tests/test_startpage.py -v` with Playwright for Python and Chromium installed. Run `node --test tests/worker.test.mjs` with Node 22 or newer. These tests use simulated services and temporary keys. They never write to GitHub. To check the Worker build, run `npx wrangler@4 deploy --dry-run` from `worker/`.
