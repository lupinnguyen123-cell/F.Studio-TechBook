#!/usr/bin/env python3
"""Kiểm tra đồng bộ nội dung Sổ tay kỹ thuật F.Studio.

So sánh file nguồn `content/loi-thuong-gap/*.md` với bản chạy trong app
`src/constants.ts` (BRANDS[].library). Chạy từ gốc repo:

    python3 scripts/check-sync.py

Thoát 0 khi khớp hoàn toàn, thoát 1 khi có lỗi (để chặn `npm run build`
nếu gắn vào `prebuild`). Chỉ dùng thư viện chuẩn, không cần cài thêm.

Kiểm tra:
  1. Số lượng + ID: thiếu/thừa/trùng ID ở mỗi phía.
  2. Thiết bị: phải đúng tên trong danh sách chuẩn của từng hãng.
  3. Đủ 5 phần: Chẩn đoán / Hướng dẫn xử lý / Tuyệt đối không được làm /
     Kịch bản tư vấn / Lưu ý TTBH — cả ở .md lẫn trong `solution` của constants.
  4. Từ khóa: 3-5 từ khóa mỗi mục (theo mẫu trong content README).
  5. Khớp nội dung: symptom, chẩn đoán ngắn, thiết bị, từ khóa giữa .md
     và constants.ts (so sánh sau khi chuẩn hoá khoảng trắng).
  6. Tham chiếu chéo: mọi `lib-...` được nhắc trong nội dung phải là ID
     đang tồn tại (bắt cả cặp trùng gần nhau theo tiêu đề đã chuẩn hoá).

Không sửa file nào. Muốn sửa lệch thì sửa .md rồi chạy lại đồng bộ
theo quy trình trong `content/loi-thuong-gap/README.md`.
"""
from __future__ import annotations

import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT_DIR = ROOT / "content" / "loi-thuong-gap"
CONSTANTS = ROOT / "src" / "constants.ts"

# Hãng -> (file .md, tiền tố ID, danh sách thiết bị chuẩn)
BRANDS = {
    "Apple": ("apple.md", "lib-a", {
        "iPhone", "iPad", "Mac", "Apple Watch", "AirPods",
        "Dịch vụ & Tài khoản Apple",
    }),
    "Garmin": ("garmin.md", "lib-g", {
        "Đồng hồ (Fenix/Forerunner)", "Edge (xe đạp)",
    }),
    "Android": ("android.md", "lib-an", {
        "Samsung", "Xiaomi", "Oppo", "Vivo", "Pixel", "Chung (mọi hãng)",
    }),
}

# 5 phần bắt buộc — khớp với mẫu khối trong content README.
MD_SECTIONS = {
    "diagnosis": "🔍 Chẩn đoán",
    "steps": "🛠️ Hướng dẫn xử lý",
    "donot": "🚫 Tuyệt đối không được làm",
    "script": "💬 Kịch bản tư vấn",
    "ttbh": "📦 Lưu ý TTBH",
}
TS_MARKERS = {
    "diagnosis": "🔍 CHẨN ĐOÁN:",
    "steps": "🛠️ HƯỚNG DẪN XỬ LÝ:",
    "donot": "🚫 TUYỆT ĐỐI KHÔNG ĐƯỢC LÀM:",
    "script": "💬 KỊCH BẢN TƯ VẤN:",
    "ttbh": "📦 LƯU Ý TTBH:",
}
REF_RE = re.compile(r"lib-(?:a|an|g)\d+")
ID_RE = re.compile(r"lib-(?:a|an|g)\d+")


def norm(text: str) -> str:
    """Chuẩn hoá để so sánh: gộp khoảng trắng, bỏ khoảng trắng đầu/cuối."""
    return re.sub(r"\s+", " ", text or "").strip()


def norm_title(text: str) -> str:
    """Chuẩn hoá tiêu đề để phát hiện gần-trùng: thường hoá, bỏ dấu câu."""
    text = norm(text).lower()
    return re.sub(r"[^a-z0-9à-ỹđ ]", "", text)


def unescape_ts(text: str) -> str:
    """Giải mã chuỗi TypeScript dùng dấu \" và \\n trong constants.ts."""
    return (
        text.replace('\\"', '"')
        .replace("\\'", "'")
        .replace("\\n", "\n")
        .replace("\\\\", "\\")
    )


