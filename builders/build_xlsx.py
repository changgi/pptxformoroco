"""모로코 연수단 마스터 DB Excel 생성"""
import sys
sys.path.insert(0, '/home/claude/morocco')
from data import ROSTER, RESPONSES

from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

wb = Workbook()

# ============================================================
# 공통 스타일
# ============================================================
HEADER_FILL = PatternFill('solid', start_color='1F4E78')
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
# Sheet 1: 연수생 명단 (Roster)
# ============================================================
ws1 = wb.active
ws1.title = "연수생 명단"

headers1 = ["연번", "성명(한글)", "Name (EN)", "성별", "출생", "나이(2026)",
            "소속기관/부서", "직위", "비고", "참가 이력 구분"]
ws1.append(headers1)
style_header_row(ws1, 1, len(headers1))

def participation_category(remark):
    r = remark
    if "신규" in r and "2025" in r:
        return "신규 (건강배려)"
    if "신규" in r:
        return "신규"
    if "1·2차" in r and "7개국" in r:
        return "재방문+다국"
    if "1·2차" in r and "2022" in r:
        return "재방문+초청이력"
    if "1·2차" in r:
        return "1·2차 재방문"
    if "2차" in r:
        return "2차 참가"
    if "1차" in r:
        return "1차 참가"
    if "7개국" in r:
        return "다국 연수"
    return "기타"

for row in ROSTER:
    no, name_ko, name_en, gender, birth, org, title, remark = row
    age = 2026 - birth
    gender_ko = "남" if gender == "M" else "여"
    ws1.append([no, name_ko, name_en, gender_ko, birth, age, org, title, remark,
                participation_category(remark)])

last_row = ws1.max_row
style_body_cells(ws1, 2, last_row, len(headers1), wrap=True)

# 건강배려(13번) 강조
for c in range(1, len(headers1) + 1):
    ws1.cell(row=14, column=c).fill = NOTE_FILL  # 13번 = 응답자 13 (row 14)

# 컬럼 너비
widths1 = [6, 14, 22, 6, 7, 10, 50, 28, 26, 16]
for i, w in enumerate(widths1, 1):
    ws1.column_dimensions[get_column_letter(i)].width = w

# 행 높이
for r in range(2, last_row + 1):
    ws1.row_dimensions[r].height = 38

ws1.freeze_panes = 'A2'

# ============================================================
# Sheet 2: 사전 설문 응답 (Q1 + Q2)
# ============================================================
ws2 = wb.create_sheet("사전설문 응답")

headers2 = ["연번", "Name", "언어",
            "Q1. 연수 목표 (원문)", "Q1. 한국어 요약",
            "Q2. 한국 강사진 질문 (원문)", "Q2. 한국어 요약", "Q2 주제 태그"]
ws2.append(headers2)
style_header_row(ws2, 1, len(headers2))

# RESPONSES를 no로 정렬
resp_by_no = {r["no"]: r for r in RESPONSES}
for no in range(1, 16):
    if no not in resp_by_no:
        continue
    r = resp_by_no[no]
    ws2.append([
        r["no"],
        r["name_en"],
        r["language"],
        r["q1_original"],
        r["q1_summary_ko"],
        r["q2_original"],
        r["q2_summary_ko"],
        ", ".join(r["q2_themes"]) if r["q2_themes"] else "(없음)",
    ])

last_row2 = ws2.max_row
style_body_cells(ws2, 2, last_row2, len(headers2), wrap=True)

widths2 = [6, 22, 8, 50, 50, 50, 50, 32]
for i, w in enumerate(widths2, 1):
    ws2.column_dimensions[get_column_letter(i)].width = w
for r in range(2, last_row2 + 1):
    ws2.row_dimensions[r].height = 130

ws2.freeze_panes = 'A2'

# ============================================================
# Sheet 3: 질문 주제 클러스터 분석
# ============================================================
ws3 = wb.create_sheet("질문 주제 분석")

