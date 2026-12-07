"""Build the reading site: book/*.md -> docs/ (GitHub Pages, offline PWA).

    python build/build_site.py        # prints a summary; "errors 0" = pass

Pandoc turns each book file into HTML; KaTeX pre-renders the math (build/katex_render.mjs); this script adds
section ids, cross-references ("bax: 6.2"), citation and glossary sidenotes, figures, tool slots, the page
template, the table of contents, and the service worker. Page look: build/app.css; behaviour: build/app.js.
"""
import copy
import hashlib
import html
import json
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

import pypandoc
from bs4 import BeautifulSoup, NavigableString, Tag

sys.stdout.reconfigure(encoding="utf-8")
ROOT = Path(__file__).resolve().parent.parent
BOOK, DOCS, BUILD = ROOT / "book", ROOT / "docs", ROOT / "build"
SITE = "Determinizm və indeterminizm"
KATEX = "libs/katex-0.16.22"
ERR = []

# book file -> (slug, kicker, numeral); title comes from the file's # heading
PAGES = {
    "00-annotasiya": ("annotasiya", "Annotasiya · Abstract", None),
    "01-giris": ("giris", "Giriş", None),
    **{f"0{n + 1}-addim{n}": (f"addim-{n}", f"{n}-{'ci' if n in (1, 2, 5, 7, 8) else 'cü' if n in (3, 4) else 'cı'} addım", str(n)) for n in range(1, 9)},
    "10-netice": ("netice", "Nəticə", None),
    "11-elaveler": ("elaveler", "Əlavələr A və B", "A"),
    "12-elave-c": ("elave-c", "Əlavə C", "C"),
    "13-edebiyyat": ("edebiyyat", "Ədəbiyyat", None),
}

AZ_UP = {"i": "İ", "ı": "I"}
NORM = str.maketrans("şçğıöüəŞÇĞIÖÜƏİx", "scgiouescgioueih")


def norm(s):  # rough Latin key for matching transliterated names: Şrödinger ~ schrodinger, Erman ~ earman
    s = s.translate(NORM).lower()
    s = re.sub(r"^uo", "v", s)
    return s.replace("sch", "s").replace("ea", "e").replace("w", "v").replace("y", "i")


def tag(soup, name, attrs=None, text=None):
    t = soup.new_tag(name, attrs=attrs or {})
    if text is not None:
        t.string = text
    return t


# ---------------------------------------------------------------- sources
def page_files():
    out = []
    for p in sorted(BOOK.glob("[0-9][0-9]-*.md")):
        key = next((k for k in PAGES if p.stem.startswith(k)), None)
        if key is None:
            ERR.append(f"no page entry for {p.name}")
            continue
        out.append((p, *PAGES[key]))
    return out


SIM_RE = re.compile(r"^```sim ([\w-]+)\n(.*?)^```$", re.M | re.S)
VIDEO_RE = re.compile(r"^```video ([\w-]+)\n(.*?)^```$", re.M | re.S)


def video(m):
    """```video name``` → book/video/name.mp4 with poster name.jpg (rendered from video/, Remotion)."""
    name, opts = m.group(1), dict(re.findall(r"^(\w+):\s*(.+)$", m.group(2), re.M))
    for ext in ("mp4", "jpg"):
        if not (BOOK / "video" / f"{name}.{ext}").exists():
            ERR.append(f"video {name}: book/video/{name}.{ext} missing (cd video && npm run render:{name})")
    cap = html.escape(opts.get("caption", ""))
    label = html.escape(opts.get("label", opts.get("caption", name)), quote=True)
    # one line, so that pandoc passes it through as raw HTML
    return (f'\n<figure class="vid"><video controls playsinline preload="none" width="1920" height="1080" '
            f'poster="video/{name}.jpg" aria-label="{label}"><source src="video/{name}.mp4" type="video/mp4"></video>'
            + (f"<figcaption>{cap}</figcaption>" if cap else "") + "</figure>\n")


def preprocess(md):
    def slot(m):
        opts = dict(re.findall(r"^(\w+):\s*(.+)$", m.group(2), re.M))
        return f'\n<figure class="sim-slot" data-sim="{m.group(1)}" data-opts="{html.escape(json.dumps(opts, ensure_ascii=False))}"></figure>\n'
    return VIDEO_RE.sub(video, SIM_RE.sub(slot, md))


