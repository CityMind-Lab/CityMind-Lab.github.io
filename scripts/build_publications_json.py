#!/usr/bin/env python3
"""Build the browser-friendly publications JSON from the editable YAML source."""

import json
from pathlib import Path

import yaml


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "configs" / "publications.yaml"
TARGET = ROOT / "configs" / "publications.json"


def build():
    publications = yaml.safe_load(SOURCE.read_text(encoding="utf-8")) or []
    TARGET.write_text(
        json.dumps(publications, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    return len(publications)


def main():
    count = build()
    print(f"Built {TARGET.relative_to(ROOT)} with {count} publications.")


if __name__ == "__main__":
    main()
