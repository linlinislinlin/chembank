#!/usr/bin/env python3
"""为 redox-kinetics-unit-test-exam 生成 A/B 卷教师答案卷 PDF。

- 第 1 页：标题 + Section A 选择题答案表（A1–A15 字母）。
- 后续页：Section B 简答题答案截图（逐题嵌入 *-ms.png）。
"""
from __future__ import annotations

import glob
import json
import sys
from pathlib import Path

import fitz  # PyMuPDF

REPO = Path(__file__).resolve().parents[1]
OUT = REPO / "print" / "redox-kinetics-unit-test-exam"

# A4 竖向，pt
PAGE_W, PAGE_H = 595.28, 841.89
MARGIN = 42.0
CONTENT_W = PAGE_W - 2 * MARGIN

FONT = "helv"
FONT_B = "hebo"

# ---------- Section B：试卷题号 -> ms.png 列表 ----------
# A 卷 Section B（B1–B5）
A_STRUCT = {
    "B1": (4, ["cie-9701-2021-mj-p21-q4a-ms.png",
               "cie-9701-2021-mj-p21-q4b-ms.png",
               "cie-9701-2021-mj-p21-q4c-i-ms.png"]),
    "B2": (5, ["cie-9701-2021-mj-p21-q4c-ii-ms.png",
               "cie-9701-2021-mj-p21-q4c-iii-ms.png",
               "cie-9701-2021-mj-p21-q4d-ms.png"]),
    "B3": (2, ["cie-9701-2024-mj-p23-q2a-ms.png",
               "cie-9701-2026-mj-p24-q2b-i-ms.png"]),
    "B4": (2, ["cie-9701-2026-mj-p21-q2b-ii-ms.png"]),
    "B5": (2, ["cie-9701-2026-mj-p24-q2e-ms.png"]),
}
# B 卷 Section B（B1–B4）
B_STRUCT = {
    "B1": (6, ["cie-9701-2024-fm-p22-q1a-c-ms.png"]),
    "B2": (3, ["cie-9701-2024-fm-p22-q1e-ms.png"]),
    "B3": (5, ["cie-9701-2021-mj-p22-q3-ms.png"]),
    "B4": (2, ["cie-9701-2022-mj-p21-q1g-ms.png"]),
}


def resolve_ms(fname: str) -> Path:
    hits = glob.glob(str(REPO / "**" / "assets" / fname), recursive=True)
    if not hits:
        raise FileNotFoundError(f"找不到 ms 图：{fname}")
    return Path(hits[0])


def draw_title(page: fitz.Page, paper: str) -> None:
    page.insert_text(
        fitz.Point(MARGIN, MARGIN + 16),
        "REDOX & REACTION KINETICS UNIT TEST",
        fontsize=17, fontname=FONT_B,
    )
    page.insert_text(
        fitz.Point(MARGIN, MARGIN + 34),
        f"Paper {paper}  —  ANSWER KEY / MARKING SCHEME",
        fontsize=12, fontname=FONT_B,
    )


def draw_mcq_table(page: fitz.Page, answers: list[str], y: float) -> float:
    """在 y 处画 Section A 答案表，返回绘制后的 y。"""
    page.insert_text(fitz.Point(MARGIN, y), "Section A  —  Multiple choice",
                     fontsize=12, fontname=FONT_B)
    y += 18
    # 5 列
    col_w = CONTENT_W / 5
    for r in range(3):  # 3 行
        for c in range(5):
            i = r * 5 + c
            if i >= len(answers):
                break
            x = MARGIN + c * col_w
            page.insert_text(
                fitz.Point(x, y),
                f"A{i + 1}  =  {answers[i]}",
                fontsize=11, fontname=FONT,
            )
        y += 18
    return y + 8


def new_page(doc: fitz.Document) -> fitz.Page:
    page = doc.new_page(width=PAGE_W, height=PAGE_H)
    return page


def place_image(page: fitz.Page, img_path: Path, y: float) -> float:
    """把一张 ms 图按内容宽度插入，返回底部 y。"""
    img = fitz.Pixmap(str(img_path))
    w_px, h_px = img.width, img.height
    # 按内容宽度缩放
    disp_w = CONTENT_W
    disp_h = disp_w * h_px / w_px
    x = MARGIN
    page.insert_image(fitz.Rect(x, y, x + disp_w, y + disp_h),
                      filename=str(img_path))
    return y + disp_h + 10


def build_answer_key(paper: str, answers: list[str], struct: dict) -> Path:
    doc = fitz.Document()

    # 第 1 页：标题 + Section A
    page = new_page(doc)
    draw_title(page, paper)
    y = MARGIN + 56
    y = draw_mcq_table(page, answers, y)

    # Section B 标题
    y += 6
    page.insert_text(fitz.Point(MARGIN, y), "Section B  —  Structured questions",
                     fontsize=12, fontname=FONT_B)
    y += 20

    for qlabel, (marks, fnames) in struct.items():
        paths = [resolve_ms(fname) for fname in fnames]
        # 整题高度 = 标题 18pt + 各图高度 + 图间距
        block_h = 18
        for p in paths:
            img = fitz.Pixmap(str(p))
            block_h += CONTENT_W * img.height / img.width + 10
        # 整题放不下就换页（保证题目不被拆开）
        if y + block_h > PAGE_H - MARGIN:
            page = new_page(doc)
            y = MARGIN
        page.insert_text(fitz.Point(MARGIN, y),
                         f"{qlabel}   [{marks} marks]",
                         fontsize=12, fontname=FONT_B)
        y += 18
        for p in paths:
            y = place_image(page, p, y)

    out = OUT / f"answer-key-{paper}.pdf"
    doc.save(str(out))
    doc.close()
    return out


def load_answers(paper: str) -> list[str]:
    data = json.loads((OUT / f"paper-{paper}-confirmed.json").read_text(encoding="utf-8"))
    return [q["ms_answer"] for q in data["questions"]
            if q.get("question_type") == "mcq"]


def main() -> None:
    for paper, struct in (("A", A_STRUCT), ("B", B_STRUCT)):
        answers = load_answers(paper)
        out = build_answer_key(paper, answers, struct)
        print(f"✓ {out.name}  ({len(answers)} MCQ + {len(struct)} 道简答)")


if __name__ == "__main__":
    sys.exit(main())