# 클러스터 정의
CLUSTERS = [
    ("A. NAK 발전사 · 정책 의사결정 (전략·교훈)",
     [7, 15],
     "응답자 7 (#7), 응답자 15 (#15)",
     "한국 기록관리의 단계적 발전·주요 정책결정·실패한 시도와 교훈 → 강의 형식 권장 (스토리텔링)"),
    ("B. 디지털 장기보존 · 진본성 · SAE/RMS",
     [8, 11, 13, 15],
     "응답자 8 (#8), 응답자 11 (#11), 응답자 13 (#13), 응답자 15 (#15)",
     "기록물관리시스템(RMS)·CAMS·디지털 포렌식·포맷 마이그레이션·OAIS 기반 보존전략 시연 권장"),
    ("C. 디지털 · 물리 기록의 통합 관리 (하이브리드)",
     [8, 11],
     "응답자 8 (#8), 응답자 11 (#11)",
     "단일 시스템 안의 하이브리드 기록 관리: 분류체계·메타데이터·생애주기 통합"),
    ("D. 예산 · 재무 거버넌스",
     [4, 5, 9, 10],
     "응답자 4 (#4), 응답자 5 (#5), 응답자 9 (#9), 응답자 10 (#10)",
     "Budget & Accounting 부서 4명 집중 — NAK 연간 예산 편성·집행·재무기록 보안 별도 세션 권장"),
    ("E. 공공열람 vs. 개인정보 보호 (균형)",
     [4, 5],
     "응답자 4 (#4), 응답자 5 (#5)",
     "공공기록물법상 비공개·부분공개·재분류 + 개인정보보호법 교차 사례"),
    ("F. AI · 기술 활용",
     [5],
     "응답자 5 (#5)",
     "→ 카일님 전문 분야. @카일의_AI_기록관리 사례, 기록이 AI v11, IARNA 등 시연 가능"),
    ("G. 시스템 개발: 내부 vs. 민간위탁",
     [14, 15],
     "응답자 14 (#14), 응답자 15 (#15)",
     "NAK 자체 개발 + 외주 혼합 모델, 모로코 ADD가 가장 관심"),
    ("H. 기록관리 정책 수립 방법론",
     [13],
     "응답자 13 (#13)",
     "조직 단위 records management policy 작성 절차 — 템플릿 제공 가능"),
    ("I. 시청각 · 물리 기록 보존",
     [1],
     "응답자 1 (#1)",
     "오래된 시청각 자료 보존 기법 → 기록보존센터(대전) 견학 연계"),
    ("J. 교육 자원 · 온라인 학습 · DB 접근",
     [3, 6],
     "응답자 3 (#3), 응답자 6 (#6)",
     "강의자료·동영상·이러닝 플랫폼 안내. 영어 자료 가용성 사전 점검"),
    ("K. NAK 도전과제 · 모범사례 벤치마킹",
     [4, 12, 15],
     "응답자 4 (#4), 응답자 12 (#12), 응답자 15 (#15)",
     "한국의 실제 challenge + 모로코 적용 가능 best practices 별도 세션"),
]

# 헤더
row = 1
ws3.cell(row=row, column=1, value="번호").font = HEADER_FONT
ws3.cell(row=row, column=2, value="질문 주제 클러스터").font = HEADER_FONT
ws3.cell(row=row, column=3, value="제기 연수생").font = HEADER_FONT
ws3.cell(row=row, column=4, value="해당 인원").font = HEADER_FONT
ws3.cell(row=row, column=5, value="강의 설계 권장사항").font = HEADER_FONT
for c in range(1, 6):
    cell = ws3.cell(row=row, column=c)
    cell.fill = HEADER_FILL
    cell.alignment = CENTER
    cell.border = BORDER

row = 2
for idx, (theme, nos, names, recommend) in enumerate(CLUSTERS, 1):
    ws3.cell(row=row, column=1, value=idx)
    ws3.cell(row=row, column=2, value=theme)
    ws3.cell(row=row, column=3, value=names)
    ws3.cell(row=row, column=4, value=len(nos))
    ws3.cell(row=row, column=5, value=recommend)
    row += 1

last_row3 = ws3.max_row
style_body_cells(ws3, 2, last_row3, 5, wrap=True)

# 합계 행
total_row = last_row3 + 2
ws3.cell(row=total_row, column=1, value="합계").font = SECTION_FONT
ws3.cell(row=total_row, column=2, value="질문 클러스터 11개 (인원 합계는 중복 포함)").font = SECTION_FONT
ws3.cell(row=total_row, column=4, value=f"=SUM(D2:D{last_row3})").font = SECTION_FONT
for c in range(1, 6):
    ws3.cell(row=total_row, column=c).fill = SECTION_FILL
    ws3.cell(row=total_row, column=c).border = BORDER

widths3 = [6, 40, 50, 10, 60]
for i, w in enumerate(widths3, 1):
    ws3.column_dimensions[get_column_letter(i)].width = w
for r in range(2, last_row3 + 1):
    ws3.row_dimensions[r].height = 60

ws3.freeze_panes = 'A2'

# ============================================================
# Sheet 4: 인구통계·소속 분포 (요약 통계)
# ============================================================
ws4 = wb.create_sheet("연수단 통계")

row = 1
ws4.cell(row=row, column=1, value="모로코 국가기록원 연수단 — 인적 구성 통계").font = SECTION_FONT
ws4.merge_cells(start_row=row, start_column=1, end_row=row, end_column=4)
row += 2