def bibliography():
    entries, group = [], ""
    for line in (BOOK / "13-edebiyyat.md").read_text(encoding="utf-8").splitlines():
        if line.startswith("## "):
            group = line[3:]
        if not line.startswith("- "):
            continue
        text = line[2:].replace("\\[", "[").replace("\\]", "]")
        body, _, where = text.partition("→ Mətndə:")
        y = re.search(r"\((\d{4})", body)
        entries.append({
            "id": f"ref-{len(entries) + 1}", "text": body.strip(), "group": group,
            "surname": re.split(r"[,.(]", body)[0].strip(), "year": y.group(1) if y else None,
            "secs": [s.strip().split(" ")[0] for s in where.split(",") if s.strip()],
        })
    return entries


def glossary():
    md = (BOOK / "11-elaveler.md").read_text(encoding="utf-8")
    part = md.split("## Əlavə A", 1)[1].split("\n## ", 1)[0]
    rows = [[c.strip() for c in r.strip().strip("|").split("|")] for r in part.splitlines() if r.startswith("|")]
    return [r for r in rows[2:] if len(r) >= 3 and r[0]]


def md_inline(s):  # *italic* -> <i>, escape the rest
    s = html.escape(s, quote=False)
    return re.sub(r"\*([^*]+)\*", r"<i>\1</i>", s)


# ---------------------------------------------------------------- per page
SEC_RE = re.compile(r"^(?:Addım\s+)?((?:\d|C)\.\d{1,2})\.?\s+(.*)$")


def parse_page(path, slug):
    md = preprocess(path.read_text(encoding="utf-8"))
    out = pypandoc.convert_text(md, "html5", format="markdown", extra_args=["--katex", "--wrap=none"])
    soup = BeautifulSoup(f"<article class='prose'>{out}</article>", "html.parser")
    art = soup.article
    h1 = art.find("h1")
    title = h1.get_text(" ", strip=True)
    h1.decompose()
    sections = []
    for h in art.find_all(["h2", "h3"]):
        text = h.get_text(" ", strip=True)
        m = SEC_RE.match(text)
        ma = re.match(r"^Əlavə ([A-C])\.\s*(.*)$", text)
        if m:
            num, rest = m.group(1), m.group(2)
        elif ma:
            num, rest = ma.group(1), ma.group(2)
        else:
            num, rest = None, text
        hid = "s-" + num.replace(".", "-") if num else h.get("id") or "s-" + str(len(sections))
        h.clear()
        h["id"] = hid
        if num:
            h["data-num"] = num
            h.append(tag(soup, "span", {"class": "n"}, num))
        h.append(rest)
        sections.append({"num": num, "id": hid, "title": rest, "level": int(h.name[1])})
    return soup, title, sections


def fix_figures(soup):
    for div in soup.select("div.figure"):
        img = div.find("img")
        cap = div.find("div", class_="caption")
        fig = tag(soup, "figure", {"class": "fig"})
        if img:
            img["loading"] = "lazy"
            fig.append(img.extract())
        if cap:
            fc = tag(soup, "figcaption")
            for c in list(cap.get_text(" ", strip=True).split("\n")):
                fc.append(c)
            fig.append(fc)
        div.replace_with(fig)
    # a tool that takes the place of figure N keeps the figure's caption
    for slot in soup.select("figure.sim-slot"):
        opts = json.loads(slot["data-opts"])
        if "figure" in opts:
            fig = next((f for f in soup.select("figure.fig") if f.figcaption and f.figcaption.get_text().startswith(f"Şəkil {opts['figure']}.")), None)
            if fig is None:
                ERR.append(f"figure {opts['figure']} not found for sim {slot['data-sim']}")
                continue
            cap = tag(soup, "p", {"class": "figcap"})
            cap.append(fig.figcaption.get_text(" ", strip=True))
            slot.insert_after(cap)
            # the docx figure stays for print only (lazy, hidden on screen, not precached): paper gets the picture
            slot["class"] = slot.get("class", []) + ["has-print"]
            fig.figcaption.decompose()
            fig["class"] = ["fig", "print-only"]
            slot.insert_after(fig.extract())
    for t in soup.find_all("table"):
        if t.find_parent(class_="izah"):
            continue
        wrap = tag(soup, "div", {"class": "table-wrap"})
        t.wrap(wrap)


QAT = {"laplas": "Laplas qatı", "born": "Born qatı", "iki": "İki qat"}


