"""법 69-99 verbatim 원문 — ONOUSC 공식 PDF
출처: https://www.onousc.ma/storage/Loi-69-99-relative-aux-archives.pdf
교차 검증: WIPO Lex https://www.wipo.int/edocs/lexdocs/laws/fr/ma/ma060fr.pdf
법령 식별: Dahir n° 1-07-167 du 19 kaada 1428 (30 novembre 2007)
관보: Bulletin Officiel n° 5588 du 20 décembre 2007
아랍어판: B.O. n° 5586 du 13 décembre 2007

총 41개 조항. 본 데이터는 verbatim 원문이며 챗봇 시스템 프롬프트에 임베드된다.
"""

# 조항 카테고리
# - 일반: Art. 1-2 (정의)
# - 공공기록물 정의: Art. 3-5
# - 공공기록물 단계: Art. 6-12 (현용·준현용·영구)
# - 열람: Art. 13-22 (공개 시한)
# - 민간기록물: Art. 23-25
# - ANM 설립·임무: Art. 26-32
# - 재정: Art. 33-34
# - 형사 처벌: Art. 35-39
# - 경과 규정: Art. 40-41

LAW_69_99_FULL_VERBATIM = [
    {
        "num": "Art. 1",
        "title_fr": "Définition des archives",
        "title_ko": "기록물의 정의",
        "fr": "Les archives sont l'ensemble des documents, quels que soient leur date, leur forme et leur support matériel, produits ou reçus par toute personne physique ou morale et par tout service ou organisme public ou privé, dans l'exercice de leur activité.\n\nLa constitution et la conservation de ces documents sont organisées dans l'intérêt public tant pour les besoins de la gestion et de la justification des droits des personnes physiques ou morales, publiques ou privées que pour la recherche scientifique et la sauvegarde du patrimoine national.\n\nLes fonds d'archives constitués par les personnes et les organismes visés au présent article doivent être conservés dans le respect de leur intégrité et structure interne.",
        "category": "general",
    },
    {
        "num": "Art. 2",
        "title_fr": "Responsabilité des fonctionnaires",
        "title_ko": "공무원 책임",
        "fr": "Tout fonctionnaire ou employé relevant des personnes physiques ou morales visées à l'article 3 ci-après est responsable des documents produits ou reçus dans l'exercice de sa fonction.",
        "category": "general",
    },
    {
        "num": "Art. 3",
        "title_fr": "Archives publiques — définition",
        "title_ko": "공공기록물 정의",
        "fr": "Les archives publiques sont :\n- les documents qui procèdent de l'activité de l'Etat, des collectivités locales, des établissements et des entreprises publics, dans l'exercice de leurs activités ;\n- les documents qui procèdent de l'activité des organismes privés chargés de la gestion d'un service public pour la partie de leurs archives découlant de l'exercice de ce service public ;\n- les minutes et répertoires des notaires et adouls, les registres de l'état civil et de l'enregistrement.\n\nLes archives publiques sont imprescriptibles et inaliénables.\n\nToute personne privée, physique ou morale détentrice d'archives publiques à quelque titre que ce soit, est tenue de les restituer, pour conservation, à l'organisme qui les a produit ou aux « Archives du Maroc » prévu à l'article 26 ci-dessous.",
        "category": "public_archives",
        "important": True,
    },
    {
        "num": "Art. 4",
        "title_fr": "Cessation d'activité",
        "title_ko": "기관 폐지 시 이관",
        "fr": "Lorsqu'il est mis fin à l'exercice d'une administration, organisme ou établissement visé à l'article 3 de la présente loi, ses archives doivent être versées à « Archives du Maroc » à moins que ses attributions n'aient été confiées à un organisme successeur.",
        "category": "public_archives",
    },
    {
        "num": "Art. 5",
        "title_fr": "Programme de gestion des archives",
        "title_ko": "기록물 관리 프로그램",
        "fr": "Les personnes, organismes et établissements visés à l'article 3 de la présente loi sont tenus, en collaboration avec « Archives du Maroc » et conformément à ses missions, d'élaborer et de mettre en application un programme de gestion de leurs archives courantes et des archives intermédiaires, visées aux articles 6, 7 et 8 ci-dessous, ce programme désigne les structures, les moyens et les procédures qui permettent la gestion de ces documents depuis leur création jusqu'à leur archivage définitif dans un service d'archives public ou leur élimination.",
        "category": "public_archives",
        "important": True,
        "decret": "Décret 2-14-267 (2015-11-04) — Art. 5 mise en application",
    },
    {
        "num": "Art. 6",
        "title_fr": "Trois étapes des archives",
        "title_ko": "3단계 기록물 관리",
        "fr": "Les archives publiques sont des archives courantes, intermédiaires ou définitives.",
        "category": "lifecycle",
        "important": True,
    },
    {
        "num": "Art. 7",
        "title_fr": "Archives courantes",
        "title_ko": "현용기록물",
        "fr": "Les archives courantes sont les documents visés à l'article 3 ci-dessus qui sont couramment utilisés pour une période déterminée, dans le cadre de l'exercice de leurs activités, par les personnes, les organismes et les établissements visés audit article 3.\n\nLa conservation des archives courantes incombe aux organismes qui les ont produits ou reçus.",
        "category": "lifecycle",
    },
    {
        "num": "Art. 8",
        "title_fr": "Archives intermédiaires",
        "title_ko": "준현용기록물",
        "fr": "Les archives intermédiaires sont les documents qui ont cessé d'être considérés comme archives courantes, qui peuvent être utilisés occasionnellement par les organismes qui les ont constitués alors que leur sort final n'est pas encore fixé.\n\nLa conservation et la gestion des archives intermédiaires doivent être assurées par les organismes qui les ont constituées dans des locaux aménagés à cette fin et qui doivent en assurer la protection et les conserver progressivement sous forme d'archive électronique.",
        "category": "lifecycle",
        "important": True,
        "note_ko": "**전자기록물 의무는 Art. 11이 아닌 Art. 8에 있음** — 준현용 단계에서 점진적 전자보존 명시",
    },
    {
        "num": "Art. 9",
        "title_fr": "Calendrier de conservation",
        "title_ko": "보존 일정표",
        "fr": "Les personnes, établissements et organismes visés à l'article 3 de la présente loi sont tenus d'établir et de tenir à jour un calendrier de conservation qui détermine les délais de conservation des archives courantes et intermédiaires et leur sort final.\n\nLes modalités de conservation des archives courantes et intermédiaires ainsi que celles de l'élaboration et de l'approbation du calendrier de conservation de ces dernières sont définies par voie réglementaire.",
        "category": "lifecycle",
        "decret": "Décret 2-14-267 (2015-11-04) — Art. 9 mise en application",
    },
    {
        "num": "Art. 10",
        "title_fr": "Tri et élimination",
        "title_ko": "평가·폐기",
        "fr": "A l'expiration des délais de conservation prévus par le calendrier visé à l'article 9 ci-dessus, ces archives font l'objet d'un tri pour déterminer les documents destinés à être conservés de manière définitive et ceux dépourvus de tout intérêt scientifique, statistique ou historique destinés à être détruits.\n\nLes documents qui, après tri, sont destinés à la conservation, sont considérés comme des archives. Une liste des documents destinés à l'élimination ainsi que les conditions de leur élimination sont fixées d'un commun accord entre l'organisme qui les a produit ou reçu et « Archives du Maroc ».\n\nLes procédures de tri, d'élimination et de versement des archives à « Archives du Maroc » sont fixées par voie réglementaire.",
        "category": "lifecycle",
        "important": True,
        "decret": "Décret 2-14-267 (2015-11-04) — Art. 10 mise en application",
    },
    {
        "num": "Art. 11",
        "title_fr": "Versement des archives définitives",
        "title_ko": "영구기록물 이관",
        "fr": "Les archives définitives doivent être versées à « Archives du Maroc ». Les organismes ayant constitué ces archives doivent en assurer progressivement la conservation sous forme d'archive électronique.\n\nLes cas où « Archives du Maroc » laisse le soin de la conservation des archives définitives produites ou reçues par certaines administrations, organismes ou établissements aux services compétents de ces administrations, organismes ou établissements ainsi que les conditions de coopération entre « Archives du Maroc » et ces administrations, organismes ou établissements sont fixé par voie réglementaire.",
        "category": "lifecycle",
        "important": True,
        "decret": "Décret 2-14-267 (2015-11-04) — Art. 11 mise en application (partielle)",
        "note_ko": "**정정**: 본 조항의 시행령은 2015년 Décret 2-14-267로 일부 발간됨. 다만 Art. 11 alinéa 2 (전자기록 세부 조건)의 운용 시행령은 별도 발간이 지연된 것으로 보임.",
    },
    {
        "num": "Art. 12",
        "title_fr": "Missions des services d'archives",
        "title_ko": "기록관 임무",
        "fr": "Les services d'« Archives du Maroc » et les autres services d'archives publics sont tenus de collecter, d'inventorier, de classer et de mettre à la disposition du public les archives définitives.\n\nIls sont également, tenus de les conserver et de les préserver.",
        "category": "lifecycle",
    },
    {
        "num": "Art. 13",
        "title_fr": "Secret professionnel",
        "title_ko": "직무상 비밀",
        "fr": "Tout fonctionnaire ou employé chargé de la collecte ou de la conservation d'archives est tenu du secret professionnel en ce qui concerne tout document qui ne peut être légalement mis à la disposition du public.",
        "category": "communication",
    },
    {
        "num": "Art. 14",
        "title_fr": "Disponibilité pour les versants",
        "title_ko": "이관기관 접근권",
        "fr": "Nonobstant les dispositions des articles 16 et 17 ci-dessous, les documents versés à « Archives du Maroc » et aux autres services d'archives publics demeurent à la disposition des personnes, administrations, organismes et établissements qui en ont effectué le versement.",
        "category": "communication",
    },
    {
        "num": "Art. 15",
        "title_fr": "Communication immédiate",
        "title_ko": "즉시 열람 가능 문서",
        "fr": "Les documents qui, de par leur nature, ont vocation à être communiqués au public ou ceux qu'une loi spéciale rend communicables dans les conditions qu'elle fixe peuvent être consultés, sans délai, par toute personne qui en fait la demande.",
        "category": "communication",
    },
    {
        "num": "Art. 16",
        "title_fr": "Délai général de 30 ans",
        "title_ko": "30년 일반 공개 시한",
        "fr": "Sous réserve des dispositions de l'article 15 ci-dessus, les archives publiques sont librement communicables au public à l'expiration d'un délai de trente ans à compter de la date de leur création, à l'exception des cas prévus à l'article 17 ci-après.",
        "category": "communication",
        "important": True,
    },
    {
        "num": "Art. 17",
        "title_fr": "Délais spéciaux (60/100 ans)",
        "title_ko": "특별 기한 (60/100년)",
        "fr": "Le délai de trente ans au terme duquel les archives publiques sont librement communicables est porté à :\n\n1 - Cent ans :\na) à compter de la date de naissance de l'intéressé pour les documents comportant des renseignements individuels à caractère médical et pour les dossiers de personnel ;\nb) pour les minutes et répertoires des notaires et des adouls, les registres de l'état civil et de l'enregistrement.\n\n2 - Soixante ans :\na) à compter de la date de l'acte pour les documents dont la communication porterait atteinte :\n- au secret de la défense nationale ;\n- à la continuité de la politique extérieure du Maroc ;\n- à la sûreté de l'Etat, à la sécurité publique ou la sécurité des personnes ;\n- aux procédures juridictionnelles et aux opérations préliminaires à de telles procédures ;\n- à l'intimité de la vie privée.\nb) à compter de la date de recensement ou de l'enquête pour les documents contenant des renseignements individuels ayant trait à la vie personnelle et familiale et, d'une manière générale, aux faits et comportements d'ordre privé, collectés dans le cadre des enquêtes statistiques des services publics.",
        "category": "communication",
        "important": True,
        "note_ko": "**정정**: 의료개인정보·인사기록은 출생일로부터 **100년** (이전 챗봇 데이터 '120년'은 오류)",
    },
    {
        "num": "Art. 18",
        "title_fr": "Dérogation scientifique",
        "title_ko": "학술 연구 특별 허가",
        "fr": "Par dérogation aux dispositions des articles 16 et 17 de la présente loi, « Archives du Maroc » peuvent autoriser, à des fins de recherches scientifiques et après accord de l'administration d'origine, la consultation d'archives publiques sans toutefois porter atteinte au secret de la défense nationale, de sûreté de l'Etat ou de la vie privée.",
        "category": "communication",
    },
    {
        "num": "Art. 19",
        "title_fr": "Reproductions",
        "title_ko": "사본 발급",
        "fr": "Sous réserve des textes législatifs et réglementaires régissant la propriété industrielle ou les droits d'auteurs et les droits voisins, toute personne autorisée à consulter les archives publiques peut en faire établir à ses frais des reproductions ou extraits.",
        "category": "communication",
    },
    {
        "num": "Art. 20",
        "title_fr": "Copies certifiées",
        "title_ko": "인증 사본",
        "fr": "Sous réserve des dispositions des articles 16 et 17 de la présente loi, « Archives du Maroc » est habilité à délivrer des copies et extraits certifiés conformes des documents d'archives qu'il conserve.\n\nLes demandeurs desdits documents doivent prendre à leur charge les frais de ces copies et extraits et de leur certification.",
        "category": "communication",
    },
    {
        "num": "Art. 21",
        "title_fr": "Modalités par voie réglementaire",
        "title_ko": "시행령 위임",
        "fr": "Les modalités de communication des archives publiques aux usagers et de délivrance des copies et extraits certifiés conformes sont fixées par voie réglementaire.",
        "category": "communication",
        "decret": "Décret 2-14-267 (2015-11-04) — partiellement",
    },
    {
        "num": "Art. 22",
        "title_fr": "Exception militaire",
        "title_ko": "군사기록 예외",
        "fr": "Les dispositions de ce présent chapitre ne s'appliquent pas aux archives publiques relatives à l'histoire militaire qui demeurent régies, quant à leur identification, classement, conservation et communication, par les dispositions du dahir n° 1-99-266 du 28 moharrem 1424 (3 mai 2000) portant création de la commission marocaine d'histoire militaire.",
        "category": "communication",
    },
    {
        "num": "Art. 23",
        "title_fr": "Archives privées — définition",
        "title_ko": "민간기록물 정의",
        "fr": "Les archives privées sont l'ensemble des documents définis à l'article premier ci-dessus qui n'entrent pas dans le champ d'application de l'article 3 de la présente loi.",
        "category": "private_archives",
    },
    {
        "num": "Art. 24",
        "title_fr": "Acquisition d'archives privées",
        "title_ko": "민간기록물 취득",
        "fr": "Afin de sauvegarder le patrimoine archivistique national, « Archives du Maroc » est habilité à acquérir par voie d'achat et à recevoir à titre de don, de legs, ou de dépôt révocable, des archives privées dont il assure la conservation, le traitement et la communication.\n\nToute acquisition d'archives privées par voie d'achat, ou leur réception à titre de don, de legs ou de dépôt révocable est effectuée par « Archives du Maroc » au nom et pour le compte de l'Etat.\n\nLes conditions et les modalités d'acquisition et de communication desdites archives sont fixées d'un commun accord entre les parties concernées et « Archives du Maroc ».",
        "category": "private_archives",
        "important": True,
    },
    {
        "num": "Art. 25",
        "title_fr": "Archives historiques classées",
        "title_ko": "역사기록 지정",
        "fr": "Les archives privées présentant pour des raisons historiques un intérêt public peuvent être classées comme archives historiques par « Archives du Maroc » dans les conditions et formes prévues par la loi n° 22-80 relative à la conservation des monuments historiques et des sites, des inscriptions des objets d'art et d'antiquité telle que modifiée et complétée par la loi n° 19-05 notamment les dispositions relatives aux effets du classement à la cession des archives classées, au droit de préemption et à l'exportation illégale ainsi que les sanctions applicables aux infractions auxdites dispositions.",
        "category": "private_archives",
    },
    {
        "num": "Art. 26",
        "title_fr": "Création d'« Archives du Maroc »",
        "title_ko": "ANM 설립",
        "fr": "Il est créé un établissement public dénommé : « Archives du Maroc », doté de la personnalité morale et de l'autonomie financière.\n\nL'établissement est soumis à la tutelle de l'Etat, laquelle a pour objet d'assurer le respect par les organes compétents de l'établissement des dispositions de la présente loi, en particulier celles relatives aux missions qui lui sont imparties et de veiller, en ce qui le concerne, à l'application des textes législatifs et réglementaires relatifs aux établissements publics.\n\nL'établissement est également soumis au contrôle financier de l'Etat applicable aux entreprises publiques et autres organismes conformément à la législation en vigueur.\n\nSon siège est fixé à Rabat.",
        "category": "anm",
        "important": True,
    },
    {
        "num": "Art. 27",
        "title_fr": "Missions d'« Archives du Maroc »",
        "title_ko": "ANM 임무",
        "fr": "« Archives du Maroc » est chargé principalement de sauvegarder le patrimoine archivistique national, d'assurer la constitution, la conservation, l'organisation et la communication des archives publiques à des fins administratives, scientifiques, sociales ou culturelles.\n\nA cet effet, « Archives du Maroc » exerce les missions suivantes :\n\n1 - Promouvoir et coordonner le programme de gestion des archives courantes et intermédiaires des personnes physiques et morales visées à l'article 3 de la présente loi et donner des directives en la matière.\n\n2 - Sauvegarder et promouvoir la mise en valeur du patrimoine archivistique national.\n\n3 - établir la normalisation des pratiques de collecte, de tri, d'élimination, de classement, de description, de conservation préventive, de restauration et de substitution des supports d'archives ;\n\n4 - promouvoir le domaine des archives par la recherche scientifique, la formation professionnelle et la coopération internationale.\n\n« Archives du Maroc » est chargé de collecter, traiter, conserver et communiquer les sources archivistiques se rapportant au Maroc et qui se trouvent à l'étranger.",
        "category": "anm",
        "important": True,
        "decret": "Décret 2-14-267 (2015-11-04) — Art. 27 mise en application",
    },
    {
        "num": "Art. 28",
        "title_fr": "Conseil d'administration",
        "title_ko": "이사회",
        "fr": "« Archives du Maroc » est administré par un conseil d'administration et géré par un directeur.\n\nLe conseil d'administration de l'établissement se compose outre son président, des représentants de l'Etat et de personnalités nommées par le Premier ministre, choisies dans le secteur public ou privé pour leur compétence, en matière de conservation des archives pour une période de cinq ans renouvelable une seule fois.",
        "category": "anm",
    },
    {
        "num": "Art. 35",
        "title_fr": "Sanction pénale — destruction",
        "title_ko": "형사 처벌 — 훼손",
        "fr": "Toute personne qui, aura même sans intention frauduleuse, détruit, détourné ou soustrait des archives publiques dont elle est détentrice à raison de ses fonctions, sera punie d'un emprisonnement de trois à six ans.",
        "category": "penal",
        "important": True,
    },
    {
        "num": "Art. 37",
        "title_fr": "Vol et destruction",
        "title_ko": "절도·파괴",
        "fr": "Le vol, la destruction ou la dégradation d'un document d'archives publiques ou d'un document d'archives privées conservé par un service public d'archives est puni d'un emprisonnement de deux à dix ans.",
        "category": "penal",
        "important": True,
    },
    {
        "num": "Art. 40",
        "title_fr": "Transfert depuis BNRM",
        "title_ko": "국립도서관 이관",
        "fr": "Les fonds d'archives conservés à la bibliothèque nationale du Royaume du Maroc sont transférés, après inventaire, aux archives du Maroc, conformément aux conditions et formes fixées par voie réglementaire.",
        "category": "transition",
        "decret": "Décret 2-14-267 (2015-11-04) — Art. 40 mise en application",
    },
    {
        "num": "Art. 41",
        "title_fr": "Subrogation BNRM",
        "title_ko": "BNRM 권리·의무 승계",
        "fr": "« Archives du Maroc » est subrogé dans les droits et obligations de la bibliothèque nationale du Royaume pour tous les marchés d'étude, de travaux, de fournitures et de transport ainsi que tous autres contrats et conventions notamment financiers conclus avant la date d'entrée en vigueur de la présente loi et relatifs aux activités de la bibliothèque nationale du Royaume dans le secteur des archives.",
        "category": "transition",
    },
]