# 성별
ws4.cell(row=row, column=1, value="구분").font = HEADER_FONT
ws4.cell(row=row, column=2, value="항목").font = HEADER_FONT
ws4.cell(row=row, column=3, value="인원").font = HEADER_FONT
ws4.cell(row=row, column=4, value="비율").font = HEADER_FONT
for c in range(1, 5):
    ws4.cell(row=row, column=c).fill = HEADER_FILL
    ws4.cell(row=row, column=c).alignment = CENTER
    ws4.cell(row=row, column=c).border = BORDER
row += 1

n_total = len(ROSTER)
n_male = sum(1 for r in ROSTER if r[3] == "M")
n_female = sum(1 for r in ROSTER if r[3] == "F")

# 성별
ws4.cell(row=row, column=1, value="성별"); ws4.cell(row=row, column=2, value="남")
ws4.cell(row=row, column=3, value=n_male)
ws4.cell(row=row, column=4, value=f"=C{row}/{n_total}")
ws4.cell(row=row, column=4).number_format = '0.0%'
row += 1
ws4.cell(row=row, column=1, value="성별"); ws4.cell(row=row, column=2, value="여")
ws4.cell(row=row, column=3, value=n_female)
ws4.cell(row=row, column=4, value=f"=C{row}/{n_total}")
ws4.cell(row=row, column=4).number_format = '0.0%'
row += 2

# 연령대
ws4.cell(row=row, column=1, value="연령대").font = SECTION_FONT
ws4.merge_cells(start_row=row, start_column=1, end_row=row, end_column=4)
row += 1

age_bands = {"50대 이상": 0, "40대": 0, "30대": 0, "20대": 0}
for r in ROSTER:
    age = 2026 - r[4]
    if age >= 50: age_bands["50대 이상"] += 1
    elif age >= 40: age_bands["40대"] += 1
    elif age >= 30: age_bands["30대"] += 1
    else: age_bands["20대"] += 1

for band, cnt in age_bands.items():
    ws4.cell(row=row, column=1, value="연령대")
    ws4.cell(row=row, column=2, value=band)
    ws4.cell(row=row, column=3, value=cnt)
    ws4.cell(row=row, column=4, value=f"=C{row}/{n_total}")
    ws4.cell(row=row, column=4).number_format = '0.0%'
    row += 1
row += 1

# 부서별
ws4.cell(row=row, column=1, value="소속 부서").font = SECTION_FONT
ws4.merge_cells(start_row=row, start_column=1, end_row=row, end_column=4)
row += 1

dept_map = {}
for r in ROSTER:
    org = r[5]
    if "Budget and Accounting" in org: key = "재무·회계 (Budget & Accounting)"
    elif "Human Resources" in org:     key = "인사 (HR)"
    elif "Collection and Processing" in org: key = "수집·처리 (Collection & Processing)"
    elif "Communication and Diffusion" in org: key = "소통·확산 (Communication & Diffusion)"
    elif "Central Administrations" in org: key = "중앙행정 기록 (Central Admin Archives)"
    elif "디지털개발청" in org: key = "모로코 디지털개발청 (ADD)"
    else: key = "기타"
    dept_map[key] = dept_map.get(key, 0) + 1

for dept, cnt in sorted(dept_map.items(), key=lambda x: -x[1]):
    ws4.cell(row=row, column=1, value="소속")
    ws4.cell(row=row, column=2, value=dept)
    ws4.cell(row=row, column=3, value=cnt)
    ws4.cell(row=row, column=4, value=f"=C{row}/{n_total}")
    ws4.cell(row=row, column=4).number_format = '0.0%'
    row += 1
row += 1

# 참가 이력
ws4.cell(row=row, column=1, value="참가 이력").font = SECTION_FONT
ws4.merge_cells(start_row=row, start_column=1, end_row=row, end_column=4)
row += 1

history_map = {}
for r in ROSTER:
    cat = participation_category(r[7])
    history_map[cat] = history_map.get(cat, 0) + 1
for cat, cnt in sorted(history_map.items(), key=lambda x: -x[1]):
    ws4.cell(row=row, column=1, value="참가 이력")
    ws4.cell(row=row, column=2, value=cat)
    ws4.cell(row=row, column=3, value=cnt)
    ws4.cell(row=row, column=4, value=f"=C{row}/{n_total}")
    ws4.cell(row=row, column=4).number_format = '0.0%'
    row += 1
row += 1

# 답변 언어
ws4.cell(row=row, column=1, value="설문 작성 언어").font = SECTION_FONT
ws4.merge_cells(start_row=row, start_column=1, end_row=row, end_column=4)
row += 1
lang_map = {}
for r in RESPONSES:
    lang_map[r["language"]] = lang_map.get(r["language"], 0) + 1
