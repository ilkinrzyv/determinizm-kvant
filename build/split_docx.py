"""One-time import: source/*.docx -> book/NN-*.md (one file per step).

Run again only if the owner sends a new docx; it overwrites book/*.md, so commit
book/ first and review the diff afterwards (hand edits in book/ would be lost).

    python build/split_docx.py
"""
import re
import shutil
import sys
from pathlib import Path

import pypandoc

sys.stdout.reconfigure(encoding="utf-8")
ROOT = Path(__file__).resolve().parent.parent
SRC = next((ROOT / "source").glob("*.docx"))
BOOK = ROOT / "book"

# top-level heading (prefix) -> file name
PARTS = [
    ("Annotasiya", "00-annotasiya"),
    ("Giriş", "01-giris"),
    ("1‑ci addım", "02-addim1-anlayislar"),
    ("2‑ci addım", "03-addim2-tarix"),
    ("3‑cü addım", "04-addim3-formalizm"),
    ("4‑cü addım", "05-addim4-olcme"),
    ("5‑ci addım", "06-addim5-bell"),
    ("6‑cı addım", "07-addim6-interpretasiyalar"),
    ("7‑ci addım", "08-addim7-felsefe"),
    ("8‑ci addım", "09-addim8-muzakire"),
    ("Nəticə", "10-netice"),
    ("Əlavələr", "11-elaveler"),
    ("Ədəbiyyat siyahısı", "13-edebiyyat"),
]
FIGS = {  # pandoc media name -> stable name
    "image1.png": "fig-determinizm-proqnoz.png",
    "image2.png": "fig-modlin-trilemma.png",
    "image3.png": "fig-bell-dord-yol.png",
    "image4.png": "fig-interpretasiya-xeritesi.png",
}


def clean_math(m: str) -> str:
    m = re.sub(r"(\\mspace\{6mu\}\s*)+", r"\\; ", m)
    m = re.sub(r"(\\quad\s*){3,}", r"\\qquad\\qquad ", m)
    m = m.replace(r"\right.\ ", r"\right.")
    return m


def clean(md: str) -> str:
    md = re.sub(r"\$\$(.+?)\$\$", lambda x: "$$" + clean_math(x.group(1)) + "$$", md, flags=re.S)
    md = re.sub(r"(?<!\$)\$([^$\n]+)\$(?!\$)", lambda x: "$" + clean_math(x.group(1)) + "$", md)
    md = md.replace("‑", "-")  # non-breaking hyphen from Word -> plain (the app re-inserts where needed)
    lines = []
    for ln in md.split("\n"):  # pandoc writes Word's dashes as --- / --; table rules stay
        if not re.fullmatch(r"\|[-|: ]+\|", ln):
            ln = re.sub(r"(?<![-|])---(?![-|])", "—", ln)
            ln = re.sub(r"(?<![-|])--(?![-|])", "–", ln)
        lines.append(ln)
    md = "\n".join(lines)
    for old, new in FIGS.items():
        md = md.replace(f"book/img/media/{old}", f"img/{new}")
    md = re.sub(r"\n{3,}", "\n\n", md)
    return md.strip() + "\n"


def main():
    tmp = BOOK / "_media"
    md = pypandoc.convert_file(
        str(SRC),
        "markdown-simple_tables-multiline_tables-grid_tables+pipe_tables-raw_html"
        "-bracketed_spans-native_spans-native_divs-link_attributes-header_attributes",
        extra_args=["--wrap=none", "--markdown-headings=atx", f"--extract-media={tmp.as_posix()}"],
    )
    md = md.replace(tmp.as_posix() + "/media/", "book/img/media/")
    (BOOK / "img").mkdir(exist_ok=True)
    for old, new in FIGS.items():
        shutil.copyfile(tmp / "media" / old, BOOK / "img" / new)
    shutil.rmtree(tmp)

    md = md.replace("\r\n", "\n")
    md = md[md.index("\n# Annotasiya") + 1:]  # drop Word's table of contents
    chunks = re.split(r"(?m)^(?=# )", md)
    out = {}
    for ch in chunks:
        if not ch.strip():
            continue
        title = ch.splitlines()[0][2:].strip()
        name = next((n for p, n in PARTS if title.startswith(p)), None)
        if name is None:
            raise SystemExit(f"unknown top heading: {title!r}")
        out[name] = out.get(name, "") + ch
    # Əlavə C is long: its own file
    el = out["11-elaveler"]
    i = el.index("\n## Əlavə C.")
    out["11-elaveler"] = el[:i]
    out["12-elave-c"] = re.sub(r"(?m)^#(#+) ", r"\1 ", el[i + 1:])  # ## Əlavə C -> #, ### C.n -> ##
    for old in BOOK.glob("[0-9][0-9]-*.md"):
        old.unlink()
    for name, text in sorted(out.items()):
        (BOOK / f"{name}.md").write_text(clean(text), encoding="utf-8", newline="\n")
        print(f"{name}.md  {len(text):>7,} chars")
    print("errors 0")


if __name__ == "__main__":
    main()
