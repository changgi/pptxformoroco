"""용어집 500선 → XLSX 생성
- 시트 1: README (가이드)
- 시트 2: 전체 (510개 통합, 검색·정렬용)
- 시트 3-11: 카테고리별 9개 시트
- 시트 12: 통계 + 우선순위
"""
import sys
sys.path.insert(0, '/home/claude/morocco')
from glossary_data_part1 import CAT1_LIFECYCLE, CAT2_CLASSIFICATION, CAT3_DIGITAL, CAT4_AUTHENTICITY, CAT5_ACCESS
from glossary_data_part2 import CAT6_CONSERVATION, CAT7_LEGAL_STANDARDS, CAT8_AI, CAT9_MOROCCO_OPS

from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side, NamedStyle
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.table import Table, TableStyleInfo

CATEGORIES = [
    ("01. 일반·생애주기",       "01_생애주기",   CAT1_LIFECYCLE,      "기록의 본질·생산·이관·처분 단계까지"),
    ("02. 분류·평가·처분",      "02_분류평가",   CAT2_CLASSIFICATION, "BRM·분류체계·평가 기준·메타데이터·처분 절차"),
    ("03. 디지털·시스템",       "03_디지털",     CAT3_DIGITAL,        "RMS·SAE·CAMS·OAIS·포맷·디지털화·인프라"),
    ("04. 진본성·보안",         "04_진본성보안", CAT4_AUTHENTICITY,   "4대 원칙·전자서명·PKI·암호·접근통제·위협"),
    ("05. 열람·공개·개인정보",  "05_열람개인정보", CAT5_ACCESS,         "공공열람·비공개 7사유·부분공개·익명화·GDPR"),
    ("06. 복원·보존과학",       "06_복원보존",   CAT6_CONSERVATION,   "환경통제·종이/시청각/자기매체 복원 기법"),
    ("07. 법제·표준·국제",      "07_법제표준",   CAT7_LEGAL_STANDARDS,"ISO·ISAD(G)·MoReq·한국 공공기록물법·모로코 법 69.99"),
    ("08. AI·신기술",           "08_AI신기술",   CAT8_AI,             "ML·LLM·RAG·지식그래프·자동분류·AI 거버넌스"),
    ("09. 모로코·운영",         "09_모로코운영", CAT9_MOROCCO_OPS,    "ANM·ADD·아랍어·역사 시기·연수 운영·국제협력"),
]

OUT = '/home/claude/morocco/모로코연수단_용어집_500선.xlsx'

# ===== 스타일 =====
NAVY = '1F4E78'
GOLD = 'BF9000'
LIGHT_BG = 'F4F6FB'
ALT_BG = 'FAFBFD'
WHITE = 'FFFFFF'
MUTED = '7F7F7F'

FONT_KO = '맑은 고딕'
FONT_EN = 'Calibri'

thin = Side(border_style='thin', color='BFBFBF')
border_all = Border(left=thin, right=thin, top=thin, bottom=thin)

def header_style(cell):
    cell.font = Font(name=FONT_KO, size=11, bold=True, color=WHITE)
    cell.fill = PatternFill('solid', fgColor=NAVY)
    cell.alignment = Alignment(horizontal='center', vertical='center', wrap_text=True)
    cell.border = border_all

def en_cell_style(cell, bold=False):
    cell.font = Font(name=FONT_EN, size=11, bold=bold, color=NAVY if bold else '000000')
    cell.alignment = Alignment(horizontal='left', vertical='center', wrap_text=True)
    cell.border = border_all

def ko_cell_style(cell):
    cell.font = Font(name=FONT_KO, size=11)
    cell.alignment = Alignment(horizontal='left', vertical='center', wrap_text=True)
    cell.border = border_all

def fr_cell_style(cell):
    cell.font = Font(name=FONT_EN, size=11, italic=True, color=GOLD)
    cell.alignment = Alignment(horizontal='left', vertical='center', wrap_text=True)
    cell.border = border_all

def note_cell_style(cell):
    cell.font = Font(name=FONT_KO, size=10, color=MUTED)
    cell.alignment = Alignment(horizontal='left', vertical='center', wrap_text=True)
    cell.border = border_all

def alt_fill(cell, is_alt):
    if is_alt:
        cell.fill = PatternFill('solid', fgColor=ALT_BG)

