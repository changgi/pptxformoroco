"""모로코 연수단 용어집 500선 — 데이터 모듈
9개 카테고리, EN/KO/FR/비고 4컬럼. 가나다·알파벳 정렬보다 의미 군집 우선.
불어 응답자 4명(#1·#4·#5·#15) 사용 어휘 + Maghreb 행정 프랑스어 관용 표기 반영.
"""

# (en, ko, fr, note)

# ============================================================
# 카테고리 1. 기록관리 일반 · 생애주기 (60개)
# ============================================================
CAT1_LIFECYCLE = [
    # 기본 용어
    ("Records management", "기록관리", "Gestion des archives / Records management", "포괄 용어"),
    ("Archives", "기록물 / 아카이브", "Archives", "장기 보존 가치"),
    ("Archive (verb)", "아카이빙 (동사)", "Archiver", "행위로서의 보존"),
    ("Record", "기록", "Document / Archive", "단일 단위"),
    ("Document", "문서", "Document", "기록의 매체적 표현"),
    ("Information asset", "정보자산", "Actif informationnel", "Maghreb 행정 용어"),
    ("Records center", "기록관", "Centre de pré-archivage", "준현용 단계 기관"),
    ("National Archives", "국가기록원", "Archives nationales", "한국 NAK / 모로코 ANM"),
    ("Public records", "공공기록물", "Archives publiques", "공공기관 생산"),
    ("Private records", "민간기록", "Archives privées", "비공공"),
    ("Personal papers", "개인기록", "Archives personnelles / Papiers personnels", "개인 출처"),
    ("Family papers", "가문기록", "Archives familiales", "가족 출처"),
    ("Corporate records", "법인기록", "Archives d'entreprise", "기업 출처"),
    ("Manuscript", "수고본", "Manuscrit", "필사 단계"),
    ("Artifact / Object", "유물 / 박물", "Objet / Artefact", "3차원 자료"),
    # 생애주기·계층
    ("Lifecycle", "생애주기", "Cycle de vie", "생산→이관→폐기/보존"),
    ("Records continuum", "기록 연속체", "Continuum archivistique", "호주 모델"),
    ("Current records", "현용 기록", "Archives courantes", "업무 활용 단계 (#13)"),
    ("Semi-current records", "준현용 기록", "Archives intermédiaires", "#13 사용"),
    ("Historical records", "역사기록", "Archives historiques", "#11 사용"),
    ("Permanent records", "영구기록", "Archives définitives", "최종 보존"),
    ("Temporary records", "한시 기록", "Archives temporaires", "보유기간 한정"),
    ("Vital records", "중요 기록", "Documents essentiels / Documents vitaux", "비상시 보호"),
    ("Active phase", "활용기", "Phase active", "현용 단계"),
    ("Inactive phase", "비활용기", "Phase inactive", "준현용 이후"),
    # 출처·구조 원칙
    ("Provenance", "출처", "Provenance", "기록학 제1원칙"),
    ("Respect des fonds", "출처주의", "Respect des fonds", "프랑스어 원어 사용"),
    ("Original order", "원질서", "Ordre originel / Respect de l'ordre primitif", "기록학 제2원칙"),
    ("Fonds", "퐁 / 전종", "Fonds", "동일 출처 묶음"),
    ("Sub-fonds", "하위 퐁", "Sous-fonds", "퐁 내부 분기"),
    ("Series", "기록 계열", "Série", "동질적 기록 묶음"),
    ("Sub-series", "하위 계열", "Sous-série", "계열 내부 분기"),
    ("File", "기록철", "Dossier", "단위 묶음"),
    ("Item", "낱건", "Pièce / Article", "최소 단위"),
    ("Collection", "수집물", "Collection", "수집 기준 묶음"),
    # 생산·접수
    ("Records creation", "기록 생산", "Création de documents", "생산 단계"),
    ("Records capture", "기록 포착", "Capture des documents", "시스템 등록"),
    ("Registration", "등록", "Enregistrement", "수발 처리"),
    ("Filing", "편철", "Classement / Archivage matériel", "물리 정리"),
    ("Accession", "수집·등록", "Acquisition / Entrée", "기관 접수 시점"),
    ("Accession number", "수집 등록 번호", "Numéro d'entrée", "고유 식별자"),
    ("Donation", "기증", "Don", "취득 방식"),
    ("Bequest", "유증", "Legs", "사후 기증"),
    ("Deposit", "기탁", "Dépôt", "소유권 유보"),
    ("Loan", "대여", "Prêt", "전시·연구용"),
    ("Acquisition policy", "수집 정책", "Politique d'acquisition", "기관 전략"),
    # 이관·처분
    ("Transfer", "이관", "Versement", "기관→NAK"),
    ("Transfer list", "이관 목록", "Bordereau de versement", "Maghreb 표준 양식"),
    ("Disposal / Disposition", "처분", "Élimination / Versement / Sort final", "포괄 처분"),
    ("Destruction", "폐기", "Destruction / Élimination", "물리적 소거"),
    ("Disposal authority", "처분 권한", "Autorité de tri / Tableau de tri", "법적 근거"),
    ("Retention schedule", "보존기간표", "Calendrier de conservation / Référentiel de conservation", "필수 정책 요소"),
    ("Retention period", "보존기간", "Durée de conservation / DUA (Durée d'utilité administrative)", "Maghreb DUA"),
    ("DUA", "행정 보존 기간", "Durée d'utilité administrative", "프랑스 행정 표준어"),
    ("Permanent retention", "영구보존", "Conservation définitive", "최장 단계"),
    ("Statute of limitations", "소멸시효", "Prescription", "법령 보존 기준"),
    # 평가·선별
    ("Appraisal", "평가", "Évaluation / Tri", "보존가치 판단"),
    ("Macro appraisal", "거시 평가", "Évaluation macroscopique", "기능 기반 평가"),
    ("Sampling", "표본 선별", "Échantillonnage", "통계적 선별"),
    ("Weeding", "솎아내기", "Désherbage / Élagage", "중복·불필요 제거"),
    ("Disposition decision", "처분 결정", "Décision de sort final", "최종 결정"),
]

