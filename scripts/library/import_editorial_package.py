"""Import approved entries from the ITO Markdown package into the English library."""

import argparse
import csv
import json
import math
from pathlib import Path
import re
from urllib.parse import urlsplit


ROUTE = re.compile(r"/(blog|services|destinations)/([a-z0-9]+(?:-[a-z0-9]+)*)")
HEADING = re.compile(r"^(#{2,3}) (.+)$")
LINK = re.compile(r"\[([^\]\n]+)\]\(((?:[^()\s]|\([^()\s]*\))+)\)")
BULLET = re.compile(r"^[-+*] (.+)$")
NUMBERED = re.compile(r"^\d+[.)] (.+)$")
TABLE_RULE = re.compile(r":?-{3,}:?")
FAQ_QUESTION = re.compile(r"^(.+?\?)[ \t]+(.+)$", re.S)


def words(text):
    return re.sub(r"\*\*(.+?)\*\*|__(.+?)__", lambda m: m[1] or m[2], text).strip()


def metadata(text, limit):
    text = " ".join(text.split())
    if len(text) <= limit:
        return text
    sentences = [match.end() for match in re.finditer(r"[.!?](?=\s|$)", text[:limit])]
    if sentences and sentences[-1] >= limit // 2:
        return text[:sentences[-1]]
    shortened = text[:limit - 1].rsplit(" ", 1)[0].rstrip(" ,;:-")
    return shortened + "…"


def blocks(text):
    result = []
    lines = text.splitlines()
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        if not line:
            i += 1
            continue
        heading = HEADING.fullmatch(line)
        if heading:
            result.append({"type": f"h{len(heading[1])}", "text": words(heading[2])})
            i += 1
            continue
        if line.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].lstrip().startswith("|"):
                rows.append([words(cell) for cell in lines[i].strip().strip("|").split("|")])
                i += 1
            if len(rows) < 3 or not all(TABLE_RULE.fullmatch(cell) for cell in rows[1]):
                raise ValueError("Could not read a Markdown table")
            if any(len(row) != len(rows[0]) for row in rows):
                raise ValueError("Inconsistent Markdown table columns")
            result.append({"type": "table", "head": rows[0], "rows": rows[2:]})
            continue
        pattern = BULLET if BULLET.fullmatch(line) else NUMBERED if NUMBERED.fullmatch(line) else None
        if pattern:
            items = []
            while i < len(lines) and (match := pattern.fullmatch(lines[i].strip())):
                items.append(words(match[1]))
                i += 1
            result.append({"type": "ul" if pattern is BULLET else "ol", "items": items})
            continue
        paragraph = [line]
        i += 1
        while i < len(lines) and (following := lines[i].strip()) and not (
            HEADING.fullmatch(following) or BULLET.fullmatch(following)
            or NUMBERED.fullmatch(following) or following.startswith("|")
        ):
            paragraph.append(following)
            i += 1
        result.append({"type": "p", "text": words(" ".join(paragraph))})
    return result


def faq_items(text):
    if re.search(r"^### ", text, re.M):
        pairs = re.split(r"(?m)^### (.+)\n", text.strip())
        return [{"q": words(q), "a": words(" ".join(a.split()))} for q, a in zip(pairs[1::2], pairs[2::2], strict=True)]
    items = []
    for row in re.split(r"\n\s*\n", text.strip()):
        match = FAQ_QUESTION.fullmatch(words(row).replace("\n", " "))
        if not match:
            raise ValueError(f"Could not read FAQ entry: {row[:90]}")
        items.append({"q": match[1].strip(), "a": match[2].strip()})
    return items


def source_links(text):
    sources = {}
    for match in LINK.finditer(text):
        label, href = match.groups()
        url = urlsplit(href)
        if url.scheme in {"https", "http"} and url.hostname and not (url.username or url.password):
            sources.setdefault(href, {"title": words(label), "url": href})
    return list(sources.values())