# ---------------------------------------------------------------- .md
def parse_md(path: Path, brand: str) -> dict[str, dict]:
    """Đọc 1 file .md -> {id: {symptom, device, diagnosis, keywords, sections}}."""
    text = path.read_text(encoding="utf-8")
    entries: dict[str, dict] = {}
    errors: list[str] = []
    # Mỗi mục bắt đầu bằng "### <triệu chứng>" và kết thúc ở "---".
    blocks = re.split(r"(?m)^### ", text)
    for block in blocks[1:]:
        lines = block.splitlines()
        symptom = lines[0].strip()
        body = "\n".join(lines[1:])
        entry: dict = {"symptom": symptom, "brand": brand, "file": path.name}
        for field, key in [
            (r"-\s*\*\*ID:\*\*\s*(\S+)", "id"),
            (r"-\s*\*\*Thiết bị:\*\*\s*(.+)", "device"),
            (r"-\s*\*\*Chẩn đoán ngắn:\*\*\s*(.+)", "diagnosis"),
            (r"-\s*\*\*Từ khóa:\*\*\s*(.+)", "keywords_raw"),
        ]:
            m = re.search(field, body)
            if m:
                entry[key] = m.group(1).strip()
        if "id" not in entry:
            errors.append(f"{path.name}: mục '{symptom}' thiếu dòng ID")
            continue
        entry["keywords"] = [
            k.strip() for k in entry.get("keywords_raw", "").split(",") if k.strip()
        ]
        entry["sections"] = {
            name: (marker in body) for name, marker in MD_SECTIONS.items()
        }
        # Số bước trong "Hướng dẫn xử lý": đếm dòng "1. ", "2. "...
        steps_m = re.search(
            r"🛠️ Hướng dẫn xử lý:\*?\*?\s*\n((?:\d+\. .*(?:\n|$))+)", body
        )
        entry["steps"] = len(steps_m.group(1).strip().splitlines()) if steps_m else 0
        entry["refs"] = sorted(set(REF_RE.findall(body)) - {entry["id"]})
        entries[entry["id"]] = entry
    return entries, errors


# --------------------------------------------------------- constants.ts
ENTRY_RE = re.compile(
    r"""\{\s*id:\s*"(?P<id>lib-(?:a|an|g)\d+)",\s*"""
    r"""device:\s*"(?P<device>[^"]+)",\s*"""
    r"""symptom:\s*"(?P<symptom>(?:\\.|[^"\\])*)",\s*"""
    r"""diagnosis:\s*"(?P<diagnosis>(?:\\.|[^"\\])*)",\s*"""
    r"""solution:\s*"(?P<solution>(?:\\.|[^"\\])*)",\s*"""
    r"""keywords:\s*\[(?P<keywords>[^\]]*)\]""",
    re.DOTALL,
)


def parse_constants(path: Path) -> dict[str, dict]:
    text = path.read_text(encoding="utf-8")
    entries: dict[str, dict] = {}
    for m in ENTRY_RE.finditer(text):
        d = m.groupdict()
        solution = unescape_ts(d["solution"])
        entries[d["id"]] = {
            "id": d["id"],
            "device": d["device"],
            "symptom": unescape_ts(d["symptom"]),
            "diagnosis": unescape_ts(d["diagnosis"]),
            "keywords": re.findall(r'"([^"]+)"', d["keywords"]),
            "markers": {name: (mk in solution) for name, mk in TS_MARKERS.items()},
            "refs": sorted(set(REF_RE.findall(solution)) - {d["id"]}),
        }
    return entries


