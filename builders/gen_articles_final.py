"""완성된 ARTICLES JS 배열 생성 — en/korea_eq/korea_eq_fr 포함
모달과 시스템 프롬프트 모두에서 안전하게 사용 가능한 형태
"""
import json
from loi6999_verbatim import LAW_69_99_FULL_VERBATIM
from gen_articles_js import KO_TRANSLATIONS

# 영문 번역 (핵심 의미)
EN_TRANSLATIONS = {
    "Art. 1": "Archives are all documents, regardless of date, form, or material support, produced or received by any natural or legal person and any public or private service or body, in the exercise of their activity. Their preservation is organized for public interest: administrative management, legal rights, scientific research, and national heritage protection.",
    "Art. 2": "Every public official or employee under the entities listed in Article 3 is responsible for documents produced or received in the exercise of their function.",
    "Art. 3": "Public archives include: (1) documents from State, local authorities, public establishments and enterprises; (2) documents from private bodies managing a public service (for the portion derived from that service); (3) minutes and registers of notaries and adouls, civil status and registration registers. **Public archives are imprescriptible and inalienable.** Any private holder of public archives must return them to the producing body or to Archives du Maroc.",
    "Art. 4": "When an administration, body or establishment listed in Article 3 ceases activity, its archives must be transferred to Archives du Maroc unless its functions have been assigned to a successor body.",
    "Art. 5": "Entities listed in Article 3 must, in collaboration with Archives du Maroc, develop and implement a management program for their current and intermediate archives. This program designates the structures, means and procedures for managing these documents from creation to definitive archiving or elimination.",
    "Art. 6": "Public archives are **current (courantes), intermediate (intermédiaires), or definitive (définitives)** — three successive lifecycle stages.",
    "Art. 7": "Current archives are documents regularly used for a determined period by the entities listed in Article 3. Their preservation falls to the producing or receiving bodies.",
    "Art. 8": "Intermediate archives are documents no longer considered current, occasionally used by the bodies that produced them, with final disposition not yet determined. **They must be progressively preserved in electronic form** in suitable premises. (Electronic archives obligation is in this article, not Art. 11.)",
    "Art. 9": "Entities listed in Article 3 must establish and maintain a **retention schedule (calendrier de conservation)** determining preservation periods and final disposition. Detailed procedures are set by regulation (Décret 2-14-267, 2015).",
    "Art. 10": "After the retention period, archives undergo evaluation (tri) to separate documents for permanent preservation from those without scientific, statistical or historical interest to be destroyed. Elimination lists and conditions are set by mutual agreement between producing body and Archives du Maroc. Procedures by regulation.",
    "Art. 11": "Definitive archives must be transferred to Archives du Maroc. Producing bodies must progressively preserve them in electronic form. Cases where Archives du Maroc allows certain administrations to keep their definitive archives, and cooperation conditions, are set by regulation.",
    "Art. 12": "Archives du Maroc and other public archive services must collect, inventory, classify and make available definitive archives to the public, as well as preserve them.",
    "Art. 13": "Every official or employee in charge of collection or preservation is bound by professional secrecy regarding documents that cannot legally be made public.",
    "Art. 14": "Notwithstanding Articles 16 and 17, documents transferred to public archives remain available to the entities that transferred them.",
    "Art. 15": "Documents naturally meant to be public, or made communicable by a special law, can be consulted immediately upon request.",
    "Art. 16": "Subject to Article 15, public archives become **freely communicable to the public after a 30-year delay** from their creation date, except for cases in Article 17.",
    "Art. 17": "Special delays: **100 years** — medical individual records and personnel files (from birth date), notary and adoul registers, civil status/registration registers. **60 years** — documents whose communication would harm national defense, foreign policy, state security, judicial proceedings, or privacy (from date of act); statistical survey personal data (from survey date).",
    "Art. 18": "By derogation, Archives du Maroc may authorize consultation for scientific research, with original administration's agreement, before delays expire — without harming defense, state security or privacy.",
    "Art. 19": "Subject to industrial property and copyright laws, any person authorized to consult public archives may obtain reproductions or extracts at their own expense.",
    "Art. 20": "Archives du Maroc may issue certified copies and extracts of archived documents. Requesters bear the costs.",
    "Art. 21": "Modalities of communication and certified copies are set by regulation.",
    "Art. 22": "This chapter does not apply to military archives, which remain governed by Dahir 1-99-266 (May 3, 2000) creating the Moroccan Military History Commission.",
    "Art. 23": "Private archives are all documents defined in Article 1 that do not fall within Article 3's scope.",
    "Art. 24": "To safeguard national archival heritage, Archives du Maroc may acquire private archives through purchase, gift, bequest, or revocable deposit, ensuring their preservation, processing, and communication. All acquisitions are made on behalf of the State.",
    "Art. 25": "Private archives of public historical interest may be classified as **historical archives** by Archives du Maroc under Law 22-80 (as amended by Law 19-05), including classification effects, transfer, preemption rights, and illegal export.",
    "Art. 26": "**Archives du Maroc (ANM)** is created as a public establishment with legal personality and financial autonomy, under State supervision. Headquarters: Rabat.",
    "Art. 27": "ANM missions: (1) promote and coordinate current/intermediate archives management programs; (2) safeguard and enhance national archival heritage; (3) standardize collection, evaluation, elimination, classification, description, preservation, restoration, and media substitution practices; (4) promote archives through scientific research, professional training, and international cooperation. ANM also collects Morocco-related archives held abroad.",
    "Art. 28": "ANM is administered by a board of directors and managed by a director. The board includes a chair, State representatives, and personalities appointed by the Prime Minister for 5-year terms (renewable once).",
    "Art. 35": "Anyone who, **even without fraudulent intent**, destroys, diverts or removes public archives held by virtue of their functions, is punished by **3 to 6 years imprisonment**.",
    "Art. 37": "Theft, destruction or degradation of public archive documents or private archive documents held by public archive services is punished by **2 to 10 years imprisonment**.",
    "Art. 40": "Archives held at the National Library of Morocco (BNRM) are transferred, after inventory, to Archives du Maroc, under conditions set by regulation.",
    "Art. 41": "Archives du Maroc succeeds to BNRM's rights and obligations for all contracts (studies, works, supplies, transport, financial) related to BNRM's archives sector activities before the law's entry into force.",
}