# ============================================================
# 카테고리 2. 분류 · 평가 · 처분 (60개)
# ============================================================
CAT2_CLASSIFICATION = [
    # 분류체계
    ("Classification", "분류", "Classement", "BRM 기반"),
    ("Classification scheme", "분류체계", "Plan de classement", "조직 단위"),
    ("Function-based classification", "기능 기반 분류", "Classement fonctionnel", "한국 BRM 채택"),
    ("Subject-based classification", "주제 기반 분류", "Classement thématique", "한국 폐기 모델"),
    ("Hierarchical classification", "계층 분류", "Classement hiérarchique", "트리 구조"),
    ("BRM", "기능별 분류기준표", "Référentiel des activités (BRM)", "한국 표준"),
    ("Records series", "기록물 단위유형", "Série documentaire", "동질 묶음"),
    ("File plan", "파일 플랜", "Plan d'archivage", "디지털 파일링 구조"),
    ("Taxonomy", "택소노미", "Taxonomie", "위계 분류어휘"),
    ("Thesaurus", "시소러스", "Thésaurus", "통제어휘 도구"),
    ("Controlled vocabulary", "통제어휘", "Vocabulaire contrôlé", "용어 표준화"),
    ("Authority record", "전거 레코드", "Notice d'autorité", "ISAAR(CPF)"),
    ("Authority control", "전거통제", "Contrôle d'autorité", "고유명 정규화"),
    ("Indexing", "색인 작성", "Indexation", "검색 가능화"),
    ("Subject indexing", "주제 색인", "Indexation matière", "주제어 부여"),
    ("Keywords", "키워드 / 표제어", "Mots-clés / Mots-matière", "검색용"),
    ("Cross-reference", "상호참조", "Renvoi", "관련 항목 연결"),
    # 평가
    ("Appraisal criteria", "평가 기준", "Critères d'évaluation", "보존 결정 근거"),
    ("Evidential value", "증거 가치", "Valeur probante", "법적 효력"),
    ("Informational value", "정보 가치", "Valeur informative / Valeur historique", "연구 활용"),
    ("Administrative value", "행정 가치", "Valeur administrative", "업무 활용"),
    ("Legal value", "법적 가치", "Valeur juridique", "권리 입증"),
    ("Fiscal value", "재정 가치", "Valeur fiscale", "회계 입증"),
    ("Intrinsic value", "본질 가치", "Valeur intrinsèque", "원본 그 자체의 가치"),
    ("Continuing value", "지속 가치", "Valeur continue", "장기 효용"),
    ("Sentencing", "보존 판정", "Sort final / Décision de conservation", "보존/폐기 판단"),
    ("Reappraisal", "재평가", "Réévaluation", "주기적 재검토"),
    ("Macro-appraisal model", "거시평가 모델", "Modèle d'évaluation macroscopique", "캐나다 모델"),
    ("Taxonomic appraisal", "분류기반 평가", "Évaluation par classification", "분류와 연동"),
    # 메타데이터·기술
    ("Metadata", "메타데이터", "Métadonnées", "기록 기술 정보"),
    ("Descriptive metadata", "기술 메타데이터", "Métadonnées descriptives", "내용 기술"),
    ("Administrative metadata", "관리 메타데이터", "Métadonnées administratives", "권한·접근"),
    ("Structural metadata", "구조 메타데이터", "Métadonnées structurelles", "관계·구성"),
    ("Preservation metadata", "보존 메타데이터", "Métadonnées de préservation", "PREMIS"),
    ("Technical metadata", "기술적 메타데이터", "Métadonnées techniques", "포맷·인코딩"),
    ("Rights metadata", "권리 메타데이터", "Métadonnées de droits", "저작권·열람"),
    ("Use metadata", "이용 메타데이터", "Métadonnées d'usage", "열람 이력"),
    ("Provenance metadata", "출처 메타데이터", "Métadonnées de provenance", "기원 추적"),
    ("Event metadata", "이벤트 메타데이터", "Métadonnées d'événement", "행위 기록"),
    ("Description", "기술", "Description archivistique", "ISAD(G) 기반"),
    ("Multi-level description", "다층 기술", "Description à plusieurs niveaux", "ISAD(G) 원칙"),
    ("Finding aid", "검색도구", "Instrument de recherche", "이용자용 안내"),
    ("Inventory", "목록", "Inventaire", "기록 목록"),
    ("Guide", "안내서", "Guide / Guide des fonds", "포괄 안내"),
    ("Catalogue", "카탈로그", "Catalogue", "체계 정리"),
    ("Index", "색인", "Index", "검색 보조"),
    ("Calendar", "달력식 목록", "Calendrier", "연대순 정리"),
    # 처분·폐기 절차
    ("Disposition schedule", "처분 일정", "Tableau de gestion / Calendrier d'élimination", "Maghreb 표준"),
    ("Permanent disposition", "영구 처분", "Conservation définitive", "영구보존 판정"),
    ("Temporary disposition", "한시 처분", "Conservation temporaire", "기간 후 폐기"),
    ("Selection", "선별", "Sélection", "보존 대상 선택"),
    ("Pre-archival appraisal", "준현용 평가", "Évaluation pré-archivistique", "이관 전 평가"),
    ("Bulk disposal", "일괄 폐기", "Élimination en masse", "대량 처분"),
    ("Disposal certificate", "폐기 증서", "Certificat / Procès-verbal d'élimination", "Maghreb 의무 양식"),
    ("Authorisation for destruction", "폐기 승인", "Visa d'élimination", "권한자 승인"),
    ("Records survey", "기록 조사", "Récolement / Inventaire archivistique", "현황 조사"),
    ("Records audit", "기록 감사", "Audit des archives / Audit documentaire", "준수도 점검"),
    ("Records inventory", "기록 인벤토리", "Inventaire physique", "물리 점검"),
    ("Acquisition strategy", "수집 전략", "Stratégie d'acquisition", "장기 계획"),
    ("Documentation strategy", "기록화 전략", "Stratégie de documentation", "사회적 기록화"),
    ("Records survey form", "기록조사표", "Fiche de récolement", "양식"),
]