def izah_boxes(soup):
    """::: {.izah qat=born sim=stern-gerlax} under a formula → a folded «Düsturu izah et» box (a reader's aid, not the
    dissertation's text: kept out of the guide, terms, citations and print)."""
    for div in soup.select("div.izah"):
        qat, sim = div.get("data-qat", ""), div.get("data-sim", "")
        box = tag(soup, "details", {"class": "izah"})
        summ = tag(soup, "summary")
        summ.append(tag(soup, "span", {"class": "izah-t"}, "Düsturu izah et"))
        if qat:
            if qat not in QAT:
                ERR.append(f"izah: unknown qat={qat}")
            summ.append(tag(soup, "span", {"class": f"izah-q {qat}"}, QAT.get(qat, qat)))
        box.append(summ)
        body = tag(soup, "div", {"class": "izah-b"})
        for c in list(div.contents):
            body.append(c.extract())
        foot = tag(soup, "p", {"class": "izah-f"}, "Oxucu üçün əlavə izah; dissertasiyanın mətni deyil.")
        if sim:
            if not soup.select_one(f'figure.sim-slot[data-sim="{sim}"]'):
                ERR.append(f"izah: tool {sim} is not on this page")
            foot.append(" ")
            foot.append(tag(soup, "a", {"href": "#", "class": "izah-tool", "data-open-sim": sim}, "Aləti aç"))
        body.append(foot)
        box.append(body)
        div.replace_with(box)


SKIP = {"a", "code", "pre", "h1", "h2", "h3", "h4", "script", "style", "aside", "figcaption"}


def text_nodes(root):
    for s in list(root.find_all(string=True)):
        if not isinstance(s, NavigableString) or not s.strip():
            continue
        bad = False
        for p in s.parents:
            if p is root:
                break
            if p.name in SKIP or (p.get("class") and ({"math", "katex", "sim-slot", "katex-display", "izah"} & set(p["class"]))):
                bad = True
                break
        if not bad:
            yield s


def split_apply(node, regex, fn):
    text, pieces, pos = str(node), [], 0
    for m in regex.finditer(text):
        r = fn(m)
        if r is None:
            continue
        pieces += [text[pos:m.start()], r]
        pos = m.end()
    if not pieces:
        return
    pieces.append(text[pos:])
    node.replace_with(*[p for p in pieces if p != ""])


def block_of(node, art):
    b = node
    while b.parent is not None and b.parent is not art:
        b = b.parent
    return b


def section_of(node):
    h = node.find_previous(["h2", "h3"])
    while h is not None and not h.get("data-num"):
        h = h.find_previous(["h2", "h3"])
    return h["data-num"] if h is not None else None


CAP = "A-ZÇŞĞÖÜƏİ"
CITE_RE = re.compile(
    rf"\((?P<latin>[{CAP}][^(),]*?(?:,\s*[{CAP}][^(),]*?)*),\s*(?P<y1>1[4-9]\d\d|20\d\d)[a-z]?\)"
    rf"|(?P<name>[{CAP}][\w’'-]+)(?:\s+(?:və|&)\s+[{CAP}][\w’'-]+|\s+və\s+(?:b\.|həmkarları))?\s+\((?P<y2>1[4-9]\d\d|20\d\d)[a-z]?\)")
XREF_RE = re.compile(r"(?<![\w,.])((?:[1-8]|C)\.\d{1,2})(?![\d,]|\.\d)")


def link_citations(soup, art, page, bib, used):
    def resolve(m, sec):
        year = m.group("y1") or m.group("y2")
        names = [m.group("name")] if m.group("name") else [w for n in m.group("latin").split(",") for w in n.split() if len(w) > 2 and w[0].isupper()]
        # an entry may also name the year inside its note, e.g. Bell (1987): "Bell-in 1976-cı il ... məqaləsi"
        cands = [e for e in bib if e["year"] == year or f"{year}-c" in e["text"]]
        best, score, plausible = None, (-1, -1), 0
        for e in cands:
            k = norm(re.sub(r"^(?:(?:von|van|de)\s+|d'|al-)", "", e["surname"], flags=re.I))  # not the "De" of Deutsch
            authors, full = norm(re.split(r"\(\d{4}", e["text"])[0]), norm(e["text"])
            pre = max(5 if len(norm(n)) > 3 and norm(n) in authors else 4 if len(n) > 4 and norm(n) in full else len(_common(norm(n), k)) for n in names)
            s = (1 if sec and (sec in e["secs"] or sec.split(".")[0] + "-" in " ".join(e["secs"])) else 0, pre)
            plausible += pre >= 1
            if pre >= 1 and s > score:
                best, score = e, s
        if best and (score[0] == 1 or score[1] >= 3 or plausible == 1):
            return best
        return None

    for node in list(text_nodes(art)):
        sec = section_of(node)

        def fn(m, node=node, sec=sec):
            e = resolve(m, sec)
            if not e:
                page["unlinked"].append(m.group(0))
                return None
            first = e["id"] not in used
            a = tag(soup, "a", {"class": "cite", "href": f"#n-{e['id']}" if first else f"edebiyyat.html#{e['id']}"}, m.group(0))
            if first:
                used.add(e["id"])
                note = BeautifulSoup(f'<aside class="side ref" id="n-{e["id"]}"><span class="k">Ədəbiyyat</span>{md_inline(e["text"])} '
                                     f'<a href="edebiyyat.html#{e["id"]}">→</a></aside>', "html.parser").aside
                block_of(node, art).insert_before(note)
            return a
        split_apply(node, CITE_RE, fn)


