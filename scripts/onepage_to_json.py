"""docs/design/GAME_ONE_PAGE.md -> 보고 페이지 json (report_build.py 입력). 사용: python scripts/onepage_to_json.py out.json [원본.md]"""
import json, re, sys
src = open(sys.argv[2] if len(sys.argv) > 2 else "docs/design/GAME_ONE_PAGE.md", encoding="utf-8").read().splitlines()
def md(s):
    s = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", s)
    return re.sub(r"`(.+?)`", r"<code>\1</code>", s)
blocks, title, lst, tbl = [], "", None, None
def flush():
    global lst, tbl
    if lst: blocks.append({"type": "list", "items": lst}); lst = None
    if tbl: blocks.append({"type": "table", "head": tbl[0], "rows": tbl[2:]}); tbl = None
for line in src:
    if line.startswith("# "): title = line[2:]; continue
    if line.startswith("## "): flush(); blocks.append({"type": "h2", "text": md(line[3:])}); continue
    if line.startswith("### "): flush(); blocks.append({"type": "p", "text": "<b>" + md(line[4:]) + "</b>"}); continue
    if line.startswith("|"):
        if lst: flush()
        cells = [md(c.strip()) for c in line.strip("|").split("|")]
        tbl = (tbl or []) + [cells]; continue
    m = re.match(r"^\s*(\d+\.|-) (.*)", line)
    if m:
        if tbl: flush()
        lst = (lst or []) + [md(m.group(2))]; continue
    if line.strip(): flush(); blocks.append({"type": "p", "text": md(line)})
    else: flush()
flush()
upd = next((l.split(":",1)[1].strip() for l in src if "마지막 고침" in l), "")
json.dump({"title": title, "updated": upd, "blocks": blocks}, open(sys.argv[1], "w", encoding="utf-8"), ensure_ascii=False, indent=1)