# ============================================================
# 카테고리 3. 디지털 · 시스템 · 아키텍처 (70개)
# ============================================================
CAT3_DIGITAL = [
    # 시스템·플랫폼
    ("RMS", "기록관리시스템", "Système de gestion des archives (SGA)", "처리과 단위"),
    ("ERMS", "전자기록관리시스템", "Système électronique de gestion des archives", "디지털 RMS"),
    ("EAS / SAE", "전자기록관리시스템(영구)", "Système d'archivage électronique (SAE)", "#8·#11 핵심"),
    ("CAMS", "영구기록관리시스템", "Système central de gestion des archives", "한국 NAK CAMS"),
    ("EDMS", "전자문서관리시스템", "Système de gestion électronique des documents (GED)", "Maghreb GED"),
    ("GED", "전자문서관리(GED)", "Gestion électronique des documents", "프랑스어 표준 약어"),
    ("DAM", "디지털자산관리", "Gestion des actifs numériques", "미디어 자산"),
    ("DMS", "문서관리시스템", "Système de gestion documentaire", "포괄적"),
    ("Repository", "리포지토리", "Dépôt / Référentiel", "디지털 저장소"),
    ("Trusted digital repository", "신뢰 디지털 저장소", "Dépôt numérique de confiance", "TRAC 인증"),
    ("Dark archive", "다크 아카이브", "Archives en accès restreint", "접근 차단 백업"),
    ("Light archive", "라이트 아카이브", "Archives en accès ouvert", "공개 접근"),
    # OAIS 모델
    ("OAIS", "OAIS 참조 모델", "Modèle OAIS", "ISO 14721"),
    ("SIP", "제출 정보 패키지", "Paquet d'informations à verser (SIP)", "OAIS"),
    ("AIP", "보존 정보 패키지", "Paquet d'informations à archiver (AIP)", "OAIS"),
    ("DIP", "배포 정보 패키지", "Paquet d'informations à diffuser (DIP)", "OAIS"),
    ("Ingest", "수집 (인제스트)", "Entrée / Versement (OAIS)", "OAIS 기능"),
    ("Archival storage", "보존 저장소", "Stockage de conservation", "OAIS"),
    ("Data management", "데이터 관리", "Gestion des données", "OAIS 기능"),
    ("Preservation planning", "보존 계획", "Planification de la préservation", "OAIS"),
    ("Access (OAIS)", "이용 (OAIS)", "Accès (OAIS)", "OAIS 기능"),
    ("Administration (OAIS)", "관리 (OAIS)", "Administration (OAIS)", "OAIS 기능"),
    # 디지털화
    ("Digitization", "디지털화", "Numérisation", "200만 건 대상"),
    ("Mass digitization", "대량 디지털화", "Numérisation de masse", "산업 규모"),
    ("Scanning", "스캐닝", "Numérisation par scanner", "기술적 작업"),
    ("Resolution", "해상도", "Résolution", "DPI / PPI"),
    ("Color depth", "색 심도", "Profondeur de couleur", "비트 수"),
    ("OCR", "광학문자인식", "Reconnaissance optique de caractères (ROC)", "Maghreb ROC 약어"),
    ("ICR", "지능형 문자 인식", "Reconnaissance intelligente de caractères", "손글씨"),
    ("HTR", "필기 텍스트 인식", "Reconnaissance d'écriture manuscrite", "고문서 AI"),
    ("Image capture", "이미지 캡처", "Capture d'image", "디지털화 첫 단계"),
    ("Quality control (QC)", "품질 관리", "Contrôle qualité", "디지털화 QA"),
    ("Master file", "마스터 파일", "Fichier maître", "원본 디지털"),
    ("Access copy", "이용 사본", "Copie de consultation", "열람용"),
    ("Surrogate", "디지털 대체본", "Substitut numérique", "원본 대체"),
    ("Preservation copy", "보존용 사본", "Copie de conservation", "장기보존"),
    # 보존·포맷
    ("Digital preservation", "디지털 보존", "Préservation numérique", "OAIS 기반"),
    ("Long-term preservation", "장기보존", "Conservation à long terme", "포맷 대응"),
    ("Bit preservation", "비트 보존", "Préservation au niveau du bit", "비트열 무결"),
    ("Logical preservation", "논리 보존", "Préservation logique", "의미 유지"),
    ("Format migration", "포맷 마이그레이션", "Migration de format", "5-10년 주기"),
    ("Format obsolescence", "포맷 노후화", "Obsolescence des formats", "#8 언급"),
    ("Emulation", "에뮬레이션", "Émulation", "환경 재현"),
    ("Refreshing", "리프레싱 (매체 갱신)", "Rafraîchissement / Recopie", "매체 교체"),
    ("Bit rot", "비트 부패", "Pourriture binaire", "물리적 데이터 손실"),
    ("Born-digital records", "원본 디지털 기록", "Documents nativement numériques", "#8 언급"),
    ("Digitized records", "디지털화 기록", "Documents numérisés", "변환 후 기록"),
    ("Hybrid records", "하이브리드 기록", "Archives hybrides", "디지털+물리"),
    # 표준 포맷
    ("PDF/A", "PDF/A", "PDF/A", "장기보존 PDF"),
    ("TIFF", "TIFF", "TIFF", "비압축 이미지"),
    ("JPEG 2000", "JPEG 2000", "JPEG 2000", "압축 이미지"),
    ("PNG", "PNG", "PNG", "무손실 이미지"),
    ("BWF", "BWF", "BWF (Broadcast Wave Format)", "오디오 보존"),
    ("WAV", "WAV", "WAV", "오디오 비압축"),
    ("MXF", "MXF", "MXF (Material Exchange Format)", "비디오 보존"),
    ("FFV1", "FFV1", "FFV1", "비디오 무손실"),
    ("XML", "XML", "XML", "구조화 데이터"),
    ("JSON", "JSON", "JSON", "데이터 교환"),
    ("CSV", "CSV", "CSV", "표 데이터"),
    ("EAD", "EAD (기록물 기술 인코딩)", "EAD (Description archivistique encodée)", "ISAD(G) XML"),
    ("METS", "METS (메타데이터 인코딩)", "METS", "메타데이터 표준"),
    ("PREMIS", "PREMIS (보존 메타데이터)", "PREMIS", "디지털 보존 메타"),
    # 인프라
    ("Storage tier", "저장소 계층", "Niveau de stockage", "Hot/Warm/Cold"),
    ("Cold storage", "콜드 스토리지", "Stockage à froid", "장기·저빈도"),
    ("LTO tape", "LTO 테이프", "Bande LTO", "백업 매체"),
    ("RAID", "RAID 저장", "Stockage RAID", "이중화"),
    ("Cloud storage", "클라우드 스토리지", "Stockage en nuage", "외부 호스팅"),
    ("Hybrid cloud", "하이브리드 클라우드", "Cloud hybride", "내·외부 결합"),
    ("Redundancy", "이중화", "Redondance", "데이터 보호"),
    ("Backup", "백업", "Sauvegarde", "복구용 사본"),
    ("Disaster recovery", "재난 복구", "Reprise après sinistre / Plan de continuité", "BCP/DRP"),
    ("Interoperability", "상호운용성", "Interopérabilité", "#8 언급"),
    ("API", "API (응용프로그램 인터페이스)", "Interface de programmation (API)", "시스템 연결"),
    ("Web service", "웹 서비스", "Service web", "API 형태"),
]