# ===== 워크북 =====
wb = Workbook()

# ----- README 시트 -----
ws = wb.active
ws.title = 'README'

# 표지
ws['A1'] = '모로코 국가기록원 연수단'
ws['A1'].font = Font(name=FONT_KO, size=14, color=MUTED)
ws['A2'] = '용어집 500선'
ws['A2'].font = Font(name=FONT_KO, size=28, bold=True, color=NAVY)
ws['A3'] = 'Glossary of 500+ Archival Terms (EN / 한국어 / Français)'
ws['A3'].font = Font(name=FONT_EN, size=12, italic=True, color=GOLD)
ws.row_dimensions[1].height = 22
ws.row_dimensions[2].height = 38
ws.row_dimensions[3].height = 20

ws['A5'] = '발행'
ws['B5'] = '국가기록원 기록관리교육센터'
ws['A6'] = '작성'
ws['B6'] = '카일 (@카일의_AI_기록관리)'
ws['A7'] = '작성일'
ws['B7'] = '2026-05-12'
ws['A8'] = '총 용어 수'
total = sum(len(c[2]) for c in CATEGORIES)
ws['B8'] = f'{total}개 / 9개 카테고리'
ws['A9'] = '분류'
ws['B9'] = '대외 비공개 — 강사·운영진·통역사 회람'

for r in range(5, 10):
    ws.cell(row=r, column=1).font = Font(name=FONT_KO, size=11, bold=True, color=NAVY)
    ws.cell(row=r, column=1).fill = PatternFill('solid', fgColor=LIGHT_BG)
    ws.cell(row=r, column=2).font = Font(name=FONT_KO, size=11)
    ws.cell(row=r, column=1).border = border_all
    ws.cell(row=r, column=2).border = border_all

# 카테고리 안내
ws['A11'] = '카테고리 구성'
ws['A11'].font = Font(name=FONT_KO, size=14, bold=True, color=NAVY)
ws.row_dimensions[11].height = 22

headers = ['#', '카테고리', '시트명', '용어 수', '설명']
for i, h in enumerate(headers, 1):
    c = ws.cell(row=12, column=i, value=h)
    header_style(c)
ws.row_dimensions[12].height = 30

for i, (title, sheet_name, cat, desc) in enumerate(CATEGORIES, start=13):
    num = title.split('.')[0]
    name = title.split('.', 1)[1].strip()
    ws.cell(row=i, column=1, value=num).font = Font(name=FONT_EN, size=11, bold=True, color=NAVY)
    ws.cell(row=i, column=2, value=name).font = Font(name=FONT_KO, size=11, bold=True)
    ws.cell(row=i, column=3, value=sheet_name).font = Font(name=FONT_EN, size=10, color=GOLD)
    ws.cell(row=i, column=4, value=len(cat)).font = Font(name=FONT_EN, size=11)
    ws.cell(row=i, column=4).alignment = Alignment(horizontal='center')
    ws.cell(row=i, column=5, value=desc).font = Font(name=FONT_KO, size=10, color=MUTED)
    for col in range(1, 6):
        ws.cell(row=i, column=col).border = border_all
        ws.cell(row=i, column=col).alignment = Alignment(vertical='center', wrap_text=True)

# 합계 행
last_cat_row = 12 + len(CATEGORIES)
total_row = last_cat_row + 1
ws.cell(row=total_row, column=1, value='합계').font = Font(name=FONT_KO, size=11, bold=True, color=WHITE)
ws.cell(row=total_row, column=2, value='9개 카테고리').font = Font(name=FONT_KO, size=11, bold=True, color=WHITE)
ws.cell(row=total_row, column=4, value=f'=SUM(D13:D{last_cat_row})').font = Font(name=FONT_EN, size=11, bold=True, color=WHITE)
ws.cell(row=total_row, column=4).alignment = Alignment(horizontal='center')
for col in range(1, 6):
    ws.cell(row=total_row, column=col).fill = PatternFill('solid', fgColor=NAVY)
    ws.cell(row=total_row, column=col).border = border_all

# 활용 가이드
gr = total_row + 3
ws.cell(row=gr, column=1, value='활용 가이드').font = Font(name=FONT_KO, size=14, bold=True, color=NAVY)
ws.row_dimensions[gr].height = 22

