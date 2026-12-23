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
        self.errors = []
        self.page = self.browser.new_context().new_page()
        self.page.set_default_timeout(4000)
        self.page.on("pageerror", lambda e: self.errors.append(str(e)))
        self.page.route("https://**", lambda route: route.abort())
        self.page.on("dialog", lambda dialog: dialog.accept())
        self.page.route(API + "*", self.github)
        self.page.goto(f"http://127.0.0.1:{self.server.server_port}/")
        self.page.wait_for_function("localStorage.getItem('myShortcuts')")

    def tearDown(self):
        self.page.context.close()
        self.assertEqual(self.errors, [])

    def github(self, route):
        if self.offline:
            route.abort()
            return
        req = route.request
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

    def test_automatic_add_edit_image_remove_undo(self):
        self.add("Hibid", "hibid.com")
        self.enable()
        self.assertTrue(any(s["name"] == "Hibid" for s in self.remote["mainShortcuts"]))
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
        self.page.click("#github-settings summary")
        self.page.click("#use-remote")
        self.synced()
        expect(self.page.locator("[data-name=local]")).to_have_count(0)

    def test_controls_and_layout(self):
        page = self.page
        expect(page.locator(".shortcut-label")).to_have_count(29)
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
