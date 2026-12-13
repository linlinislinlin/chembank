#!/usr/bin/env python3
"""Dump compact candidate summaries for IGCSE 0620 units 9 and 10."""
import re
import sys
from pathlib import Path
import yaml

REPO = Path("/Users/tsinglan-school/Desktop/题库")
MCQ = REPO / "vault-igcse" / "questions"
STR = REPO / "vault-igcse-structured" / "questions"

FRONT_RE = re.compile(r"^---\n(.*?)\n---", re.DOTALL)
EMBED_RE = re.compile(r"!\[\[([^\]]+?)\]\]")


def parse(text: str) -> dict:
    m = FRONT_RE.match(text)
    return yaml.safe_load(m.group(1)) or {} if m else {}


def body_text(text: str) -> str:
    lines = text.splitlines()
    out = []
    in_q = False
    for line in lines:
        s = line.strip()
        if s.startswith("## Question"):
            in_q = True
            continue
        if s.startswith("## "):
            if in_q:
                break
            continue
        if in_q:
            line = EMBED_RE.sub("", line)
            if line.strip():
                out.append(line.strip())
    joined = " ".join(out)
    joined = re.sub(r"\s+", " ", joined).strip()
    return joined


def summarize(prefix: str, path: Path, kind: str):
    rows = []
    for f in sorted(path.glob("*.md")):
        fm = parse(f.read_text(encoding="utf-8"))
        codes = [str(c) for c in (fm.get("syllabus_codes") or [])]
        hit = [c for c in codes if c.startswith(prefix)]
        if not hit:
            continue
        qid = fm.get("id") or f.stem
        marks = fm.get("marks")
        ans = fm.get("ms_answer")
        los = fm.get("learning_outcomes") or []
        text = body_text(f.read_text(encoding="utf-8"))
        rows.append({
            "kind": kind,
            "id": qid,
            "codes": hit,
            "los": los,
            "marks": marks,
            "ans": ans,
            "text": text,
        })
    return rows


def main():
    units = {"9": [], "10": []}
    for prefix in units:
        units[prefix] += summarize(prefix, MCQ, "mcq")
        units[prefix] += summarize(prefix, STR, "str")
    for prefix in ("9", "10"):
        out = REPO / f"build/_cand_{prefix}.txt"
        rows = units[prefix]
        # sort by code then year then paper then question
        def key(r):
            y = int(r["id"].split("-")[2])
            p = r["id"].split("-p")[1].split("-q")[0]
            return (r["codes"][0], y, int(p), r["id"])
        rows.sort(key=key)
        with out.open("w", encoding="utf-8") as fh:
            fh.write(f"=== UNIT {prefix} ({len(rows)} candidates) ===\n")
            for r in rows:
                ans = f" [ans={r['ans']}]" if r["ans"] else ""
                lo = ",".join(r["los"])
                fh.write(f"{r['id']}\t{r['codes'][0]}\t{r['marks']}m{ans}\tLO:{lo}\n")
                fh.write(f"    {r['text'][:220]}\n")
        print(f"wrote {out} ({len(rows)} rows)")


if __name__ == "__main__":
    main()
