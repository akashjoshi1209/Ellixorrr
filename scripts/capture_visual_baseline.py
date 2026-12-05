"""Capture the untouched Phase 2 visual baseline with the existing Playwright setup.

Run against the locally built site (`npx next start -p 3000`):
    python scripts/capture_visual_baseline.py

The script is read-only with respect to the application: it performs GET requests
and screenshots only. It never creates users, submits forms, or mutates data.
"""

from __future__ import annotations

import json
import os
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

try:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
except Exception:  # pragma: no cover - console encoding varies by OS
    pass

BASE = os.environ.get("ELLIXORRR_BASE_URL", "http://localhost:3000")
OUT = Path("reports/visual-transformation/baseline")
CHROME = Path(os.environ["LOCALAPPDATA"]) / "ms-playwright" / "chromium-1248" / "chrome-win64" / "chrome.exe"

VIEWPORTS = {
    "360": (360, 800),
    "390": (390, 844),
    "430": (430, 932),
    "768": (768, 1024),
    "1024": (1024, 768),
    "1440": (1440, 900),
    "1920": (1920, 1080),
}

WIDE_ROUTES = [
    ("home-en", "/en"),
    ("home-hi", "/hi"),
    ("home-mr", "/mr"),
    ("auth-login", "/en/auth/login"),
    ("auth-register", "/en/auth/register"),
    ("auth-forgot", "/en/auth/forgot-password"),
    ("auth-reset", "/en/auth/reset-password"),
    ("dashboard-anon", "/en/dashboard"),
    ("admin-anon", "/en/admin"),
    ("not-found", "/en/does-not-exist"),
]

SECTIONS = ["home", "about", "services", "why", "process", "work", "contact"]

METRICS_JS = """() => {
  const h1 = document.querySelector('h1');
  const h1Style = h1 ? getComputedStyle(h1) : null;
  const over = [...document.querySelectorAll('body *')]
    .filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.right > window.innerWidth + 1 && getComputedStyle(el).position !== 'fixed';
    })
    .slice(0, 8)
    .map((el) => ({
      tag: el.tagName.toLowerCase(),
      id: el.id || null,
      cls: typeof el.className === 'string' ? el.className.slice(0, 120) : null,
      right: Math.round(el.getBoundingClientRect().right),
    }));
  return {
    title: document.title,
    h1: h1 ? h1.innerText.trim().slice(0, 200) : null,
    h1FontSize: h1Style ? h1Style.fontSize : null,
    h1LineHeight: h1Style ? h1Style.lineHeight : null,
    h1FontFamily: h1Style ? h1Style.fontFamily.slice(0, 120) : null,
    bodyHeight: document.body.scrollHeight,
    innerWidth: window.innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth + 1,
    overflowingElements: over,
    sections: [...document.querySelectorAll('main section')].map((s) => s.id || '(unnamed)'),
    headerHeight: document.querySelector('header')?.getBoundingClientRect().height ?? null,
    links: document.querySelectorAll('a[href]').length,
    buttons: document.querySelectorAll('button').length,
    images: document.querySelectorAll('img').length,
    canvases: document.querySelectorAll('canvas').length,
  };
}"""


def scroll_through(page) -> None:
    height = page.evaluate("document.body.scrollHeight")
    viewport = page.evaluate("window.innerHeight")
    position = 0
    while position < height:
        position += max(1, int(viewport * 0.8))
        page.evaluate(f"window.scrollTo(0, {position})")
        page.wait_for_timeout(120)
    page.evaluate("window.scrollTo(0, 0)")
    page.wait_for_timeout(500)


def attach_diagnostics(page, bucket: dict) -> None:
    def on_console(message) -> None:
        if message.type == "error":
            bucket["console_errors"].append(message.text[:500])

    def on_page_error(error) -> None:
        bucket["console_errors"].append(str(error)[:500])

    def on_request_failed(request) -> None:
        bucket["failed_requests"].append(
            {
                "url": request.url[:300],
                "method": request.method,
                "failure": request.failure,
            }
        )

    page.on("console", on_console)
    page.on("pageerror", on_page_error)
    page.on("requestfailed", on_request_failed)


