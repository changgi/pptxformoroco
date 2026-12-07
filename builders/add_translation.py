"""불어 응답에 영어 번역 컬럼 추가하여 Excel 재생성"""
import sys
sys.path.insert(0, '/home/claude/morocco')
from data import ROSTER, RESPONSES

from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

# ============================================================
# 불어→영어 번역 (FR 또는 EN/FR로 표시된 응답만)
# ============================================================
TRANSLATIONS = {
    # no: (q1_en, q2_en)
    1: (  # 응답자 1 - FR
        "The main goal of this training for me is to learn new knowledge about the archival chain, "
        "and to reinforce what I gained from the session organized in Morocco on the restoration of archives. "
        "My second goal is to benefit from practices concerning different types of archives. "
        "My third goal concerns digital archives: their processing, restoration, preservation, and consultation.",
        "1) How can we preserve old audio-visual archives? "
        "2) What are the most appropriate practices for keeping documentary archives in good condition?"
    ),
    4: (  # 응답자 4 - FR
        "Since my field is focused on financial control, this training represents for me an opportunity "
        "to acquire knowledge about archiving techniques and tools.",
        "* How do you ensure the security and confidentiality of financial archives? "
        "* What are the most frequent challenges in archives management in Korea? "
        "* What Korean good practices could be applied in Morocco?"
    ),
    5: (  # 응답자 5 - FR
        "Concerning the Budget and Accounting service, this training constitutes a strategic opportunity "
        "to acquire in-depth expertise on the process of managing and preserving archives.",
        "- How does Korea manage to balance the transparency of archives for the public and the protection of privacy? "
        "- What are the main methods in Korea for document management? "
        "- How are technology and AI used in archiving?"
    ),
    11: (  # 응답자 11 - EN/FR mixed; Q2 has FR portions
        None,  # Q1 already in English; no translation needed
        "- What are the main practices of digital archives? "
        "- What are the conditions to access digital archives? "
        "- How to set up an EAS (Electronic Archiving System)? "
        "- Methodology for developing an integrated Archives management System for the institution of the Archives of Morocco."
    ),
}

# 공통 스타일
HEADER_FILL = PatternFill('solid', start_color='1F4E78')
TRANS_FILL  = PatternFill('solid', start_color='E8F4E8')  # 번역 컬럼 배경 (연한 녹색)
HEADER_FONT = Font(name='맑은 고딕', bold=True, color='FFFFFF', size=11)
BODY_FONT   = Font(name='맑은 고딕', size=10)
NOTE_FILL   = PatternFill('solid', start_color='FFF2CC')
SECTION_FILL = PatternFill('solid', start_color='D9E1F2')
SECTION_FONT = Font(name='맑은 고딕', bold=True, size=11, color='1F4E78')

thin = Side(border_style='thin', color='BFBFBF')
BORDER = Border(left=thin, right=thin, top=thin, bottom=thin)
WRAP = Alignment(wrap_text=True, vertical='top', horizontal='left')
CENTER = Alignment(wrap_text=True, vertical='center', horizontal='center')

def style_header_row(ws, row, ncols):
    for c in range(1, ncols + 1):
        cell = ws.cell(row=row, column=c)
        cell.fill = HEADER_FILL
        cell.font = HEADER_FONT
        cell.alignment = CENTER
        cell.border = BORDER

def style_body_cells(ws, start_row, end_row, ncols, wrap=True):
    align = WRAP if wrap else CENTER
    for r in range(start_row, end_row + 1):
        for c in range(1, ncols + 1):
            cell = ws.cell(row=r, column=c)
            cell.font = BODY_FONT
            cell.alignment = align
            cell.border = BORDER

# ============================================================
# 기존 Excel 로드 후 "사전설문 응답" 시트만 재구성
# ============================================================
from openpyxl import load_workbook
import shutil

SRC = '/home/claude/morocco/모로코연수단_마스터DB.xlsx'
OUT = '/home/claude/morocco/모로코연수단_마스터DB_v2.xlsx'
shutil.copy(SRC, OUT)

wb = load_workbook(OUT)

# 기존 사전설문 시트 삭제 후 같은 위치에 새로 생성
old_idx = wb.sheetnames.index("사전설문 응답")
del wb["사전설문 응답"]
ws2 = wb.create_sheet("사전설문 응답", old_idx)