def _common(a, b):
    i = 0
    while i < min(len(a), len(b)) and a[i] == b[i]:
        i += 1
    return a[:i]


def link_xrefs(soup, art, secmap):
    for node in list(text_nodes(art)):
        def fn(m):
            t = secmap.get(m.group(1))
            if not t:
                return None
            return tag(soup, "a", {"class": "xref", "href": f"{t[0]}.html#{t[1]}"}, m.group(1))
        split_apply(node, XREF_RE, fn)


def term_regex(terms):
    alts = []
    for az, *_ in terms:
        stem = re.sub(r"(sı|si|su|sü)$", "", az) if " " in az or az.endswith(("sı", "si")) else az
        first = stem[0]
        lo = first.lower() if first not in "İI" else {"İ": "i", "I": "ı"}[first]
        up = AZ_UP.get(lo, lo.upper())
        alts.append((len(stem), f"[{re.escape(up)}{re.escape(lo)}]{re.escape(stem[1:])}", az))
    alts.sort(reverse=True)
    rx = re.compile("(?<![\\w-])(?:" + "|".join(f"(?P<t{i}>{p}[\\w]*)" for i, (_, p, _) in enumerate(alts)) + ")")
    return rx, [a for _, _, a in alts]


def link_terms(soup, art, terms, rx, order):
    info = {t[0]: t for t in terms}
    used = set()
    for node in list(text_nodes(art)):
        def fn(m):
            az = order[int(m.lastgroup[1:])]
            if az in used:
                return None
            used.add(az)
            _, en, expl = info[az][:3]
            nid = "n-t" + hashlib.md5(az.encode()).hexdigest()[:6]
            a = tag(soup, "a", {"class": "term", "href": f"#{nid}"}, m.group(0))
            note = BeautifulSoup(f'<aside class="side term" id="{nid}"><span class="k">Termin</span><b>{html.escape(az)}</b> · '
                                 f'<i>{html.escape(en)}</i><br>{md_inline(expl)}</aside>', "html.parser").aside
            block_of(node, art).insert_before(note)
            return a
        split_apply(node, rx, fn)


# ---------------------------------------------------------------- math
def render_math(pages):
    spans, items = [], []
    for p in pages:
        for s in p["soup"].select("span.math"):
            tex = s.get_text()
            tex = re.sub(r"^\\[(\[]|\\[)\]]$", "", tex.strip()).strip()
            spans.append(s)
            items.append({"tex": tex, "display": "display" in s["class"]})
    with tempfile.TemporaryDirectory() as d:
        src, dst = Path(d) / "in.json", Path(d) / "out.json"
        src.write_text(json.dumps(items, ensure_ascii=False), encoding="utf-8")
        r = subprocess.run(["node", str(BUILD / "katex_render.mjs"), str(src), str(dst)], cwd=BUILD, capture_output=True, text=True, encoding="utf-8")
        print(r.stdout.strip())
        if r.returncode or "errors 0" not in r.stdout:
            ERR.append("katex: " + (r.stderr.strip() or r.stdout.strip())[:400])
        out = json.loads(dst.read_text(encoding="utf-8"))
    for s, h in zip(spans, out):
        frag = BeautifulSoup(h, "html.parser")
        if "display" in s["class"]:
            div = BeautifulSoup('<div class="eq"></div>', "html.parser").div
            div.append(frag)
            block = s.parent if s.parent.name == "p" and s.parent.get_text(strip=True) == s.get_text(strip=True) else None
            (block or s).replace_with(div)
        else:
            s.replace_with(frag)


