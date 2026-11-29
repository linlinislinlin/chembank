#!/usr/bin/env python3
"""把线上印章数据（stamp）备份到本地 Excel 表格（线下存档）。

线上是 Supabase + Edge Function，一旦线上出问题，本地还能留一份完整记录。
本脚本从线上「拉」数据（只读，不写线上），导出成一个 .xlsx 表格 + 一份原始 JSON。

数据来源（都用教师口令走既有 Edge Function，不新增任何密钥）：
  - stamp-ledger  teacherSummary  → 每个学生累计章数
  - stamp-ledger  teacherHistory  → 盖章/兑换流水（分页拉全）
  - stamp         teacherList     → 幸运转盘抽奖记录
  - stamp         configGet       → 抽奖概率配置

用法：
  python3 scripts/backup_stamps.py            # 正常备份（每次生成带时间戳的新文件）
  python3 scripts/backup_stamps.py --latest-only  # 只刷新 latest，不保留时间戳副本
  python3 scripts/backup_stamps.py --out ~/Desktop  # 指定输出目录

教师口令从本地文件 .chembank-token 读取（已在 .gitignore，绝不进 git）。

输出：
  <out>/stamps-<YYYYMMDD-HHMMSS>.xlsx   带时间戳的 Excel（每次一份，留档）
  <out>/latest-stamps.xlsx              固定名的「最新」副本（被定时任务反复覆盖）
  <out>/stamps-<YYYYMMDD-HHMMSS>.json   原始 JSON（完整流水，供日后重新导入/核对）
"""

from __future__ import annotations

import argparse
import json
import ssl
import sys
import urllib.request
from datetime import datetime, timezone, timedelta
from pathlib import Path

# python.org 版 Python 默认没装系统根证书，这里用 certifi 的 CA 包保证 HTTPS 可验证。
try:
    import certifi
    _SSL_CONTEXT = ssl.create_default_context(cafile=certifi.where())
except Exception:  # pragma: no cover
    _SSL_CONTEXT = ssl.create_default_context()

ROOT = Path(__file__).resolve().parent.parent
TOKEN_FILE = ROOT / ".chembank-token"

STAMP_LEDGER_URL = "https://jrobrcaiqtfwuomzycui.supabase.co/functions/v1/stamp-ledger"
STAMP_URL = "https://jrobrcaiqtfwuomzycui.supabase.co/functions/v1/stamp"

# 本地时区：东八区
LOCAL_TZ = timezone(timedelta(hours=8))


def load_token() -> str:
    if not TOKEN_FILE.exists():
        sys.exit(f"缺少教师口令文件：{TOKEN_FILE}\n请把教师口令写入该文件（一行），再运行。")
    token = TOKEN_FILE.read_text(encoding="utf-8").strip()
    if not token:
        sys.exit(f"{TOKEN_FILE} 是空的，请填入教师口令。")
    return token


def post(url: str, payload: dict) -> dict:
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"content-type": "text/plain"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=60, context=_SSL_CONTEXT) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", "replace")
        try:
            detail = json.loads(body)
        except Exception:
            detail = {"error": body}
        sys.exit(f"HTTP {e.code} · {url.split('/')[-1]}：{detail.get('error') or body}")


def fmt_ts(iso: str | None) -> str:
    """ISO 时间戳 → 本地时间 'YYYY-MM-DD HH:MM'。"""
    if not iso:
        return ""
    try:
        dt = datetime.fromisoformat(iso.replace("Z", "+00:00"))
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return dt.astimezone(LOCAL_TZ).strftime("%Y-%m-%d %H:%M")
    except Exception:
        return str(iso)


def pull_data(token: str) -> dict:
    """从线上拉取全部印章数据。"""
    # 1) 学生累计章数
    summary = post(STAMP_LEDGER_URL, {"action": "teacherSummary", "teacher_token": token})
    students = summary.get("students") or []

    # 2) 盖章/兑换流水（分页拉全）
    ledger: list[dict] = []
    offset = 0
    while True:
        page = post(STAMP_LEDGER_URL, {
            "action": "teacherHistory",
            "teacher_token": token,
            "limit": 500,
            "offset": offset,
        })
        rows = page.get("history") or []
        ledger.extend(rows)
        total = int(page.get("total") or 0)
        offset += len(rows)
        if offset >= total or not rows:
            break

    # 3) 幸运转盘抽奖记录
    draws_resp = post(STAMP_URL, {"action": "teacherList", "teacher_token": token, "limit": 2000})
    draws = draws_resp.get("draws") or []

    # 4) 抽奖概率配置
    config = post(STAMP_URL, {"action": "configGet", "teacher_token": token})

    return {
        "students": students,
        "ledger": ledger,
        "draws": draws,
        "config": config,
    }