# ============================================================
# 카테고리 4. 진본성 · 보안 · 전자서명 (50개)
# ============================================================
CAT4_AUTHENTICITY = [
    # 4대 원칙
    ("Authenticity", "진본성", "Authenticité", "4대 원칙"),
    ("Reliability", "신뢰성", "Fiabilité", "4대 원칙"),
    ("Integrity", "무결성", "Intégrité", "4대 원칙"),
    ("Usability", "이용가능성", "Utilisabilité / Exploitabilité", "4대 원칙"),
    ("Accuracy", "정확성", "Exactitude", "추가 원칙"),
    ("Completeness", "완전성", "Complétude", "추가 원칙"),
    ("Trustworthiness", "신뢰가능성", "Fiabilité globale", "포괄 개념"),
    # 출처·연속성
    ("Chain of custody", "관리 연속성", "Chaîne de conservation / Chaîne de garde", "이관·열람"),
    ("Custodial history", "보관 이력", "Historique de la conservation", "ISAD(G) 항목"),
    ("Archival bond", "기록간 연결", "Lien archivistique", "InterPARES 개념"),
    ("Provenance chain", "출처 사슬", "Chaîne de provenance", "유래 추적"),
    # 전자 진본성
    ("Digital signature", "전자서명", "Signature électronique", "RFC 3161"),
    ("Electronic signature", "전자서명 (광의)", "Signature électronique", "eIDAS 광의"),
    ("Qualified electronic signature", "공인 전자서명", "Signature électronique qualifiée", "EU eIDAS"),
    ("Advanced electronic signature", "고급 전자서명", "Signature électronique avancée", "EU eIDAS"),
    ("Digital seal", "전자 인장", "Cachet électronique", "기관 서명"),
    ("Timestamp", "타임스탬프", "Horodatage", "법적 효력"),
    ("Qualified timestamp", "공인 타임스탬프", "Horodatage qualifié", "eIDAS"),
    ("Hash value", "해시값", "Empreinte / Hachage", "무결성 검증"),
    ("Hash function", "해시 함수", "Fonction de hachage", "SHA-256 등"),
    ("Checksum", "체크섬", "Somme de contrôle", "무결성 비교"),
    ("Fixity check", "고정성 검증", "Contrôle de fixité", "장기보존 검증"),
    # PKI·인증
    ("PKI", "공개키기반구조", "Infrastructure à clés publiques (ICP)", "Maghreb ICP"),
    ("Certificate", "인증서", "Certificat", "신원 증명"),
    ("Certification authority (CA)", "인증기관", "Autorité de certification (AC)", "발급 기관"),
    ("Root certificate", "루트 인증서", "Certificat racine", "신뢰 사슬 정점"),
    ("Trust anchor", "신뢰 앵커", "Ancre de confiance", "검증 기준점"),
    ("Public key", "공개키", "Clé publique", "비대칭 암호"),
    ("Private key", "개인키", "Clé privée", "비대칭 암호"),
    ("Encryption", "암호화", "Chiffrement", "기밀성"),
    ("Decryption", "복호화", "Déchiffrement", "암호 해독"),
    ("Symmetric encryption", "대칭 암호화", "Chiffrement symétrique", "AES 등"),
    ("Asymmetric encryption", "비대칭 암호화", "Chiffrement asymétrique", "RSA 등"),
    # 보안 통제
    ("Access control", "접근 통제", "Contrôle d'accès", "권한 관리"),
    ("Role-based access control (RBAC)", "역할 기반 접근 통제", "Contrôle d'accès basé sur les rôles", "권한 모델"),
    ("Authentication", "인증", "Authentification", "신원 확인"),
    ("Multi-factor authentication", "다중요소 인증", "Authentification à plusieurs facteurs", "MFA"),
    ("Authorization", "권한부여", "Autorisation", "권한 결정"),
    ("Audit trail", "감사 추적", "Piste d'audit / Journal d'audit", "행위 로그"),
    ("Audit log", "감사 로그", "Journal d'événements", "이벤트 기록"),
    ("Tamper evidence", "변조 흔적", "Preuve de manipulation", "감지 가능성"),
    ("Tamper resistance", "변조 저항", "Résistance à la manipulation", "방지 설계"),
    ("Watermark", "워터마크", "Filigrane numérique", "전자 표지"),
    ("Digital watermark", "디지털 워터마크", "Filigrane numérique invisible", "은닉 표지"),
    # 위협·취약점
    ("Forgery", "위조", "Falsification / Faux", "전체 위조"),
    ("Alteration", "변조", "Altération", "부분 변경"),
    ("Tampering", "조작", "Manipulation / Altération frauduleuse", "악의적 변경"),
    ("Data breach", "정보 유출", "Violation de données / Fuite", "보안 사고"),
    ("Ransomware", "랜섬웨어", "Rançongiciel", "Maghreb ANSSI 표준어"),
    ("Confidentiality", "기밀성", "Confidentialité", "보안 3축"),
]