guides = [
    ('전체', '전체 510개 용어를 한 시트에서 검색·정렬·필터링. Ctrl+F로 검색, 헤더에서 정렬.'),
    ('카테고리별', '01_생애주기 ~ 09_모로코운영. 학습 단계별로 활용.'),
    ('필수 어휘', '강사용 ★★★ 필수 30선은 "통계_우선순위" 시트 참조.'),
    ('통역사', '"전체" 시트를 인쇄해 통역 부스에 배포. EN-FR 컬럼 쌍이 중요.'),
    ('모로코 응답자', '#1·#4·#5·#15의 사전 설문에 등장한 어휘는 비고에 표기.'),
]
for i, (k, v) in enumerate(guides):
    r = gr + 1 + i
    ws.cell(row=r, column=1, value=k).font = Font(name=FONT_KO, size=11, bold=True, color=GOLD)
    ws.cell(row=r, column=1).fill = PatternFill('solid', fgColor=LIGHT_BG)
    ws.cell(row=r, column=2, value=v).font = Font(name=FONT_KO, size=10)
    for col in range(1, 6):
        ws.cell(row=r, column=col).border = border_all
        ws.cell(row=r, column=col).alignment = Alignment(vertical='center', wrap_text=True)
    ws.row_dimensions[r].height = 26

# Maghreb 불어 특이 표기
mr = gr + 2 + len(guides)
ws.cell(row=mr, column=1, value='Maghreb 불어 행정 용어 특이점').font = Font(name=FONT_KO, size=14, bold=True, color=NAVY)
ws.row_dimensions[mr].height = 22

maghreb = [
    ('DUA',  'Durée d\'utilité administrative', '행정 보존 기간 — 프랑스·모로코 공통 표준'),
    ('GED',  'Gestion électronique des documents', 'EDMS의 불어 표준'),
    ('ROC',  'Reconnaissance optique de caractères', 'OCR의 불어 약어'),
    ('RGPD', 'Règlement général sur la protection des données', 'GDPR의 불어 표기'),
    ('CIA',  'Conseil international des archives', 'ICA의 불어 약어'),
    ('CVC',  'Chauffage-Ventilation-Climatisation', 'HVAC의 불어 약어'),
    ('TALN', 'Traitement automatique du langage naturel', 'NLP의 불어 약어'),
    ('Bordereau de versement', '이관 목록', 'Maghreb 표준 양식 명칭'),
    ('Caviardage', '비실명 처리·마스킹', 'Maghreb·프랑스 공통'),
    ('ICP',  'Infrastructure à clés publiques', 'PKI의 불어 표기'),
]
mh = mr + 1
ws.cell(row=mh, column=1, value='약어/용어').font = Font(name=FONT_EN, size=11, bold=True, color=WHITE)
ws.cell(row=mh, column=2, value='Français 전체').font = Font(name=FONT_KO, size=11, bold=True, color=WHITE)
ws.cell(row=mh, column=3, value='설명').font = Font(name=FONT_KO, size=11, bold=True, color=WHITE)
for col in range(1, 4):
    ws.cell(row=mh, column=col).fill = PatternFill('solid', fgColor=NAVY)
    ws.cell(row=mh, column=col).alignment = Alignment(horizontal='center', vertical='center')
    ws.cell(row=mh, column=col).border = border_all
ws.row_dimensions[mh].height = 24

for i, (abbr, full, desc) in enumerate(maghreb):
    r = mh + 1 + i
    ws.cell(row=r, column=1, value=abbr).font = Font(name=FONT_EN, size=11, bold=True, color=NAVY)
    ws.cell(row=r, column=2, value=full).font = Font(name=FONT_EN, size=10, italic=True, color=GOLD)
    ws.cell(row=r, column=3, value=desc).font = Font(name=FONT_KO, size=10)
    for col in range(1, 4):
        ws.cell(row=r, column=col).border = border_all
        ws.cell(row=r, column=col).alignment = Alignment(vertical='center', wrap_text=True)
        if i % 2 == 1:
            ws.cell(row=r, column=col).fill = PatternFill('solid', fgColor=ALT_BG)
    ws.row_dimensions[r].height = 22

# 푸터
footer_r = mh + 2 + len(maghreb)
ws.cell(row=footer_r, column=1, value='Soli Deo Gloria.').font = Font(name=FONT_EN, size=11, italic=True, color=MUTED)