def write_excel(data: dict, out_path: Path, generated_at: str) -> None:
    from openpyxl import Workbook
    from openpyxl.styles import Font, PatternFill, Alignment
    from openpyxl.utils import get_column_letter

    wb = Workbook()

    header_font = Font(bold=True, color="FFFFFF")
    header_fill = PatternFill("solid", fgColor="4472C4")
    header_align = Alignment(horizontal="center", vertical="center")
    thin = None

    def sheet_header(ws, columns: list[str], widths: list[float] | None = None):
        ws.append(columns)
        for c in range(1, len(columns) + 1):
            cell = ws.cell(row=1, column=c)
            cell.font = header_font
            cell.fill = header_fill
            cell.alignment = header_align
        if widths:
            for i, w in enumerate(widths, start=1):
                ws.column_dimensions[get_column_letter(i)].width = w

    # ---------- Sheet 1：学生累计章数 ----------
    ws = wb.active
    ws.title = "学生累计章数"
    sheet_header(ws, ["班级", "姓名", "学号", "累计章数"], [14, 14, 14, 12])
    # 从流水里算发章/兑换，用于交叉核对
    award_map: dict[str, int] = {}
    redeem_map: dict[str, int] = {}
    for r in data["ledger"]:
        key = r.get("student_no") or ""
        d = int(r.get("delta") or 0)
        if (r.get("type") or "award") == "redeem":
            redeem_map[key] = redeem_map.get(key, 0) + d
        else:
            award_map[key] = award_map.get(key, 0) + d
    for s in data["students"]:
        key = s.get("student_no") or ""
        ws.append([
            s.get("class_name") or "",
            s.get("name") or "",
            key,
            int(s.get("total") or 0),
        ])

    # ---------- Sheet 2：盖章/兑换流水 ----------
    ws2 = wb.create_sheet("印章流水")
    sheet_header(ws2, ["ID", "时间", "班级", "姓名", "学号", "类型", "增减", "原因/兑换物", "备注"],
                 [7, 18, 12, 12, 13, 10, 7, 20, 24])
    for r in sorted(data["ledger"], key=lambda x: -(int(x.get("id") or 0))):
        typ = "兑换" if (r.get("type") or "award") == "redeem" else "发章"
        ws2.append([
            int(r.get("id") or 0),
            fmt_ts(r.get("created_at")),
            r.get("class_name") or "",
            r.get("name") or "",
            r.get("student_no") or "",
            typ,
            int(r.get("delta") or 0),
            r.get("reason") or "",
            r.get("note") or "",
        ])

    # ---------- Sheet 3：幸运转盘抽奖记录 ----------
    ws3 = wb.create_sheet("抽奖记录")
    sheet_header(ws3, ["ID", "抽奖时间", "班级", "姓名", "学号", "奖品", "对奖码", "状态", "兑奖时间", "作业ID"],
                 [7, 18, 12, 12, 13, 8, 12, 12, 18, 9])
    prize_label = {"miss": "谢谢参与", "1": "1 章", "2": "2 章", "3": "3 章"}
    for d in sorted(data["draws"], key=lambda x: -(int(x.get("id") or 0))):
        if d.get("voided"):
            status = "作废"
        elif d.get("redeemed"):
            status = "已兑"
        else:
            status = "未兑"
        ws3.append([
            int(d.get("id") or 0),
            fmt_ts(d.get("drawn_at")),
            d.get("class_name") or "",
            d.get("name") or "",
            d.get("student_no") or "",
            prize_label.get(str(d.get("prize")), str(d.get("prize") or "")),
            d.get("redeem_code") or "",
            status,
            fmt_ts(d.get("redeemed_at")),
            int(d.get("assignment_id") or 0),
        ])

    # ---------- Sheet 4：抽奖概率配置 ----------
    ws4 = wb.create_sheet("抽奖配置")
    ws4.append(["项目", "数值"])
    for c in range(1, 3):
        ws4.cell(row=1, column=c).font = header_font
        ws4.cell(row=1, column=c).fill = header_fill
        ws4.cell(row=1, column=c).alignment = header_align
    ws4.column_dimensions["A"].width = 22
    ws4.column_dimensions["B"].width = 16
    cfg = data["config"]
    rows4 = [
        ("谢谢参与（%）", cfg.get("prize_miss")),
        ("1 章（%）", cfg.get("prize_1")),
        ("2 章（%）", cfg.get("prize_2")),
        ("3 章（%）", cfg.get("prize_3")),
        ("抽奖达标分数线（%）", cfg.get("threshold_pct")),
        ("是否开启抽奖", "开启" if cfg.get("enabled") else "关闭"),
    ]
    for k, v in rows4:
        ws4.append([k, v])

    # ---------- Sheet 5：备份说明 ----------
    ws5 = wb.create_sheet("备份说明")
    ws5.append(["项目", "内容"])
    for c in range(1, 3):
        ws5.cell(row=1, column=c).font = header_font
        ws5.cell(row=1, column=c).fill = header_fill
        ws5.cell(row=1, column=c).alignment = header_align
    ws5.column_dimensions["A"].width = 20
    ws5.column_dimensions["B"].width = 40
    rows5 = [
        ("备份时间", generated_at),
        ("学生人数", len(data["students"])),
        ("流水条数", len(data["ledger"])),
        ("抽奖记录条数", len(data["draws"])),
        ("来源", "Supabase stamp-ledger / stamp Edge Function"),
        ("说明", "本表为只读备份，线上数据以 Supabase 为准。"),
    ]
    for k, v in rows5:
        ws5.append([k, v])

    # 冻结首行，便于滚动查看
    for s in (ws, ws2, ws3):
        s.freeze_panes = "A2"

    out_path.parent.mkdir(parents=True, exist_ok=True)
    wb.save(out_path)


