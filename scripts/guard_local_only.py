#!/usr/bin/env python3
"""阻止「只应保存在本地」的出卷内容被提交到公开仓库（linlinislinlin/chembank）。

背景
----
本仓库是 **PUBLIC**。`print/`（试卷 PDF/TeX）与 `pick/`（选题单）一旦进 git，
任何人无需登录就能在 GitHub 上看到，并据此反推出某次考试选了哪些题。

这个脚本检查**已暂存（staged）**的文件，命中即中止提交。由两处调用：
  1. `.githooks/pre-commit` —— 拦截任何手动 `git commit`
  2. `quiz-app/deploy.sh`   —— 拦截一键部署

设计原则
--------
- 只保密「**这次考试选了哪些题**」，不保密题库本身。
  所以 `quiz-app/site/`（学生页 + 全部刷题题图）**有意公开、必须放行**；
  被拦的是 `pick/`（选题单）、`print/`（试卷/答案）、`vault/*/handouts|assets|questions`
  这类能反推出「选了哪些题」的本地源。
- 宁可误拦，不可漏放；但不得挡住正常的网站发布（否则 deploy.sh 会卡死）。
- 万一确实需要提交，用 `CHEMBANK_ALLOW_LOCAL_ONLY_COMMIT=1 git commit ...` 显式放行，
  并在提交信息里说明原因。

退出码：0 = 安全；1 = 命中受保护内容。
"""
from __future__ import annotations

import fnmatch
import os
import re
import subprocess
import sys

# --------------------------------------------------------------------------
# 规则 0：有意公开的内容 —— 必须放行
#
# `quiz-app/site/` 就是学生页（含全部刷题题图），公开是设计意图。
# 保密的只是「这次考试选了哪些题」，而不是题库本身。
# 若不放行，deploy.sh 一旦重新构建出新的 site/assets 图就会被卡住。
# --------------------------------------------------------------------------
PUBLIC_BY_DESIGN = (
    "quiz-app/site/",
)

# --------------------------------------------------------------------------
# 规则 1：这些目录属于“本地 only”，绝不进公开仓库
# --------------------------------------------------------------------------
PROTECTED_DIRS = (
    "pick/",            # 选题单：include_ids 就是“这次考了哪些题”
    "print/",           # 试卷排版产物：PDF / TeX / 答案
    "build/",           # chembank select 展开的选题 JSON
    "raw/papers/",      # 剑桥真题 PDF
    "raw/reports/",     # 考官报告
    "raw/ukcho/",
    "draft/",
)
PROTECTED_SUBSTRINGS = (
    "/handouts/",       # 讲义（含题面 + 答案区）
    "/assets/",         # 真题截图（vault 里的本地源）
    "/questions/",      # 题目正文（vault 里的本地源）
)

# --------------------------------------------------------------------------
# 规则 2：文件名像“出卷”的，一律拦
# --------------------------------------------------------------------------
NAME_PATTERNS = [
    (re.compile(r"\bexam\b", re.I), "文件名含 exam"),
    (re.compile(r"\bunit[-_ ]?test\b", re.I), "文件名含 unit test"),
    (re.compile(r"考试|试卷|答案卷|选题单|组卷|题目清单|精选", re.I), "文件名含中文出卷词"),
    (re.compile(r"paper[-_][ab]\d*\.", re.I), "文件名像 A/B 卷"),
    (re.compile(r"answers?[-_][ab]\d*\.", re.I), "文件名像 A/B 卷答案"),
]

# --------------------------------------------------------------------------
# 规则 3：内容签名 —— 即使换了无害文件名，也拦得住
#
# 只对**本次新增**的文件做内容扫描（已在 HEAD 里的文件视为当初已审核），
# 否则 README/源码里合法提到组卷命令会被误拦。
# --------------------------------------------------------------------------
CONTENT_SIGNATURES = [
    # 同时覆盖 YAML 的 `include_ids:` 与 JSON 的 `"include_ids":`
    (re.compile(rb"""include_ids[\s"']*:"""), "含选题清单 include_ids"),
    (re.compile(rb"chembank\s+assemble\b"), "含组卷命令 chembank assemble"),
    (re.compile(rb"chembank\s+select\b"), "含选题命令 chembank select"),
]
# 扫描后缀：不含 .py/.js/.html（代码会合法提到这些词），也不含 .md（文档同理）
SCAN_EXTS = {".yaml", ".yml", ".json", ".tex", ".txt", ".csv", ".jsonl"}
# 这些目录属已知合法内容，不做内容扫描
CONTENT_SCAN_EXCLUDE = (
    "src/", "tests/", "scripts/", "syllabus/", "schema/",
    "fixtures/", "docs/", ".github/", ".cursor/",
)
MAX_SCAN_BYTES = 2_000_000

# --------------------------------------------------------------------------
# 规则 3b：硬编码剑桥题号清单 —— 对所有新增文件（含 .py、含 scripts/）生效。
#
# 2026-12-08 事故：build_midterm_s1.py 把期末选题单硬编码成 MCQ_IDS=[...] 的
# Python 列表，却被规则 3 跳过（.py 不在 SCAN_EXTS、scripts/ 被排除、文件名
# 不含 exam）。题号清单本身才是"泄题"的真正信号——它跟"这次考了哪些题"等价，
# 必须无差别拦截，不管它披着 .py / .yaml / .md 还是任何外衣。
# 阈值：一个文件里出现 >= 3 个不同题号才判为"清单"；1~2 个是文档示例，放行。
# --------------------------------------------------------------------------
QUESTION_ID_RE = re.compile(
    rb"cie-(?:9701|0620)-\d{4}-(?:mj|on|fm|s|w|m)-p\d{1,2}-q\d+", re.I
)
QUESTION_ID_THRESHOLD = 3