# 열 너비
ws.column_dimensions['A'].width = 22
ws.column_dimensions['B'].width = 42
ws.column_dimensions['C'].width = 22
ws.column_dimensions['D'].width = 12
ws.column_dimensions['E'].width = 50

# ----- "전체" 시트 (검색·정렬용) -----
ws_all = wb.create_sheet('전체')
headers_all = ['카테고리', '카테고리#', 'EN', '한국어', 'Français', '비고']
for i, h in enumerate(headers_all, 1):
    c = ws_all.cell(row=1, column=i, value=h)
    header_style(c)
ws_all.row_dimensions[1].height = 30

row = 2
for cat_idx, (title, sheet_name, cat, desc) in enumerate(CATEGORIES, start=1):
    cat_short = title.split('.', 1)[1].strip()
    for en, ko, fr, note in cat:
        is_alt = (row % 2 == 0)
        c1 = ws_all.cell(row=row, column=1, value=cat_short)
        c1.font = Font(name=FONT_KO, size=10, color=NAVY)
        c1.alignment = Alignment(horizontal='left', vertical='center', wrap_text=True)
        c1.border = border_all
        alt_fill(c1, is_alt)

        c2 = ws_all.cell(row=row, column=2, value=cat_idx)
        c2.font = Font(name=FONT_EN, size=10, color=MUTED)
        c2.alignment = Alignment(horizontal='center', vertical='center')
        c2.border = border_all
        alt_fill(c2, is_alt)

        c3 = ws_all.cell(row=row, column=3, value=en)
        en_cell_style(c3, bold=True)
        alt_fill(c3, is_alt)

        c4 = ws_all.cell(row=row, column=4, value=ko)
        ko_cell_style(c4)
        alt_fill(c4, is_alt)

        c5 = ws_all.cell(row=row, column=5, value=fr)
        fr_cell_style(c5)
        alt_fill(c5, is_alt)

        c6 = ws_all.cell(row=row, column=6, value=note)
        note_cell_style(c6)
        alt_fill(c6, is_alt)

        row += 1

# 헤더 행 고정 + autofilter
ws_all.freeze_panes = 'A2'
ws_all.auto_filter.ref = f'A1:F{row-1}'

# 열 너비
ws_all.column_dimensions['A'].width = 22
ws_all.column_dimensions['B'].width = 8
ws_all.column_dimensions['C'].width = 38
ws_all.column_dimensions['D'].width = 28
ws_all.column_dimensions['E'].width = 42
ws_all.column_dimensions['F'].width = 30

# ----- 카테고리별 시트 -----
for title, sheet_name, cat, desc in CATEGORIES:
    ws_c = wb.create_sheet(sheet_name)
    cat_title = title.split('.', 1)[1].strip()

    # 시트 제목
    ws_c['A1'] = title
    ws_c['A1'].font = Font(name=FONT_KO, size=16, bold=True, color=NAVY)
    ws_c.row_dimensions[1].height = 26

    ws_c['A2'] = desc
    ws_c['A2'].font = Font(name=FONT_KO, size=10, italic=True, color=MUTED)
    ws_c.row_dimensions[2].height = 18

    ws_c['A3'] = f'{len(cat)}개 용어'
    ws_c['A3'].font = Font(name=FONT_EN, size=11, bold=True, color=GOLD)

    # 헤더
    headers_c = ['#', 'EN', '한국어', 'Français', '비고']
    for i, h in enumerate(headers_c, 1):
        c = ws_c.cell(row=5, column=i, value=h)
        header_style(c)
    ws_c.row_dimensions[5].height = 28

    # 데이터
    for j, (en, ko, fr, note) in enumerate(cat, start=1):
        r = 5 + j
        is_alt = (j % 2 == 0)

        c1 = ws_c.cell(row=r, column=1, value=j)
        c1.font = Font(name=FONT_EN, size=10, color=MUTED)
        c1.alignment = Alignment(horizontal='center', vertical='center')
        c1.border = border_all
        alt_fill(c1, is_alt)

        c2 = ws_c.cell(row=r, column=2, value=en)
        en_cell_style(c2, bold=True)
        alt_fill(c2, is_alt)

        c3 = ws_c.cell(row=r, column=3, value=ko)
        ko_cell_style(c3)
        alt_fill(c3, is_alt)

        c4 = ws_c.cell(row=r, column=4, value=fr)
        fr_cell_style(c4)
        alt_fill(c4, is_alt)

        c5 = ws_c.cell(row=r, column=5, value=note)
        note_cell_style(c5)
        alt_fill(c5, is_alt)

    ws_c.freeze_panes = 'A6'
    ws_c.auto_filter.ref = f'A5:E{5 + len(cat)}'

    ws_c.column_dimensions['A'].width = 6
    ws_c.column_dimensions['B'].width = 38
    ws_c.column_dimensions['C'].width = 28
    ws_c.column_dimensions['D'].width = 42
    ws_c.column_dimensions['E'].width = 32

