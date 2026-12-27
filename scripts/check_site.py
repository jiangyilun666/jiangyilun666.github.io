#!/usr/bin/env python3
"""Zero-dependency static checks for the omni-trust-site repository.

Checks: local href/src references in HTML resolve to files/directories in the
repo, HTML files are valid UTF-8, feed.xml parses as XML, and there are no merge
conflict markers in tracked HTML/JS/CSS/XML. External URLs are not fetched.
"""
from __future__ import annotations

import re
import sys
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parents[1]
SKIP = ("http://", "https://", "mailto:", "tel:", "data:", "javascript:", "//")
ATTRS = {"href", "src", "poster", "srcset"}


class Links(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.targets: list[str] = []

    def handle_starttag(self, tag, attrs):
        for k, v in attrs:
            if k in ATTRS and v:
                if k == "srcset":
                    for part in v.split(","):
                        u = part.strip().split(" ")[0]
                        if u:
                            self.targets.append(u)
                else:
                    self.targets.append(v)


def main() -> int:
    errors = 0
    for html in sorted(ROOT.rglob("*.html")):
        if "__pycache__" in html.parts:
            continue
        rel = html.relative_to(ROOT).as_posix()
        try:
            text = html.read_text(encoding="utf-8")
        except UnicodeDecodeError as exc:
            print(f"NOT UTF-8 {rel}: {exc}")
            errors += 1
            continue
        for marker in ("<<<<<<<", ">>>>>>>"):
            if marker in text:
                print(f"CONFLICT MARKER {rel}: {marker}")
                errors += 1
        parser = Links()
        parser.feed(text)
        for target in parser.targets:
            if target.startswith(SKIP) or target.startswith("#"):
                continue
            path_part = unquote(target.split("#", 1)[0].split("?", 1)[0])
            if not path_part:
                continue
            resolved = (ROOT / path_part.lstrip("/")) if path_part.startswith("/") else (html.parent / path_part)
            if not resolved.exists():
                print(f"BROKEN LOCAL LINK {rel}: {target}")
                errors += 1
    for xml_file in [ROOT / "feed.xml"]:
        if xml_file.exists():
            try:
                ET.parse(xml_file)
            except ET.ParseError as exc:
                print(f"INVALID XML {xml_file.name}: {exc}")
                errors += 1
    for p in sorted(ROOT.rglob("*")):
        if p.is_file() and p.suffix.lower() in (".html", ".js", ".css", ".xml") and "__pycache__" not in p.parts:
            try:
                t = p.read_text(encoding="utf-8")
            except UnicodeDecodeError:
                print(f"NOT UTF-8 {p.relative_to(ROOT)}")
                errors += 1
                continue
            if "<<<<<<<" in t or ">>>>>>>" in t:
                print(f"CONFLICT MARKER {p.relative_to(ROOT)}")
                errors += 1
    if errors:
        print(f"FAILED: {errors} issue(s)")
        return 1
    print("OK: HTML/JS/XML UTF-8, no conflict markers, local links resolve, feed.xml valid")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