def repo_root() -> str:
    r = subprocess.run(["git", "rev-parse", "--show-toplevel"],
                       capture_output=True, text=True)
    return (r.stdout or ".").strip() or "."


def staged_files() -> tuple[list[str], set[str]]:
    """返回（本次暂存的 A/C/M/R 文件, 其中**新增**的文件集合）。"""
    r = subprocess.run(
        ["git", "-c", "core.quotepath=false", "diff", "--cached",
         "--name-only", "--diff-filter=ACMR", "-z"],
        capture_output=True, text=True,
    )
    files = [p for p in (r.stdout or "").split("\0") if p.strip()]
    a = subprocess.run(
        ["git", "-c", "core.quotepath=false", "diff", "--cached",
         "--name-only", "--diff-filter=A", "-z"],
        capture_output=True, text=True,
    )
    added = {p for p in (a.stdout or "").split("\0") if p.strip()}
    return files, added


def check_path(path: str) -> list[str]:
    """按路径判断。"""
    if path.startswith(PUBLIC_BY_DESIGN):
        return []           # 网站产物：有意公开
    hits: list[str] = []
    low = "/" + path  # 便于统一做 “/handouts/” 之类的子串匹配
    for d in PROTECTED_DIRS:
        if path.startswith(d):
            hits.append(f"位于本地专用目录 {d}")
            break
    else:
        for s in PROTECTED_SUBSTRINGS:
            if s in low:
                hits.append(f"位于本地专用位置 {s}")
                break
    for pat, why in NAME_PATTERNS:
        if pat.search(path):
            hits.append(why)
    return hits


def check_content(path: str) -> list[str]:
    """按内容判断（仅本次新增的文本类文件，且有大小上限）。"""
    if path.startswith(PUBLIC_BY_DESIGN):
        return []
    if path.startswith(CONTENT_SCAN_EXCLUDE):
        return []
    if os.path.splitext(path)[1].lower() not in SCAN_EXTS:
        return []
    try:
        if os.path.getsize(path) > MAX_SCAN_BYTES:
            return []
        data = open(path, "rb").read()
    except OSError:
        return []
    return [why for pat, why in CONTENT_SIGNATURES if pat.search(data)]


def check_question_ids(path: str) -> list[str]:
    """按硬编码题号清单判断 —— 对所有新增文件生效，不区分扩展名/目录。

    这是 2026-12-08 事故补上的专门规则：`scripts/` 和 `.py` 文件被规则 3 排除，
    但里面若硬编码了整份选题单（如 ``MCQ_IDS = [...]``），同样是泄题。此规则
    只认"大量剑桥题号"这一个信号，正常代码/文档里零星 1~2 个题号不会误拦。
    """
    if path.startswith(PUBLIC_BY_DESIGN):
        return []
    try:
        if os.path.getsize(path) > MAX_SCAN_BYTES:
            return []
        data = open(path, "rb").read()
    except OSError:
        return []
    ids = set(QUESTION_ID_RE.findall(data))
    if len(ids) >= QUESTION_ID_THRESHOLD:
        return [f"硬编码剑桥题号清单（{len(ids)} 个不同题号）—— 等同选题单，泄题"]
    return []


def main() -> int:
    if os.environ.get("CHEMBANK_ALLOW_LOCAL_ONLY_COMMIT") == "1":
        print("⚠️  guard_local_only：已被 CHEMBANK_ALLOW_LOCAL_ONLY_COMMIT=1 显式放行。")
        return 0

    os.chdir(repo_root())
    files, added = staged_files()
    if not files:
        return 0

    flagged: list[tuple[str, list[str]]] = []
    for f in files:
        # 路径规则对所有暂存文件生效；内容规则只查本次新增的文件；
        # 题号清单规则对本次新增文件额外无条件生效（含 .py / scripts/）
        reasons = check_path(f)
        if f in added:
            reasons += check_content(f)
            reasons += check_question_ids(f)
        if reasons:
            flagged.append((f, reasons))

    if not flagged:
        return 0

    print("\n" + "=" * 66)
    print("⛔ 提交被拦截：有出卷/选题内容正要进入【公开】仓库")
    print("=" * 66)
    for f, reasons in flagged:
        print(f"\n  {f}")
        for why in dict.fromkeys(reasons):
            print(f"      · {why}")
    print("\n" + "-" * 66)
    print("为什么危险：本仓库是 PUBLIC。`pick/*.yaml` 里的 include_ids、")
    print("`print/` 里的试卷与答案 PDF，公开后任何人都能看出这次考了哪些题。")
    print("\n怎么解决（三选一）：")
    print("  1) 让它留在本地（推荐）：")
    print("       git rm -r --cached <路径>      # 从索引移除，磁盘文件保留")
    print("     已加入 .gitignore 的目录会自动不再被 git add -A 收走。")
    print("  2) 把文件移到本地专用目录：pick/ 、print/ 或 build/")
    print("  3) 确实需要提交（例如修 guard 本身）：")
    print("       CHEMBANK_ALLOW_LOCAL_ONLY_COMMIT=1 git commit ...")
    print("-" * 66)
    return 1


if __name__ == "__main__":
    sys.exit(main())
