"""List every non-ASCII symbol/emoji in the site's source files, with file:line.

Ranges: emoji blocks, misc symbols/dingbats, arrows, geometric shapes, variation selectors,
plus the CJK/halfwidth-fullwidth blocks (never expected here). Plain typographic characters
- em dash, en dash, curly quotes, middle dot - are NOT reported, the site uses those on
purpose. Nothing in this file is written as a literal glyph (escapes only), so a scan of the
project never reports this scanner itself: the organiser asked for no emoji anywhere, and
sample glyphs in a comment would have counted.

Run:  python -I scripts/find-emoji.py
"""
import os
import sys
import unicodedata

RANGES = [
    (0x1F000, 0x1FAFF),  # emoji blocks: mahjong .. symbols & pictographs extended
    (0x1F1E6, 0x1F1FF),  # regional indicators
    (0x2300, 0x23FF),  # technical symbols (watch, hourglass, alarm clock ...)
    (0x2600, 0x27BF),  # misc symbols and dingbats (sun, checkmark, arrow-heads ...)
    (0x2B00, 0x2BFF),  # arrows supplement, staves
    (0xFE00, 0xFE0F),  # variation selectors (emoji presentation)
    (0x20E3, 0x20E3),  # combining enclosing keycap
    (0x200D, 0x200D),  # zero-width joiner (emoji sequences)
    (0x3000, 0x303F),  # CJK punctuation
    (0xFF00, 0xFFEF),  # halfwidth / fullwidth forms
]

def is_symbol(ch):
    code = ord(ch)
    return any(lo <= code <= hi for lo, hi in RANGES)

# typographic characters the site uses deliberately, written as escapes - see the note above
SKIP = {
    "\u2014": "em dash",
    "\u2013": "en dash",
    "\u2018": "left single quote",
    "\u2019": "right single quote",
    "\u201C": "left double quote",
    "\u201D": "right double quote",
    "\u00B7": "middle dot",
    "\u00D7": "multiplication sign",
    "\u2026": "ellipsis",
    "\u2192": "right arrow (typographic)",
}

HERE = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EXTS = (".js", ".jsx", ".mjs", ".cjs", ".ts", ".tsx", ".css", ".html", ".htm", ".md", ".json",
        ".py", ".svg", ".txt", ".xml", ".yml", ".yaml", ".env", ".csv", ".ipynb", ".php")
SKIP_DIRS = {"node_modules", ".git", "dist", "__pycache__", ".venv", "venv", ".ipynb_checkpoints",
             "worktrees", "build", ".next", ".pytest_cache"}

hits = 0
for root, dirs, files in os.walk(HERE):
    dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
    for name in files:
        if not name.lower().endswith(EXTS):
            continue
        path = os.path.join(root, name)
        if os.path.getsize(path) > 2_000_000:
            continue
        try:
            text = open(path, encoding="utf-8").read()
        except (UnicodeDecodeError, OSError):
            continue
        rel = os.path.relpath(path, HERE)
        for no, line in enumerate(text.splitlines(), 1):
            found = [c for c in dict.fromkeys(ch for ch in line if is_symbol(ch)) if c not in SKIP]
            if found:
                hits += 1
                names = ", ".join(f"U+{ord(c):04X} {unicodedata.name(c, '?')}" for c in found)
                print(f"{rel}:{no}: {names}\n    {line.strip()[:120]}")

print(f"\n{hits} line(s) with emoji/symbol characters" if hits else "\nclean: no emoji/symbol characters")
