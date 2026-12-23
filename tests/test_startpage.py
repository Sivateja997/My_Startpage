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
TOKEN = "fake-token-for-browser-test"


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
        self.failures = []
        self.requests = []
        self.errors = []
        self.page = self.browser.new_page()
        self.page.set_default_timeout(4000)
        self.page.on("pageerror", lambda e: self.errors.append(str(e)))
        self.page.route("https://**", lambda route: route.abort())
        self.page.route(API + "*", self.github)
        self.page.goto(f"http://127.0.0.1:{self.server.server_port}/")
        self.page.wait_for_function("localStorage.getItem('lastGitHubJsonHash')")

    def tearDown(self):
        self.page.close()
        self.assertEqual(self.errors, [])

    def github(self, route):
        request = route.request
        self.requests.append(request.method)
        self.assertEqual(request.headers.get("authorization"), "Bearer " + TOKEN)
        if request.method == "GET":
            self.assertEqual(request.url, API + "?ref=main")
            content = base64.b64encode(json.dumps(self.remote, ensure_ascii=False).encode()).decode()
            route.fulfill(json={"sha": str(len(self.requests)), "encoding": "base64", "content": content})
            return
        self.assertEqual(request.url, API)
        self.assertEqual(request.method, "PUT")
        payload = request.post_data_json
        self.assertEqual(payload["branch"], "main")
        self.assertEqual(payload["sha"], str(len(self.requests) - 1))
        if self.failures:
            status = self.failures.pop(0)
            if status == 409:
                self.remote["mainShortcuts"].append({"url": "https://concurrent.example"})
            route.fulfill(status=status, json={})
            return
        self.remote = json.loads(base64.b64decode(payload["content"]))
        route.fulfill(json={"commit": {"sha": "ok"}})

    def connect(self):
        self.page.click(".customize-btn")
        self.page.click("#github-settings summary")
        self.page.fill("#github-token", TOKEN)
        self.page.click("#connect-button")
        expect(self.page.locator("#sync-summary")).to_have_text("Connected")
        self.page.click(".close-btn")

    def add(self, name, address, local=False):
        self.page.click(".add-site")
        self.page.fill("#new-site-name", name)
        self.page.fill("#new-site-url", address)
        if local:
            self.page.uncheck("#sync-site")
        self.page.click("#add-site-overlay .btn-save")

    def test_sync_merge_and_retry(self):
        self.connect()
        self.failures = [409]
        label = "Café <img src=x> 中文"
        self.add(label, "example.org/文")
        expect(self.page.locator(".toast")).to_have_text("Saved to GitHub")
        self.assertEqual(self.requests, ["GET", "GET", "PUT", "GET", "PUT"])
        self.assertEqual(self.remote["unrelated"], "既存")
        self.assertEqual(self.remote["mainShortcuts"][-2]["url"], "https://concurrent.example")
        self.assertEqual(self.remote["mainShortcuts"][-1]["name"], label)
        self.assertNotIn(TOKEN, json.dumps(self.remote))
        self.assertNotIn(TOKEN, self.page.evaluate("JSON.stringify([localStorage,sessionStorage])"))
        expect(self.page.get_by_text(label, exact=True)).to_be_visible()
        expect(self.page.locator(".shortcut-label img")).to_have_count(0)

    def test_queued_sidebar_and_auth_failure(self):
        self.page.hover("#sb-hitbox")
        self.page.click(".sb-add")
        self.page.fill("#new-site-url", "chat.example")
        self.page.click("#add-site-overlay .btn-save")
        self.assertFalse(self.requests)
        self.page.reload()
        expect(self.page.locator("#sync-summary")).to_have_text("1 pending")
        self.connect()
        self.assertEqual(self.remote["sbShortcuts"][-1], {"url": "https://chat.example"})
        self.failures = [401]
        self.add("Local", "local.example")
        expect(self.page.locator("#sync-status")).to_contain_text("Token rejected")
        expect(self.page.locator("[data-name=local]")).to_be_visible()
        self.page.reload()
        expect(self.page.locator("#sync-summary")).to_have_text("1 pending")
        self.connect()
        self.assertEqual(self.remote["mainShortcuts"][-1]["url"], "https://local.example")

    def test_local_only_and_remote_duplicate(self):
        self.connect()
        self.add("Private", "local.example", local=True)
        self.remote["mainShortcuts"].append({"url": "https://shared.example/"})
        self.add("Shared", "shared.example")
        expect(self.page.locator(".toast")).to_have_text("Saved to GitHub")
        self.assertNotIn("PUT", self.requests)
        self.remote["mainShortcuts"].append({"name": "Remote", "url": "https://remote.example"})
        self.page.route("**/data.json", lambda r: r.fulfill(json=self.remote))
        self.page.reload()
        expect(self.page.locator("[data-name=remote]")).to_be_visible()
        expect(self.page.locator("[data-name=private]")).to_be_visible()
        expect(self.page.locator("[data-name=shared]")).to_have_count(1)
        expect(self.page.locator("#sync-summary")).to_have_text("Local only")

    def test_review_queue_and_edit(self):
        self.add("Old name", "old.example")
        self.page.click("[data-name='old name'] .menu-trigger")
        self.page.get_by_text("Edit", exact=True).click()
        self.page.fill("#new-site-name", "Edited")
        self.page.fill("#new-site-url", "edited.example")
        self.page.click("#add-site-overlay .btn-save")
        self.add("Keep local", "local.example")
        self.page.click(".customize-btn")
        self.page.click("#github-settings summary")
        self.page.locator("#pending-sites div").filter(has_text="Keep local").locator("button").click()
        expect(self.page.locator("#pending-sites")).to_contain_text("edited.example")
        expect(self.page.locator("#sync-summary")).to_have_text("1 pending")
        self.page.fill("#github-token", TOKEN)
        self.page.click("#connect-button")
        expect(self.page.locator("#sync-summary")).to_have_text("Connected")
        self.assertEqual(self.remote["mainShortcuts"][-1]["name"], "Edited")
        self.assertNotIn("local.example", json.dumps(self.remote))
        self.assertNotIn("old.example", json.dumps(self.remote))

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
