"""한국어 직역 컬럼을 추가하여 v3 생성"""
import sys
sys.path.insert(0, '/home/claude/morocco')
from data import ROSTER, RESPONSES
from literal_translations import LITERAL_TRANSLATIONS

from openpyxl import load_workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
import shutil

SRC = '/home/claude/morocco/모로코연수단_마스터DB_v2.xlsx'
OUT = '/home/claude/morocco/모로코연수단_마스터DB_v3.xlsx'
shutil.copy(SRC, OUT)

# 스타일
HEADER_FILL = PatternFill('solid', start_color='1F4E78')
HEADER_FONT = Font(name='맑은 고딕', bold=True, color='FFFFFF', size=11)
BODY_FONT   = Font(name='맑은 고딕', size=10)
TRANS_EN_HEADER_FILL  = PatternFill('solid', start_color='2E7D32')  # 영어 번역 헤더 (진녹)
TRANS_EN_FILL         = PatternFill('solid', start_color='E8F4E8')  # 영어 번역 셀 (연녹)
LITERAL_KO_HEADER_FILL = PatternFill('solid', start_color='B45F06')  # 한국어 직역 헤더 (진주황)
LITERAL_KO_FILL        = PatternFill('solid', start_color='FCE5CD')  # 한국어 직역 셀 (연주황)
SUMMARY_KO_HEADER_FILL = PatternFill('solid', start_color='6A329F')  # 한국어 요약 헤더 (보라)
SUMMARY_KO_FILL        = PatternFill('solid', start_color='EAD1F2')  # 한국어 요약 셀 (연보라)

thin = Side(border_style='thin', color='BFBFBF')
BORDER = Border(left=thin, right=thin, top=thin, bottom=thin)
WRAP = Alignment(wrap_text=True, vertical='top', horizontal='left')
CENTER = Alignment(wrap_text=True, vertical='center', horizontal='center')

wb = load_workbook(OUT)

# 사전설문 응답 시트 재구성
old_idx = wb.sheetnames.index("사전설문 응답")
del wb["사전설문 응답"]
ws2 = wb.create_sheet("사전설문 응답", old_idx)

# 새 헤더 — Q1·Q2 각각 [원문 → 영어번역 → 한국어 직역 → 한국어 요약] 4단계
headers = [
    "연번", "Name", "언어",
    "Q1. 원문",
    "Q1. English",
    "Q1. 한국어 직역",
    "Q1. 한국어 요약",
    "Q2. 원문",
    "Q2. English",
    "Q2. 한국어 직역",
    "Q2. 한국어 요약",
    "Q2 주제 태그",
]
ws2.append(headers)

# 헤더 색상 — 컬럼별로 의미 구분
for c in range(1, len(headers) + 1):
    cell = ws2.cell(row=1, column=c)
    cell.font = HEADER_FONT
    cell.alignment = CENTER
    cell.border = BORDER
    # 기본 짙은 파랑
    cell.fill = HEADER_FILL

# 영어 번역 컬럼(E, I) — 진녹
for col_idx in [5, 9]:
    ws2.cell(row=1, column=col_idx).fill = TRANS_EN_HEADER_FILL
# 한국어 직역 컬럼(F, J) — 진주황
for col_idx in [6, 10]:
    ws2.cell(row=1, column=col_idx).fill = LITERAL_KO_HEADER_FILL
# 한국어 요약 컬럼(G, K) — 보라
for col_idx in [7, 11]:
    ws2.cell(row=1, column=col_idx).fill = SUMMARY_KO_HEADER_FILL

# 데이터
resp_by_no = {r["no"]: r for r in RESPONSES}

# 영어 번역 데이터 (v2와 동일)
ENGLISH_TRANSLATIONS = {
    1: (
        "The main goal of this training for me is to learn new knowledge about the archival chain, "
        "and to reinforce what I gained from the session organized in Morocco on the restoration of archives. "
        "My second goal is to benefit from practices concerning different types of archives. "
        "My third goal concerns digital archives: their processing, restoration, preservation, and consultation.",
        "1) How can we preserve old audio-visual archives? "
        "2) What are the most appropriate practices for keeping documentary archives in good condition?"
    ),
    4: (
        "Since my field is focused on financial control, this training represents for me an opportunity "
        "to acquire knowledge about archiving techniques and tools.",
        "* How do you ensure the security and confidentiality of financial archives? "
        "* What are the most frequent challenges in archives management in Korea? "
        "* What Korean good practices could be applied in Morocco?"
    ),
    5: (
        "Concerning the Budget and Accounting service, this training constitutes a strategic opportunity "
        "to acquire in-depth expertise on the process of managing and preserving archives.",
        "- How does Korea manage to balance the transparency of archives for the public and the protection of privacy? "
        "- What are the main methods in Korea for document management? "
        "- How are technology and AI used in archiving?"
    ),
    11: (
        None,
        "- What are the main practices of digital archives? "
        "- What are the conditions to access digital archives? "
        "- How to set up an EAS (Electronic Archiving System)? "
        "- Methodology for developing an integrated Archives management System for the institution of the Archives of Morocco."
    ),
}