# ============================================================
# 카테고리 5. 열람 · 공개 · 개인정보 (40개)
# ============================================================
CAT5_ACCESS = [
    # 열람·공개
    ("Access", "열람 / 접근", "Accès", "포괄 용어"),
    ("Disclosure", "공개", "Communication / Divulgation", "공개 결정"),
    ("Communicability", "열람가능성", "Communicabilité", "프랑스 행정 표준어"),
    ("Public access", "공공 열람", "Accès public", "일반 공개"),
    ("Restricted access", "제한 열람", "Accès restreint / Communication restreinte", "조건부"),
    ("Closed access", "비공개 열람", "Accès fermé", "차단"),
    ("Embargo", "공개 유예", "Embargo / Délai de communicabilité", "Maghreb 공통"),
    ("Disclosure delay", "공개 기간 유예", "Délai de communicabilité", "프랑스 표준"),
    ("Reclassification", "재분류", "Reclassement", "30년 후"),
    ("Declassification", "비밀해제", "Déclassement / Déclassification", "기밀 해제"),
    ("Sunset clause", "일몰 조항", "Clause de caducité", "자동 공개"),
    # 비공개 사유
    ("Non-disclosure", "비공개", "Non-communicabilité", "공공기록물법 19조"),
    ("Seven grounds for non-disclosure", "비공개 7가지 사유", "Sept motifs de non-communicabilité", "한국 19조 1항"),
    ("National security", "국가안보", "Sécurité nationale", "사유 1"),
    ("Foreign relations", "외교관계", "Relations extérieures", "사유 2"),
    ("Judicial proceedings", "재판 진행", "Procédure judiciaire", "사유 3"),
    ("Criminal investigation", "범죄 수사", "Enquête criminelle", "사유 4"),
    ("Personal information protection", "개인정보 보호", "Protection des données personnelles", "사유 5"),
    ("Trade secrets", "영업비밀", "Secret commercial / Secret des affaires", "사유 6"),
    ("Internal deliberations", "내부 검토", "Délibérations internes", "사유 7"),
    # 부분공개
    ("Partial disclosure", "부분공개", "Communication partielle", "기본 옵션"),
    ("Redaction", "비실명 처리 / 마스킹", "Caviardage / Occultation", "Maghreb 표준 용어"),
    ("Excision", "삭제", "Expurgation", "부분 제거"),
    ("Sanitization", "정화 / 비식별 처리", "Anonymisation / Assainissement", "보안 처리"),
    # 개인정보
    ("Personal information", "개인정보", "Données à caractère personnel", "개보법"),
    ("Sensitive personal information", "민감정보", "Données sensibles", "특별 보호"),
    ("Personally identifiable information (PII)", "개인식별정보", "Données d'identification personnelle", "PII"),
    ("Personal data subject", "정보주체", "Personne concernée", "GDPR 용어"),
    ("Data controller", "개인정보처리자", "Responsable du traitement", "GDPR/한국 개보법"),
    ("Data processor", "수탁 처리자", "Sous-traitant", "GDPR"),
    ("Right to be forgotten", "잊혀질 권리", "Droit à l'oubli", "GDPR Art.17"),
    ("Right of access", "열람권", "Droit d'accès", "정보주체 권리"),
    ("Right of rectification", "정정요구권", "Droit de rectification", "정보주체 권리"),
    ("Anonymization", "익명 처리", "Anonymisation", "공개 전 처리"),
    ("Pseudonymization", "가명 처리", "Pseudonymisation", "GDPR Art.4(5)"),
    ("De-identification", "비식별화", "Déidentification", "포괄 용어"),
    ("Re-identification risk", "재식별 위험", "Risque de réidentification", "k-익명성"),
    # 투명성·법제
    ("Transparency", "투명성", "Transparence", "#5 언급"),
    ("Privacy", "사생활 보호", "Vie privée", "#5 언급"),
    ("Freedom of information (FOI)", "정보공개", "Accès à l'information", "정보공개법"),
    ("Records Disclosure Review Committee", "기록물공개심의회", "Commission de communication des archives", "한국 외부 감독"),
]


if __name__ == "__main__":
    total = sum(len(c) for c in [CAT1_LIFECYCLE, CAT2_CLASSIFICATION, CAT3_DIGITAL, CAT4_AUTHENTICITY, CAT5_ACCESS])
    print(f"Cat 1: {len(CAT1_LIFECYCLE)}")
    print(f"Cat 2: {len(CAT2_CLASSIFICATION)}")
    print(f"Cat 3: {len(CAT3_DIGITAL)}")
    print(f"Cat 4: {len(CAT4_AUTHENTICITY)}")
    print(f"Cat 5: {len(CAT5_ACCESS)}")
    print(f"Subtotal (1-5): {total}")