def package_content(path, row, decision, date, related_paths, allowed_paths):
    text = path.read_text(encoding="utf-8-sig")
    title = re.match(r"# (.+)\n", text)
    parts = re.split(r"(?m)^## (.+)\s*$\n?", text)
    sections = [(name.strip(), value.strip()) for name, value in zip(parts[1::2], parts[2::2], strict=True)]
    by_name = dict(sections)
    required = {"Direct answer", "Frequently asked questions", "Related articles", "References"}
    if not title or not required <= by_name.keys():
        raise ValueError("Incomplete Markdown sections")

    body = []
    for name, section in sections:
        if name not in required:
            body.extend([{"type": "h2", "text": words(name)}, *blocks(section)])

    related = {}
    for match in LINK.finditer(by_name["Related articles"]):
        label, href = match.groups()
        url = urlsplit(href)
        if not url.netloc or url.hostname == "itineraryofturkiye.com":
            target = related_paths.get(url.path, url.path)
            if target in allowed_paths and target != decision["target"]:
                related.setdefault(target, f"[{words(label)}]({target})")
    if related:
        body.extend([{"type": "h2", "text": "Related guides"}, {"type": "ul", "items": list(related.values())}])

    faq = faq_items(by_name["Frequently asked questions"])
    if len(faq) != int(row["FAQ items"]):
        raise ValueError(f"FAQ count differs from inventory: {len(faq)} vs {row['FAQ items']}")
    source_text = by_name["References"]
    for source in decision.get("verifiedSources", []):
        source_text += f"\n[{source['title']}]({source['url']})"
    sources = source_links(source_text)
    if not sources:
        raise ValueError("No cited reference URL could be read")
    match = ROUTE.fullmatch(decision["target"])
    short_answer = words(" ".join(by_name["Direct answer"].split()))
    return {
        "schemaVersion": 1,
        "id": f"ito-400-{row['ID']}",
        "no": int(row["ID"]),
        "slug": match[2],
        "plannedPath": decision["target"],
        "status": "published",
        "title": words(title[1]),
        "seoTitle": metadata(decision.get("seoTitle", row["SEO title"]), 60),
        "metaDescription": metadata(decision.get("metaDescription", row["Meta description"]), 150),
        "quickAnswer": short_answer,
        "category": row["Category"],
        "focusKeyword": row["Primary keyword"],
        "cover": "",
        "textOnly": True,
        "images": [],
        "dateISO": date,
        "readTime": f"{max(1, math.ceil(int(row['Body words']) / 225))} min read",
        "medical": row["Area"] == "Health travel",
        "body": body,
        "faq": faq,
        "sources": sources,
        "provenance": f"ITO 400 English editorial package, article {row['ID']}",
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--package", type=Path, required=True)
    parser.add_argument("--decisions", type=Path, required=True)
    parser.add_argument("--route-manifest", type=Path, required=True)
    parser.add_argument("--date", required=True)
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()

    with (args.package / "Kontroller" / "ITO_400_Envanter.csv").open(encoding="utf-8-sig", newline="") as handle:
        inventory = {int(row["ID"]): row for row in csv.DictReader(handle)}
    decisions = json.loads(args.decisions.read_text(encoding="utf-8"))
    decisions_by_id = {item["id"]: item for item in decisions}
    if len(inventory) != 400 or len(decisions) != 400 or inventory.keys() != decisions_by_id.keys():
        raise ValueError("A unique decision is required for each of the 400 inventory entries")
    paths = {int(path.name.split("-", 1)[0]): path for path in (args.package / "Makaleler" / "Markdown").glob("*.md")}
    if paths.keys() != inventory.keys():
        raise ValueError("Missing or unexpected Markdown source in the inventory")
    existing = set(json.loads(args.route_manifest.read_text(encoding="utf-8"))["routes"])
    approved = {item["id"]: item for item in decisions if item["decision"] == "approve"}
    new_paths = set()
    for item in approved.values():
        target = item["target"]
        if not ROUTE.fullmatch(target) or target in existing or target in new_paths:
            raise ValueError(f"Conflicting approved route for {item['id']}: {target}")
        new_paths.add(target)
    related_paths = {
        urlsplit(inventory[item["id"]]["Proposed or existing URL"]).path: item["target"]
        for item in approved.values()
    }
    output = {}
    errors = []
    for article_id, item in sorted(approved.items()):
        try:
            record = package_content(paths[article_id], inventory[article_id], item, args.date, related_paths, existing | new_paths)
            filename = args.output / f"{record['slug']}.json"
            payload = json.dumps(record, ensure_ascii=False, indent=2) + "\n"
            if filename in output:
                raise ValueError(f"Duplicate library filename {filename.name}")
            if filename.exists() and filename.read_text(encoding="utf-8") != payload:
                raise ValueError(f"Existing library file differs: {filename.name}")
            output[filename] = payload
        except ValueError as error:
            errors.append(f"{article_id:03d}: {error}")
    if errors:
        raise SystemExit("\n".join(errors))
    args.output.mkdir(parents=True, exist_ok=True)
    for filename, payload in output.items():
        if not filename.exists():
            temporary = filename.with_suffix(".json.tmp")
            temporary.write_text(payload, encoding="utf-8")
            temporary.replace(filename)
    print(f"Prepared {len(output)} approved articles")


if __name__ == "__main__":
    main()