# 한국 대응 법령 매핑
KOREA_EQ_MAPPING = {
    "Art. 1": {"ko": "한국 공공기록물법 제3조 1호 (기록물 정의)",
               "fr": "Loi sud-coréenne sur les archives publiques, Art. 3.1 (Définition des archives)"},
    "Art. 2": {"ko": "한국 공공기록물법 제16조 (기록물 생산의 원칙)",
               "fr": "Loi sud-coréenne, Art. 16 (Principes de production)"},
    "Art. 3": {"ko": "한국 공공기록물법 제3조 (정의)",
               "fr": "Loi sud-coréenne, Art. 3 (Définitions)"},
    "Art. 4": {"ko": "한국 공공기록물법 제25조 (폐지 기관 기록물 이관)",
               "fr": "Loi sud-coréenne, Art. 25 (Transfert lors de cessation)"},
    "Art. 5": {"ko": "한국 공공기록물법 제17조·제19조 (기록물 생산현황 통보·이관)",
               "fr": "Loi sud-coréenne, Art. 17/19 (Programme de gestion)"},
    "Art. 6": {"ko": "한국 공공기록물법 시행령에 따른 생산·이관·영구보존 단계와 동일 구조",
               "fr": "Loi sud-coréenne — structure des trois étapes identique"},
    "Art. 7": {"ko": "한국 공공기록물법 시행령 — 생산기관 보존 단계",
               "fr": "Loi sud-coréenne, décret d'application — étape de l'organisme producteur"},
    "Art. 8": {"ko": "한국 공공기록물법 제19조·제20조 (이관 + 기록관 보존) + 제35조 (전자기록 관리)",
               "fr": "Loi sud-coréenne, Art. 19/20 + Art. 35 (Archives électroniques)"},
    "Art. 9": {"ko": "한국 공공기록물법 시행령 제25조-제27조 (기록물 분류기준표·보존기간)",
               "fr": "Loi sud-coréenne, décret Art. 25-27 (Tableau de retention)"},
    "Art. 10": {"ko": "한국 공공기록물법 제27조 (평가·폐기) — 평가심의회 의결 필수",
                "fr": "Loi sud-coréenne, Art. 27 (Évaluation/destruction) — comité obligatoire"},
    "Art. 11": {"ko": "한국 공공기록물법 제19조 (이관) + 제35조 (전자기록 관리) — 한국은 2007 전부개정과 동시에 시행령 통과. **모로코는 Décret 2-14-267(2015)로 부분 시행, Art. 11 alinéa 2의 전자기록 세부 조건은 2025 개정 추진 중.**",
                "fr": "Loi sud-coréenne, Art. 19 + Art. 35 — décrets d'application adoptés simultanément en 2007. **Au Maroc: Décret 2-14-267 (2015) partiellement, conditions techniques en cours de révision 2025.**"},
    "Art. 12": {"ko": "한국 공공기록물법 제9조·제19조 (국가기록원 업무·이관)",
                "fr": "Loi sud-coréenne, Art. 9/19 (Missions NAK)"},
    "Art. 13": {"ko": "한국 공공기록물법 제53조 (비밀 누설 금지)",
                "fr": "Loi sud-coréenne, Art. 53 (Interdiction de divulgation)"},
    "Art. 14": {"ko": "한국 공공기록물법 제24조 (이관 기관의 활용권)",
                "fr": "Loi sud-coréenne, Art. 24 (Droits de l'organisme versant)"},
    "Art. 15": {"ko": "한국 정보공개법 제5조 (정보공개 청구권)",
                "fr": "Loi sud-coréenne sur l'accès à l'information, Art. 5"},
    "Art. 16": {"ko": "한국 공공기록물법 제35조 4항 — '30년이 경과하면 모든 공개를 원칙'. **양국 30년 기준 일치.**",
                "fr": "Loi sud-coréenne, Art. 35.4 — délai de 30 ans identique entre les deux pays"},
    "Art. 17": {"ko": "한국 공공기록물법 시행령 제50조-제53조 (비공개 정보 보호 기간)",
                "fr": "Loi sud-coréenne, décret Art. 50-53 (Périodes de protection des données sensibles)"},
    "Art. 18": {"ko": "한국 공공기록물법 제37조 (학술 목적 사전 열람)",
                "fr": "Loi sud-coréenne, Art. 37 (Consultation anticipée pour recherche)"},
    "Art. 19": {"ko": "한국 정보공개법 제17조 (사본 발급 수수료)",
                "fr": "Loi sud-coréenne sur l'accès, Art. 17 (Frais de reproduction)"},
    "Art. 20": {"ko": "한국 공공기록물법 시행령 제68조 (인증 등본)",
                "fr": "Loi sud-coréenne, décret Art. 68 (Copies certifiées)"},
    "Art. 21": {"ko": "한국 정보공개법 시행령 (열람 절차)",
                "fr": "Décret d'application sur l'accès à l'information"},
    "Art. 22": {"ko": "한국 군기록물 보존·관리 규정 (국방부 훈령)",
                "fr": "Règlement coréen sur les archives militaires"},
    "Art. 23": {"ko": "한국 공공기록물법 제43조 (민간기록물 수집)",
                "fr": "Loi sud-coréenne, Art. 43 (Collecte d'archives privées)"},
    "Art. 24": {"ko": "한국 공공기록물법 제43조 (민간기록물 수집·기증)",
                "fr": "Loi sud-coréenne, Art. 43 (Acquisition d'archives privées)"},
    "Art. 25": {"ko": "한국 공공기록물법 제43조 + 문화재보호법 (지정 기록물)",
                "fr": "Loi sud-coréenne, Art. 43 + Loi sur la protection du patrimoine"},
    "Art. 26": {"ko": "한국 국가기록원(NAK)은 행정안전부 소속기관 — 모로코보다 통합도 높으나 자율성 낮음",
                "fr": "L'Archives nationales coréennes (NAK) est rattachée au Ministère de l'Intérieur — plus intégrée mais moins autonome"},
    "Art. 27": {"ko": "한국 공공기록물법 제9조 (국가기록원의 업무)",
                "fr": "Loi sud-coréenne, Art. 9 (Missions des Archives nationales)"},
    "Art. 28": {"ko": "한국 국가기록원장은 차관급 별정직 — 이사회 구조 없음 (행정안전부 직속)",
                "fr": "Le directeur des Archives nationales coréennes n'a pas de conseil — rattaché direct au ministère"},
    "Art. 35": {"ko": "한국 공공기록물법 제50조 (기록물 무단 파기·은닉 7년 이하 징역)",
                "fr": "Loi sud-coréenne, Art. 50 (Destruction non autorisée — jusqu'à 7 ans)"},
    "Art. 37": {"ko": "한국 공공기록물법 제51조 (기록물 무단 반출·은닉 5년 이하)",
                "fr": "Loi sud-coréenne, Art. 51 (Exportation/dissimulation — jusqu'à 5 ans)"},
    "Art. 40": {"ko": "한국 공공기록물법 부칙 (제정 시 기존 기관 기록물 이관 규정)",
                "fr": "Dispositions transitoires de la loi sud-coréenne"},
    "Art. 41": {"ko": "한국 공공기록물법 부칙 (계약·권리 의무 승계)",
                "fr": "Dispositions transitoires (succession de droits)"},
}

# Final JS array
articles_for_js = []
for art in LAW_69_99_FULL_VERBATIM:
    num = art["num"]
    korea = KOREA_EQ_MAPPING.get(num, {})
    articles_for_js.append({
        "num": num,
        "title_fr": art["title_fr"],
        "title_ko": art["title_ko"],
        "fr": art["fr"],
        "ko": KO_TRANSLATIONS.get(num, ""),
        "en": EN_TRANSLATIONS.get(num, ""),
        "korea_eq": korea.get("ko", ""),
        "korea_eq_fr": korea.get("fr", ""),
        "category": art["category"],
        "important": art.get("important", False),
        "decret": art.get("decret"),
        "flagged": bool(art.get("decret")),  # 시행령 연계 조항 플래그
        "note_ko": art.get("note_ko", ""),
    })

# Output
output = "const ARTICLES = " + json.dumps(articles_for_js, ensure_ascii=False, indent=2) + ";"
print(output)