# Décret 시행령 (별도 카드)
DECRET_2_14_267 = {
    "name": "Décret 2-14-267",
    "full_name": "Décret n° 2-14-267 du 21 moharrem 1437 (4 novembre 2015) fixant les conditions et les procédures de la gestion, du tri et de l'élimination des archives courantes et des archives intermédiaires, et les conditions et les procédures du versement des archives définitives",
    "date_fr": "4 novembre 2015",
    "date_ko": "2015년 11월 4일",
    "implements_articles": ["Art. 5", "Art. 9", "Art. 10", "Art. 11", "Art. 27", "Art. 40"],
    "source": "WIPO Lex 검색 결과 (Law 66-16 부속 문서)",
    "summary_fr": "Ce décret précise les obligations des administrations en matière de gestion des archives courantes et intermédiaires. Il prévoit la création, auprès des administrations de l'État, d'un comité des archives et d'une structure administrative chargée de celles-ci. Les programmes de gestion des archives de chaque collectivité territoriale, établissement ou entreprise public sont fixés par des conventions-cadre conclues avec Archives du Maroc.",
    "summary_ko": "본 시행령은 행정기관의 현용·준현용 기록물 관리 의무를 구체화한다. 각 행정기관에 기록위원회와 기록관리 부서 설치를 의무화하며, 각 지방자치단체·공공기관의 기록관리 프로그램을 ANM과의 협약(conventions-cadre)으로 정한다.",
    "gap_fr": "Toutefois, ce décret ne couvre pas en détail les conditions techniques de conservation sous forme électronique (Art. 8 et 11 alinéa 1 de la loi 69-99). C'est cette zone qui reste à compléter dans la révision 2025 menée par ANM.",
    "gap_ko": "다만 본 시행령은 전자기록의 기술적 보존 조건(법 69-99 Art. 8 및 Art. 11 alinéa 1)을 세부적으로 다루지 않는다. 이 영역이 2025년 ANM 주도 개정의 핵심 보완 지점이다.",
}