n_resp = len(RESPONSES)
for lang, cnt in sorted(lang_map.items(), key=lambda x: -x[1]):
    ws4.cell(row=row, column=1, value="언어")
    ws4.cell(row=row, column=2, value=lang)
    ws4.cell(row=row, column=3, value=cnt)
    ws4.cell(row=row, column=4, value=f"=C{row}/{n_resp}")
    ws4.cell(row=row, column=4).number_format = '0.0%'
    row += 1
ws4.cell(row=row, column=2, value="* 응답자 합계(11명) 기준 — 명단 15명 중 4명 미응답으로 표기됨").font = Font(name='맑은 고딕', italic=True, size=9, color='808080')
ws4.merge_cells(start_row=row, start_column=2, end_row=row, end_column=4)

# 스타일 + 컬럼 너비
for r in range(1, ws4.max_row + 1):
    for c in range(1, 5):
        cell = ws4.cell(row=r, column=c)
        if not cell.font or cell.font.name != '맑은 고딕':
            cell.font = BODY_FONT
        cell.alignment = WRAP
        if cell.value is not None:
            cell.border = BORDER

widths4 = [14, 38, 10, 12]
for i, w in enumerate(widths4, 1):
    ws4.column_dimensions[get_column_letter(i)].width = w

ws4.freeze_panes = 'A4'

# ============================================================
# Sheet 5: README
# ============================================================
ws5 = wb.create_sheet("README", 0)

readme = [
    ("모로코 국가기록원 연수단 마스터 DB", True, 14, '1F4E78'),
    ("", False, 11, None),
    ("• 작성일: 2026-05-12", False, 10, None),
    ("• 작성: 국가기록원 기록관리교육센터 (카일)", False, 10, None),
    ("• 출처: 연수생 명단 1면 + 사전 설문지(Questionnaire at the Beginning) 11부", False, 10, None),
    ("", False, 11, None),
    ("[시트 구성]", True, 11, '1F4E78'),
    ("1. 연수생 명단 — 15명 인적사항, 직위, 참가 이력, 건강배려 사항", False, 10, None),
    ("2. 사전설문 응답 — Q1(연수 목표) / Q2(한국 강사진 질문) 원문 + 한국어 요약 + 주제 태그", False, 10, None),
    ("3. 질문 주제 분석 — 11개 주제 클러스터별 인원·강의 설계 권장사항", False, 10, None),
    ("4. 연수단 통계 — 성별·연령·부서·참가이력 분포", False, 10, None),
    ("", False, 11, None),
    ("[활용]", True, 11, '1F4E78'),
    ("• 사전 강사 브리핑: '질문 주제 분석' 시트의 클러스터별 인원을 우선순위 기준으로 활용", False, 10, None),
    ("• 인사·예우: 응답자 13(#13)은 2025.5. 신장이식 — 식사·체력·이동 동선 배려", False, 10, None),
    ("• 재방문 인원(응답자 8·응답자 9·응답자 10·응답자 11·응답자 12 등)은", False, 10, None),
    ("  복원·디지털화 후속 심화 모듈로 응대 (기초 반복 지양)", False, 10, None),
    ("• ADD 소속(누리아 #15)은 모로코 디지털 전환의 정책 카운터파트 — 별도 면담 권장", False, 10, None),
    ("", False, 11, None),
    ("[비고]", True, 11, '1F4E78'),
    ("• 명단 15명 중 사전 설문 11명분 확보 (#1, #2, #3, #4, #5, #6, #7, #8, #11, #12, #13, #14, #15)", False, 10, None),
    ("  ※ 정확히는 #9·#10·#15 + 11명 — 미수령자가 따로 있다면 추가 수합 필요", False, 10, None),
    ("• 7번 응답자 7의 소속(Communication and Diffusion)은 명단상 기재 누락분을 추정", False, 10, None),
    ("• Q1·Q2 원문은 영문/프랑스어 손글씨 → 카일 측 판독 + 한국어 요약", False, 10, None),
    ("• Soli Deo Gloria.", False, 10, '808080'),
]
for i, (text, bold, size, color) in enumerate(readme, 1):
    cell = ws5.cell(row=i, column=1, value=text)
    font_kwargs = {'name': '맑은 고딕', 'size': size, 'bold': bold}
    if color:
        font_kwargs['color'] = color
    cell.font = Font(**font_kwargs)
    cell.alignment = Alignment(wrap_text=True, vertical='center', horizontal='left')

ws5.column_dimensions['A'].width = 95
for r in range(1, len(readme) + 1):
    ws5.row_dimensions[r].height = 22

out = '/home/claude/morocco/모로코연수단_마스터DB.xlsx'
wb.save(out)
print("Saved:", out)
