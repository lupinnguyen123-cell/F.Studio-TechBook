"""Đồng bộ bản nháp mục lỗi Apple vào src/constants.ts + content/loi-thuong-gap/apple.md.

Dùng cho tác vụ lịch "Đồng bộ thư viện lỗi". Chạy từ thư mục gốc dự án:
  python3 scripts/library_sync.py next-id                 # ID kế tiếp (lib-aN)
  python3 scripts/library_sync.py check  <batch.json>     # kiểm tra khuôn + gợi ý mục có thể trùng
  python3 scripts/library_sync.py insert <batch.json>     # gán ID, chèn ts + md, rồi validate
  python3 scripts/library_sync.py validate

batch.json = danh sách object {device, symptom, diagnosis, solution, keywords, ttbh?}.
ttbh=true → tự nối câu nhắc backup/đăng xuất + miễn trừ vào Kịch bản và Lưu ý TTBH.
"""
import json, re, sys, collections, difflib, unicodedata

TS = 'src/constants.ts'
MD = 'content/loi-thuong-gap/apple.md'
DEVICES = {'iPhone', 'iPad', 'Mac', 'Apple Watch', 'AirPods', 'Dịch vụ & Tài khoản Apple'}

KB_REM = " Anh/chị nhớ giúp em backup dữ liệu và đăng xuất hết tài khoản cá nhân trên máy (như Apple ID/iCloud, Find My...) trước khi gửi máy đi bảo hành nhé, vì bên em không chịu trách nhiệm nếu phát sinh mất dữ liệu trong quá trình xử lý ạ."
TTBH_REM = " Trước khi gửi máy: nhắc khách tự backup dữ liệu và đăng xuất/tắt khóa tài khoản cá nhân trên máy (Apple ID/iCloud, Find My, hoặc tài khoản tương ứng theo hãng). Cửa hàng miễn trừ trách nhiệm nếu mất dữ liệu, không cam kết giữ nguyên hiện trạng máy nếu bị từ chối bảo hành, và phiếu biên nhận chỉ có giá trị 30 ngày kể từ khi có kết quả — quá hạn máy sẽ vào danh sách thanh lý."

# Phải khớp SOLUTION_REGEX trong src/components/SolutionDisplay.tsx
SOLUTION_REGEX = re.compile(r'🔍 CHẨN ĐOÁN:\s*([\s\S]*?)\n\n🛠️ HƯỚNG DẪN XỬ LÝ:\s*([\s\S]*?)\n\n🚫 TUYỆT ĐỐI KHÔNG ĐƯỢC LÀM:\s*([\s\S]*?)\n\n💬 KỊCH BẢN TƯ VẤN:\s*([\s\S]*?)\n\n📦 LƯU Ý TTBH:\s*([\s\S]*)$')


def add_ttbh_reminder(sol):
    """Nối câu nhắc backup/đăng xuất + miễn trừ vào Kịch bản và Lưu ý TTBH (quy ước cho mục có nhánh gửi TTBH)."""
    head, tt = sol.split('\n\n📦 LƯU Ý TTBH: ')
    if KB_REM.strip() in head: return sol
    return head.rstrip() + KB_REM + '\n\n📦 LƯU Ý TTBH: ' + tt.rstrip() + TTBH_REM


def scan_strings(src, i):
    """Trả về vị trí kết thúc chuỗi bắt đầu tại src[i] (nháy đơn/đôi/backtick)."""
    q = src[i]; i += 1
    while src[i] != q:
        if src[i] == '\\': i += 1
        i += 1
    return i


def find_apple_library(src):
    start = src.index('library: [')  # brand đầu tiên = Apple
    assert "'Apple'" in src[:start] or '"Apple"' in src[:start]
    i = src.index('[', start); depth = 0
    while True:
        c = src[i]
        if c in '"\'`': i = scan_strings(src, i)
        elif c == '[': depth += 1
        elif c == ']':
            depth -= 1
            if depth == 0: return start, i
        i += 1


def brackets_balanced(src):
    st = []; i = 0; pairs = {')': '(', ']': '[', '}': '{'}
    while i < len(src):
        c = src[i]
        if src.startswith('//', i): i = src.index('\n', i)
        elif src.startswith('/*', i): i = src.index('*/', i) + 1
        elif c in '"\'`': i = scan_strings(src, i)
        elif c in '([{': st.append(c)
        elif c in ')]}':
            if not st or st.pop() != pairs[c]: return False
        i += 1
    return not st


def apple_items(src):
    s, e = find_apple_library(src)
    body = src[s:e]
    def f(n): return r'%s: "((?:[^"\\]|\\.)*)"' % n
    pat = re.compile(r'id: "(lib-a\d+)",\s*' + f('device') + r',\s*' + f('symptom') + r',\s*' + f('diagnosis') + r',\s*' + f('solution') + r',\s*keywords: (\[[^\]]*\])')
    ids = re.findall(r'\bid: "([^"]+)"', body)
    u = lambda v: json.loads('"' + v + '"')
    items = [dict(id=m[1], device=u(m[2]), symptom=u(m[3]), solution=u(m[5]), keywords=json.loads(m[6])) for m in pat.finditer(body)]
    return ids, items


def next_id(src):
    ids, _ = apple_items(src)
    return max(int(x[5:]) for x in ids) + 1


def to_ts(it):
    d = lambda v: json.dumps(v, ensure_ascii=False)
    return ('      {\n'
            f'        id: {d(it["id"])},\n'
            f'        device: {d(it["device"])},\n'
            f'        symptom: {d(it["symptom"])},\n'
            f'        diagnosis: {d(it["diagnosis"])},\n'
            f'        solution: {d(it["solution"])},\n'
            f'        keywords: {d(it["keywords"])}\n'
            '      }')


