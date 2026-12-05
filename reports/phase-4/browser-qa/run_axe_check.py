"""Phase 4 axe verification against a locally running production build."""

import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

BASE = "http://localhost:3002"
AXE = Path("node_modules/axe-core/axe.min.js")
OUT = Path(__file__).with_name("axe-results.json")
TARGETS = [
    ("desktop-en", 1440, 900, False, "/en"),
    ("desktop-hi", 1440, 900, False, "/hi"),
    ("desktop-mr", 1440, 900, False, "/mr"),
    ("mobile-en", 390, 844, True, "/en"),
    ("mobile-hi", 390, 844, True, "/hi"),
    ("mobile-mr", 390, 844, True, "/mr"),
    ("login-error", 1440, 900, False, "/en/auth/login?error=invalid_credentials"),
]
AXE_SCRIPT = 'async () => (await axe.run(document, {resultTypes: ["violations"]})).violations'


def main() -> None:
    source = AXE.read_text(encoding="utf-8")
    summary = {}
    with sync_playwright() as p:
        exe = (
            Path(os.environ["LOCALAPPDATA"])
            / "ms-playwright"
            / "chromium-1248"
            / "chrome-win64"
            / "chrome.exe"
        )
        browser = p.chromium.launch(executable_path=str(exe))
        for key, width, height, mobile, path in TARGETS:
            ctx = browser.new_context(
                viewport={"width": width, "height": height},
                is_mobile=mobile,
                has_touch=mobile,
            )
            page = ctx.new_page()
            page.goto(BASE + path, wait_until="networkidle")
            page.evaluate(source)
            violations = page.evaluate(AXE_SCRIPT)
            summary[key] = [
                {
                    "id": v["id"],
                    "impact": v["impact"],
                    "nodes": len(v["nodes"]),
                    "help": v["help"],
                }
                for v in violations
            ]
            ctx.close()
        browser.close()
    payload = {
        "base_url": BASE,
        "surfaces": summary,
        "total_violations": sum(len(v) for v in summary.values()),
    }
    OUT.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(json.dumps(payload, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