def visit(page, path: str, bucket: dict):
    bucket.update({"console_errors": [], "failed_requests": [], "status": None})
    response = page.goto(BASE + path, wait_until="domcontentloaded", timeout=45000)
    bucket["status"] = response.status if response else None
    page.wait_for_load_state("load", timeout=45000)
    page.wait_for_timeout(1200)
    return response


def viewport(width: int, height: int) -> dict:
    return {"width": width, "height": height}


def shot(page, name: str, full_page: bool = False) -> str:
    path = OUT / name
    page.screenshot(path=str(path), full_page=full_page, animations="disabled")
    return path.as_posix().replace("\\", "/")


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    results = {"base_url": BASE, "viewport_captures": [], "route_captures": [], "sections": [], "interactions": []}

    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=str(CHROME))

        # ---------------------------------------------------------- viewports
        for label, (width, height) in VIEWPORTS.items():
            ctx = browser.new_context(viewport=viewport(width, height))
            page = ctx.new_page()
            bucket: dict = {}
            attach_diagnostics(page, bucket)
            visit(page, "/en", bucket)
            scroll_through(page)
            entry = {
                "viewport": label,
                "width": width,
                "height": height,
                "top": shot(page, f"home-en-{label}-top.png"),
                "full": shot(page, f"home-en-{label}-full.png", full_page=True),
                **bucket,
                **page.evaluate(METRICS_JS),
            }
            results["viewport_captures"].append(entry)
            print(f"captured homepage viewport {label}px")
            ctx.close()

        # -------------------------------------------------------------- routes
        for label, (width, height) in {"mobile": VIEWPORTS["390"], "desktop": VIEWPORTS["1440"]}.items():
            ctx = browser.new_context(viewport=viewport(width, height))
            page = ctx.new_page()
            for route_label, path in WIDE_ROUTES:
                bucket = {}
                attach_diagnostics(page, bucket)
                visit(page, path, bucket)
                scroll_through(page)
                entry = {
                    "route": route_label,
                    "path": path,
                    "device": label,
                    "top": shot(page, f"{route_label}-{label}-top.png"),
                    "full": shot(page, f"{route_label}-{label}-full.png", full_page=True),
                    **bucket,
                    **page.evaluate(METRICS_JS),
                }
                results["route_captures"].append(entry)
                print(f"captured {route_label} at {label}")
            ctx.close()

        # ------------------------------------------------------------ sections
        ctx = browser.new_context(viewport=viewport(*VIEWPORTS["1440"]))
        page = ctx.new_page()
        bucket = {}
        attach_diagnostics(page, bucket)
        visit(page, "/en", bucket)
        scroll_through(page)
        for section in SECTIONS:
            locator = page.locator(f"#{section}")
            if locator.count() != 1:
                results["sections"].append({"section": section, "found": False})
                continue
            name = shot(page, f"section-{section}-1440.png")
            locator.scroll_into_view_if_needed()
            page.wait_for_timeout(350)
            results["sections"].append(
                {
                    "section": section,
                    "found": True,
                    "screenshot": name,
                    "box": locator.bounding_box(),
                }
            )
        ctx.close()

        # --------------------------------------------------------- interactions
        ctx = browser.new_context(
            viewport=viewport(*VIEWPORTS["390"]), is_mobile=True, has_touch=True
        )
        page = ctx.new_page()
        bucket = {}
        attach_diagnostics(page, bucket)
        visit(page, "/en", bucket)
        page.locator("header button[aria-controls='mobile-nav']").click()
        page.wait_for_timeout(300)
        results["interactions"].append(
            {
                "name": "mobile drawer opens",
                "visible": page.locator("#mobile-nav").is_visible(),
                "screenshot": shot(page, "mobile-drawer-390.png"),
                **bucket,
            }
        )
        page.keyboard.press("Escape")
        page.wait_for_timeout(200)
        results["interactions"].append(
            {
                "name": "mobile drawer closes on Escape",
                "count": page.locator("#mobile-nav").count(),
            }
        )
        ctx.close()

        browser.close()

    (OUT / "baseline-results.json").write_text(
        json.dumps(results, indent=2, ensure_ascii=False), encoding="utf-8"
    )
    print(f"baseline evidence written to {OUT}")


if __name__ == "__main__":
    main()