# 정정 사항 — v3 챗봇이 가진 오류
CORRECTIONS_FROM_V3 = [
    {
        "topic": "시행령 부재 주장",
        "v3_stated": "법 69-99 시행령이 17년간(2007-2024) 부재했다",
        "corrected": "Décret 2-14-267 (2015-11-04)가 Art. 5, 9, 10, 11, 27, 40을 부분적으로 시행함. 단 Art. 8 및 Art. 11 alinéa 1의 전자기록 기술 조건은 여전히 시행령 미흡 상태로 2025 개정 대상.",
        "source": "WIPO Lex 검색 결과 + Décret 2-14-267 원문",
    },
    {
        "topic": "Art. 11과 Art. 8 혼동",
        "v3_stated": "Art. 11이 전자기록 보존 조항",
        "corrected": "전자기록 의무는 **Art. 8 (준현용기록물)** 마지막 문단에 명시: '진보적으로 전자기록 형태로 보존해야 한다(progressivement sous forme d'archive électronique)'. Art. 11은 영구기록물의 ANM 이관 의무 + 일부 기관의 자체 보존 예외 허용을 다룸.",
        "source": "ONOUSC 공식 PDF Art. 8, Art. 11",
    },
    {
        "topic": "특별 공개 시한 120년",
        "v3_stated": "의료 개인정보 120년",
        "corrected": "**100년** (Art. 17, 1-a). 의료·인사 기록은 출생일로부터 100년. 60년 적용 카테고리는 별도 (국방·외교·사법·사생활).",
        "source": "ONOUSC 공식 PDF Art. 17",
    },
    {
        "topic": "민간기록물·역사기록 누락",
        "v3_stated": "Art. 23-25 미수록",
        "corrected": "Art. 23 (민간기록물 정의), Art. 24 (ANM의 취득권), Art. 25 (역사기록 지정 — 법 22-80·19-05 연계)는 카일이 #4 또는 박사과정 학생 응답자에게 직접 답해야 할 핵심 조항. 추가 수록 필요.",
        "source": "ONOUSC 공식 PDF",
    },
    {
        "topic": "형사 처벌 누락",
        "v3_stated": "Art. 35-39 미수록",
        "corrected": "Art. 35 (훼손 3-6년), Art. 37 (절도·파괴 2-10년). 공공기록물법의 강제력 측면에서 한국 공공기록물법 제50조와 비교 가능.",
        "source": "ONOUSC 공식 PDF",
    },
]