# ----- 통계_우선순위 시트 -----
ws_s = wb.create_sheet('통계_우선순위')

ws_s['A1'] = '통계 · 우선순위'
ws_s['A1'].font = Font(name=FONT_KO, size=20, bold=True, color=NAVY)
ws_s.row_dimensions[1].height = 28

# 카테고리별 비중 표
ws_s['A3'] = '카테고리별 용어 분포'
ws_s['A3'].font = Font(name=FONT_KO, size=14, bold=True, color=NAVY)

stat_headers = ['#', '카테고리', '용어 수', '비중']
for i, h in enumerate(stat_headers, 1):
    c = ws_s.cell(row=5, column=i, value=h)
    header_style(c)
ws_s.row_dimensions[5].height = 28

for i, (title, sheet_name, cat, desc) in enumerate(CATEGORIES, start=6):
    num = title.split('.')[0]
    name = title.split('.', 1)[1].strip()
    ws_s.cell(row=i, column=1, value=num).font = Font(name=FONT_EN, size=11, bold=True, color=NAVY)
    ws_s.cell(row=i, column=1).alignment = Alignment(horizontal='center', vertical='center')
    ws_s.cell(row=i, column=2, value=name).font = Font(name=FONT_KO, size=11)
    ws_s.cell(row=i, column=3, value=len(cat)).font = Font(name=FONT_EN, size=11, bold=True, color=NAVY)
    ws_s.cell(row=i, column=3).alignment = Alignment(horizontal='center')
    ws_s.cell(row=i, column=4, value=f'=C{i}/C{6 + len(CATEGORIES)}').font = Font(name=FONT_EN, size=11, color=GOLD)
    ws_s.cell(row=i, column=4).number_format = '0.0%'
    ws_s.cell(row=i, column=4).alignment = Alignment(horizontal='center')
    for col in range(1, 5):
        ws_s.cell(row=i, column=col).border = border_all
    ws_s.cell(row=i, column=2).alignment = Alignment(vertical='center', wrap_text=True)

total_r = 6 + len(CATEGORIES)
ws_s.cell(row=total_r, column=1, value='합계').font = Font(name=FONT_KO, size=11, bold=True, color=WHITE)
ws_s.cell(row=total_r, column=2, value='9개 카테고리').font = Font(name=FONT_KO, size=11, bold=True, color=WHITE)
ws_s.cell(row=total_r, column=3, value=f'=SUM(C6:C{total_r-1})').font = Font(name=FONT_EN, size=11, bold=True, color=WHITE)
ws_s.cell(row=total_r, column=3).alignment = Alignment(horizontal='center')
ws_s.cell(row=total_r, column=4, value='100%').font = Font(name=FONT_EN, size=11, bold=True, color=WHITE)
ws_s.cell(row=total_r, column=4).alignment = Alignment(horizontal='center')
for col in range(1, 5):
    ws_s.cell(row=total_r, column=col).fill = PatternFill('solid', fgColor=NAVY)
    ws_s.cell(row=total_r, column=col).border = border_all

# 필수 30선
es_r = total_r + 3
ws_s.cell(row=es_r, column=1, value='★★★ 강사 필수 30선').font = Font(name=FONT_KO, size=14, bold=True, color=NAVY)

essentials = [
    'Records management', 'Archives', 'Lifecycle', 'Provenance', 'Original order',
    'Classification', 'BRM', 'Appraisal', 'Retention schedule', 'Transfer',
    'Disposal', 'RMS', 'EAS / SAE', 'CAMS', 'OAIS',
    'Digital preservation', 'Authenticity', 'Reliability', 'Integrity', 'Usability',
    'Digital signature', 'Hash value', 'Chain of custody', 'Access', 'Non-disclosure',
    'Personal information', 'Anonymization', 'Restoration', 'Deacidification', 'ISAD(G)',
]