# 새 헤더 — 번역 컬럼 2개 추가 (Q1 영역어 / Q2 영역어)
headers2 = [
    "연번", "Name", "언어",
    "Q1. 연수 목표 (원문)",
    "Q1. English Translation",   # 신규
    "Q1. 한국어 요약",
    "Q2. 한국 강사진 질문 (원문)",
    "Q2. English Translation",   # 신규
    "Q2. 한국어 요약",
    "Q2 주제 태그",
]
ws2.append(headers2)
style_header_row(ws2, 1, len(headers2))

# 번역 컬럼 헤더 배경을 약간 다르게 (강조)
TRANS_HEADER_FILL = PatternFill('solid', start_color='2E7D32')  # 진한 녹색
for col_idx in [5, 8]:  # E, H
    ws2.cell(row=1, column=col_idx).fill = TRANS_HEADER_FILL

resp_by_no = {r["no"]: r for r in RESPONSES}

translated_rows = []  # 번역이 추가된 행 추적 → 배경색

for no in range(1, 16):
    if no not in resp_by_no:
        continue
    r = resp_by_no[no]
    q1_en = ""
    q2_en = ""

    if r["language"] == "EN":
        # 이미 영어 원문 → 번역 칸은 "(already in English)"로 표시
        q1_en = "(already in English)"
        q2_en = "(already in English)"
    elif r["language"] == "FR":
        t = TRANSLATIONS.get(no, (None, None))
        q1_en = t[0] if t[0] else ""
        q2_en = t[1] if t[1] else ""
        translated_rows.append(ws2.max_row + 1)
    elif r["language"] == "EN/FR":
        # 부분적으로 불어 — 해당 부분만 번역
        t = TRANSLATIONS.get(no, (None, None))
        q1_en = t[0] if t[0] else "(already in English)"
        q2_en = t[1] if t[1] else "(already in English)"
        translated_rows.append(ws2.max_row + 1)

    ws2.append([
        r["no"],
        r["name_en"],
        r["language"],
        r["q1_original"],
        q1_en,
        r["q1_summary_ko"],
        r["q2_original"],
        q2_en,
        r["q2_summary_ko"],
        ", ".join(r["q2_themes"]) if r["q2_themes"] else "(없음)",
    ])

last_row2 = ws2.max_row
style_body_cells(ws2, 2, last_row2, len(headers2), wrap=True)

# 번역 컬럼(E, H)에 연한 녹색 배경 적용
for row_idx in range(2, last_row2 + 1):
    for col_idx in [5, 8]:
        ws2.cell(row=row_idx, column=col_idx).fill = TRANS_FILL

# 컬럼 너비
widths2 = [6, 22, 8, 45, 45, 45, 45, 45, 45, 32]
for i, w in enumerate(widths2, 1):
    ws2.column_dimensions[get_column_letter(i)].width = w
for r in range(2, last_row2 + 1):
    ws2.row_dimensions[r].height = 150

ws2.freeze_panes = 'D2'  # 연번/이름/언어 고정

# ============================================================
# README 시트에 번역 컬럼 안내 추가
# ============================================================
ws_readme = wb["README"]
last_md = ws_readme.max_row + 2
ws_readme.cell(row=last_md, column=1, value="[v2 업데이트]").font = Font(name='맑은 고딕', bold=True, size=11, color='2E7D32')
ws_readme.cell(row=last_md+1, column=1, value="• '사전설문 응답' 시트에 영어 번역 컬럼(E열·H열) 추가 — 불어 응답 4건 번역 완료").font = Font(name='맑은 고딕', size=10)
ws_readme.cell(row=last_md+2, column=1, value="  ※ 영어 원문 응답은 '(already in English)'로 표시").font = Font(name='맑은 고딕', size=10)
ws_readme.cell(row=last_md+3, column=1, value="  ※ 번역 컬럼은 연한 녹색 배경, 헤더는 진한 녹색으로 구분").font = Font(name='맑은 고딕', size=10)
ws_readme.cell(row=last_md+4, column=1, value="• 번역 대상: #1 Lhassan(Q1·Q2), #4 Khadija(Q1·Q2), #5 Kawtar(Q1·Q2), #11 Laila(Q2 일부)").font = Font(name='맑은 고딕', size=10)

for r in range(last_md, last_md+5):
    ws_readme.cell(row=r, column=1).alignment = Alignment(wrap_text=True, vertical='center', horizontal='left')
    ws_readme.row_dimensions[r].height = 22

wb.save(OUT)
print("Saved:", OUT)
