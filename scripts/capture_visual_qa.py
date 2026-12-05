"""Capture post-transformation browser QA evidence with the existing Playwright setup.

Run against the locally built site (`npx next start -p 3001`):
    ELLIXORRR_BASE_URL=http://localhost:3001 python scripts/capture_visual_qa.py

The script is read-only with respect to application data: it performs GET
requests, screenshots and client-side validation only. It never creates users,
submits valid forms, or mutates Supabase data.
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

BASE = os.environ.get("ELLIXORRR_BASE_URL", "http://localhost:3001")
OUT = Path("reports/visual-transformation/qa")
CHROME = (
    Path(os.environ["LOCALAPPDATA"])
    / "ms-playwright"
    / "chromium-1248"
    / "chrome-win64"
    / "chrome.exe"
)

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
      return r.width > 0 && r.right > window.innerWidth + 1 &&
        getComputedStyle(el).position !== 'fixed';
    })
    .slice(0, 8)
    .map((el) => ({
      tag: el.tagName.toLowerCase(),
      id: el.id || null,
      cls: typeof el.className === 'string' ? el.className.slice(0, 120) : null,
      right: Math.round(el.getBoundingClientRect().right),
    }));
  const visibleNavs = [...document.querySelectorAll('nav')]
    .filter((el) => el.getClientRects().length > 0)
    .map((el) => el.getAttribute('aria-label') || '(unlabelled)');
  const fields = [...document.querySelectorAll('main input:not([type="hidden"]), main select, main textarea')];
  const unlabelledFields = fields
    .filter((el) => !el.labels?.length && !el.getAttribute('aria-label') && !el.getAttribute('aria-labelledby'))
    .map((el) => el.id || el.name || el.tagName.toLowerCase());
  return {
    title: document.title,
    url: location.href,
    htmlLang: document.documentElement.lang,
    h1Count: document.querySelectorAll('h1').length,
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
    visibleNavs,
    unlabelledFields,
    scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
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

    def on_response(response) -> None:
        if response.status >= 400:
            bucket["bad_responses"].append(
                {"url": response.url[:300], "status": response.status}
            )

    page.on("console", on_console)
    page.on("pageerror", on_page_error)
    page.on("requestfailed", on_request_failed)
    page.on("response", on_response)


def visit(page, path: str, bucket: dict) -> None:
    bucket.update(
        {"console_errors": [], "failed_requests": [], "bad_responses": [], "status": None}
    )
    response = page.goto(BASE + path, wait_until="domcontentloaded", timeout=45000)
    bucket["status"] = response.status if response else None
    page.wait_for_load_state("load", timeout=45000)
    page.wait_for_timeout(1200)


def viewport(width: int, height: int) -> dict:
    return {"width": width, "height": height}


def shot(page, name: str, full_page: bool = False) -> str:
    path = OUT / name
    page.screenshot(path=str(path), full_page=full_page, animations="disabled")
    return path.as_posix().replace("\\", "/")


def metrics(page) -> dict:
    return page.evaluate(METRICS_JS)


def record_interaction(results, name: str, value: dict) -> None:
    results["interactions"].append({"name": name, **value})
    print(f"checked interaction: {name}")


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    results = {
        "base_url": BASE,
        "viewport_captures": [],
        "route_captures": [],
        "sections": [],
        "interactions": [],
    }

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
                **metrics(page),
            }
            results["viewport_captures"].append(entry)
            print(f"captured homepage viewport {label}px")
            ctx.close()

        # -------------------------------------------------------------- routes
        for label, (width, height) in {
            "mobile": VIEWPORTS["390"],
            "desktop": VIEWPORTS["1440"],
        }.items():
            for route_label, path in WIDE_ROUTES:
                # A fresh page prevents diagnostic listeners from one route
                # observing later navigations and polluting earlier results.
                ctx = browser.new_context(viewport=viewport(width, height))
                page = ctx.new_page()
                bucket: dict = {}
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
                    **metrics(page),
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
            locator.scroll_into_view_if_needed()
            page.wait_for_timeout(350)
            section_path = OUT / f"section-{section}-1440.png"
            locator.screenshot(path=str(section_path), animations="disabled")
            screenshot = section_path.as_posix().replace("\\", "/")
            results["sections"].append(
                {
                    "section": section,
                    "found": True,
                    "screenshot": screenshot,
                    "box": locator.bounding_box(),
                }
            )
        ctx.close()

        # ------------------------------------------------------- mobile drawer
        ctx = browser.new_context(
            viewport=viewport(*VIEWPORTS["390"]), is_mobile=True, has_touch=True
        )
        page = ctx.new_page()
        bucket = {}
        attach_diagnostics(page, bucket)
        visit(page, "/en", bucket)
        trigger = page.locator("header button[aria-controls='mobile-nav']")
        trigger.click()
        page.wait_for_timeout(300)
        drawer = page.locator("#mobile-nav")
        record_interaction(
            results,
            "mobile drawer opens and traps initial focus",
            {
                "visible": drawer.is_visible(),
                "dialog": drawer.get_attribute("role"),
                "modal": drawer.get_attribute("aria-modal"),
                "firstFocus": page.evaluate("document.activeElement?.innerText?.trim() || null"),
                "screenshot": shot(page, "mobile-drawer-390.png"),
                **bucket,
            },
        )
        page.keyboard.press("Escape")
        page.wait_for_timeout(200)
        record_interaction(
            results,
            "mobile drawer closes on Escape and restores focus",
            {
                "count": drawer.count(),
                "focusRestored": page.evaluate(
                    "document.activeElement?.getAttribute('aria-controls') === 'mobile-nav'"
                ),
            },
        )
        ctx.close()

        # ---------------------------------------------- skip link and anchors
        ctx = browser.new_context(viewport=viewport(*VIEWPORTS["1440"]))
        page = ctx.new_page()
        bucket = {}
        attach_diagnostics(page, bucket)
        visit(page, "/en/auth/login", bucket)
        page.keyboard.press("Tab")
        skip = page.evaluate(
            "() => ({text: document.activeElement?.innerText?.trim(), href: document.activeElement?.getAttribute('href')})"
        )
        page.keyboard.press("Enter")
        page.wait_for_timeout(400)
        record_interaction(
            results,
            "skip link reaches main content",
            {
                "initialFocus": skip,
                "hash": page.evaluate("location.hash"),
                "activeElementId": page.evaluate("document.activeElement?.id || null"),
                **bucket,
            },
        )

        visit(page, "/en/auth/login", bucket)
        services_link = page.locator('header nav a[href="/en#services"]').first
        services_link.click()
        page.wait_for_timeout(700)
        anchor = page.evaluate(
            """() => {
              const s = document.querySelector('#services');
              const h = document.querySelector('header');
              return {
                url: location.href,
                top: s ? Math.round(s.getBoundingClientRect().top) : null,
                headerHeight: h ? Math.round(h.getBoundingClientRect().height) : null,
                h1: document.querySelector('h1')?.innerText?.trim().slice(0, 120) || null,
              };
            }"""
        )
        record_interaction(
            results,
            "section link from a non-home route resolves to localized homepage anchor",
            anchor,
        )
        record_interaction(
            results,
            "section link diagnostics",
            {"console_errors": bucket["console_errors"], "bad_responses": bucket["bad_responses"]},
        )
        ctx.close()

        # ----------------------------------------------------- locale switching
        ctx = browser.new_context(viewport=viewport(*VIEWPORTS["1440"]))
        page = ctx.new_page()
        bucket = {}
        attach_diagnostics(page, bucket)
        visit(page, "/en/auth/login", bucket)
        page.locator('header nav a[hreflang="hi"]').first.click()
        page.wait_for_timeout(700)
        record_interaction(
            results,
            "language switch preserves current route",
            {
                "url": page.evaluate("location.href"),
                "htmlLang": page.evaluate("document.documentElement.lang"),
                "h1": page.evaluate("document.querySelector('h1')?.innerText?.trim() || null"),
                **bucket,
            },
        )
        ctx.close()

        # -------------------------------------------------- contact validation
        ctx = browser.new_context(viewport=viewport(*VIEWPORTS["390"]))
        page = ctx.new_page()
        bucket = {}
        attach_diagnostics(page, bucket)
        visit(page, "/en", bucket)
        page.locator("#contact button[type='submit']").click()
        page.wait_for_timeout(300)
        record_interaction(
            results,
            "contact form blocks empty submit and focuses first invalid field",
            {
                "alerts": page.locator("#contact [role='alert']").count(),
                "invalidFields": page.locator("#contact [aria-invalid='true']").count(),
                "activeFieldId": page.evaluate("document.activeElement?.id || null"),
                "screenshot": shot(page, "contact-validation-390.png"),
                **bucket,
            },
        )
        ctx.close()

        # ------------------------------------------------------ reduced motion
        ctx = browser.new_context(
            viewport=viewport(*VIEWPORTS["390"]), reduced_motion="reduce"
        )
        page = ctx.new_page()
        bucket = {}
        attach_diagnostics(page, bucket)
        visit(page, "/en", bucket)
        record_interaction(
            results,
            "prefers-reduced-motion disables smooth scrolling and spatial reveals",
            {
                "scrollBehavior": page.evaluate(
                    "getComputedStyle(document.documentElement).scrollBehavior"
                ),
                "animatingMotionReveals": page.evaluate(
                    "() => [...document.querySelectorAll('.motion-reveal')].filter((el) => el.getAnimations().length > 0).length"
                ),
                **bucket,
            },
        )
        ctx.close()

        # -------------------------------------------- accessible badge + labels
        ctx = browser.new_context(viewport=viewport(*VIEWPORTS["1440"]))
        page = ctx.new_page()
        bucket = {}
        attach_diagnostics(page, bucket)
        visit(page, "/en", bucket)
        badge = page.evaluate(
            """() => {
              const el = [...document.querySelectorAll('#work span')]
                .find((node) => node.textContent?.trim() === 'Demo');
              if (!el) return {found: false};
              let hidden = false;
              for (let p = el; p; p = p.parentElement) {
                if (p.getAttribute('aria-hidden') === 'true') hidden = true;
              }
              const rect = el.getBoundingClientRect();
              return {found: true, hiddenFromAT: hidden, visible: rect.width > 0 && rect.height > 0, text: el.textContent.trim()};
            }"""
        )
        record_interaction(results, "work demo badge is available to assistive tech", badge)
        record_interaction(
            results,
            "form controls have accessible labels",
            {"unlabelledFields": metrics(page)["unlabelledFields"]},
        )
        record_interaction(
            results,
            "visible navigation landmarks are uniquely labelled",
            {"visibleNavs": metrics(page)["visibleNavs"]},
        )
        ctx.close()

        browser.close()

    (OUT / "qa-results.json").write_text(
        json.dumps(results, indent=2, ensure_ascii=False), encoding="utf-8"
    )
    print(f"browser QA evidence written to {OUT}")


if __name__ == "__main__":
    main()