# ---------------------------------------------------------------- guide: search in the text (build/bilik.js)
def plain(el, drop=""):
    c = copy.copy(el)
    for bad in c.select("aside, .katex-mathml, figure.sim-slot" + drop):
        bad.decompose()
    return re.sub(r"\s+", " ", c.get_text("")).strip()


def guide_index(pages, terms):
    """docs/bilik.json for the guide. Every paragraph, list item and table row gets an id (b1, b2, … per page) so a
    result links to the very place. The guide's own questions are the text's: Əlavə C's research questions, question
    titles, and step 8's claims with their objections and answers."""
    data = {"pages": [], "secs": [], "blocks": [], "q": [], "c": [], "t": []}
    rows = {}
    for pi, p in enumerate(pages):
        art = p["soup"].article
        data["pages"].append([p["slug"], p["kicker"], p["short"]])
        tools = {}
        for slot in art.select("figure.sim-slot"):
            h = slot.find_previous(["h2", "h3"])
            tools[h["id"] if h else ""] = tools.get(h["id"] if h else "", 0) + 1
        secs = {s["id"]: s for s in p["sections"]}
        sec, n = len(data["secs"]), 0
        data["secs"].append([pi, "", "", p["short"], tools.get("", 0)])
        for el in art.find_all(["h2", "h3", "p", "li", "tr", "figcaption"]):
            if el.find_parent("aside") or el.find_parent(class_="katex") or el.find_parent(class_="izah"):
                continue
            if el.name in ("h2", "h3"):
                s = secs[el["id"]]
                sec = len(data["secs"])
                data["secs"].append([pi, s["id"], s["num"] or "", s["title"], tools.get(s["id"], 0)])
                if s["level"] == 2 and (s["num"] or "").startswith("C.") or s["level"] == 2 and s["title"].endswith("?"):
                    data["q"].append([(s["num"] + ". " if s["num"] else "") + s["title"], f'{p["slug"]}.html#{s["id"]}'])
                continue
            if el.name == "li" and el.find("p", recursive=False):
                continue  # its paragraphs are blocks of their own
            if el.name == "tr":
                cells = el.find_all("td", recursive=False)
                text = " · ".join(plain(td) for td in cells)
            else:
                text = plain(el, ", ul, ol" if el.name == "li" else "")
            if len(text) < 2:
                continue
            if not el.get("id"):
                n += 1
                el["id"] = f"b{n}"
            if el.name == "tr" and p["slug"] == "elaveler":
                rows[plain(cells[0])] = el["id"]
            data["blocks"].append([sec, el["id"], text])
        if p["slug"] == "addim-8":
            h = next((h for h in art.find_all("h2") if "etirazlar" in h.get_text()), None)
            ol = h.find_next_sibling("ol") if h else None
            for k, li in enumerate(ol.find_all("li", recursive=False) if ol else [], 1):
                if li.strong:
                    li["id"] = li.get("id") or f"c{k}"
                    data["c"].append([li.strong.get_text("").strip(), f'{p["slug"]}.html#{li["id"]}'])
            if len(data["c"]) != 7:
                ERR.append(f"guide: {len(data['c'])} claims in step 8, expected 7")
    data["t"] = [[az, en, re.sub(r"\*", "", ex), "elaveler.html#" + rows.get(az, "s-A")] for az, en, ex, *_ in terms]
    return data


# ---------------------------------------------------------------- templates
def head(title, desc=""):
    return f"""<!doctype html>
<html lang="az">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(desc)}">
<meta name="theme-color" content="#F8F8F5" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#15181D" media="(prefers-color-scheme: dark)">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/icon-192.png">
<link rel="stylesheet" href="design/tokens.css">
<link rel="stylesheet" href="{KATEX}/katex.min.css">
<link rel="stylesheet" href="sims/sim.css">
<link rel="stylesheet" href="app.css">
<script>try{{const t=localStorage.getItem("dikv-theme");if(t)document.documentElement.dataset.theme=t}}catch(e){{}}</script>
</head>"""


