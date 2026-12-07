# 모로코 기록관리 전문가 연수 패키지 — Loi 69-99 Compagnon

> 모로코 기록관리법 **Loi n° 69-99** 원문 32개 조항을 조회·질의하는 로컬 RAG 앱과,
> 3개 언어 용어집 510선, 사전 설문 분석, 연수 보고서·플레이북 빌더를 한 저장소에 담았습니다.

**[소개·조항 브라우저](https://pptxformoroco.archives.ai.kr)** · [빠른 시작](#빠른-시작) · [패키지 구성](#패키지-구성) · [스킬](#에이전트-스킬) · MIT

---

## 무엇이 들어 있나

| 산출물 | 형식 | 하는 일 |
|---|---|---|
| **Loi 69-99 Compagnon** | Node 로컬 앱 | 조항 원문 조회 + Anthropic API 3개 언어(FR·KO·EN) 질의, 출처 패널 |
| **용어집 510선** | MD · DOCX · XLSX | 9개 주제군, EN·KO·FR 4컬럼 |
| **연수 결과 보고서** | PPTX · DOCX · MD | 설문 분석 → 모듈 → 기대효과 |
| **진행 플레이북** | PDF · HTML | 일자별 진행 대본·인터뷰 시트 |
| **포켓 카드** | PDF | 연수생용 1장 요약 |
| **2026 브리지 문서** | DOCX | 후속 협력 제안 |

사이트의 조항 브라우저·용어집·설문 화면은 **정적 페이지**이며, `docs/data/package.json`
(실데이터)만 읽습니다. API 키 없이도 열립니다.

## 빠른 시작

### 1) 조항 브라우저 (키 불필요)

웹: <https://pptxformoroco.archives.ai.kr> — 32개 조항 검색, 510개 용어 대조, 설문 요약.

### 2) 로컬 RAG 앱

```bash
cd compagnon
cp .env.example .env          # ANTHROPIC_API_KEY=sk-ant-... 입력
node check.js                 # 사전 진단 5단계
node server.js                # http://localhost:3939
```

- Windows: `START.bat` / 점검 `CHECK.bat`, macOS: `START.command` / `CHECK.command`
- Node 16+ · **npm install 불필요**(표준 라이브러리만) · 포트 변경은 `.env`의 `PORT`
- 키는 서버에서만 쓰이고 브라우저로 내려가지 않습니다. 페이지는 같은 출처의 `/api/chat`만 호출합니다.

### 3) 데이터 재생성 · 빌드

```bash
python3 scripts/build_docs_data.py        # 사이트 데이터(조항·용어집·설문)
python3 builders/build_glossary_md.py     # 용어집 MD
node builders/build_pptx.js               # 보고서 PPTX
node builders/playbook/build_pdf.js       # 플레이북 PDF
python3 scripts/quality_gate.py           # 품질 하네스
```

## 법령 정보

| 항목 | 값 |
|---|---|
| 법률 | Loi n° 69-99 relative aux archives |
| 공포 | Dahir n° 1-07-167 du 19 kaada 1428 (30 nov. 2007) |
| 관보 | Bulletin Officiel n° 5588 du 20 décembre 2007 |
| 시행령 | Décret n° 2-14-267 du 4 novembre 2015 |
| 원문 출처 | ONOUSC 공식 PDF · WIPO Lex 교차 검증 |
| 수록 범위 | 32개 조항 verbatim (프랑스어 원문 + 한국어 제목) |

원문은 **의역하지 않고 그대로** 수록했습니다. 조항 번호·분류·시행령 연결만 편집했고,
한국어는 조항 제목 수준까지만 번역했습니다(본문 번역은 별도 검수 전제).

## 저장소 구조

```
pptxformoroco/
├── compagnon/                 # Loi 69-99 RAG 앱 (server.js · HTML · 진단 · 실행 스크립트)
├── data/
│   ├── loi6999_verbatim.py    # 법령 32개 조항 원문
│   ├── glossary_data_part1/2.py  # 용어집 510선 (9군)
│   ├── interview_themes.json  # 익명화 설문 요약 15명
│   └── *_data.py              # 디지털 모로코·DPA/OGP·방법론 자료
├── builders/                  # PPTX · DOCX · XLSX · PDF · MD 빌더 (+ playbook/bridge2026/pocket_card)
├── docs/                      # GitHub Pages 소개·조항 브라우저 (정적)
├── scripts/
│   ├── build_docs_data.py     # 사이트 데이터 생성
│   ├── make_brand_assets.py   # 파비콘 · OG 카드
│   └── quality_gate.py        # 품질 하네스
├── skills/                    # 에이전트 스킬 3종
├── tests/                     # pytest + node --test
└── .claude-plugin/plugin.json
```

## 에이전트 스킬

| 스킬 | 하는 일 |
|---|---|
| [`loi69-99-rag`](skills/loi69-99-rag/SKILL.md) | 조항 근거 기반 답변 규칙(근거 우선·원문/해석 분리·3개 언어 형식) |
| [`morocco-training-kit`](skills/morocco-training-kit/SKILL.md) | 설문 → 모듈 → 산출물 6종 편성 절차 |
| [`trilingual-glossary`](skills/trilingual-glossary/SKILL.md) | 3개 언어 용어집 제작·검수 5원칙 |

## 품질 하네스

```bash
python3 scripts/quality_gate.py            # 전체
python3 scripts/quality_gate.py --quick    # 테스트 생략
```

| 게이트 | 검사 |
|---|---|
| G1 layout | 데이터·앱·스킬·문서 필수 파일 |
| G2 syntax | Python 구문 + 모든 JS `node --check` |
| G3 tests | pytest 12 + node --test 4 |
| G4 secrets | 평문 키 0 · `compagnon/.env` 미커밋 · 클라이언트의 Anthropic 직접 호출 0 |
| G5 privacy | 공개 데이터에 성명·생년·소속 재유입 0 |
| G6 docs | 페이지 규칙(h1·footer·OG·reduced-motion) + 데이터 정합 |

## 개인정보 처리 원칙

- 공개 저장소에는 **응답자 번호와 한국어 요약**만 둡니다. 성명·생년·소속·직위는 비식별화했습니다.
- 설문 원문(발화 그대로)은 공개 저장소에 넣지 않습니다. 내부 운영 문서로만 씁니다.
- 공개 계기: 연수 산출물을 재사용 가능한 형태로 남기되, 참가자 개인을 식별할 수 없게 하는 것이 목적입니다.

## 검증 기록

- pytest 12 passed — 조항 32건 완결성, 필수 조항(Art. 1·3·6·26) 존재, 용어 510건 4컬럼 무결,
  익명화(성명·생년 0), `package.json` 정합
- node --test 4 passed — 키 없으면 종료(1), 템플릿 키 거부, 유효 형식 키로 HTML 200, 미지 경로 404
- 사이트: 1920/390 가로 넘침 0 · 콘솔 오류 0 · design-17 100.0 A+ (발행 게이트 4/4)

## 알려진 한계

- 수록 조항은 32건입니다(법 전체 41개 조 중 연수 관련 핵심). 나머지는 원문 PDF 대조 후 추가해야 합니다.
- 한국어는 조항 제목까지입니다. 본문 번역은 법률 검수자를 거쳐야 합니다.
- 빌더(PPTX/DOCX/XLSX/PDF)는 `pptxgenjs`·`docx` 등이 설치된 환경에서 실행됩니다(`builders/package.json` 참고 없음 — 각 스크립트 상단 주석 참조).

## 라이선스

MIT License · © 2026 송창기

법령 원문은 모로코 공보(Bulletin Officiel) 공개 문서이며, 원문의 권리는 모로코 정부에 있습니다.
