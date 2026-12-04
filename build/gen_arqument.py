"""Copy the central thesis, its components and the seven claims (with objection and reply) from
book/09-addim8-muzakire.md into sims/arqument.js, so the tool keeps the owner's wording verbatim.
Run after editing that part of the book:  python build/gen_arqument.py
"""
import json
import re
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
ROOT = Path(__file__).resolve().parent.parent
md = (ROOT / "book" / "09-addim8-muzakire.md").read_text(encoding="utf-8")


def plain(s):
    s = re.sub(r"\*\*(.+?)\*\*", r"\1", s)
    s = re.sub(r"\*(.+?)\*", r"\1", s)
    s = re.sub(r"\[(.+?)\]\([^)]*\)", r"\1", s)
    return s.strip()


def section(title):
    m = re.search(r"^## " + re.escape(title) + r".*?$(.*?)(?=^## )", md, re.S | re.M)
    return m.group(1)


tez = section("Mərkəzi tezis")
thesis = plain(re.search(r"^> \*\*Determinizmin qiyməti tezisi\.\*\* (.+)$", tez, re.M).group(1))
parts = [(plain(n), plain(t)) for n, t in re.findall(r"^\d\.\s+\*\*(.+?):\*\* (.+)$", tez, re.M)]

claims = []
for block in re.split(r"^\d\.\s+", section("Əsas iddialara etirazlar və cavablar"), flags=re.M)[1:]:
    head = plain(block.splitlines()[0]).removeprefix("İddia: ")
    obj = plain(re.search(r"^\s+- \*Etiraz:\* (.+)$", block, re.M).group(1))
    rep = plain(re.search(r"^\s+- \*Cavab:\* (.+)$", block, re.M).group(1))
    claims.append([head, obj, rep])

assert len(parts) == 3 and len(claims) == 7, (len(parts), len(claims))
js = (ROOT / "sims" / "arqument.js").read_text(encoding="utf-8")
gen = (
    "// ---- generated: do not edit by hand ----\n"
    f"export const THESIS = {json.dumps(thesis, ensure_ascii=False)};\n"
    f"export const PARTS = {json.dumps(parts, ensure_ascii=False)};\n"
    f"export const CLAIMS = {json.dumps(claims, ensure_ascii=False, indent=0)};\n"
    "// ---- end generated ----"
)
js = re.sub(r"// ---- generated: do not edit by hand ----.*?// ---- end generated ----", lambda _: gen, js, flags=re.S)
(ROOT / "sims" / "arqument.js").write_text(js, encoding="utf-8", newline="\n")
print(f"sims/arqument.js: thesis, {len(parts)} components, {len(claims)} claims")