def to_md(it):
    m = SOLUTION_REGEX.match(it['solution'])
    cd, hd, kd, kb, tt = [g.strip() for g in m.groups()]
    return (f'### {it["symptom"]}\n'
            f'- **ID:** {it["id"]}\n'
            f'- **Thiết bị:** {it["device"]}\n'
            f'- **Chẩn đoán ngắn:** {it["diagnosis"]}\n'
            f'- **Từ khóa:** {", ".join(it["keywords"])}\n\n'
            f'**🔍 Chẩn đoán:** {cd}\n\n'
            f'**🛠️ Hướng dẫn xử lý:**\n{hd}\n\n'
            f'**🚫 Tuyệt đối không được làm:** {kd}\n\n'
            f'**💬 Kịch bản tư vấn:** {kb}\n\n'
            f'**📦 Lưu ý TTBH:** {tt}\n\n---\n')


def md_count():
    return len(re.findall(r'^- \*\*ID:\*\* lib-a\d+', open(MD, encoding='utf-8').read(), re.M))


def norm(s):
    s = unicodedata.normalize('NFD', s.lower()).replace('đ', 'd')
    return ''.join(c for c in s if unicodedata.category(c) != 'Mn')


def check(batch):
    """Kiểm tra khuôn từng mục và in 3 mục cũ giống nhất (để Claude tự phán đoán trùng)."""
    _, items = apple_items(open(TS, encoding='utf-8').read())
    ok = True
    for k, it in enumerate(batch):
        errs = [f for f in ('device', 'symptom', 'diagnosis', 'solution', 'keywords') if not it.get(f)]
        if it.get('device') not in DEVICES: errs.append(f'device lạ: {it.get("device")}')
        if it.get('solution') and not SOLUTION_REGEX.match(it['solution']): errs.append('solution sai khuôn 5 phần')
        if len(it.get('keywords') or []) < 3: errs.append('ít hơn 3 từ khóa')
        ok &= not errs
        print(f'[{k}] {it.get("symptom", "")[:90]}')
        print('    ' + ('LỖI: ' + '; '.join(errs) if errs else 'khuôn OK'))
        a = norm(it.get('symptom', '') + ' ' + ' '.join(it.get('keywords') or []))
        kw = {norm(x) for x in it.get('keywords') or []}
        scored = sorted(((difflib.SequenceMatcher(None, a, norm(x['symptom'] + ' ' + ' '.join(x['keywords']))).ratio()
                          + 0.15 * len(kw & {norm(y) for y in x['keywords']}), x) for x in items), key=lambda t: -t[0])
        for sc, x in scored[:3]:
            print(f'    ~{sc:.2f} {x["id"]} [{x["device"]}] {x["symptom"][:80]}')
    return ok


def insert(batch):
    src = open(TS, encoding='utf-8').read()
    start = next_id(src)
    for k, it in enumerate(batch):
        it['id'] = f'lib-a{start + k}'
        if it.pop('ttbh', False): it['solution'] = add_ttbh_reminder(it['solution'])
    s, e = find_apple_library(src)
    j = src.rfind('}', s, e)  # object cuối cùng của mảng Apple
    new = src[:j + 1] + ',\n' + ',\n'.join(to_ts(it) for it in batch) + src[j + 1:]
    open(TS, 'w', encoding='utf-8').write(new)
    md = open(MD, encoding='utf-8').read()
    if not md.endswith('\n'): md += '\n'
    md += '\n' + '\n'.join(to_md(it) for it in batch)
    open(MD, 'w', encoding='utf-8').write(md)
    print('Đã chèn:', ', '.join(f'{it["id"]} [{it["device"]}]' for it in batch))
    return [it['id'] for it in batch]


def validate(new_ids=()):
    src = open(TS, encoding='utf-8').read()
    ids, items = apple_items(src)
    dup = [k for k, v in collections.Counter(ids).items() if v > 1]
    ok = True
    def chk(name, cond):
        nonlocal ok
        print(('PASS ' if cond else 'FAIL ') + name); ok &= cond
    chk(f'parse đủ field ({len(items)}/{len(ids)})', len(ids) == len(items))
    chk(f'không trùng ID {dup}', not dup)
    chk('ngoặc cân bằng toàn file constants.ts', brackets_balanced(src))
    chk(f'apple.md có {md_count()} khối khớp constants.ts ({len(ids)})', md_count() == len(ids))
    bad = [x['id'] for x in items if (not new_ids or x['id'] in new_ids) and not SOLUTION_REGEX.match(x['solution'])]
    chk(f'solution khớp SOLUTION_REGEX 5 phần (lỗi: {bad})', not bad)
    print(dict(collections.Counter(x['device'] for x in items)), 'tổng', len(ids))
    return ok


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    load = lambda: json.load(open(sys.argv[2], encoding='utf-8'))
    if cmd == 'next-id': print(f'lib-a{next_id(open(TS, encoding="utf-8").read())}')
    elif cmd == 'check': sys.exit(0 if check(load()) else 1)
    elif cmd == 'insert':
        batch = load()
        if not check(batch): sys.exit('Dừng: batch sai khuôn, không chèn.')
        sys.exit(0 if validate(insert(batch)) else 1)
    elif cmd == 'validate': sys.exit(0 if validate() else 1)
    else: sys.exit(__doc__)
