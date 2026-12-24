"""Headless browser checks. No external network or GitHub credential required."""
import base64
import json
import shutil
import threading
import unittest
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
API = "https://api.github.com/repos/Sivateja997/My_Startpage/contents/data.json"
TOKEN = "github_pat_" + "mock-test-value"


class StartpageTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=ROOT))
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()
        cls.playwright = sync_playwright().start()
        cls.browser = cls.playwright.chromium.launch(executable_path=shutil.which("chromium"))

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.playwright.stop()
        cls.server.shutdown()
        cls.server.server_close()

    def setUp(self):
        self.remote = json.loads((ROOT / "data.json").read_text())
        self.remote["unrelated"] = "既存"
        self.sha = 1
        self.offline = False
        self.failure = None
        self.requests = []
        self.public_reads = 0
        self.errors = []
        self.page = self.new_browser()

    def new_browser(self, init_script=None):
        page = self.browser.new_context().new_page()
        self.addCleanup(page.context.close)
        page.set_default_timeout(4000)
        page.on("pageerror", lambda e: self.errors.append(str(e)))
        page.route("https://**", lambda route: route.abort())
        page.on("dialog", lambda dialog: dialog.accept())
        page.route(API + "*", self.github)
        if init_script:
            page.add_init_script(init_script)
        page.goto(f"http://127.0.0.1:{self.server.server_port}/")
        page.wait_for_function("localStorage.getItem('My_Startpage:lastChecked')")
        return page

    def tearDown(self):
        self.assertEqual(self.errors, [])

    def github(self, route):
        if self.offline:
            route.abort()
            return
        req = route.request
        if "authorization" not in req.headers:
            self.assertEqual(req.method, "GET")
            self.public_reads += 1
        else:
            self.assertEqual(req.headers["authorization"], "Bearer " + TOKEN)
            self.requests.append(req.method)
        if self.failure and req.method == self.failure[0]:
            route.fulfill(status=self.failure[1], json={"message": "Rejected"})
            self.failure = None
            return
        if req.method == "GET":
            self.assertEqual(req.url, API + "?ref=main")
            content = base64.encodebytes(json.dumps(self.remote, ensure_ascii=False).encode()).decode()
            route.fulfill(json={"sha": str(self.sha), "encoding": "base64", "content": content})
            return
        self.assertEqual(req.method, "PUT")
        self.assertEqual(req.url, API)
        body = req.post_data_json
        self.assertEqual(body["branch"], "main")
        self.assertEqual(body["sha"], str(self.sha))
        changed = json.loads(base64.b64decode(body["content"]))
        self.assertNotIn(TOKEN, json.dumps(changed))
        for key in self.remote.keys() - {"mainShortcuts", "sbShortcuts"}:
            self.assertEqual(self.remote[key], changed[key])
        self.remote = changed
        self.sha += 1
        route.fulfill(json={"content": {"sha": str(self.sha)}})

    def settings(self):
        self.page.click(".customize-btn")
        self.page.click("#github-settings summary")

    def enable(self, source="publish-device", remember=True):
        page = self.page
        self.settings()
        page.fill("#github-token", TOKEN)
        if remember:
            page.check("#remember-token")
        page.click("#" + source)
        self.synced()
        page.click(".close-btn")

    def test_other_browser_reads_published_shortcuts_without_token(self):
        viewer = self.new_browser()
        self.enable("use-remote")
        self.add("Published", "shared.example")
        self.synced()
        self.requests.clear()
        viewer.reload()
        expect(viewer.locator("[data-name=published] a")).to_have_attribute("href", "https://shared.example/")
        fresh = self.new_browser()
        expect(fresh.locator("[data-name=published]")).to_be_visible()
        self.assertEqual(self.public_reads, 4)
        self.assertFalse(self.requests)
        self.menu("Published", "Remove shortcut")
        self.synced()
        self.requests.clear()
        viewer.click(".customize-btn")
        viewer.click("#metadata-settings summary")
        viewer.click("#refresh-shortcuts")
        expect(viewer.locator("[data-name=published]")).to_have_count(0)
        expect(viewer.locator("#refresh-status")).to_contain_text("GitHub")
        self.assertFalse(self.requests)

    def test_legacy_cache_keeps_local_edits_and_picks_up_remote_changes(self):
        self.remote["mainShortcuts"] = [
            {"url": "https://www.amazon.com", "name": "Amazon", "customImg": ""},
            {"url": "https://music.youtube.com", "name": "Music"},
            {"url": "https://new.example", "name": "Added"}
        ]
        viewer = self.new_browser("""
            localStorage.setItem('myShortcuts', JSON.stringify([
                {url: 'https://local.example', name: 'Personal'},
                {url: 'https://www.amazon.com', name: 'My shop', customImg: ''}
            ]));
            localStorage.setItem('myPrefs', JSON.stringify({use24h: true}));
        """)
        expect(viewer.locator("[data-name=added]")).to_be_visible()
        expect(viewer.locator("[data-name=music]")).to_be_visible()
        expect(viewer.locator("[data-name=personal]")).to_be_visible()
        expect(viewer.locator('[data-name="my shop"]')).to_be_visible()
        expect(viewer.locator("#time-ampm")).to_be_hidden()
        self.remote["mainShortcuts"][-1].update(name="Updated", customImg="logo:color:youtube")
        self.remote["sbShortcuts"].append({"url": "https://sidebar.example"})
        self.sha += 1
        viewer.click(".customize-btn")
        viewer.click("#metadata-settings summary")
        viewer.click("#refresh-shortcuts")
        expect(viewer.locator("[data-name=updated] a use")).to_have_attribute("href", "#i-youtube")
        expect(viewer.locator('.sb-icon[title="sidebar.example"]')).to_have_count(1)
        expect(viewer.locator("[data-name=personal]")).to_be_visible()
        expect(viewer.locator('[data-name="my shop"]')).to_be_visible()
        viewer.click("#reload-defaults")
        expect(viewer.locator("[data-name=personal]")).to_have_count(0)
        self.assertFalse(self.requests)

    def test_manual_refresh_and_network_failure(self):
        page = self.page
        self.add("Private", "local.example")
        page.click(".customize-btn")
        page.click("#metadata-settings summary")
        page.select_option("#refresh-frequency", "manual")
        self.remote["mainShortcuts"].append({"url": "https://new.example", "name": "Added"})
        self.sha += 1
        page.reload()
        page.click(".customize-btn")
        page.click("#metadata-settings summary")
        expect(page.locator("#refresh-frequency")).to_have_value("manual")
        expect(page.locator("[data-name=added]")).to_have_count(0)
        self.assertEqual(self.public_reads, 1)
        page.click("#refresh-shortcuts")
        expect(page.locator("[data-name=added]")).to_be_visible()
        self.offline = True
        page.click("#refresh-shortcuts")
        expect(page.locator("#refresh-status")).to_contain_text("Refresh failed")
        expect(page.locator("[data-name=added]")).to_be_visible()
        expect(page.locator("[data-name=private]")).to_be_visible()
        hosted = self.new_browser()
        expect(hosted.locator("#refresh-status")).to_contain_text("Hosted copy")
        expect(hosted.locator("[data-name=added]")).to_have_count(0)
        self.offline = False
        hosted.reload()
        expect(hosted.locator("[data-name=added]")).to_be_visible()
        self.assertFalse(self.requests)

    def test_automatic_check_and_open_only_setting(self):
        page = self.page
        page.clock.install()
        page.reload()
        page.wait_for_load_state("networkidle")
        self.remote["mainShortcuts"].append({"url": "https://first.example", "name": "First"})
        self.sha += 1
        page.clock.fast_forward(300000)
        expect(page.locator("[data-name=first]")).to_be_visible()
        self.menu("First", "Remove shortcut")
        page.click(".customize-btn")
        page.click("#metadata-settings summary")
        page.select_option("#refresh-frequency", "open")
        self.remote["mainShortcuts"].append({"url": "https://second.example", "name": "Second"})
        self.sha += 1
        page.clock.fast_forward(300000)
        page.wait_for_load_state("networkidle")
        expect(page.locator("[data-name=second]")).to_have_count(0)
        page.reload()
        expect(page.locator("[data-name=second]")).to_be_visible()
        expect(page.locator("[data-name=first]")).to_have_count(0)
        self.assertFalse(self.requests)

    def test_edit_during_refresh_is_kept(self):
        page = self.page
        self.remote["mainShortcuts"].append({"url": "https://new.example", "name": "Shared"})
        self.sha += 1
        delayed = []
        page.route(API + "*", lambda route: delayed.append(route), times=1)
        page.click(".customize-btn")
        page.click("#metadata-settings summary")
        with page.expect_request(API + "*"):
            page.click("#refresh-shortcuts")
        page.click(".close-btn")
        self.add("Personal", "private.example")
        self.github(delayed.pop())
        expect(page.locator("#refresh-status")).to_contain_text("Local changes kept")
        expect(page.locator("[data-name=personal]")).to_be_visible()
        page.reload()
        expect(page.locator("[data-name=shared]")).to_be_visible()
        expect(page.locator("[data-name=personal]")).to_be_visible()
        self.assertFalse(self.requests)

    def test_refresh_weather_and_online_icons(self):
        page = self.page
        icons = []
        def icon(route):
            icons.append(route.request.url)
            route.fulfill(path=ROOT / "assets/blue-hour.webp", content_type="image/webp")
        page.route("https://icons.example/**", icon)
        page.route("https://api.open-meteo.com/**", lambda route: route.fulfill(json={
            "current_weather": {"temperature": 62, "weathercode": 0, "is_day": 1},
            "daily": {"temperature_2m_max": [70], "temperature_2m_min": [50]}
        }))
        self.remote["mainShortcuts"].append({"name": "Test", "url": "https://test.example",
                                             "customImg": "https://icons.example/logo.png"})
        self.sha += 1
        page.click(".customize-btn")
        page.click("#metadata-settings summary")
        page.click("#refresh-shortcuts")
        expect(page.locator("[data-name=test] img")).to_be_visible()
        with page.expect_request("https://icons.example/logo.png?*"):
            page.click("#refresh-visuals")
        expect(page.locator("#w-temp")).to_contain_text("62°")
        self.assertIn("_refresh=", icons[-1])
        self.assertNotIn("_refresh=", page.evaluate("localStorage.getItem('myShortcuts')"))
        self.assertFalse(self.requests)

    def test_session_token_and_reconnect(self):
        page = self.page
        self.enable(remember=False)
        self.assertNotIn(TOKEN, page.evaluate("JSON.stringify([localStorage,sessionStorage])"))
        self.assertTrue(page.evaluate("async () => !(await dbGet('My_Startpage:tokenSync'))"))
        self.requests.clear()
        page.reload()
        expect(page.locator("#sync-summary")).to_have_text("Reconnect")
        self.add("Café", "cafe.example")
        self.assertFalse(self.requests)
        self.settings()
        page.fill("#github-token", TOKEN)
        page.click("#reconnect")
        self.synced()
        self.assertEqual(self.requests, ["GET", "PUT"])
        self.assertTrue(any(s["name"] == "Café" for s in self.remote["mainShortcuts"]))

    def test_permission_error_and_disconnect(self):
        page = self.page
        self.enable()
        record = page.evaluate("""async () => {
            const record = await dbGet('My_Startpage:tokenSync');
            return [record.key.extractable, record.ciphertext.byteLength];
        }""")
        self.assertEqual(record, [False, len(TOKEN) + 16])
        self.assertNotIn(TOKEN, page.evaluate("JSON.stringify([localStorage,sessionStorage])"))
        self.failure = ("PUT", 403)
        self.add("Saved", "saved.example")
        expect(page.locator("#sync-status")).to_contain_text("Read and write")
        expect(page.locator("[data-name=saved]")).to_be_visible()
        page.reload()
        expect(page.locator("#sync-summary")).to_have_text("Reconnect")
        self.settings()
        page.fill("#github-token", TOKEN)
        page.check("#remember-token")
        page.click("#reconnect")
        self.synced()
        self.assertTrue(any(s["name"] == "Saved" for s in self.remote["mainShortcuts"]))
        page.click("#disconnect-button")
        expect(page.locator("#sync-summary")).to_have_text("This browser")
        page.wait_for_function("async () => !(await dbGet('My_Startpage:tokenSync'))")
        self.requests.clear()
        page.reload()
        self.add("Local only", "local.example")
        self.assertFalse(self.requests)

    def test_expired_token_allows_public_refresh(self):
        self.enable("use-remote")
        self.failure = ("GET", 401)
        self.remote["mainShortcuts"].append({"url": "https://new.example", "name": "Added"})
        self.sha += 1
        self.page.reload()
        expect(self.page.locator("[data-name=added]")).to_be_visible()
        expect(self.page.locator("#sync-summary")).to_have_text("Reconnect")
        self.assertEqual(self.public_reads, 2)
        self.assertTrue(self.page.evaluate("async () => !(await dbGet('My_Startpage:tokenSync'))"))

    def test_rejected_token_is_not_saved(self):
        page = self.page
        self.settings()
        self.failure = ("GET", 401)
        page.fill("#github-token", TOKEN)
        page.check("#remember-token")
        page.click("#publish-device")
        expect(page.locator("#sync-status")).to_contain_text("Token rejected")
        expect(page.locator("#github-token")).to_have_value("")
        self.assertEqual(self.requests, ["GET"])
        self.assertTrue(page.evaluate("async () => !(await dbGet('My_Startpage:tokenSync'))"))

    def synced(self):
        expect(self.page.locator("#sync-summary")).to_have_text("Enabled")

    def add(self, name, address):
        self.page.click(".add-site")
        self.page.fill("#new-site-name", name)
        self.page.fill("#new-site-url", address)
        self.page.click("#add-site-overlay .btn-save")

    def menu(self, name, action):
        self.page.get_by_role("button", name="Options for " + name, exact=True).click()
        self.page.locator("#context-menu").get_by_text(action, exact=True).click()

    def test_local_only_saves_and_sync_across_tabs(self):
        page = self.page
        other = page.context.new_page()
        other.route("https://**", lambda route: route.abort())
        other.goto(page.url)
        label = "Café <img src=x> 中文"
        self.add(label, "example.org/文")
        expect(other.get_by_text(label, exact=True)).to_be_visible()
        expect(page.locator(".shortcut-label img")).to_have_count(0)
        self.menu(label, "Edit")
        page.fill("#new-site-name", "Edited")
        page.fill("#new-site-url", "edited.example")
        page.set_input_files("#shortcut-image-input", ROOT / "assets/blue-hour.webp")
        expect(page.locator("#icon-preview img")).to_be_visible()
        page.click("#add-site-overlay .btn-save")
        page.reload()
        expect(page.locator("[data-name=edited] a")).to_have_attribute("href", "https://edited.example/")
        expect(page.locator("[data-name=edited] img")).to_be_visible()
        self.menu("Edited", "Remove shortcut")
        page.reload()
        expect(page.locator("[data-name=edited]")).to_have_count(0)
        expect(other.locator("[data-name=edited]")).to_have_count(0)
        self.assertFalse(self.requests)
        other.close()

    def test_logo_selection_preview_cancel_and_sync(self):
        page = self.page
        self.enable("use-remote")
        page.click(".add-site")
        page.fill("#new-site-name", "Video")
        page.fill("#new-site-url", "youtube.com/feed")
        expect(page.locator("#site-logos")).to_be_visible()
        expect(page.locator("#logo-options button")).to_have_count(24)
        page.get_by_role("button", name="YouTube", exact=True).click()
        expect(page.locator("#icon-preview use")).to_have_attribute("href", "#i-youtube")
        page.click("#add-site-overlay .btn-save")
        self.synced()
        site = next(s for s in self.remote["mainShortcuts"] if s["name"] == "Video")
        self.assertEqual(site["customImg"], "logo:color:youtube")
        page.reload()
        expect(page.locator("[data-name=video] a use")).to_have_attribute("href", "#i-youtube")
        self.menu("Video", "Edit")
        expect(page.locator("#logo-options [aria-pressed=true]")).to_have_attribute("aria-label", "YouTube")
        page.click('[data-group="symbols"]')
        page.get_by_role("button", name="Cinema", exact=True).click()
        expect(page.locator("#icon-preview use")).to_have_attribute("href", "#i-clapperboard")
        page.click("#add-site-overlay .btn-cancel")
        expect(page.locator("[data-name=video] a use")).to_have_attribute("href", "#i-youtube")
        self.menu("Video", "Edit")
        page.click("#clear-image")
        page.click("#add-site-overlay .btn-save")
        self.synced()
        self.assertEqual(next(s for s in self.remote["mainShortcuts"] if s["name"] == "Video")["customImg"], "")

    def test_site_logos_and_sidebar_icons(self):
        page = self.page
        page.set_viewport_size(dict(width=320, height=640))
        lookups = []
        def lookup(route):
            lookups.append(route.request.url)
            if route.request.url.endswith("/apple-touch-icon.png"):
                route.fulfill(path=ROOT / "assets/blue-hour.webp", content_type="image/webp")
            else:
                route.abort()
        page.route("https://logos.example/**", lookup)
        page.route("https://www.google.com/s2/**", lookup)
        page.click(".add-site")
        page.fill("#new-site-name", "Demo")
        page.fill("#new-site-url", "https://logos.example/private?key=hidden#test")
        self.assertFalse(lookups)
        page.click("#find-logos")
        page.get_by_role("button", name="Touch icon", exact=True).click()
        self.assertTrue(all("private" not in url and "hidden" not in url for url in lookups))
        expect(page.locator("#icon-preview img")).to_have_attribute("src", "https://logos.example/apple-touch-icon.png")
        self.assertTrue(page.locator("#add-site-overlay .add-site-modal").evaluate("el => el.scrollWidth === el.clientWidth"))
        page.click("#add-site-overlay .btn-save")
        page.reload()
        expect(page.locator("[data-name=demo] img")).to_be_visible()

        page.set_viewport_size(dict(width=1280, height=800))
        page.hover("#sb-hitbox")
        page.click(".sb-add")
        page.fill("#new-site-url", "offline.example")
        page.click("#find-logos")
        expect(page.locator("#lookup-status")).to_contain_text("No site logos")
        page.click('[data-group="symbols"]')
        page.get_by_role("button", name="Auction", exact=True).click()
        page.click("#add-site-overlay .btn-save")
        page.reload()
        expect(page.locator('.sb-icon[title="offline.example"] use')).to_have_attribute("href", "#i-gavel")

    def test_automatic_add_edit_image_remove_undo(self):
        self.add("Test auction", "auction.example")
        self.enable()
        self.assertTrue(any(s["name"] == "Test auction" for s in self.remote["mainShortcuts"]))
        page = self.page
        page.reload()
        page.wait_for_function("document.querySelector('#sync-summary').textContent === 'Enabled'")
        self.add("Example", "example.org")
        self.synced()
        self.assertTrue(any(s["name"] == "Example" for s in self.remote["mainShortcuts"]))
        self.menu("Example", "Edit")
        page.fill("#new-site-name", "Changed")
        page.fill("#new-site-url", "changed.example")
        page.click("#add-site-overlay .btn-save")
        self.synced()
        self.assertTrue(any(s["url"] == "https://changed.example" for s in self.remote["mainShortcuts"]))
        self.assertFalse(any(s["name"] == "Example" for s in self.remote["mainShortcuts"]))
        with page.expect_file_chooser() as chooser:
            self.menu("Changed", "Set custom image")
        chooser.value.set_files(ROOT / "assets/blue-hour.webp")
        expect(page.locator("[data-name=changed] img")).to_be_visible()
        self.synced()
        image = next(s["customImg"] for s in self.remote["mainShortcuts"] if s["name"] == "Changed")
        self.assertTrue(image.startswith("data:image/"))
        self.menu("Changed", "Remove shortcut")
        self.synced()
        self.assertFalse(any(s["name"] == "Changed" for s in self.remote["mainShortcuts"]))
        page.click(".toast-undo-btn")
        self.synced()
        self.assertTrue(any(s["name"] == "Changed" for s in self.remote["mainShortcuts"]))

    def test_sidebar_and_offline_reload(self):
        self.enable("use-remote")
        page = self.page
        self.offline = True
        page.hover("#sb-hitbox")
        page.click(".sb-add")
        page.fill("#new-site-url", "chat.example")
        page.click("#add-site-overlay .btn-save")
        expect(page.locator("#sync-summary")).to_have_text("Changes pending")
        self.offline = False
        page.reload()
        self.synced()
        self.assertEqual(self.remote["sbShortcuts"][-1]["url"], "https://chat.example")
        page.hover("#sb-hitbox")
        self.menu("chat.example", "Edit")
        page.fill("#new-site-url", "new.example")
        page.set_input_files("#shortcut-image-input", ROOT / "assets/blue-hour.webp")
        expect(page.locator("#icon-preview img")).to_be_visible()
        page.click("#add-site-overlay .btn-save")
        self.synced()
        self.assertEqual(self.remote["sbShortcuts"][-1]["url"], "https://new.example")
        self.assertTrue(self.remote["sbShortcuts"][-1]["customImg"].startswith("data:image/"))
        page.hover("#sb-hitbox")
        self.menu("new.example", "Remove shortcut")
        self.synced()
        self.assertFalse(any("example" in s["url"] for s in self.remote["sbShortcuts"]))

    def test_remote_changes_and_conflict(self):
        self.enable()
        self.remote["mainShortcuts"] = [{"name": "Remote", "url": "https://remote.example"}]
        self.sha += 1
        self.page.reload()
        expect(self.page.locator("[data-name=remote]")).to_be_visible()
        expect(self.page.locator(".shortcut-label")).to_have_count(1)
        self.sha += 1
        self.add("Local", "local.example")
        expect(self.page.locator("#sync-summary")).to_have_text("Review changes")
        self.page.reload()
        expect(self.page.locator("[data-name=local]")).to_be_visible()
        self.assertEqual(len(self.remote["mainShortcuts"]), 1)
        self.page.click(".customize-btn")
        self.page.click("#metadata-settings summary")
        self.page.click("#refresh-shortcuts")
        expect(self.page.locator("#refresh-status")).to_contain_text("pending")
        expect(self.page.locator("[data-name=local]")).to_be_visible()
        self.page.click("#github-settings summary")
        self.page.click("#use-remote")
        self.synced()
        expect(self.page.locator("[data-name=local]")).to_have_count(0)

    def test_controls_and_layout(self):
        page = self.page
        expect(page.locator(".shortcut-label")).to_have_count(len(self.remote["mainShortcuts"]))
        expect(page.locator("#search-form, #search-input, #engine-btn")).to_have_count(0)
        for width, height in [(1440, 900), (1280, 720), (720, 900), (390, 844), (320, 640)]:
            page.set_viewport_size(dict(width=width, height=height))
            size = "26px" if width <= 580 else "38px"
            expect(page.locator("#time-h")).to_have_css("font-size", size)
            expect(page.locator("#w-temp")).to_have_css("font-size", size)
            self.assertEqual(page.evaluate("document.documentElement.scrollWidth"), width)
            if width >= 1280:
                self.assertLessEqual(page.evaluate("document.body.scrollHeight"), height)
        page.click("#zen-mode-btn")
        expect(page.locator("main")).to_be_hidden()
        page.click("#zen-mode-btn")
        page.click(".customize-btn")
        page.check("#toggle-24h")
        expect(page.locator("#time-ampm")).to_be_hidden()
        page.click(".close-btn")
        self.add("Unsafe", "javascript:alert(1)")
        expect(page.locator("#add-site-overlay")).to_be_visible()
        self.assertFalse(self.requests)


if __name__ == "__main__":
    unittest.main()