# 成功标记文件：记录最近一次成功备份的时间，配合「每 30 分钟触发一次」的定时任务，
# 实现「断网失败后自动补跑、成功当天不再重复」。
MARKER_NAME = ".last-success"


def already_backed_up_today(out_dir: Path, now: datetime) -> bool:
    """最近 23 小时内已成功备份过则返回 True（跳过本次）。"""
    marker = out_dir / MARKER_NAME
    if not marker.exists():
        return False
    try:
        last = datetime.fromisoformat(marker.read_text(encoding="utf-8").strip())
    except Exception:
        return False  # marker 损坏则重新备份
    if last.tzinfo is None:
        last = last.replace(tzinfo=LOCAL_TZ)
    return (now - last) < timedelta(hours=23)


def main() -> int:
    ap = argparse.ArgumentParser(description="备份线上印章数据到本地 Excel")
    ap.add_argument("--out", default=str(Path.home() / "Desktop" / "QLS" / "Stamps"),
                    help="输出目录（默认 ~/Desktop/QLS/Stamps）")
    ap.add_argument("--latest-only", action="store_true",
                    help="只刷新 latest-stamps.xlsx，不生成带时间戳的副本")
    ap.add_argument("--force", action="store_true",
                    help="忽略成功标记，强制重新备份")
    args = ap.parse_args()

    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)

    now = datetime.now(LOCAL_TZ)
    if not args.force and already_backed_up_today(out_dir, now):
        marker = out_dir / MARKER_NAME
        last = datetime.fromisoformat(marker.read_text(encoding="utf-8").strip())
        print(f"最近一次成功备份于 {last.astimezone(LOCAL_TZ).strftime('%m-%d %H:%M')}，"
              f"本次跳过（如需强制刷新加 --force）。")
        return 0

    token = load_token()
    stamp = now.strftime("%Y%m%d-%H%M%S")
    generated_at = now.strftime("%Y-%m-%d %H:%M")

    print("正在从线上拉取印章数据…")
    data = pull_data(token)
    print(f"  · 学生 {len(data['students'])} 人 · 流水 {len(data['ledger'])} 条 "
          f"· 抽奖记录 {len(data['draws'])} 条")

    if not args.latest_only:
        xlsx_path = out_dir / f"stamps-{stamp}.xlsx"
        json_path = out_dir / f"stamps-{stamp}.json"
        write_excel(data, xlsx_path, generated_at)
        json_path.write_text(
            json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
        )
        print(f"✓ 已生成时间戳备份：{xlsx_path}")
        print(f"✓ 原始 JSON：{json_path}")

    latest_path = out_dir / "latest-stamps.xlsx"
    write_excel(data, latest_path, generated_at)
    print(f"✓ 最新副本：{latest_path}")

    # 记录成功时间（仅备份成功后写入，失败则不写 → 下一轮 30 分钟后再试）
    (out_dir / MARKER_NAME).write_text(now.isoformat(), encoding="utf-8")

    # 打印当前累计章数排名（前 15），方便一眼核对
    top = sorted(data["students"], key=lambda s: -(int(s.get("total") or 0)))[:15]
    if top:
        print("\n当前章数 Top 15：")
        for s in top:
            print(f"  {s.get('class_name') or '-'}  {s.get('name')}  "
                  f"{s.get('student_no')}  →  {int(s.get('total') or 0)} 章")
    return 0


if __name__ == "__main__":
    sys.exit(main())
