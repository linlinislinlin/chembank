#!/usr/bin/env python3
"""Dump full text (from draft .txt) for all selected questions across the 4 homeworks."""
import json
import re
from pathlib import Path

REPO = Path("/Users/tsinglan-school/Desktop/题库")
DRAFT = REPO / "draft"

SEASON = {"fm": "m", "mj": "s", "on": "w"}
ID_RE = re.compile(r"cie-0620-(\d{4})-(fm|mj|on)-p(\d+)-q(.+)")


def resolve(qid: str):
    m = ID_RE.match(qid)
    year, session, paper, question = m.groups()
    season = SEASON.get(session, session)
    yy = year[-2:]
    d = DRAFT / f"0620_{season}{yy}_qp_{paper}"
    return d / f"q{question}.txt"


def main():
    specs = [
        ("build/igcse-9-metals-hw1.json", "9-metals-hw1"),
        ("build/igcse-9-metals-hw2.json", "9-metals-hw2"),
        ("build/igcse-10-environment-hw1.json", "10-env-hw1"),
        ("build/igcse-10-environment-hw2.json", "10-env-hw2"),
    ]
    out = REPO / "build" / "_selected_text.txt"
    with out.open("w", encoding="utf-8") as fh:
        for js, tag in specs:
            data = json.loads((REPO / js).read_text(encoding="utf-8"))
            fh.write(f"\n\n{'='*80}\n# HOMEWORK {tag}\n{'='*80}\n")
            for q in data["questions"]:
                qid = q["id"]
                txt = resolve(qid)
                fh.write(f"\n{'---'*20}\n[{qid}]  {q.get('ms_answer','')}  marks={q.get('marks')}\n")
                if txt.exists():
                    fh.write(txt.read_text(encoding="utf-8").strip() + "\n")
                else:
                    fh.write(f"(MISSING draft file: {txt})\n")
    print("wrote", out)


if __name__ == "__main__":
    main()