for no in range(1, 16):
    if no not in resp_by_no:
        continue
    r = resp_by_no[no]

    # 영어 번역
    if r["language"] == "EN":
        q1_en, q2_en = "(already in English)", "(already in English)"
    elif r["language"] == "FR":
        t = ENGLISH_TRANSLATIONS.get(no, (None, None))
        q1_en = t[0] or ""
        q2_en = t[1] or ""
    elif r["language"] == "EN/FR":
        t = ENGLISH_TRANSLATIONS.get(no, (None, None))
        q1_en = t[0] if t[0] else "(already in English)"
        q2_en = t[1] if t[1] else "(already in English)"
    else:
        q1_en, q2_en = "", ""

    # 한국어 직역
    lit = LITERAL_TRANSLATIONS.get(no, {})
    q1_ko_literal = lit.get("q1", "")
    q2_ko_literal = lit.get("q2", "")

    ws2.append([
        r["no"],
        r["name_en"],
        r["language"],
        r["q1_original"],
        q1_en,
        q1_ko_literal,
        r["q1_summary_ko"],
        r["q2_original"],
        q2_en,
        q2_ko_literal,
        r["q2_summary_ko"],
        ", ".join(r["q2_themes"]) if r["q2_themes"] else "(없음)",
    ])

last_row = ws2.max_row

# 본문 스타일 + 컬럼별 배경
for row_idx in range(2, last_row + 1):
    for col_idx in range(1, len(headers) + 1):
        cell = ws2.cell(row=row_idx, column=col_idx)
        cell.font = BODY_FONT
        cell.alignment = WRAP
        cell.border = BORDER
        # 컬럼별 배경
        if col_idx in [5, 9]:
            cell.fill = TRANS_EN_FILL
        elif col_idx in [6, 10]:
            cell.fill = LITERAL_KO_FILL
        elif col_idx in [7, 11]:
            cell.fill = SUMMARY_KO_FILL

# 컬럼 너비 + 행 높이
widths = [6, 20, 8, 38, 38, 38, 38, 38, 38, 38, 38, 28]
for i, w in enumerate(widths, 1):
    ws2.column_dimensions[get_column_letter(i)].width = w
for r in range(2, last_row + 1):
    ws2.row_dimensions[r].height = 200

ws2.freeze_panes = 'D2'

# ============================================================
# README 업데이트
# ============================================================
ws_readme = wb["README"]
last_md = ws_readme.max_row + 2
updates = [
    ("[v3 업데이트]", True, 11, '2E7D32'),
    ("• '사전설문 응답' 시트에 한국어 직역(literal translation) 컬럼 2개 추가 (F열·J열)", False, 10, None),
    ("  ※ 원문 직역: 의역/재배치/통합 없이 문장 순서·구두점까지 그대로 옮김 — 강사 인용 시 활용", False, 10, None),
    ("  ※ 한국어 요약(G열·K열): 핵심만 추린 압축 버전 — 브리핑·보고서 작성 시 활용", False, 10, None),
    ("• 컬럼 색상 가이드", True, 10, '1F4E78'),
    ("  - 진녹색 헤더(E·I): English Translation", False, 10, None),
    ("  - 진주황 헤더(F·J): 한국어 직역", False, 10, None),
    ("  - 보라색 헤더(G·K): 한국어 요약", False, 10, None),
]
for i, (text, bold, size, color) in enumerate(updates):
    cell = ws_readme.cell(row=last_md + i, column=1, value=text)
    font_kwargs = {'name': '맑은 고딕', 'size': size, 'bold': bold}
    if color:
        font_kwargs['color'] = color
    cell.font = Font(**font_kwargs)
    cell.alignment = Alignment(wrap_text=True, vertical='center', horizontal='left')
    ws_readme.row_dimensions[last_md + i].height = 22

wb.save(OUT)
print("Saved:", OUT)