def topbar():
    return """<header class="topbar">
  <a class="brand" href="./" aria-label="Determinizm və indeterminizm: üz səhifə"><span class="full">Determinizm <span>/</span> indeterminizm</span><span class="mini">D<span>/</span>İ</span></a>
  <div class="tools">
    <button type="button" id="bilik-btn" aria-controls="bilik" aria-expanded="false" aria-label="Bələdçi: mətndə axtar" title="Bələdçi: mətndə axtar (/)"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><circle cx="6.8" cy="6.8" r="4.6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10.3 10.3 14.5 14.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg><span>Axtar</span></button>
    <button type="button" id="toc-btn" aria-controls="toc" aria-expanded="false">Mündəricat</button>
    <button type="button" id="theme-btn" aria-label="Rəng rejimi">Gecə</button>
  </div>
  <div class="progress" aria-hidden="true"><i></i></div>
</header>"""


def toc_html(pages, current=None):
    items = []
    for p in pages:
        secs = "".join(f'<li><a href="{p["slug"]}.html#{s["id"]}"><span class="n">{s["num"] or ""}</span>{html.escape(s["title"])}</a></li>'
                       for s in p["sections"] if s["level"] == 2)
        cur = ' aria-current="page"' if p["slug"] == current else ""
        items.append(f'<li class="ch"><a href="{p["slug"]}.html"{cur}><span class="k">{html.escape(p["kicker"])}</span>'
                     f'{html.escape(p["short"])}</a><ol>{secs}</ol></li>')
    return f'<ol class="toc-list">{"".join(items)}</ol>'


def chapter_page(p, prev, nxt, toc):
    # stipple density: steps 1–2 are the classical, engraved line; from step 3 the Born dots grow (as in sims/marsrut.js)
    d = {"1": 0, "2": 0, "3": 1, "4": 1, "5": 2, "6": 2, "7": 3, "8": 3}.get(p["numeral"], 1)
    num = f'<div class="numeral stip d{d}" data-t="{p["numeral"]}" aria-hidden="true">{p["numeral"]}</div>' if p["numeral"] else ""
    nav = '<nav class="pager">' + (
        f'<a class="prev" href="{prev["slug"]}.html"><span class="k">← {html.escape(prev["kicker"])}</span>{html.escape(prev["short"])}</a>' if prev else "<span></span>") + (
        f'<a class="next" href="{nxt["slug"]}.html"><span class="k">{html.escape(nxt["kicker"])} →</span>{html.escape(nxt["short"])}</a>' if nxt else "<span></span>") + "</nav>"
    return f"""{head(p["short"] + " — " + SITE, p["title"])}
<body data-page="{p["slug"]}">
{topbar()}
<main>
  <div class="opener{' has-num' if num else ''}">{num}<div><div class="k">{html.escape(p["kicker"])}</div><h1>{html.escape(p["short"])}</h1></div></div>
  {p["soup"].article.decode()}
  {nav}
</main>
<aside id="toc" class="toc" hidden><div class="k">Mündəricat</div>{toc}</aside>
<footer class="foot"><span>Nəzrin Baxşiyeva, magistr dissertasiyası</span><a href="sims/">Alətlər qalereyası</a></footer>
<script type="module" src="app.js"></script>
</body>
</html>
"""


def index_page(pages, toc):
    steps = [p for p in pages if p["slug"].startswith("addim-")]
    links = json.dumps({"links": [f"{p['slug']}.html" for p in steps]}, ensure_ascii=False)  # short labels live in marsrut.js
    return f"""{head(SITE + " — kvant fizikası işığında", "Magistr dissertasiyasının interaktiv versiyası: addım-addım fəlsəfi təhlil, canlı alətlər.")}
<body data-page="index" class="home">
{topbar()}
<main>
  <section class="cover">
    <h1>Determinizm <span class="va">və</span> <em>indeterminizm</em></h1>
    <p class="sub">kvant fizikası işığında — addım-addım fəlsəfi təhlil</p>
    <div class="byline"><span><b>Nəzrin Baxşiyeva</b><i>Magistr dissertasiyası, Elm Fəlsəfəsi, 2026</i></span><div class="acts"><a class="start" href="annotasiya.html">Oxumağa başla</a><button type="button" class="ask" data-bilik>Sual ver: Bələdçi</button></div><a class="resume" id="resume" hidden href="#"></a></div>
  </section>
  <section class="home-steps">
    <h2>Səkkiz addım</h2>
    <figure class="sim-slot bare" data-sim="marsrut" data-opts="{html.escape(links)}"></figure>
  </section>
  <section class="home-toc">
    <h2>Bütün mətn</h2>
    {toc}
  </section>
</main>
<aside id="toc" class="toc" hidden><div class="k">Mündəricat</div>{toc}</aside>
<footer class="foot"><span>Nəzrin Baxşiyeva, magistr dissertasiyası</span><a href="sims/">Alətlər qalereyası</a></footer>
<script type="module" src="app.js"></script>
</body>
</html>
"""