ws_s.cell(row=es_r + 1, column=1, value='#').font = Font(name=FONT_KO, size=11, bold=True, color=WHITE)
ws_s.cell(row=es_r + 1, column=2, value='용어 (EN)').font = Font(name=FONT_KO, size=11, bold=True, color=WHITE)
for col in range(1, 3):
    ws_s.cell(row=es_r + 1, column=col).fill = PatternFill('solid', fgColor=NAVY)
    ws_s.cell(row=es_r + 1, column=col).alignment = Alignment(horizontal='center', vertical='center')
    ws_s.cell(row=es_r + 1, column=col).border = border_all
ws_s.row_dimensions[es_r + 1].height = 24

for i, term in enumerate(essentials, 1):
    r = es_r + 1 + i
    ws_s.cell(row=r, column=1, value=i).font = Font(name=FONT_EN, size=10, color=NAVY)
    ws_s.cell(row=r, column=1).alignment = Alignment(horizontal='center', vertical='center')
    ws_s.cell(row=r, column=2, value=term).font = Font(name=FONT_EN, size=10, bold=True, color=NAVY)
    for col in range(1, 3):
        ws_s.cell(row=r, column=col).border = border_all
        if i % 2 == 0:
            ws_s.cell(row=r, column=col).fill = PatternFill('solid', fgColor=ALT_BG)

# 응답자별 빈출
re_r = es_r + 2 + len(essentials) + 2
ws_s.cell(row=re_r, column=1, value='모로코 응답자 빈출 어휘').font = Font(name=FONT_KO, size=14, bold=True, color=NAVY)

respondents = [
    ('#1 (비식별)',   'Audio-visual records · Restoration · Magnetic tape · Conservation treatment'),
    ('#4 (비식별)',   'Financial records security · Best practices · Personal information · Compliance'),
    ('#5 (비식별)',   'AI · Privacy · Transparency · Conservation · Authenticity'),
    ('#8 (비식별)',   'Long-term preservation · Authenticity · SAE · Hybrid records · Born-digital'),
    ('#11 (비식별)',  'EAS / SAE · System design · Access conditions · Permanent records'),
    ('#13 시함',    'RM Policy · Standards · Semi-current records · Records survey'),
    ('#15 누리아',  'Model selection · Centralized vs. distributed · Best practices · Governance'),
]

ws_s.cell(row=re_r + 1, column=1, value='응답자').font = Font(name=FONT_KO, size=11, bold=True, color=WHITE)
ws_s.cell(row=re_r + 1, column=2, value='관심 어휘').font = Font(name=FONT_KO, size=11, bold=True, color=WHITE)
for col in range(1, 3):
    ws_s.cell(row=re_r + 1, column=col).fill = PatternFill('solid', fgColor=NAVY)
    ws_s.cell(row=re_r + 1, column=col).alignment = Alignment(horizontal='center', vertical='center')
    ws_s.cell(row=re_r + 1, column=col).border = border_all
ws_s.row_dimensions[re_r + 1].height = 24

for i, (who, terms) in enumerate(respondents, 1):
    r = re_r + 1 + i
    ws_s.cell(row=r, column=1, value=who).font = Font(name=FONT_KO, size=11, bold=True, color=NAVY)
    ws_s.cell(row=r, column=1).alignment = Alignment(horizontal='center', vertical='center')
    ws_s.cell(row=r, column=2, value=terms).font = Font(name=FONT_EN, size=10)
    ws_s.cell(row=r, column=2).alignment = Alignment(vertical='center', wrap_text=True)
    for col in range(1, 3):
        ws_s.cell(row=r, column=col).border = border_all
        if i % 2 == 0:
            ws_s.cell(row=r, column=col).fill = PatternFill('solid', fgColor=ALT_BG)
    ws_s.row_dimensions[r].height = 26

ws_s.column_dimensions['A'].width = 14
ws_s.column_dimensions['B'].width = 48
ws_s.column_dimensions['C'].width = 14
ws_s.column_dimensions['D'].width = 14

# 저장
wb.save(OUT)
print(f"Saved: {OUT}")
print(f"Total sheets: {len(wb.sheetnames)}")
print(f"Sheet names: {wb.sheetnames}")