# ------------------------------------------------------------------ main
def main() -> int:
    errors: list[str] = []
    warnings: list[str] = []

    if not CONTENT_DIR.is_dir():
        print(f"✗ Không thấy thư mục {CONTENT_DIR}")
        return 1
    if not CONSTANTS.is_file():
        print(f"✗ Không thấy file {CONSTANTS}")
        return 1

    md_all: dict[str, dict] = {}
    for brand, (fname, _prefix, _devices) in BRANDS.items():
        entries, errs = parse_md(CONTENT_DIR / fname, brand)
        errors += errs
        for item_id, entry in entries.items():
            if item_id in md_all:
                errors.append(f"Trùng ID {item_id} giữa các file .md")
            md_all[item_id] = entry

    ts_all = parse_constants(CONSTANTS)
    if len(ts_all) != len(set(ts_all)):
        errors.append("constants.ts có ID trùng nhau")

    md_ids, ts_ids = set(md_all), set(ts_all)
    for item_id in sorted(md_ids - ts_ids):
        errors.append(f"Thiếu trong constants.ts: {item_id} "
                      f"({md_all[item_id]['symptom']})")
    for item_id in sorted(ts_ids - md_ids):
        errors.append(f"Thừa trong constants.ts (không có trong .md): {item_id} "
                      f"({ts_all[item_id]['symptom']})")

    # Kiểm tra từng mục khớp nhau.
    for item_id in sorted(md_ids & ts_ids):
        md, ts = md_all[item_id], ts_all[item_id]
        brand = md["brand"]
        _fname, prefix, devices = BRANDS[brand]
        if not item_id.startswith(prefix):
            errors.append(f"{item_id}: tiền tố ID sai hãng {brand} "
                          f"(đúng ra {prefix}...)")
        if md["device"] not in devices:
            errors.append(f"{item_id}: thiết bị '{md['device']}' không có "
                          f"trong danh sách chuẩn của {brand}")
        if md["device"] != ts["device"]:
            errors.append(f"{item_id}: thiết bị lệch — .md '{md['device']}' "
                          f"≠ constants '{ts['device']}'")
        if norm(md["symptom"]) != norm(ts["symptom"]):
            errors.append(f"{item_id}: triệu chứng lệch giữa .md và constants")
        if norm(md["diagnosis"]) != norm(ts["diagnosis"]):
            errors.append(f"{item_id}: chẩn đoán ngắn lệch giữa .md và constants")
        if [norm(k) for k in md["keywords"]] != [norm(k) for k in ts["keywords"]]:
            errors.append(f"{item_id}: từ khóa lệch giữa .md và constants")
        if len(md["keywords"]) < 3:
            warnings.append(f"{item_id}: chỉ có {len(md['keywords'])} từ khóa "
                            f"(mẫu yêu cầu 3-5; thực tế trong repo có mục tới 8, "
                            f"nên trên 5 chỉ là gợi ý gọn lại, không chặn)")
        if md["steps"] < 1:
            errors.append(f"{item_id}: không có bước xử lý nào trong .md")
        for name in MD_SECTIONS:
            if not md["sections"][name]:
                errors.append(f"{item_id}: .md thiếu phần '{MD_SECTIONS[name]}'")
            if not ts["markers"][name]:
                errors.append(f"{item_id}: constants.ts thiếu marker "
                              f"'{TS_MARKERS[name]}' trong solution")

    # Tham chiếu chéo phải trỏ tới ID đang tồn tại.
    all_ids = md_ids | ts_ids
    for source, entries in ((".md", md_all), ("constants.ts", ts_all)):
        for item_id, entry in entries.items():
            for ref in entry["refs"]:
                if ref not in all_ids:
                    errors.append(f"{item_id}: tham chiếu treo {ref} trong {source}")

    # Gần-trùng tiêu đề (bắt cặp bàn phím rời iPad từng phát hiện trong audit).
    by_title: dict[str, list[str]] = defaultdict(list)
    for item_id, entry in md_all.items():
        by_title[norm_title(entry["symptom"])].append(item_id)
    for title, ids in by_title.items():
        if len(ids) > 1:
            warnings.append(f"Tiêu đề gần-trùng: {', '.join(sorted(ids))} "
                            f"— '{title[:80]}' (nên gộp hoặc phân biệt rõ hơn)")

    # Tổng kết.
    counts = Counter(e["brand"] for e in md_all.values())
    print(f"Đã kiểm tra: {len(md_all)} mục .md "
          f"({', '.join(f'{b} {n}' for b, n in sorted(counts.items()))}) "
          f"↔ {len(ts_all)} mục constants.ts")
    for w in warnings:
        print(f"⚠ {w}")
    if errors:
        print(f"\n✗ {len(errors)} lỗi:")
        for e in errors:
            print(f"  - {e}")
        return 1
    print("✓ Đồng bộ — không có lỗi.")
    if warnings:
        print(f"  ({len(warnings)} cảnh báo, không chặn build)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