# ---------------------------------------------------------------- assets, PWA
def copy_assets():
    if DOCS.exists():
        shutil.rmtree(DOCS)
    DOCS.mkdir()
    shutil.copytree(ROOT / "design", DOCS / "design", ignore=shutil.ignore_patterns("*.md"))
    shutil.copytree(ROOT / "sims", DOCS / "sims")
    shutil.copytree(ROOT / "fonts", DOCS / "fonts")
    shutil.copytree(ROOT / KATEX, DOCS / KATEX)
    shutil.copytree(BOOK / "img", DOCS / "img")
    if (BOOK / "video").exists():
        shutil.copytree(BOOK / "video", DOCS / "video")
    shutil.copytree(BUILD / "icons", DOCS / "icons")
    for f in ("app.css", "app.js", "bilik.js"):
        shutil.copyfile(BUILD / f, DOCS / f)
    (DOCS / ".nojekyll").write_text("")


def write_pwa():
    files = sorted(p for p in DOCS.rglob("*") if p.is_file() and p.name not in ("sw.js", ".nojekyll"))
    h = hashlib.sha256()
    for f in files:
        h.update(f.relative_to(DOCS).as_posix().encode())
        h.update(f.read_bytes())
    version = h.hexdigest()[:10]
    # img/ holds the docx figures, shown only in print (tools replace them on screen): not worth 0.7 MB offline
    assets = ["./"] + ["./" + f.relative_to(DOCS).as_posix() for f in files if not f.relative_to(DOCS).as_posix().startswith("img/")]
    sw = (BUILD / "sw.template.js").read_text(encoding="utf-8").replace("__VERSION__", version).replace("__ASSETS__", json.dumps(assets, ensure_ascii=False))
    (DOCS / "sw.js").write_text(sw, encoding="utf-8", newline="\n")
    manifest = {
        "name": SITE, "short_name": "Determinizm", "lang": "az", "start_url": "./", "scope": "./",
        "display": "standalone", "background_color": "#F8F8F5", "theme_color": "#1E4A86",
        "description": "Kvant fizikası işığında determinizm və indeterminizm — interaktiv magistr dissertasiyası",
        "icons": [{"src": "icons/icon-192.png", "sizes": "192x192", "type": "image/png"},
                  {"src": "icons/icon-512.png", "sizes": "512x512", "type": "image/png"},
                  {"src": "icons/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}],
    }
    (DOCS / "manifest.webmanifest").write_text(json.dumps(manifest, ensure_ascii=False, indent=1), encoding="utf-8")
    return version, len(assets), sum(f.stat().st_size for f in files)


BLOCK_RE = re.compile(r"^```(sim|video) ([\w-]+)|^(:::)\s*\{\.izah(?:[^}]*?qat=\"?(\w+))?|^!\[")


def write_map(paths):
    """design/kitab-xeritesi.md: where each section, tool, video, formula aid and figure sits in book/, by line, so
    Claude can open the right lines instead of reading whole book files. Rewritten on every build."""
    out = ["# Kitabın xəritəsi", "",
           "Avtomatik: `python build/build_site.py` hər dəfə yenidən yazır, əl ilə dəyişmə. `L` = `book/` faylında "
           "sətir. Hər bölmədən sonra içindəki bloklar: `sim` alət, `video`, `izah:qat` («Düsturu izah et»), "
           "`Şəkil N` (docx şəkli; `→ Şəkil N` = onun yerini tutan alət).", ""]
    fig = 0
    for path in paths:
        lines = path.read_text(encoding="utf-8").splitlines()
        rows, fence, title = [["", "(bölmədən əvvəl)", []]], None, path.stem
        for i, line in enumerate(lines, 1):
            if fence is not None:
                if line.startswith("```"):
                    fence = None
                elif m := re.match(r"figure:\s*(\d+)", line):
                    fence[0] += f" → Şəkil {m.group(1)}"
                continue
            if line.startswith("# "):
                title = line[2:].strip()
            elif m := re.match(r"(#{2,4}) (.+)", line):
                rows.append(["  " * (len(m.group(1)) - 2), f"L{i} {m.group(2).strip()}", []])
            elif m := BLOCK_RE.match(line):
                if m.group(1):
                    fence = [f"{m.group(1)} {m.group(2)} L{i}"]
                    rows[-1][2].append(fence)
                elif m.group(3):
                    rows[-1][2].append([f"izah{':' + m.group(4) if m.group(4) else ''} L{i}"])
                else:
                    fig += 1
                    rows[-1][2].append([f"Şəkil {fig} L{i}"])
            elif line.startswith("```"):
                fence = [""]
        kb = f"{path.stat().st_size / 1000:.1f}".replace(".", ",")
        out += [f"## {path.name} · {title} · {len(lines)} sətir, {kb} KB"]
        out += [f"{ind}- {head}" + (" — " + ", ".join(b[0] for b in blocks) if blocks else "")
                for ind, head, blocks in rows if head[0] == "L" or blocks]
        out.append("")
    (ROOT / "design" / "kitab-xeritesi.md").write_text("\n".join(out), encoding="utf-8", newline="\n")


# ---------------------------------------------------------------- main
def main():
    bib, terms = bibliography(), glossary()
    rx, order = term_regex(terms)
    pages, files = [], page_files()
    write_map([f[0] for f in files])
    for path, slug, kicker, numeral in files:
        soup, title, sections = parse_page(path, slug)
        short = re.sub(r"^\d+-(?:ci|cü|cı|cu) addım\.\s*", "", title)
        pages.append({"slug": slug, "kicker": kicker, "numeral": numeral, "title": title, "short": short,
                      "soup": soup, "sections": sections, "unlinked": []})
    secmap = {}
    for p in pages:
        if p["numeral"] and p["numeral"].isdigit():
            secmap[p["numeral"]] = (p["slug"], "")
        for s in p["sections"]:
            if s["num"]:
                secmap[s["num"]] = (p["slug"], s["id"])
    render_math(pages)
    for p in pages:
        soup, art = p["soup"], p["soup"].article
        fix_figures(soup)
        izah_boxes(soup)
        if p["slug"] != "edebiyyat":
            link_citations(soup, art, p, bib, set())
        if p["slug"] not in ("elaveler", "edebiyyat"):
            link_terms(soup, art, terms, rx, order)
        link_xrefs(soup, art, secmap)
        if p["slug"] == "edebiyyat":
            lis = [li for li in art.select("ul > li")]
            if len(lis) != len(bib):
                ERR.append(f"bibliography: {len(lis)} items in HTML, {len(bib)} parsed")
            for li, e in zip(lis, bib):
                li["id"] = e["id"]
    guide = guide_index(pages, terms)
    toc = toc_html(pages)
    copy_assets()
    (DOCS / "bilik.json").write_text(json.dumps(guide, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    for i, p in enumerate(pages):
        prev, nxt = (pages[i - 1] if i else None), (pages[i + 1] if i + 1 < len(pages) else None)
        (DOCS / f"{p['slug']}.html").write_text(chapter_page(p, prev, nxt, toc_html(pages, p["slug"])), encoding="utf-8", newline="\n")
    (DOCS / "index.html").write_text(index_page(pages, toc), encoding="utf-8", newline="\n")
    version, n, size = write_pwa()

    cites = sum(len(p["soup"].select("a.cite")) for p in pages)
    terms_n = sum(len(p["soup"].select("a.term")) for p in pages)
    xrefs = sum(len(p["soup"].select("a.xref")) for p in pages)
    sims = sum(len(p["soup"].select("figure.sim-slot")) for p in pages)
    vids = sum(len(p["soup"].select("figure.vid")) for p in pages)
    unlinked = sorted({u for p in pages for u in p["unlinked"]})
    print(f"pages {len(pages) + 1}, sections {len(secmap)}, citations {cites}, terms {terms_n}, cross-refs {xrefs}, tools {sims}, videos {vids}")
    print(f"guide: {len(guide['blocks'])} blocks, {len(guide['q'])} questions, {len(guide['c'])} claims, {len(guide['t'])} terms")
    if unlinked:
        print(f"unlinked citations ({len(unlinked)}): " + "; ".join(unlinked))
    print(f"docs/: {n} files, {size / 1e6:.1f} MB, version {version}")
    for e in ERR:
        print("ERROR", e)
    print(f"errors {len(ERR)}")
    sys.exit(1 if ERR else 0)


if __name__ == "__main__":
    main()
