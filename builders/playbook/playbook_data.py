"""Returning Stagiaire Playbook 데이터
귀국 연수생을 위한 30·60·90일 액션 가이드

대상: 모로코 연수단 15명 (ANM, ADD, MMSP, INPT 등)
사용 시점: 한국 연수 수료 후 모로코 귀국 ~ 90일
저자: 카일 (Kyle) · @카일의_AI_기록관리
"""

PLAYBOOK = {
    "meta": {
        "title_fr": "Guide du stagiaire de retour",
        "title_ko": "귀국 연수생 활동 가이드",
        "title_en": "Returning Stagiaire Playbook",
        "subtitle_fr": "90 jours pour transformer votre apprentissage en impact",
        "subtitle_ko": "한국에서의 학습을 모로코에서의 변화로 — 90일",
        "version": "v1.0 · 2026-05",
        "author": "Kyle · @카일의_AI_기록관리",
        "audience": "Stagiaires marocains en gestion archivistique",
    },

    "intro": {
        "fr": "Vous avez passé 7 jours en Corée. Vous rentrez au Maroc avec des notes, des photos, des contacts — et la sensation diffuse que beaucoup de choses étaient intéressantes. Ce guide est conçu pour éviter le scénario le plus fréquent: que tout cela se dilue dans les urgences du quotidien dans les 30 jours qui suivent.\n\nIl propose un plan concret en trois étapes — 30, 60, 90 jours — pour que votre apprentissage ne reste pas dans votre carnet, mais entre dans les pratiques de votre équipe et de votre institution.",
        "ko": "한국에서 7일을 보냈습니다. 노트, 사진, 연락처를 가지고 모로코로 돌아갑니다 — 그리고 '많은 것이 흥미로웠다'는 막연한 감각도 함께. 본 가이드는 가장 흔한 시나리오를 막기 위해 설계됐습니다: 그 모든 것이 귀국 후 30일 안에 일상의 급한 일에 묻혀 사라지는 시나리오입니다.\n\n학습이 노트에만 머물지 않고 동료의 손과 조직의 관행에 들어가도록, 30·60·90일 3단계 구체 계획을 제시합니다.",
    },

    "principles": [
        {
            "num": "01",
            "title_fr": "Petit, concret, mesurable",
            "title_ko": "작게, 구체적으로, 측정 가능하게",
            "body_fr": "« Améliorer la gestion des archives » ne se mesure pas. « Préparer un calendrier de conservation pour notre division d'ici 60 jours » se mesure. Choisissez 1-2 actions concrètes par étape — pas 10.",
            "body_ko": "'기록관리를 개선하겠다'는 측정 불가능합니다. '60일 안에 우리 과의 보존 일정표를 만들겠다'는 측정 가능합니다. 각 단계마다 1-2가지 구체적 행동만 선택하세요 — 10가지가 아닙니다.",
        },
        {
            "num": "02",
            "title_fr": "Partager pour ancrer",
            "title_ko": "공유함으로써 정착시키기",
            "body_fr": "Ce que vous gardez seul disparaît. Ce que vous présentez à 3 collègues commence à exister dans votre institution. Première règle: organisez une session de 30 minutes avec votre équipe dans les 14 jours suivant votre retour.",
            "body_ko": "혼자 간직한 것은 사라집니다. 동료 3명에게 발표한 것은 조직 안에서 존재하기 시작합니다. 첫 번째 규칙: 귀국 후 14일 안에 팀과 30분 세션을 가지세요.",
        },
        {
            "num": "03",
            "title_fr": "La Corée n'est pas un modèle, c'est une référence",
            "title_ko": "한국은 모델이 아니라 참고 사례",
            "body_fr": "Ne copiez pas le système coréen. Adaptez ce qui fonctionne au contexte marocain. La Corée a mis 19 ans à atteindre son état actuel — vous pouvez choisir d'éviter certaines de ses erreurs (silos institutionnels, lock-in technologique).",
            "body_ko": "한국 시스템을 복사하지 마세요. 모로코 맥락에 맞춰 작동하는 것만 적용하세요. 한국은 현재 상태에 도달하는 데 19년이 걸렸습니다 — 한국의 실수(부처 사일로, 기술 lock-in)를 피하는 선택을 할 수 있습니다.",
        },
        {
            "num": "04",
            "title_fr": "Restez connectés",
            "title_ko": "계속 연결되어 있기",
            "body_fr": "Le pire ennemi de la coopération internationale est le silence des 90 premiers jours. Envoyez au moins un message à Kyle dans les 14 jours, et participez aux 3 mises à jour trimestrielles prévues en 2026-2027.",
            "body_ko": "국제 협력의 가장 큰 적은 첫 90일 동안의 침묵입니다. 14일 안에 카일에게 메시지 한 통 이상 보내고, 2026-2027년 분기별 업데이트 3회에 참여하세요.",
        },
    ],

    # ============================================================
    # 30 일 액션 — Foundation
    # ============================================================
    "day_30": {
        "phase_fr": "Phase 1 · Ancrage (Jours 1-30)",
        "phase_ko": "1단계 · 정착 (1-30일)",
        "goal_fr": "Transformer 7 jours d'apprentissage en quelque chose que votre équipe peut voir, lire et utiliser.",
        "goal_ko": "7일간의 학습을 동료가 보고, 읽고, 사용할 수 있는 무언가로 전환합니다.",

        "week1": {
            "label_fr": "Semaine 1 · décompression et tri",
            "label_ko": "1주차 · 정리와 분류",
            "actions": [
                ("Day 1-3", "Repos et décompression — ne forcez rien", "휴식과 정리 — 무엇도 강요하지 않기"),
                ("Day 3", "Relisez vos notes Pocket Card section B (Mes 7 jours en Corée)", "Pocket Card B 부록(한국 체류 7일 메모) 재독"),
                ("Day 5", "Triez vos photos et contacts en 3 dossiers: Personnes / Concepts / Documents", "사진과 명함을 3개 폴더로 분류: 사람 / 개념 / 문서"),
                ("Day 7", "Envoyez un email court à Kyle: « De retour, je rangerai mes notes dans 2 semaines. »", "카일에게 짧은 이메일: '귀국 완료, 2주 안에 노트 정리하겠습니다'"),
            ],
        },

        "week2": {
            "label_fr": "Semaine 2 · synthèse personnelle",
            "label_ko": "2주차 · 개인 종합",
            "actions": [
                ("Day 8-10", "Rédigez un document de 2 pages: « Les 3 choses qui m'ont le plus marqué »", "2쪽짜리 문서 작성: '나에게 가장 인상 깊었던 3가지'"),
                ("Day 11", "Identifiez 1 changement concret que vous pouvez tester dans votre travail dans les 30 jours", "30일 안에 본인 업무에서 시도할 1가지 구체적 변화 식별"),
                ("Day 12", "Préparez 3 diapositives pour une mini-présentation à votre équipe", "팀 미니 발표용 슬라이드 3장 준비"),
                ("Day 14", "Envoyez l'invitation: « Café d'équipe — 30 minutes — ce que j'ai appris en Corée »", "팀 초대장 발송: '팀 커피 30분 — 한국에서 배운 것'"),
            ],
        },

        "week3": {
            "label_fr": "Semaine 3 · première transmission",
            "label_ko": "3주차 · 첫 전파",
            "actions": [
                ("Day 15-17", "Tenez la session équipe de 30 minutes. Notez les questions posées.", "팀 30분 세션 진행. 받은 질문 기록"),
                ("Day 18", "Identifiez les 2-3 collègues les plus intéressés — ils deviendront vos alliés", "가장 관심 보인 동료 2-3명 식별 — 동맹이 됩니다"),
                ("Day 19", "Préparez un document plus structuré (5-7 pages) pour eux", "동맹용 더 구조화된 문서(5-7쪽) 준비"),
                ("Day 21", "Partagez le document. Pas plus — laissez-leur le temps de lire.", "문서 공유. 그 이상은 하지 말고 — 읽을 시간을 주세요"),
            ],
        },

        "week4": {
            "label_fr": "Semaine 4 · choix de la première action",
            "label_ko": "4주차 · 첫 행동 선택",
            "actions": [
                ("Day 22-25", "Avec vos 2-3 alliés, choisissez 1 action de 60 jours", "동맹 2-3명과 함께 60일 액션 1가지 선택"),
                ("Day 26", "Vérifiez la faisabilité — temps, autorisation, ressources", "실행 가능성 점검 — 시간, 권한, 자원"),
                ("Day 28", "Si nécessaire, parlez à votre supérieur. Un seul argument: « Je voudrais tester cela pendant 60 jours, sans budget supplémentaire. »", "필요시 상급자와 대화. 단 하나의 메시지: '예산 없이 60일 시범 실시하고 싶습니다'"),
                ("Day 30", "Envoyez une mise à jour à Kyle (5 lignes maximum). Joignez votre document.", "카일에게 업데이트(최대 5줄). 문서 첨부"),
            ],
        },

        "checkpoint": {
            "title_fr": "✓ Indicateurs de succès à 30 jours",
            "title_ko": "✓ 30일 성공 지표",
            "items_fr": [
                "Une session équipe de 30 minutes tenue",
                "Un document de synthèse partagé (5-7 pages minimum)",
                "2-3 alliés identifiés dans l'équipe",
                "1 action de 60 jours sélectionnée et autorisée informellement",
                "1-2 emails échangés avec Kyle",
            ],
            "items_ko": [
                "팀 30분 세션 1회 진행",
                "종합 문서 공유 (최소 5-7쪽)",
                "팀 내 동맹 2-3명 식별",
                "60일 액션 1가지 선택 + 비공식 승인",
                "카일과 이메일 1-2회 교환",
            ],
        },
    },

    # ============================================================
    # 60 일 액션 — Action
    # ============================================================
    "day_60": {
        "phase_fr": "Phase 2 · Action (Jours 31-60)",
        "phase_ko": "2단계 · 실행 (31-60일)",
        "goal_fr": "Tester une action concrète, recueillir des retours, ajuster.",
        "goal_ko": "구체 행동 1가지를 시범 실행, 피드백 수집, 조정.",

        "action_examples": [
            {
                "id": "A1",
                "title_fr": "Préparer un calendrier de conservation pilote",
                "title_ko": "보존 일정표 시범 작성",
                "scope": "1 division · 1 type de documents · 30 jours",
                "based_on": "Loi 69-99 Art. 9 + expérience coréenne",
                "outcome": "Un tableau Excel/document de 1-2 pages que la division peut adopter",
            },
            {
                "id": "A2",
                "title_fr": "Tester une procédure de versement",
                "title_ko": "이관 절차 시범",
                "scope": "1 lot d'archives · ANM · documenter chaque étape",
                "based_on": "Loi 69-99 Art. 11 + Décret 2-14-267 Art. 10",
                "outcome": "Un guide procédural illustré",
            },
            {
                "id": "A3",
                "title_fr": "Établir une cartographie des archives électroniques",
                "title_ko": "전자기록 매핑",
                "scope": "1 service · inventaire des formats et systèmes existants",
                "based_on": "Loi 69-99 Art. 8 + standards coréens",
                "outcome": "Une cartographie qui sera utile pour la révision Art. 8/11",
            },
            {
                "id": "A4",
                "title_fr": "Préparer une note pour l'agenda 2025-2026 d'ANM",
                "title_ko": "ANM 2025-2026 의제용 메모",
                "scope": "1 sujet précis · 2-3 pages",
                "based_on": "Priorités Mouftakir + expérience coréenne",
                "outcome": "Une note qui pourra remonter à la Directrice",
            },
            {
                "id": "A5",
                "title_fr": "Organiser un atelier inter-administrations",
                "title_ko": "행정기관 간 워크숍",
                "scope": "ANM + 1 autre administration · 2 heures",
                "based_on": "Loi 55-19 interopérabilité + Loi 69-99 Art. 5",
                "outcome": "Procès-verbal + identification de 3 collaborations possibles",
            },
        ],

        "weekly_pattern": {
            "label_fr": "Rythme hebdomadaire conseillé",
            "label_ko": "주간 권장 리듬",
            "items_fr": [
                ("Lundi", "Revue de la semaine précédente + plan de la semaine"),
                ("Mardi-Jeudi", "Travail d'exécution sur l'action choisie"),
                ("Vendredi", "Documentation: photos, captures, notes — 15 minutes"),
                ("Tous les 15 jours", "Mise à jour aux alliés + email à Kyle (3-5 lignes)"),
            ],
            "items_ko": [
                ("월요일", "전주 회고 + 주간 계획"),
                ("화-목", "선택한 행동 실행 작업"),
                ("금요일", "문서화: 사진, 캡처, 메모 — 15분"),
                ("격주", "동맹에게 업데이트 + 카일 이메일(3-5줄)"),
            ],
        },

        "obstacles": {
            "label_fr": "Obstacles fréquents et réponses",
            "label_ko": "흔한 장애물과 대응",
            "items": [
                {
                    "obstacle_fr": "« Pas de temps »",
                    "obstacle_ko": "'시간이 없어요'",
                    "response_fr": "Réduisez la portée. 1 division au lieu de 5. 1 type de document au lieu de tous. Le but n'est pas la perfection, c'est de prouver que c'est possible.",
                    "response_ko": "범위를 줄이세요. 5개 과가 아니라 1개 과. 모든 문서가 아니라 1개 유형. 완벽이 아니라 '가능하다'는 증거가 목적입니다.",
                },
                {
                    "obstacle_fr": "« Mon supérieur n'est pas convaincu »",
                    "obstacle_ko": "'상급자가 동의하지 않아요'",
                    "response_fr": "Ne demandez pas une grande décision. Demandez 4 semaines sans budget supplémentaire pour tester. Présentez les résultats à la fin.",
                    "response_ko": "큰 결정을 요청하지 마세요. 추가 예산 없이 4주 시범을 요청하세요. 마지막에 결과를 보여주세요.",
                },
                {
                    "obstacle_fr": "« Mes collègues ne suivent pas »",
                    "obstacle_ko": "'동료들이 따라오지 않아요'",
                    "response_fr": "Choisissez les 2 personnes les plus enthousiastes. Les autres suivront ou ne suivront pas — c'est secondaire. Mieux vaut une équipe de 3 motivés que de 15 indifférents.",
                    "response_ko": "가장 적극적인 2명을 선택하세요. 나머지는 따라오거나 안 오거나 — 부차적입니다. 무관심한 15명보다 의욕 있는 3명이 낫습니다.",
                },
                {
                    "obstacle_fr": "« Les outils coréens ne s'appliquent pas »",
                    "obstacle_ko": "'한국 도구가 적용 안 돼요'",
                    "response_fr": "C'est normal. N'adoptez pas les outils. Adoptez les principes derrière les outils. La Corée a mis 19 ans à construire RMS-CAMS — vous n'avez pas besoin de RMS-CAMS, vous avez besoin du principe qu'il incarne.",
                    "response_ko": "당연합니다. 도구를 채택하지 마세요. 도구 뒤의 원칙을 채택하세요. 한국은 RMS-CAMS 구축에 19년을 썼습니다 — 여러분에게 필요한 건 RMS-CAMS가 아니라 그것이 구현한 원칙입니다.",
                },
            ],
        },

        "checkpoint": {
            "title_fr": "✓ Indicateurs de succès à 60 jours",
            "title_ko": "✓ 60일 성공 지표",
            "items_fr": [
                "1 action concrète testée et documentée",
                "Au moins 2-3 alliés actifs",
                "1 mise à jour partagée avec votre supérieur",
                "3-4 emails échangés avec Kyle (mises à jour)",
                "Si possible: une mention informelle dans une réunion de service",
            ],
            "items_ko": [
                "구체 행동 1가지 시범·문서화 완료",
                "활동 동맹 최소 2-3명",
                "상급자에게 업데이트 1회 공유",
                "카일과 이메일 3-4회 교환(업데이트)",
                "가능하다면: 부서 회의에서 비공식 언급",
            ],
        },
    },

    # ============================================================
    # 90 일 액션 — Diffusion
    # ============================================================
    "day_90": {
        "phase_fr": "Phase 3 · Diffusion (Jours 61-90)",
        "phase_ko": "3단계 · 확산 (61-90일)",
        "goal_fr": "Transformer votre apprentissage en un actif que votre institution peut conserver — même si vous changez de poste.",
        "goal_ko": "학습을 조직이 보존할 수 있는 자산으로 전환 — 본인이 자리를 옮겨도 남는 것.",

        "deliverables": [
            {
                "id": "D1",
                "title_fr": "Document final",
                "title_ko": "최종 문서",
                "scope": "10-15 pages · synthèse de l'expérience + recommandations",
                "audience": "Supérieur · ANM · collègues alliés",
                "outcome": "Un document que d'autres pourront lire dans 2 ans encore",
            },
            {
                "id": "D2",
                "title_fr": "Présentation formelle",
                "title_ko": "공식 발표",
                "scope": "30 min · 10-15 diapositives · service ou plus",
                "audience": "Service · direction · ANM",
                "outcome": "Visibilité institutionnelle + 1-2 décisions concrètes",
            },
            {
                "id": "D3",
                "title_fr": "Note d'orientation pour la révision Loi 69-99",
                "title_ko": "법 69-99 개정용 의견서",
                "scope": "3-5 pages · 1 sujet précis (par exemple Art. 8/11)",
                "audience": "Direction ANM (avec autorisation supérieur)",
                "outcome": "Contribution au processus de révision en cours",
            },
            {
                "id": "D4",
                "title_fr": "Article pour Hashtag Archives Magazine",
                "title_ko": "Hashtag Archives 기고",
                "scope": "1500-2500 mots · cas pratique + recommandations",
                "audience": "Communauté archivistique marocaine",
                "outcome": "Reconnaissance professionnelle + amplification",
            },
        ],

        "long_term": {
            "title_fr": "Ce qui dépasse les 90 jours",
            "title_ko": "90일 이후",
            "items_fr": [
                "Visite de retour: invitation de Kyle au Maroc en 2027",
                "Stage croisé: un collègue marocain envoyé en Corée en 2027",
                "Coopération institutionnelle: ANM ↔ NAK convention-cadre",
                "Publication conjointe: article académique dans une revue coréenne ou internationale",
                "Mentorat: vous devenez le référent « Corée » dans votre institution",
            ],
            "items_ko": [
                "재방문: 2027년 카일을 모로코로 초청",
                "교차 연수: 2027년 모로코 동료 1명 한국 파견",
                "기관 협력: ANM ↔ NAK 협약 체결",
                "공동 출판: 한국 또는 국제 학술지 공동 논문",
                "멘토링: 본인이 조직 내 '한국' 담당자로 자리잡기",
            ],
        },

        "checkpoint": {
            "title_fr": "✓ Indicateurs de succès à 90 jours",
            "title_ko": "✓ 90일 성공 지표",
            "items_fr": [
                "1 document final (10-15 pages) finalisé",
                "1 présentation formelle effectuée",
                "Reconnaissance institutionnelle obtenue (mention dans un rapport, une réunion, etc.)",
                "5-6 emails échangés avec Kyle + 1 visioconférence",
                "Au moins 1 décision concrète prise dans votre service grâce à votre action",
            ],
            "items_ko": [
                "최종 문서(10-15쪽) 완성",
                "공식 발표 1회 진행",
                "기관 차원 인정 확보(보고서·회의 언급 등)",
                "카일과 이메일 5-6회 + 화상회의 1회",
                "본인 행동을 통해 부서에서 구체 결정 최소 1건",
            ],
        },
    },

    # ============================================================
    # 5 Anti-Patterns
    # ============================================================
    "anti_patterns": [
        {
            "title_fr": "Anti-pattern 1 · La grande révolution",
            "title_ko": "안티 패턴 1 · 거대한 혁명",
            "description_fr": "« Je vais refondre tout le système d'archivage de mon administration. »\n→ Vous épuiserez votre énergie dans les 30 jours. Visez la division, pas l'administration.",
            "description_ko": "'우리 부처 전체 기록 시스템을 재구축하겠다.'\n→ 30일 안에 에너지가 고갈됩니다. 부처가 아니라 과를 목표로.",
        },
        {
            "title_fr": "Anti-pattern 2 · Le silence parfait",
            "title_ko": "안티 패턴 2 · 완벽한 침묵",
            "description_fr": "« J'enverrai un mail à Kyle quand mon travail sera prêt. »\n→ Vous n'enverrez jamais ce mail. Les mises à jour imparfaites de 5 lignes battent les rapports parfaits de 0 ligne.",
            "description_ko": "'작업이 완성되면 카일에게 메일 보내겠다.'\n→ 그 메일은 절대 안 보냅니다. 0줄짜리 완벽한 보고서보다 5줄짜리 불완전한 업데이트가 낫습니다.",
        },
        {
            "title_fr": "Anti-pattern 3 · La copie fidèle",
            "title_ko": "안티 패턴 3 · 정확한 복사",
            "description_fr": "« Le système coréen est parfait, copions-le. »\n→ Vous reproduirez 19 ans d'erreurs coréennes. Adaptez les principes, pas les outils.",
            "description_ko": "'한국 시스템이 완벽하니 복사하자.'\n→ 한국이 19년간 한 실수를 복제하게 됩니다. 도구가 아닌 원칙을 적용하세요.",
        },
        {
            "title_fr": "Anti-pattern 4 · Le solitaire",
            "title_ko": "안티 패턴 4 · 독행",
            "description_fr": "« Je ferai tout moi-même, c'est plus rapide. »\n→ Ce qui reste de votre apprentissage dans 2 ans dépend de combien de personnes le partagent. Faites-le avec 2-3 personnes, pas seul.",
            "description_ko": "'혼자 다 하겠다, 그게 빨라.'\n→ 2년 후 학습이 남는 정도는 그것을 공유한 사람 수에 비례합니다. 혼자가 아니라 2-3명과 함께.",
        },
        {
            "title_fr": "Anti-pattern 5 · L'attente parfaite",
            "title_ko": "안티 패턴 5 · 완벽한 기다림",
            "description_fr": "« Je commencerai quand j'aurai l'autorisation, le budget, l'équipe et le temps. »\n→ Vous ne commencerez jamais. Commencez avec ce que vous avez: une seule personne (vous), 30 minutes par semaine, 1 division.",
            "description_ko": "'권한, 예산, 팀, 시간이 갖춰지면 시작하겠다.'\n→ 절대 시작 못 합니다. 지금 있는 것으로 시작하세요: 한 사람(본인), 주 30분, 한 과.",
        },
    ],

    # ============================================================
    # 카일과 연결 유지
    # ============================================================
    "staying_connected": {
        "title_fr": "Rester connecté avec Kyle et la Corée",
        "title_ko": "카일과 한국 측과 연결 유지",
        "channels": [
            {
                "name": "Email direct",
                "frequency_fr": "Tous les 15-30 jours",
                "frequency_ko": "15-30일마다",
                "content_fr": "Mise à jour de 3-5 lignes maximum. Pas besoin d'attendre d'avoir des résultats parfaits.",
                "content_ko": "최대 3-5줄 업데이트. 완벽한 결과를 기다릴 필요 없음.",
            },
            {
                "name": "@카일의_AI_기록관리 SNS",
                "frequency_fr": "Hebdomadaire passive",
                "frequency_ko": "주간 수동적 팔로우",
                "content_fr": "Kyle publie en coréen et de plus en plus en français. Vous y trouverez des outils et des cas pratiques.",
                "content_ko": "카일이 한국어 + 점차 프랑스어로 콘텐츠 발행. 도구와 사례 확인.",
            },
            {
                "name": "Loi 69-99 Compagnon",
                "frequency_fr": "À la demande",
                "frequency_ko": "필요시",
                "content_fr": "Assistant juridique trilingue. Posez n'importe quelle question sur la loi 69-99 — réponse en français, coréen et anglais.",
                "content_ko": "3중 언어 법령 도우미. 법 69-99 관련 어떤 질문이든 — FR/KO/EN 응답.",
            },
            {
                "name": "Mise à jour trimestrielle NAK-ANM Bridge",
                "frequency_fr": "Tous les 3 mois (Q1, Q2, Q3, Q4 2026-2027)",
                "frequency_ko": "분기마다 (Q1-Q4 2026-2027)",
                "content_fr": "Kyle organisera une visioconférence collective de 60 minutes pour tous les stagiaires. Présence non obligatoire mais recommandée.",
                "content_ko": "카일이 전 연수생 대상 60분 화상회의 주최. 의무 아니나 권장.",
            },
        ],
    },

    "closing": {
        "fr": "Les 90 jours qui suivent votre retour sont le moment où votre apprentissage devient réel — ou s'efface. Aucun guide ne peut faire ce travail à votre place. Mais ce guide vous donne une structure: petite, claire, mesurable.\n\nLa Corée vous a accueilli pendant 7 jours. Le Maroc vous attend pendant 90 jours. Ce que vous ferez de ces 90 jours décidera de ce que ces 7 jours auront vraiment signifié.",
        "ko": "귀국 후 90일은 학습이 현실이 되거나 — 사라지는 시간입니다. 어떤 가이드도 본인 대신 그 일을 해줄 수 없습니다. 하지만 본 가이드는 구조를 제공합니다: 작고, 명확하며, 측정 가능한 구조를.\n\n한국은 7일 동안 환영했습니다. 모로코는 90일 동안 기다립니다. 90일 동안 무엇을 하느냐가 7일이 진정으로 의미했던 바를 결정합니다.",
    },
}


if __name__ == "__main__":
    print(f"Title: {PLAYBOOK['meta']['title_fr']}")
    print(f"Phases: 30j / 60j / 90j")
    print(f"Principles: {len(PLAYBOOK['principles'])}")
    print(f"30-day actions: {sum(len(PLAYBOOK['day_30'][w]['actions']) for w in ['week1','week2','week3','week4'])}")
    print(f"60-day action examples: {len(PLAYBOOK['day_60']['action_examples'])}")
    print(f"60-day obstacles: {len(PLAYBOOK['day_60']['obstacles']['items'])}")
    print(f"90-day deliverables: {len(PLAYBOOK['day_90']['deliverables'])}")
    print(f"Anti-patterns: {len(PLAYBOOK['anti_patterns'])}")
    print(f"Communication channels: {len(PLAYBOOK['staying_connected']['channels'])}")
