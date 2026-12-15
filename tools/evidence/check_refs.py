"""Structural evidence checker for The Ibn Sina Method.

Usage:
  python3 tools/evidence/check_refs.py content/evidence.json [--json report.json] [--src src]

Checks the records in an evidence file (schema ibn-sina-evidence/2): sources,
claims, evidence links between them, and usages that say where each claim is
shown. It also scans the source tree for claim identifiers so that a claim used
in the lesson but missing from the records (or the reverse) is caught.

ERRORS make the command exit 1. EDITORIAL TASKS are printed but do not fail:
they are honest gaps (a locator not yet found, a source that could not be
opened, no human review yet) that an editor must close.

This is structural checking only. A record that passes is not thereby
medically supported: a person must read the source at the locator.
"""
import json
import re
import sys
from pathlib import Path

CLAIM_ID = re.compile(r"\bREN-[A-Z]+-\d{3}\b")
GOOD_SOURCE_STATUS = {"current"}


def scan_tree(root: Path):
    found = {}
    if not root.exists():
        return found
    for path in root.rglob("*"):
        if path.suffix not in {".ts", ".tsx"} or not path.is_file():
            continue
        for match in CLAIM_ID.findall(path.read_text(encoding="utf-8")):
            found.setdefault(match, set()).add(path.as_posix())
    return found


def check(data, repo: Path, src_root: Path | None):
    errors, tasks = [], []
    sources = {}
    for s in data.get("sources", []):
        sid = s.get("id")
        if sid in sources:
            errors.append(f"duplicate source {sid}")
        sources[sid] = s
        if not s.get("url") and not s.get("isbn"):
            errors.append(f"source {sid} has no URL or ISBN")
        if not s.get("accessed"):
            tasks.append(f"source {sid}: no access date recorded")
        if s.get("status") == "inaccessible":
            tasks.append(f"source {sid}: could not be read ({s.get('access_note', 'no note')})")

    claims = {}
    for c in data.get("claims", []):
        cid = c.get("id")
        if cid in claims:
            errors.append(f"duplicate claim {cid}")
        claims[cid] = c

    links_by_claim, claims_by_source = {}, {sid: [] for sid in sources}
    for link in data.get("links", []):
        cid, sid = link.get("claim"), link.get("source")
        if cid not in claims:
            errors.append(f"evidence link points to unknown claim {cid}")
            continue
        if sid not in sources:
            errors.append(f"claim {cid} cites missing source {sid}")
            continue
        links_by_claim.setdefault(cid, []).append(link)
        claims_by_source[sid].append(cid)
        status = sources[sid].get("status")
        if status == "superseded":
            errors.append(f"claim {cid} relies on superseded source {sid}")
        elif status not in GOOD_SOURCE_STATUS and status != "inaccessible":
            errors.append(f"source {sid} has unknown status {status!r}")
        if not link.get("locator"):
            tasks.append(f"{cid} → {sid}: no locator yet")
        if link.get("assessment") in {"not yet checked", "", None}:
            tasks.append(f"{cid} → {sid}: support not yet checked against the source")
        if not link.get("reviewer"):
            tasks.append(f"{cid} → {sid}: awaiting human review")
        elif not link.get("reviewed"):
            errors.append(f"{cid} → {sid}: reviewer named without a review date")

    for cid, c in claims.items():
        links = links_by_claim.get(cid, [])
        if not links:
            errors.append(f"claim {cid} has no evidence")
        elif all(sources[l["source"]].get("status") == "inaccessible" for l in links):
            tasks.append(f"claim {cid}: only supported by sources nobody could read")
        if c.get("kind") == "UK guidance" and not any("guideline" in sources[l["source"]].get("type", "") for l in links):
            errors.append(f"guidance claim {cid} is not linked to a guideline")

    used = {}
    for u in data.get("usages", []):
        cid = u.get("claim")
        if cid not in claims:
            errors.append(f"usage points to unknown claim {cid}")
            continue
        for field in ("lesson", "level", "component", "anchor", "format"):
            if not u.get(field):
                errors.append(f"usage of {cid} is missing {field}")
        used.setdefault(cid, []).append(u)
        f = u.get("file")
        if f and src_root is not None:
            path = repo / f
            if not path.exists():
                errors.append(f"usage of {cid} names missing file {f}")
            elif cid not in path.read_text(encoding="utf-8"):
                errors.append(f"usage of {cid} says {f} but the file never mentions it")
    for cid in claims:
        if cid not in used:
            errors.append(f"claim {cid} is not used anywhere")
    for sid, cids in claims_by_source.items():
        if not cids:
            errors.append(f"source {sid} is unused")

    in_code = scan_tree(src_root) if src_root is not None else {}
    for cid, files in sorted(in_code.items()):
        if cid not in claims:
            errors.append(f"{', '.join(sorted(files))} cites {cid}, which has no record")

    return errors, tasks, claims_by_source, used


def main(argv):
    args = [a for a in argv[1:]]
    json_out = None
    src = "src"
    if "--json" in args:
        i = args.index("--json"); json_out = args[i + 1]; del args[i:i + 2]
    if "--src" in args:
        i = args.index("--src"); src = args[i + 1]; del args[i:i + 2]
    file = Path(args[0] if args else "content/evidence.json")
    data = json.loads(file.read_text(encoding="utf-8"))
    repo = Path.cwd()
    # Fixtures describe imaginary lessons, so do not scan the real source tree for them.
    src_root = None if "fixtures" in file.parts else repo / src

    errors, tasks, by_source, used = check(data, repo, src_root)

    print(f"Evidence report for {file}")
    print("Reverse index (source → claims → where shown):")
    for sid, cids in by_source.items():
        print(f"  {sid}")
        for cid in sorted(set(cids)) or ["UNUSED"]:
            places = "; ".join(f"{u['component']} [{u['level']}] #{u['anchor']}" for u in used.get(cid, []))
            print(f"    {cid}  {places}")
    print(f"Editorial tasks ({len(tasks)}):")
    for t in tasks:
        print("  TASK:", t)
    print("Structural checks only. Passing does not mean a claim is medically supported.")
    for e in errors:
        print("ERROR:", e)

    if json_out:
        Path(json_out).write_text(json.dumps({
            "file": str(file), "errors": errors, "tasks": tasks,
            "reverse_index": {sid: sorted(set(c)) for sid, c in by_source.items()},
        }, indent=2, ensure_ascii=False), encoding="utf-8")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