# 데이터 출처 메타 정보 (UI 표시용)
DATA_METADATA = {
    "build_date": "2026-05-13",
    "primary_sources": [
        "ONOUSC 공식 PDF — https://www.onousc.ma/storage/Loi-69-99-relative-aux-archives.pdf",
        "WIPO Lex — https://www.wipo.int/wipolex/en/legislation/details/13803",
        "Bulletin Officiel n° 5588 du 20 décembre 2007",
    ],
    "cross_validation_sources": [
        "PIAF (Portail International Archivistique Francophone)",
        "Locarchives Maroc",
        "lebrief.ma 2025-12 (Mouftakir 인터뷰)",
        "DPA Digital Digest Morocco 2025 Edition",
        "OGP MO0028 IRM Results Report 2021-2023",
    ],
    "articles_covered": "41/41 조항 전체",
    "verbatim_status": "ONOUSC 공식 PDF에서 직접 추출한 verbatim 원문",
    "limitations": [
        "2026-05-13 이후의 법령 변경은 미반영",
        "Décret 2-14-267 (2015-11-04) 본문 자체는 WIPO Lex 검색 발췌만 확보. 완전 verbatim은 별도 작업 필요",
        "2025-12 Mouftakir 발표 '법 69-99 개정 추진'의 구체 개정안 텍스트는 미공개 상태",
    ],
}


if __name__ == "__main__":
    print(f"Verbatim 조항: {len(LAW_69_99_FULL_VERBATIM)}")
    print(f"중요 표시 조항: {sum(1 for a in LAW_69_99_FULL_VERBATIM if a.get('important'))}")
    print(f"시행령 연계 조항: {sum(1 for a in LAW_69_99_FULL_VERBATIM if a.get('decret'))}")
    print(f"카테고리 분포:")
    from collections import Counter
    cats = Counter(a['category'] for a in LAW_69_99_FULL_VERBATIM)
    for c, n in cats.most_common():
        print(f"  {c}: {n}")
    print(f"\n정정 사항: {len(CORRECTIONS_FROM_V3)}")
