# My Startpage

Serve the repository as a static site. For local use, run `python3 -m http.server 3000 --bind 127.0.0.1` in the repository root and open localhost on port 3000. No build step is needed. Deploy `index.html`, `style.css`, both JavaScript files, `data.json`, and the `assets/` directory together.

Press **/** to search, **Alt+Enter** to open the first matching shortcut, or **Escape** to close menus. Right-click a shortcut or use its menu to edit it. Drag to reorder.

## Add shortcuts to GitHub

1. Open your trusted copy of the start page over HTTPS or localhost. Select **Customize → GitHub sync**.
2. [Create a fine-grained GitHub token](https://github.com/settings/personal-access-tokens/new) with a short expiration. Limit access to **Sivateja997/My_Startpage** and grant **Contents → Read and write**. The account must be able to commit to `main`. This permission allows changes to repository contents beyond the single file. Never put the token in source files, URLs, screenshots, or chat.
3. Review the queued addresses. **Unqueue** keeps a link local. Enter the token in the page and select **Connect** or **Connect & sync**. Reloading, leaving the page, or disconnecting clears the in-memory credential.
4. Add a site to the main grid or sidebar. While connected, the checked sync option automatically adds it to `data.json` on `main`. Uncheck it for private links. **Anyone with repository access can see the names and full URLs in commit history.** Avoid URLs with secrets or temporary sign-in links.

Queued additions stay on this device across reloads. Reconnect to send them. After a failed write, check the status in **GitHub sync** and use **Sync pending** or reconnect. The app checks the latest file before appending, skips duplicate URLs within each list, and retries conflicting commits.

Only new addresses are published. Edits to already published links, removals, order, custom images, weather and other preferences stay local. To change an existing repository entry, edit `data.json` on GitHub. The hosted page checks for new addresses on load. Publication can lag behind a commit. **Reload data.json** replaces your local lists and preferences with the hosted file after confirmation.

## Browser checks

With Python, Playwright for Python and Chromium available, run `python3 tests/test_startpage.py`. The tests use a temporary loopback server and simulated GitHub responses. They do not require a token or write to GitHub.

The default landscape is bundled. Optional rotating photos come from Unsplash and weather from Open-Meteo. The bundled Inter font, Lucide symbols and Simple Icons artwork have license files in `assets/`.
