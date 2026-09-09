#!/usr/bin/env python3
"""Replace static publication content inside year tabs with empty placeholders."""

from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
PATH = ROOT / "pages" / "publications.html"
YEAR_TABS = ["2025", "2024", "2023", "2022", "2021", "2020", "Before 2020"]


def main():
    content = PATH.read_text(encoding="utf-8")
    start_marker = (
        '<div data-title="&lt;strong&gt;2026&lt;/strong&gt;" '
        'class="wp-block-themeisle-blocks-tabs-item"><div '
        'class="wp-block-themeisle-blocks-tabs-item__header" tabindex="0">'
        '<strong>2026</strong></div><div '
        'class="wp-block-themeisle-blocks-tabs-item__content">'
    )
    end_marker = (
        '<div data-title="&lt;strong&gt;Spatio-Temporal Data Mining&lt;/strong&gt;" '
        'class="wp-block-themeisle-blocks-tabs-item" data-pub-filter="stm">'
    )
    start = content.find(start_marker)
    end = content.find(end_marker, start + len(start_marker))
    if start == -1 or end == -1:
        raise SystemExit("Publication tab markers not found")

    shell = start_marker + "\n</div>\n</div>\n"
    for label in YEAR_TABS:
        shell += (
            f'<div data-title="&lt;strong&gt;{label}&lt;/strong&gt;" '
            'class="wp-block-themeisle-blocks-tabs-item"><div '
            'class="wp-block-themeisle-blocks-tabs-item__header" tabindex="0">'
            f"<strong>{label}</strong></div><div "
            'class="wp-block-themeisle-blocks-tabs-item__content">\n</div>\n</div>\n'
        )

    PATH.write_text(content[:start] + shell + content[end:], encoding="utf-8")
    print("Replaced static publication HTML with empty year tab shell.")


if __name__ == "__main__":
    main()
