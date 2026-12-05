#!/usr/bin/env python3
"""Build a deterministic, secret-free release snapshot and inventory for Ellixorrr Phase 6.

Read-only with respect to the repository: it copies included files to --out-root and
writes manifests only there. It never reads .env.local or any excluded secret file.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import pathlib
import re
import subprocess
import sys
from collections import Counter
from datetime import datetime

EXCLUDED_TOP = {
    ".git",
    "node_modules",
    ".next",
    "out",
    "build",
    "coverage",
    ".turbo",
    ".pnp",
    ".pnpm-store",
}
EXCLUDED_SUFFIX = (
    ".pyc",
    ".tsbuildinfo",
    ".pem",
    ".key",
    ".p12",
    ".pfx",
    ".log",
    ".tmp",
    ".temp",
)
SECRET_NAMES = re.compile(r"(^|/)\.env(\.|$)", re.I)
BROWSER_PROFILE = re.compile(r"chrome-profile|playwright-profile|browser-profile|user data", re.I)

HIGH_CONFIDENCE_SECRETS = [
    re.compile(r"eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,}"),
    re.compile(r"sb_secret_[A-Za-z0-9_-]{16,}"),
    re.compile(r"\bsk-[A-Za-z0-9_-]{24,}"),
    re.compile(r"\bghp_[A-Za-z0-9]{20,}"),
    re.compile(r"\bAIza[A-Za-z0-9_-]{30,}"),
    re.compile(
        r"SUPABASE_SERVICE_ROLE_KEY\s*=\s*(?!<|\$|\{\{|your-|example|placeholder|CHANGE_ME|changeme)[A-Za-z0-9_.\-]{20,}",
        re.I,
    ),
    re.compile(
        r"(?i)(?:password|smtp_pass|api[_-]?key)\s*[:=]\s*[\"'`]?(?!<|\$|\{\{|your-|example|placeholder|CHANGE_ME|changeme)[A-Za-z0-9_\-]{24,}"
    ),
    re.compile(r"https?://[^\s/@]+:[^\s/@]+@"),
]


def excluded(rel: str) -> bool:
    parts = rel.split("/")
    if parts[0] in EXCLUDED_TOP:
        return True
    if "__pycache__" in parts or any(p.startswith("~") for p in parts):
        return True
    if BROWSER_PROFILE.search(rel.lower()):
        return True
    low = rel.lower()
    if low.endswith(EXCLUDED_SUFFIX) or low in {"thumbs.db", ".ds_store"}:
        return True
    if SECRET_NAMES.search(low) and low != ".env.example":
        return True
    return False


def classify(rel: str) -> tuple[str, str, str]:
    """Return (classification, runtime relevance, inclusion requirement)."""
    if rel == ".env.example":
        return "Development-only file", "No", "Required contract, placeholders only"
    if rel.startswith("supabase/"):
        return "Supabase configuration and migrations", "Yes", "Required"
    if rel.startswith("src/app/"):
        return "Runtime-critical application source", "Yes", "Required"
    if rel.startswith("src/actions/"):
        return "Runtime-critical application source", "Yes", "Required"
    if rel.startswith("src/components/"):
        return "Application components", "Yes", "Required"
    if rel.startswith("src/lib/"):
        if "i18n" in rel or "locale" in rel or "dictionar" in rel:
            return "Locale dictionaries", "Yes", "Required"
        return "Shared libraries", "Yes", "Required"
    if rel.startswith("src/"):
        return "Runtime-critical application source", "Yes", "Required"
    if rel.startswith("tests/"):
        return "Tests", "Indirect", "Required for verification"
    if rel in {"package.json", "pnpm-lock.yaml"}:
        return "Runtime dependencies", "Yes", "Required"
    if rel in {
        "next.config.ts",
        "tsconfig.json",
        "eslint.config.mjs",
        "vitest.config.mts",
        "pnpm-workspace.yaml",
        ".prettierrc.json",
        ".gitignore",
        "next-env.d.ts",
    }:
        return "Build configuration", "Yes", "Required"
    if rel.startswith("public/") or rel.startswith("brand-assets/"):
        return "Static assets", "Yes", "Required"
    if rel.startswith("scripts/"):
        return "QA tooling", "No", "Required for verification"
    if rel.startswith("qa-screens/") or "browser-qa/" in rel or "visual-transformation/" in rel:
        return "QA tooling", "No", "Evidence only"
    if rel.startswith("reports/"):
        return "Reports", "No", "Evidence only"
    if rel.startswith("docs/") or rel.endswith(".md"):
        return "Documentation", "No", "Required for handoff"
    return "Development-only file", "No", "Optional"


def git_status(repo: pathlib.Path) -> dict[str, str]:
    out = subprocess.check_output(
        ["git", "status", "--porcelain=v1", "--untracked-files=all", "--ignored=matching"],
        cwd=str(repo),
        text=True,
    )
    result: dict[str, str] = {}
    for line in out.splitlines():
        xy, path = line[:2], line[3:]
        path = path.split(" -> ", 1)[-1].strip('"')
        if "!" in xy:
            status = "ignored/untracked"
        elif "?" in xy:
            status = "untracked"
        elif xy.strip():
            status = "modified tracked"
        else:
            status = "clean tracked"
        result[path] = status
    return result


def sha256(path: pathlib.Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest().upper()


def secret_scan(path: pathlib.Path) -> list[str]:
    if path.name == ".env.example":
        return []
    try:
        text = path.read_text(encoding="utf-8", errors="ignore")
    except Exception:
        return []
    hits = []
    for lineno, line in enumerate(text.splitlines(), 1):
        for pat in HIGH_CONFIDENCE_SECRETS:
            if pat.search(line):
                hits.append(f"{lineno}:{pat.pattern}")
    return hits


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--repo", required=True)
    parser.add_argument("--out-root", required=True)
    parser.add_argument("--label", default="release-snapshot")
    args = parser.parse_args()

    repo = pathlib.Path(args.repo).resolve()
    out_root = pathlib.Path(args.out_root).resolve()
    if out_root.is_relative_to(repo):
        raise SystemExit("out-root must be outside the repository")
    if out_root.exists():
        raise SystemExit(f"out-root already exists: {out_root}")
    source_root = out_root / "source"
    source_root.mkdir(parents=True)

    included: list[str] = []
    for root, dirs, files in os.walk(repo):
        rel_dir = pathlib.Path(root).relative_to(repo).as_posix()
        dirs[:] = [
            d
            for d in dirs
            if not excluded((rel_dir + "/" if rel_dir != "." else "") + d + "/")
        ]
        for name in files:
            rel = (
                pathlib.Path(root).relative_to(repo) / name
            ).as_posix()
            if not excluded(rel):
                included.append(rel)
    included.sort()

    statuses = git_status(repo)
    rows = []
    hashes: dict[str, str] = {}
    secret_hits: list[dict[str, str]] = []
    for rel in included:
        src = repo / rel
        dst = source_root / rel
        dst.parent.mkdir(parents=True, exist_ok=True)
        dst.write_bytes(src.read_bytes())
        digest = sha256(src)
        hashes[rel] = digest
        category, runtime, inclusion = classify(rel)
        hits = secret_scan(src)
        for hit in hits:
            secret_hits.append({"path": rel, "match": hit})
        rows.append(
            {
                "path": rel,
                "classification": category,
                "git_status": statuses.get(rel, "clean tracked (ignored or generated)"),
                "runtime_relevance": runtime,
                "inclusion_requirement": inclusion,
                "secret_exclusion": (
                    "Excluded: secret file" if excluded(rel) else
                    "Placeholder only" if rel == ".env.example" else
                    "No high-confidence secret value detected" if not hits else
                    "REVIEW REQUIRED"
                ),
                "sha256": digest,
            }
        )

    manifest = out_root / "MANIFEST_SHA256.txt"
    manifest.write_text(
        "".join(f"{hashes[r]}  {r}\n" for r in included), encoding="utf-8"
    )

    copied = sorted(
        p.relative_to(source_root).as_posix() for p in source_root.rglob("*") if p.is_file()
    )
    missing = sorted(set(included) - set(copied))
    extra = sorted(set(copied) - set(included))
    mismatches = [r for r in included if sha256(source_root / r) != hashes[r]]

    summary = {
        "created_at": datetime.now().astimezone().isoformat(),
        "label": args.label,
        "repository": str(repo),
        "snapshot_root": str(out_root),
        "source_root": str(source_root),
        "head": subprocess.check_output(
            ["git", "rev-parse", "HEAD"], cwd=str(repo), text=True
        ).strip(),
        "branch": subprocess.check_output(
            ["git", "branch", "--show-current"], cwd=str(repo), text=True
        ).strip(),
        "status_entries": len(
            subprocess.check_output(
                ["git", "status", "--porcelain=v1", "--untracked-files=all"],
                cwd=str(repo),
                text=True,
            ).splitlines()
        ),
        "included_file_count": len(included),
        "copied_file_count": len(copied),
        "missing": missing,
        "extra": extra,
        "hash_mismatch": mismatches,
        "secret_hits": secret_hits,
        "classification_counts": dict(Counter(r["classification"] for r in rows)),
        "git_status_counts": dict(Counter(r["git_status"] for r in rows)),
        "manifest": str(manifest),
        "rows": rows,
    }
    (out_root / "RELEASE_INVENTORY.json").write_text(
        json.dumps(summary, indent=2), encoding="utf-8"
    )
    print(
        json.dumps(
            {
                k: v
                for k, v in summary.items()
                if k not in {"rows", "classification_counts", "git_status_counts"}
            },
            indent=2,
        )
    )
    print("classification_counts:", json.dumps(summary["classification_counts"], indent=2))
    print("git_status_counts:", json.dumps(summary["git_status_counts"], indent=2))
    return 0 if not (missing or extra or mismatches or secret_hits) else 2


if __name__ == "__main__":
    sys.exit(main())
