// Regulation catalog. Each entry becomes its own article page (#/law/<id>).
// status: "inforce" | "phased" | "pending" | "policy" | "notenacted"
// region: "europe" | "asia" | "americas" | "intl"
window.TRACKER_REGULATIONS = [
  /* ───────────────────────── EUROPE ───────────────────────── */
  {
    id: "eu-ai-act",
    flag: "🇪🇺",
    region: "europe",
    jurisdiction: { ko: "유럽연합", en: "European Union" },
    status: "phased",
    type: { ko: "규정 (직접 적용)", en: "Regulation (directly applicable)" },
    name: { ko: "EU 인공지능법 (AI Act)", en: "EU Artificial Intelligence Act" },
    official: "Regulation (EU) 2024/1689",
    authority: { ko: "EU 집행위원회 AI 사무국, 회원국 시장감시기관", en: "European Commission AI Office; national market surveillance authorities" },
    enacted: "2024-06-13",
    inForce: "2024-08-01",
    nextDate: { date: "2027-12-02", label: { ko: "부속서 III 고위험 AI 의무 적용", en: "Annex III high-risk obligations apply" } },
    summary: {
      ko: "세계 최초의 포괄적 AI 규정으로, AI 시스템을 위험 수준에 따라 금지·고위험·투명성·최소위험으로 나누어 차등 규율합니다. 2026년 7월 '디지털 옴니버스' 개정으로 고위험 AI 의무 적용 시점이 2027~2028년으로 연기되었습니다.",
      en: "The world's first comprehensive AI regulation. It sorts AI systems into prohibited, high-risk, transparency-risk and minimal-risk tiers with obligations scaled to each. The July 2026 Digital Omnibus amendment pushed high-risk obligations back to 2027–2028."
    },
    scope: {
      ko: "EU 시장에 AI 시스템이나 범용 AI 모델을 출시·공급하거나, EU 내에서 그 결과물이 사용되는 모든 사업자(제공자, 배포자, 수입자, 유통자). EU 밖 기업도 적용됩니다.",
      en: "Any provider, deployer, importer or distributor placing AI systems or general-purpose AI models on the EU market, or whose system output is used in the EU — including companies based outside the EU."
    },
    obligations: {
      ko: [
        "사회적 점수화, 잠재의식 조작, 직장·학교 내 감정 인식 등 '용납할 수 없는 위험' AI 사용 금지",
        "모든 사업자에 직원 AI 리터러시 확보 의무",
        "범용 AI(GPAI) 모델 제공자: 기술 문서, 저작권 정책, 학습 데이터 요약 공개. 시스템적 위험 모델은 평가·사고 보고·사이버보안 추가 의무",
        "고위험 AI: 위험관리 체계, 데이터 품질, 기록 보관, 인간 감독, 정확성·견고성, 적합성 평가 및 EU 데이터베이스 등록",
        "투명성(제50조): 챗봇 사용 고지, 딥페이크·AI 생성 콘텐츠 표시, 기계판독 가능한 워터마크"
      ],
      en: [
        "Bans 'unacceptable-risk' uses such as social scoring, subliminal manipulation and emotion recognition at work or school",
        "All operators must ensure adequate AI literacy among staff",
        "General-purpose AI providers: technical documentation, copyright policy and a public training-data summary; systemic-risk models face extra evaluation, incident-reporting and cybersecurity duties",
        "High-risk AI: risk management, data governance, logging, human oversight, accuracy and robustness, conformity assessment and EU database registration",
        "Transparency (Article 50): disclose chatbots, label deepfakes and AI-generated content, apply machine-readable marking"
      ]
    },
    penalties: {
      ko: "금지 관행 위반 시 최대 3,500만 유로 또는 전 세계 연매출 7% 중 큰 금액. 기타 의무 위반은 최대 1,500만 유로 또는 3%, 부정확한 정보 제공은 최대 750만 유로 또는 1%.",
      en: "Up to €35 million or 7% of worldwide annual turnover (whichever is higher) for prohibited practices; up to €15 million or 3% for most other breaches; up to €7.5 million or 1% for supplying incorrect information."
    },
    timeline: [
      { date: "2024-08-01", ko: "규정 발효", en: "Regulation enters into force" },
      { date: "2025-02-02", ko: "금지 관행 및 AI 리터러시 의무 적용", en: "Prohibitions and AI literacy duty apply" },
      { date: "2025-08-02", ko: "범용 AI 모델 의무 적용", en: "General-purpose AI model obligations apply" },
      { date: "2026-07-20", ko: "제50조 투명성 의무 최종 지침 발표", en: "Final guidelines on Article 50 transparency duties" },
      { date: "2026-07-27", ko: "디지털 옴니버스(AI) 개정 발효", en: "Digital Omnibus on AI amendment enters into force" },
      { date: "2026-08-02", ko: "제50조 투명성 의무 및 집행 권한 본격 가동", en: "Article 50 transparency duties and enforcement powers start" },
      { date: "2026-10-14", ko: "첫 조화표준 EN 18286 관보 게재, AI 사무국의 첫 공식 정보 요청 발표", en: "First harmonised standard (EN 18286) published; AI Office announces its first formal information requests" },
      { date: "2026-11-16", ko: "기본권 영향평가 양식 초안 공개 (의견 2027년 1월 15일까지)", en: "Draft fundamental rights impact assessment template published (comments until 15 January 2027)" },
      { date: "2026-12-02", ko: "누디파이 앱 등 비동의 성적 딥페이크·아동 성착취물 생성 AI 금지 적용, 기존 출시 시스템의 기계판독 워터마크 유예 종료", en: "Ban on AI that generates non-consensual intimate deepfakes (e.g. nudification apps) or child sexual abuse material applies; marking grace period ends for systems already on the market" },
      { date: "2027-12-02", ko: "부속서 III 단독형 고위험 AI 의무 적용", en: "Stand-alone (Annex III) high-risk obligations apply" },
      { date: "2028-08-02", ko: "제품 내장형 고위험 AI 의무 적용", en: "High-risk obligations for AI embedded in regulated products apply" }
    ],
    latest: {
      ko: "옴니버스로 추가된 '누디파이' 앱 금지가 2026년 12월 2일부터 적용됐습니다. 집행위원회는 새 금지 조항 지침 초안에 대해 2027년 1월 8일까지 의견을 받습니다. 고위험 의무는 연기됐지만, 연기된 것은 시한이지 요건 자체가 아닙니다.",
      en: "The Omnibus ban on 'nudification' apps has applied since 2 December 2026, and the Commission is taking comments on draft guidelines for the new bans until 8 January 2027. High-risk duties were postponed — the deadlines moved, not the requirements."
    },
    sources: [
      { name: "European Commission — Article 50 guidelines", url: "https://digital-strategy.ec.europa.eu/en/policies/guidelines-transparency-ai-generated-content" },
      { name: "CEN-CENELEC — EN 18286 (Oct 2026)", url: "https://www.cencenelec.eu/news-events/news/2026/en-in-the-spotlight/2026-10-15-en-18286-2026-published-in-ojeu/" },
      { name: "Reed Smith — first AI Office information requests", url: "https://www.reedsmith.com/our-insights/blogs/technology-law-dispatch/102o6as/eu-ai-act-the-ai-office-sends-its-first-requests-for-information-to-leading-ai/" },
      { name: "EUR-Lex — Regulation (EU) 2024/1689", url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj" },
      { name: "Council of the EU — Omnibus final approval", url: "https://eeas.europa.eu/delegations/chile/artificial-intelligence-council-gives-final-green-light-simplify-and-streamline-rules_en" },
      { name: "European Commission — nudification ban applies (Dec 2026)", url: "https://digital-strategy.ec.europa.eu/en/news/eu-ban-ai-nudification-apps-starts-apply" },
      { name: "Orrick — 8 Omnibus changes", url: "https://www.orrick.com/ja-JP/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes" }
    ]
  },
  {
    id: "italy-ai-law",
    flag: "🇮🇹",
    region: "europe",
    jurisdiction: { ko: "이탈리아", en: "Italy" },
    status: "inforce",
    type: { ko: "국내법", en: "National law" },
    name: { ko: "이탈리아 AI법 (법률 제132/2025호)", en: "Italian AI Law (Law No. 132/2025)" },
    official: "Legge 23 settembre 2025, n. 132",
    authority: { ko: "디지털이탈리아청(AgID), 국가사이버보안청(ACN)", en: "Agency for Digital Italy (AgID); National Cybersecurity Agency (ACN)" },
    enacted: "2025-09-23",
    inForce: "2025-10-10",
    summary: {
      ko: "EU 회원국 중 처음으로 제정된 국가 차원의 AI 기본법입니다. EU AI법을 대체하지 않고 보완하며, 감독기관 지정과 의료·노동·사법·저작권 등 분야별 규칙을 정합니다.",
      en: "The first national AI framework law in an EU member state. It complements rather than replaces the EU AI Act, naming the national supervisors and adding sector rules for healthcare, work, justice and copyright."
    },
    scope: {
      ko: "이탈리아 내 AI 시스템 개발·사용 전반. 정의는 EU AI법을 따르며 EU법을 넘어서는 별도 준수 의무는 원칙적으로 부과하지 않습니다.",
      en: "AI development and use in Italy. It reuses EU AI Act definitions and is not meant to add compliance duties beyond the EU regime."
    },
    obligations: {
      ko: [
        "AgID와 ACN을 AI 감독기관으로 지정하고 EU AI법상 감독·제재 권한 부여",
        "의료: AI는 진단·치료를 보조할 뿐 최종 결정은 의료인이 하며 환자에게 고지",
        "노동: 직장 내 AI는 안전·투명성·인간 존엄 원칙 준수, 국가 관측기구 설치",
        "저작권: 인간의 지적 노력이 담긴 경우에만 AI 활용 저작물 보호",
        "만 14세 미만의 AI 이용 시 보호자 동의 필요, 유해 딥페이크 유포에 대한 형사처벌 신설"
      ],
      en: [
        "Designates AgID and ACN as AI authorities with the EU AI Act's supervisory and sanctioning powers",
        "Healthcare: AI may support diagnosis and treatment, but clinicians keep the final decision and patients must be told",
        "Work: workplace AI must respect safety, transparency and dignity; a national observatory monitors impact",
        "Copyright: AI-assisted works are protected only when they reflect human intellectual effort",
        "Parental consent required for children under 14 to use AI; new criminal offence for harmful deepfake dissemination"
      ]
    },
    penalties: {
      ko: "입법명령 제179/2026호에 따라 금지 관행은 최대 3,500만 유로 또는 전 세계 매출 7%, 사업자 의무 위반은 1,500만 유로 또는 3%, 부정확한 정보 제공은 750만 유로 또는 1%의 과징금이 부과됩니다. 불법 딥페이크 유포 등은 형사처벌 대상입니다.",
      en: "Under Legislative Decree 179/2026, fines reach €35 million or 7% of worldwide turnover for prohibited practices, €15 million or 3% for breaches of operator duties, and €7.5 million or 1% for inaccurate information. Unlawful deepfake dissemination is a criminal offence."
    },
    timeline: [
      { date: "2025-09-17", ko: "의회 최종 통과", en: "Final parliamentary approval" },
      { date: "2025-09-23", ko: "법률 제정", en: "Law adopted" },
      { date: "2025-10-10", ko: "시행", en: "Enters into force" },
      { date: "2026-09-30", ko: "입법명령 제160/2026호 시행 (경찰의 AI 이용, 민·형사 책임)", en: "Legislative Decree 160/2026 in force (police use of AI, civil and criminal liability)" },
      { date: "2026-10-23", ko: "입법명령 제179/2026호 시행 (감독기관 권한, 과징금, 교육)", en: "Legislative Decree 179/2026 in force (supervisors' powers, fines, training)" }
    ],
    latest: {
      ko: "정부가 위임받은 두 건의 입법명령이 2026년 가을 시행되어, 감독기관 권한과 과징금, 경찰의 AI 이용, 민·형사 책임이 구체화됐습니다.",
      en: "Two implementing decrees took effect in autumn 2026, settling supervisors' powers and fines, police use of AI, and civil and criminal liability."
    },
    sources: [
      { name: "Sistema Penale — Decrees 160/2026 and 179/2026", url: "https://www.sistemapenale.it/it/notizie/intelligenza-artificiale-pubblicati-in-gazzetta-ufficiale-i-decreti-attuativi-dlgs-160-2026-179-2026" },
      { name: "OECD.AI — Italy AI Law 132/2025", url: "https://oecd.ai/en/dashboards/policy-initiatives/italy-ai-law-1322025" },
      { name: "Linklaters — Italy AI Law", url: "https://www.linklaters.com/en/insights/blogs/digilinks/2025/september/italy--a-pioneering-national-framework-to-complement-the-eu-ai-act" }
    ]
  },
  {
    id: "uk-approach",
    flag: "🇬🇧",
    region: "europe",
    jurisdiction: { ko: "영국", en: "United Kingdom" },
    status: "notenacted",
    type: { ko: "포괄적 AI법 없음 (분야별 규제)", en: "No comprehensive AI law (sector-led)" },
    name: { ko: "영국 AI 규제 접근법", en: "UK approach to AI regulation" },
    authority: { ko: "과학혁신기술부(DSIT), AI 보안연구소(AISI), 분야별 규제기관", en: "DSIT; AI Security Institute; sector regulators" },
    summary: {
      ko: "영국은 아직 AI 전용 법률이 없으며, 기존 분야별 규제기관이 원칙 기반으로 AI를 감독합니다. 정부는 별도 AI법 대신 표적형 조치를 검토 중이며, 의회에서는 프런티어 AI 안전 입법 요구가 커지고 있습니다.",
      en: "The UK still has no AI-specific statute. Existing sector regulators apply principles-based oversight. The government prefers targeted measures over a standalone AI Act, while pressure in Parliament for frontier-AI safety legislation is growing."
    },
    scope: {
      ko: "분야별 규제(금융, 의료, 개인정보, 경쟁 등)가 각자 소관 영역의 AI에 적용됩니다.",
      en: "Each sector regulator (finance, health, data protection, competition, etc.) applies its existing rules to AI in its own domain."
    },
    obligations: {
      ko: [
        "안전, 투명성, 공정성, 책임성, 이의제기 가능성의 5대 원칙에 따른 규제기관별 가이드",
        "AI 보안연구소의 프런티어 모델 자율 평가",
        "2026년 5월 국왕연설: 독립 AI법 대신 샌드박스 권한을 담은 '성장을 위한 규제법안' 발표",
        "2026년 10월: 사이버보안·회복력 법안에 AI 기업 규제 권한 조항 추가 제안"
      ],
      en: [
        "Regulator guidance built on five principles: safety, transparency, fairness, accountability and contestability",
        "Voluntary frontier-model testing by the AI Security Institute",
        "May 2026 King's Speech: a Regulating for Growth Bill with sandbox powers instead of a standalone AI Act",
        "October 2026: a clause proposed in the Cyber Security and Resilience Bill giving ministers powers over AI firms"
      ]
    },
    penalties: {
      ko: "AI 전용 제재는 없으며, 기존 법률(개인정보보호법, 소비자보호법 등)의 제재가 적용됩니다.",
      en: "No AI-specific penalties; existing law (data protection, consumer protection, etc.) applies."
    },
    timeline: [
      { date: "2026-05", ko: "국왕연설: 독립 AI법 미포함", en: "King's Speech: no standalone AI Bill" },
      { date: "2026-10", ko: "사이버보안 법안에 AI 권한 조항 제안", en: "AI powers clause tabled in Cyber Security and Resilience Bill" },
      { date: "2026-11-18", ko: "의회 위원회, 'AI 안전·보안법' 제정 권고", en: "Parliamentary committee recommends an AI Safety and Security Bill" },
      { date: "2026-12-06", ko: "레이놀즈 산업부 장관, 독립 AI법 제정 요구 거부", en: "Business Secretary Jonathan Reynolds rejects calls for a standalone AI law" },
      { date: "2026-12-08", ko: "AI 챗봇에 온라인안전법 불법 콘텐츠 의무를 적용하는 방안 의견 수렴 시작 (2027년 1월 26일까지)", en: "Consultation opens on applying Online Safety Act illegal-content duties to AI chatbots (until 26 January 2027)" },
      { date: "2026-12-09", ko: "ICO, 자동화 의사결정 최종 지침 발표", en: "ICO issues final guidance on automated decision-making" },
      { date: "2026-12-15", ko: "총리, 공공서비스 AI 결정에 대한 고지·설명 원칙 예고 (입법 아님)", en: "Prime Minister announces notice and explanation principles for AI in public services (policy, not law)" },
      { date: "2026-12-17", ko: "'Hope for Britain' 계획 발표: 경찰 AI 도구 공개 등록부, 얼굴인식 법적 근거 정비", en: "'Hope for Britain' plan: public register of police AI tools, clearer legal framework for facial recognition" }
    ],
    latest: {
      ko: "의회 위원회가 프런티어 모델 규제 법안을 권고했지만, 정부는 2026년 12월 새 AI법이 프런티어 모델 접근을 막을 수 있다며 선을 그었습니다. 12월 15일 총리는 공공서비스의 중요한 결정에 AI가 쓰이면 알리고 설명해야 한다는 원칙을 예고했지만, 입법 계획은 언급하지 않았습니다. 17일 발표한 10개년 계획에는 경찰 AI 도구 공개 등록부와 곧 나올 AI 전략이 담겼습니다.",
      en: "A parliamentary committee recommended a frontier-AI bill, but in December 2026 the government pushed back, saying a new AI law could cost the UK access to frontier models. On 15 December the Prime Minister said people should be told, and given an explanation, when AI plays a material part in important public-service decisions, but mentioned no legislation. The ten-year plan published on 17 December adds a public register of police AI tools and promises an AI Strategy shortly."
    },
    sources: [
      { name: "GOV.UK — Hope for Britain (17 Dec 2026)", url: "https://www.gov.uk/government/news/prime-minister-launches-hope-for-britain-a-ten-year-plan-to-put-people-and-places-back-in-control" },
      { name: "GOV.UK — Plan for Britain and AI (Dec 2026)", url: "https://www.gov.uk/government/news/prime-minister-plan-for-britain-will-treat-ai-as-foundational-to-the-economy" },
      { name: "Akin — UK committee report (Nov 2026)", url: "https://www.akingump.com/en/insights/ai-law-and-regulation-tracker/uk-parliamentary-committee-report-on-ai-safety-and-security-gaps-identified-potential-legislation-proposed" },
      { name: "The Guardian — Reynolds rejects new AI law (Dec 2026)", url: "https://www.theguardian.com/technology/2026/dec/06/business-secretary-jonathan-reynolds-rejects-calls-new-uk-law-regulate-ai" },
      { name: "Lewis Silkin — UK lawmakers", url: "https://www.lewissilkin.com/insights/2026/09/14/ai-judgment-day-on-the-horizon-while-uk-lawmakers-play-catch-up" }
    ]
  },

  /* ───────────────────────── ASIA-PACIFIC ───────────────────────── */
  {
    id: "kr-ai-basic-act",
    flag: "🇰🇷",
    region: "asia",
    jurisdiction: { ko: "대한민국", en: "South Korea" },
    status: "inforce",
    type: { ko: "기본법", en: "Framework act" },
    name: { ko: "인공지능 발전과 신뢰 기반 조성 등에 관한 기본법 (AI기본법)", en: "AI Basic Act (Framework Act on AI Development and Trust)" },
    authority: { ko: "과학기술정보통신부", en: "Ministry of Science and ICT (MSIT)" },
    enacted: "2025-01-21",
    inForce: "2026-01-22",
    nextDate: { date: "2027-01-22", label: { ko: "과태료 계도기간 종료 예상 (연장 검토 중, 확정 전)", en: "Fine grace period expected to end (extension under review; TBC)" } },
    summary: {
      ko: "AI 산업 진흥과 신뢰·안전 의무를 한 법에 담은 한국의 AI 기본법입니다. EU보다 먼저 포괄적 AI 규제를 전면 시행했으며, 고영향 AI와 생성형 AI에 고지·표시 의무를 부과합니다. 과태료는 최소 1년간 유예됩니다.",
      en: "Korea's framework law combining AI industry promotion with trust and safety duties. It took full effect before the EU's rules, imposing notice and labelling duties on high-impact and generative AI. Fines are suspended for at least one year."
    },
    scope: {
      ko: "국내 시장에 영향을 미치는 AI 개발사업자와 이용사업자. 일정 규모 이상의 해외 사업자는 국내대리인을 지정해야 합니다.",
      en: "AI developers and deployers affecting the Korean market. Large foreign operators must appoint a domestic representative."
    },
    obligations: {
      ko: [
        "고영향 AI·생성형 AI 기반 서비스임을 이용자에게 사전 고지",
        "AI 생성 결과물 표시, 실제와 혼동되는 딥페이크는 명확히 인식 가능한 방식으로 표시",
        "고영향 AI(에너지, 의료, 채용·대출 심사, 교육 평가 등) 사업자의 위험관리·설명·인간 감독 체계 마련",
        "일정 연산량 이상 AI의 안전성 확보 의무",
        "해외 사업자 국내대리인 지정(전년도 매출 1조원 이상, AI 서비스 매출 100억원 이상, 일평균 국내 이용자 100만명 이상 등)"
      ],
      en: [
        "Notify users in advance that a service runs on high-impact or generative AI",
        "Label AI-generated output; deepfakes that could be mistaken for reality must be clearly recognisable",
        "High-impact AI operators (energy, healthcare, hiring and lending decisions, student assessment, etc.) need risk management, explanation and human-oversight measures",
        "Safety duties for AI trained above a compute threshold",
        "Foreign operators must appoint a domestic representative if they exceed thresholds such as KRW 1 trillion in revenue, KRW 10 billion in AI-service revenue or 1 million daily users in Korea"
      ]
    },
    penalties: {
      ko: "고지 의무 위반, 국내대리인 미지정 등에 최대 3천만 원 과태료. 시행 후 최소 1년간 과태료 부과·사실조사를 유예하고 안내 중심으로 운영합니다.",
      en: "Administrative fines up to KRW 30 million (e.g. for failing to notify users or appoint a representative). Fines and fact-finding are suspended for at least one year after entry into force."
    },
    timeline: [
      { date: "2024-12-26", ko: "국회 본회의 통과", en: "Passed by the National Assembly" },
      { date: "2025-01-21", ko: "공포", en: "Promulgated" },
      { date: "2025-12-30", ko: "개정안 국회 통과 (진흥 조항 보강)", en: "Amendment passed (strengthened promotion provisions)" },
      { date: "2026-01-22", ko: "법·시행령 시행, 가이드라인 5종 공개", en: "Act and decree take effect; five guidelines published" },
      { date: "2026-07-21", ko: "개정법 시행: 공공조달 우대, AI 제품·서비스 확인제 신설", en: "Amended act applies: public-procurement preference and an AI product/service confirmation scheme" },
      { date: "2026-08-21", ko: "'대한민국 인공지능 윤리원칙' 제정 (자율 규범)", en: "National AI ethics principles adopted (voluntary)" },
      { date: "2026-10-20", ko: "개정법 공포: 공공 재원 학습데이터 제공 의무 (제15조의2)", en: "Amendment promulgated: publicly funded training data must be shared (Art. 15-2)" },
      { date: "2026-12-18", ko: "제도개선 공청회 개최: 'AI 운용자' 신설, 딥페이크 게시자 표시, 고성능 AI 중대사고 보고 등 연구반 안 공개 (확정 전)", en: "Public hearing on reform: expert group proposes an 'AI operator' role, labelling by business deepfake posters and serious-incident reporting for high-performance AI (not final)" },
      { date: "2027-01-22", ko: "과태료 계도기간 종료 예상 (연장 검토 중, 확정 전)", en: "Fine grace period expected to end (extension under review; TBC)" },
      { date: "2027-04-21", ko: "학습데이터 제공 의무 시행", en: "Training-data sharing duty applies" }
    ],
    latest: {
      ko: "과기정통부는 12월 18일 공청회에서 연구반 개선안을 공개했습니다. 고영향 AI로 사람에 관한 결정을 내리는 병원·은행·채용 기업을 'AI 운용자'로 정해 고지와 사람의 감독을 맡기고, 업무상 딥페이크 게시자 표시 의무, 고성능 AI 중대 안전사고 보고, 자율규약 이행 시 의무 이행 추정 등을 담았습니다. 확정안은 아니며, 내년 상반기 추가 공청회와 국회 협의를 거칠 예정입니다. 과태료 계도기간 연장 여부는 아직 정하지 않았습니다.",
      en: "At a public hearing on 18 December, MSIT presented an expert group's proposals: an 'AI operator' role for hospitals, banks and employers that use high-impact AI to decide about people, with notice and human-oversight duties; labelling by those who post deepfakes in the course of business; serious-incident reporting for high-performance AI; and presumed compliance for firms that follow approved self-regulatory codes. These are not final; a further hearing is planned for the first half of next year, followed by talks with the National Assembly. No decision has been made on extending the fine grace period."
    },
    sources: [
      { name: "법률신문 — 학습데이터 개정 (대륙아주)", url: "https://www.lawtimes.co.kr/news/articleView.html?idxno=228919" },
      { name: "김·장 — AI 윤리원칙", url: "https://www.kimchang.com/ko/insights/detail.kc?sch_section=4&idx=35698" },
      { name: "Korea.net — grace period", url: "https://www.korea.net/NewsFocus/policies/view?articleId=286183" },
      { name: "법률신문 — 시행령 개정 (화우)", url: "https://www.lawtimes.co.kr/news/articleViewAmp.html?idxno=223727" },
      { name: "AI타임스 — 제도개선 공청회 (2026.12.18)", url: "https://www.aitimes.com/news/articleView.html?idxno=218615" },
      { name: "ZDNet Korea — 공청회 쟁점·계도기간 (2026.12.18)", url: "https://zdnet.co.kr/view/?no=20261218171729" },
      { name: "디지털투데이 — 계도기간 연장 검토 (2026.12)", url: "https://www.digitaltoday.co.kr/news/articleView.html?idxno=720018" },
      { name: "시사저널e — 12월 공청회 (2026.11)", url: "https://www.sisajournal-e.com/news/articleView.html?idxno=425423" },
      { name: "ZDNet Korea — 하위법령 정비 (2026.11)", url: "https://zdnet.co.kr/view?no=20261116144303" },
      { name: "U.S. Trade.gov — Korea AI Basic Act", url: "https://www.trade.gov/market-intelligence/south-korea-ai-basic-act" }
    ]
  },
  {
    id: "jp-ai-promotion-act",
    flag: "🇯🇵",
    region: "asia",
    jurisdiction: { ko: "일본", en: "Japan" },
    status: "inforce",
    type: { ko: "진흥법 (연성 규제)", en: "Promotion act (soft law)" },
    name: { ko: "일본 AI 추진법 (AI 관련 기술 연구개발·활용 추진법)", en: "Japan AI Promotion Act" },
    official: "Act No. 53 of 2025",
    authority: { ko: "AI 전략본부 (본부장: 총리)", en: "AI Strategic Headquarters (headed by the Prime Minister)" },
    enacted: "2025-06-04",
    inForce: "2025-09-01",
    summary: {
      ko: "일본 최초의 AI 법률로, 금지나 벌칙 대신 국가 AI 전략 체계를 세우는 진흥 중심 법입니다. 'AI를 개발·활용하기 가장 좋은 나라'를 목표로 하며, AI 기본계획과 사업자 자율 대응을 축으로 합니다.",
      en: "Japan's first AI law. Instead of bans and penalties, it sets up a national strategy structure aimed at making Japan the easiest country to develop and use AI, built around an AI Basic Plan and voluntary action by businesses."
    },
    scope: {
      ko: "국가·지방정부의 AI 정책 추진이 중심이며, 사업자와 국민에게는 협력 노력 의무를 둡니다.",
      en: "Mainly directs national and local government; businesses and citizens have a duty to cooperate."
    },
    obligations: {
      ko: [
        "총리를 본부장으로 하는 AI 전략본부 설치",
        "AI 기본계획 수립 (2025년 12월 첫 계획, 2026년 7월 제2차 계획)",
        "부적절한 AI 활용 사안에 대한 정부 조사 및 지도·권고, 사업자명 공표 가능",
        "적정성 확보를 위한 정부 가이드라인 수립"
      ],
      en: [
        "Creates an AI Strategic Headquarters chaired by the Prime Minister",
        "Requires an AI Basic Plan (first adopted December 2025; second plan July 2026)",
        "Government may investigate harmful AI use, issue guidance and name businesses publicly",
        "Government guidelines to ensure appropriate AI development and use"
      ]
    },
    penalties: {
      ko: "금전적 벌칙은 없습니다. 지도·권고와 사업자명 공표가 주된 수단입니다.",
      en: "No monetary penalties; guidance, recommendations and public naming are the main tools."
    },
    timeline: [
      { date: "2025-05-28", ko: "국회 통과", en: "Passed by the Diet" },
      { date: "2025-06-04", ko: "공포 (법률 제53호)", en: "Promulgated (Act No. 53)" },
      { date: "2025-09-01", ko: "전면 시행, AI 전략본부 출범", en: "Fully in force; AI Strategic Headquarters launched" },
      { date: "2025-12-23", ko: "제1차 AI 기본계획 각의 결정", en: "First AI Basic Plan adopted by Cabinet" },
      { date: "2026-07-14", ko: "제2차 AI 기본계획 각의 결정", en: "Second AI Basic Plan adopted by Cabinet" }
    ],
    latest: {
      ko: "제2차 기본계획은 'AI 전환(AX)'과 신뢰할 수 있는 AI를 통한 국가 경쟁력 강화를 내세웠습니다.",
      en: "The second Basic Plan centres on 'AI transformation' and using trustworthy AI to strengthen national competitiveness."
    },
    sources: [
      { name: "Japanese Law Translation — Act No. 53 of 2025", url: "https://www.japaneselawtranslation.go.jp/en/laws/view/5066/en" },
      { name: "Cabinet Office — Second AI Basic Plan summary", url: "https://www8.cao.go.jp/cstp/ai/ai_plan/aiplan_g_eng_20260714.pdf" },
      { name: "OECD.AI — Japan AI Act", url: "https://oecd.ai/en/dashboards/policy-initiatives/act-on-promotion-of-research,-development,-and-utilization-of-artificial-intelligence-related-technologies" }
    ]
  },
  {
    id: "cn-genai-measures",
    flag: "🇨🇳",
    region: "asia",
    jurisdiction: { ko: "중국", en: "China" },
    status: "inforce",
    type: { ko: "행정규정", en: "Administrative measures" },
    name: { ko: "생성형 AI 서비스 관리 잠정 방법", en: "Interim Measures for Generative AI Services" },
    official: "生成式人工智能服务管理暂行办法",
    authority: { ko: "국가인터넷정보판공실(CAC) 등 7개 부처", en: "Cyberspace Administration of China (CAC) and six other agencies" },
    enacted: "2023-07-10",
    inForce: "2023-08-15",
    summary: {
      ko: "생성형 AI에 대한 세계 최초의 구속력 있는 규정 중 하나로, 중국 내 대중에게 생성형 AI 서비스를 제공하는 사업자에게 학습 데이터, 콘텐츠 안전, 이용자 보호 의무를 부과합니다.",
      en: "One of the world's first binding rules on generative AI. It places training-data, content-security and user-protection duties on anyone offering generative AI services to the public in China."
    },
    scope: {
      ko: "중국 내 대중에게 텍스트·이미지·음성·영상 생성 서비스를 제공하는 사업자. 연구·내부용은 제외되며, 해외 서비스도 위반 시 조치 대상입니다.",
      en: "Providers offering text, image, audio or video generation to the public in China. Internal and research use is excluded; non-compliant overseas services can be blocked."
    },
    obligations: {
      ko: [
        "합법적 출처의 학습 데이터 사용, 지식재산권·개인정보 존중",
        "사회주의 핵심 가치에 부합하는 콘텐츠, 불법 콘텐츠 생성 방지",
        "여론 형성 능력이 있는 서비스는 보안평가 및 알고리즘 등록",
        "이용자와 서비스 약관 체결, 미성년자 과의존 방지, 신고·민원 처리 체계",
        "생성 콘텐츠 표시 (2025년 9월부터 별도 표시 규정으로 구체화)"
      ],
      en: [
        "Use lawfully sourced training data and respect IP and personal data",
        "Keep content in line with core socialist values and prevent illegal content",
        "Services with public-opinion influence need a security assessment and algorithm filing",
        "Sign service agreements with users, prevent minors' over-reliance, run complaint channels",
        "Label generated content (detailed further by the 2025 labelling measures)"
      ]
    },
    penalties: {
      ko: "사이버보안법·데이터보안법·개인정보보호법 등 상위법에 따른 처분, 서비스 중단 명령이 가능합니다.",
      en: "Enforcement under the Cybersecurity, Data Security and Personal Information Protection laws, including suspension of service."
    },
    timeline: [
      { date: "2023-04-11", ko: "초안 공개", en: "Draft published" },
      { date: "2023-07-10", ko: "최종안 공포", en: "Final measures issued" },
      { date: "2023-08-15", ko: "시행", en: "Take effect" },
      { date: "2026-01-01", ko: "관련 법: AI 조항(제20조)을 신설한 개정 사이버보안법 시행", en: "Related: amended Cybersecurity Law with a new AI article (Art. 20) takes effect" },
      { date: "2026-05-08", ko: "AI 에이전트 시행 의견 발표 (정책 문서)", en: "Policy opinions on AI agents issued" },
      { date: "2026-07-15", ko: "관련 규정: 사람처럼 대화하는 AI 서비스 잠정 규정 시행", en: "Related: interim measures on human-like AI interaction services take effect" },
      { date: "2026-12-28", ko: "관련 입법: 포괄적 '인공지능법' 초안(6개 장 81개 조) 전인대 상무위원회 1차 심의", en: "Related: draft comprehensive Artificial Intelligence Law (81 articles, six chapters) gets first reading at the NPC Standing Committee" }
    ],
    latest: {
      ko: "알고리즘 추천 규정(2022), 딥합성 규정(2023), AI 생성물 표시 규정(2025)과 함께 중국 AI 규제 체계의 축을 이룹니다. 2026년 12월 28일 분야·등급별 차등 규제와 안전 의무 위반 책임을 담은 포괄적 '인공지능법' 초안이 전인대 상무위원회 1차 심의에 들어갔으며, 전문은 아직 공개되지 않았습니다.",
      en: "Forms the core of China's AI rulebook together with the algorithmic recommendation (2022), deep synthesis (2023) and AI labelling (2025) rules. On 28 December 2026 a draft comprehensive Artificial Intelligence Law, with tiered, category-based regulation and liability for failing safety obligations, went to its first reading at the NPC Standing Committee; the full text is not yet public."
    },
    sources: [
      { name: "FPF — Interim Measures analysis", url: "https://fpf.org/blog/chinas-interim-measures-for-the-management-of-generative-ai-services/" },
      { name: "Reuters via Yahoo Finance — Draft AI bill first review (2026-12-28)", url: "https://ca.finance.yahoo.com/news/china-submits-draft-ai-bill-022846266.html" },
      { name: "China Daily Asia — Top legislature mulls draft AI law", url: "https://www.chinadailyasia.com/hk/article/644870" },
      { name: "CMS — Framework regulations on generative AI", url: "https://cms.law/en/chn/publication/china-promulgated-framework-regulations-on-generative-artificial-intelligence" }
    ]
  },
  {
    id: "cn-ai-labeling",
    flag: "🇨🇳",
    region: "asia",
    jurisdiction: { ko: "중국", en: "China" },
    status: "inforce",
    type: { ko: "행정규정 + 강제 국가표준", en: "Administrative measures + mandatory national standard" },
    name: { ko: "AI 생성 합성 콘텐츠 표시 방법", en: "Measures for Labelling AI-Generated Content" },
    official: "人工智能生成合成内容标识办法 / GB 45438-2025",
    authority: { ko: "CAC, 공업정보화부, 공안부, 국가방송총국", en: "CAC, MIIT, Ministry of Public Security, NRTA" },
    enacted: "2025-03-14",
    inForce: "2025-09-01",
    summary: {
      ko: "AI가 만든 텍스트·이미지·음성·영상·가상 장면에 눈에 보이는 표시와 메타데이터 속 숨은 표시를 모두 의무화했습니다. 생성 서비스, 플랫폼, 이용자 모두에게 책임을 나눕니다.",
      en: "Requires both visible labels and hidden metadata labels on AI-generated text, images, audio, video and virtual scenes, splitting responsibility between generation services, platforms and users."
    },
    scope: {
      ko: "AI 생성 서비스 제공자, 콘텐츠 유통 플랫폼, 앱스토어, AI 콘텐츠를 게시하는 이용자.",
      en: "AI generation providers, content distribution platforms, app stores and users who post AI content."
    },
    obligations: {
      ko: [
        "명시적 표시: 콘텐츠나 화면에 이용자가 인식할 수 있는 'AI 생성' 표시",
        "암묵적 표시: 파일 메타데이터에 속성, 제공자명, 콘텐츠 ID 등 기록",
        "플랫폼: 메타데이터 확인, 의심 콘텐츠에 경고 표시",
        "이용자: AI 생성물 게시 시 자진 신고 및 표시 기능 사용",
        "표시 삭제·변조·위조 및 이를 돕는 도구 제공 금지"
      ],
      en: [
        "Explicit labels: visible 'AI-generated' notices in the content or interface",
        "Implicit labels: metadata recording attributes, provider name and a content ID",
        "Platforms must check metadata and flag suspected AI content",
        "Users must declare AI content when posting and use the platform's labelling tools",
        "Removing, altering or forging labels — or providing tools to do so — is banned"
      ]
    },
    penalties: {
      ko: "관련 법률에 따른 처분. 플랫폼은 미표시 게시물에 강제 표시, 노출 제한, 계정 정지 등 조치를 취합니다.",
      en: "Enforced under existing laws; platforms apply forced labels, reduced visibility or account suspension to unlabelled posts."
    },
    timeline: [
      { date: "2024-09", ko: "초안 공개", en: "Draft published" },
      { date: "2025-03-14", ko: "최종안 및 국가표준 공포", en: "Final measures and national standard issued" },
      { date: "2025-09-01", ko: "시행", en: "Take effect" }
    ],
    latest: {
      ko: "시행 이후 주요 중국 AI 기업과 플랫폼이 'AI 생성' 고지와 복사 텍스트 면책 문구를 도입했습니다.",
      en: "Since the rules took effect, major Chinese AI developers and platforms have added 'AI-generated' notices and disclaimers on copied text."
    },
    sources: [
      { name: "Inside Privacy — China labelling rules", url: "https://insideprivacy.com/international/china/china-releases-new-labeling-requirements-for-ai-generated-content" },
      { name: "Caixin — enforcement begins", url: "https://www.caixinglobal.com/2025-09-03/china-enforces-ai-content-labeling-rules-to-curb-misuse-102358308.html" }
    ]
  },
  {
    id: "tw-ai-basic-act",
    flag: "🇹🇼",
    region: "asia",
    jurisdiction: { ko: "대만", en: "Taiwan" },
    status: "inforce",
    type: { ko: "기본법", en: "Framework act" },
    name: { ko: "대만 인공지능 기본법", en: "Taiwan AI Basic Act" },
    official: "人工智慧基本法",
    authority: { ko: "국가과학기술위원회(NSTC), 디지털발전부(MODA)", en: "National Science and Technology Council (NSTC); Ministry of Digital Affairs (MODA)" },
    enacted: "2025-12-23",
    inForce: "2026-01-14",
    summary: {
      ko: "20개 조문으로 된 원칙 중심의 기본법으로, 인간 중심 AI 연구와 산업 육성, 안전한 활용 환경을 목표로 합니다. 국가과학기술위원회를 주관기관으로 지정하고 디지털발전부에 위험 분류 체계 마련을 맡겼습니다.",
      en: "A short, principles-based framework law (about 20 articles) to grow human-centred AI research and industry and build a safe environment for its use. It names the NSTC as lead authority and tasks MODA with a risk-classification framework."
    },
    scope: {
      ko: "정부의 AI 정책 추진 전반. 분야별 소관기관은 위험 분류 체계에 따라 자체 규칙을 마련해야 합니다.",
      en: "Government AI policy as a whole; sector authorities must build their own rules on top of the national risk framework."
    },
    obligations: {
      ko: [
        "7대 원칙: 지속가능성·복지, 인간 자율성, 프라이버시·데이터 거버넌스, 보안·안전, 투명성·설명가능성, 공정성·차별금지, 책임성",
        "행정원장이 주재하는 국가 AI 전략 특별위원회 설치 (연 1회 이상)",
        "국제 기준과 정합하는 위험 분류 체계 마련",
        "고위험 AI 응용 표시, 노동권 보호, 프라이버시 중심 설계"
      ],
      en: [
        "Seven principles: sustainability and well-being, human autonomy, privacy and data governance, security and safety, transparency and explainability, fairness and non-discrimination, accountability",
        "A National AI Strategy Special Committee chaired by the Premier, meeting at least yearly",
        "An internationally aligned risk-classification framework",
        "Labelling of high-risk AI applications, labour-rights safeguards and privacy by design"
      ]
    },
    penalties: {
      ko: "기본법 자체에는 벌칙이 없으며, 후속 분야별 법령에서 정할 예정입니다.",
      en: "No penalties in the act itself; follow-up sector laws are expected to set them."
    },
    timeline: [
      { date: "2025-08-28", ko: "행정원 초안 의결", en: "Draft approved by the Executive Yuan" },
      { date: "2025-12-23", ko: "입법원 3독 통과", en: "Passed third reading in the Legislative Yuan" },
      { date: "2026-01-14", ko: "공포·시행", en: "Promulgated and in force" },
      { date: "2026-07-07", ko: "디지털발전부, AI 위험 분류 체계 발표", en: "MODA publishes the AI risk-classification framework" }
    ],
    latest: {
      ko: "2026년 7월 디지털발전부가 위험 분류 체계를 발표했고, 각 부처가 이를 참고해 분야별 규칙을 마련하게 됩니다.",
      en: "MODA published the risk-classification framework in July 2026; ministries are to draw on it when writing sector rules."
    },
    sources: [
      { name: "iThome — 人工智慧風險分類框架 (Jul 2026)", url: "https://www.ithome.com.tw/news/177184" },
      { name: "Stanford FSI — Taiwan's AI Basic Act", url: "https://fsi.stanford.edu/publication/taiwans-ai-basic-act-can-be-model-asia" },
      { name: "Baker McKenzie — Taiwan AI Basic Act", url: "https://www.bakermckenzie.com/en/insight/publications/2026/01/taiwan-ai-basic-act" }
    ]
  },
  {
    id: "vn-ai-law",
    flag: "🇻🇳",
    region: "asia",
    jurisdiction: { ko: "베트남", en: "Vietnam" },
    status: "inforce",
    type: { ko: "포괄적 AI법", en: "Comprehensive AI law" },
    name: { ko: "베트남 인공지능법 (법률 제134/2025/QH15호)", en: "Vietnam Law on Artificial Intelligence (No. 134/2025/QH15)" },
    authority: { ko: "과학기술부 등", en: "Ministry of Science and Technology and other agencies" },
    enacted: "2025-12-10",
    inForce: "2026-03-01",
    nextDate: { date: "2027-03-01", label: { ko: "기존 고위험 AI 의무 준수 기한 (의료·교육·금융 제외)", en: "Deadline for existing high-risk AI (outside healthcare, education and finance)" } },
    summary: {
      ko: "동남아시아 최초의 포괄적 AI법으로, EU AI법의 개념을 상당 부분 차용한 3단계 위험 분류 체계를 도입했습니다. 국가 AI 데이터베이스와 규제 샌드박스를 함께 운영합니다.",
      en: "Southeast Asia's first comprehensive AI law. It borrows heavily from EU AI Act concepts, with a three-tier risk classification, a national AI database and a regulatory sandbox."
    },
    scope: {
      ko: "베트남 내 AI 연구·개발·제공·배포·이용 전반. 국방·안보 목적은 제외되며, 외국 기업에도 적용됩니다.",
      en: "Research, development, provision, deployment and use of AI in Vietnam, including by foreign companies; defence and security uses are excluded."
    },
    obligations: {
      ko: [
        "AI 시스템을 위험 수준(3단계)에 따라 분류·관리",
        "고위험 시스템 제공자·배포자의 투명성, 감독, 사고 대응 의무",
        "필수 분야의 '중요' AI 응용은 국가 AI 인프라에 배포",
        "국가 AI 시스템 데이터베이스 등록 및 포털 운영",
        "규제 샌드박스를 통한 시험 운영 허용"
      ],
      en: [
        "Classify and manage AI systems by a three-tier risk scale",
        "Transparency, oversight and incident-response duties for high-risk providers and deployers",
        "'Important' AI applications in essential sectors must run on national AI infrastructure",
        "Registration in a national AI system database and portal",
        "A regulatory sandbox for controlled testing"
      ]
    },
    penalties: {
      ko: "시행령(제142/2026/NĐ-CP호, 2026년 5월 1일 시행)과 관련 법령에 따른 행정 제재가 적용됩니다.",
      en: "Administrative sanctions under the implementing Decree No. 142/2026/NĐ-CP (in force 1 May 2026) and related laws."
    },
    timeline: [
      { date: "2025-12-10", ko: "국회 통과", en: "Passed by the National Assembly" },
      { date: "2026-03-01", ko: "시행 (디지털기술산업법의 AI 조항 대체)", en: "Takes effect, replacing the AI provisions of the Digital Technology Industry Law" },
      { date: "2026-05-01", ko: "시행령 제142/2026호 시행", en: "Implementing Decree No. 142/2026 takes effect" },
      { date: "2026-07-02", ko: "고위험 AI 목록(총리 결정 제33/2026호) 공개", en: "High-risk AI list (Decision 33/2026) published" },
      { date: "2026-08-19", ko: "AI 딥페이크 인증 제재를 담은 시행령 제330/2026호 시행", en: "Decree 330/2026 takes effect, with fines for AI deepfakes in identity checks" },
      { date: "2027-03-01", ko: "기존 고위험 AI 의무 준수 기한 (의료·교육·금융 제외)", en: "Deadline for existing high-risk AI (outside healthcare, education and finance)" },
      { date: "2027-09-01", ko: "기존 의료·교육·금융 고위험 AI 의무 준수 기한", en: "Deadline for existing high-risk AI in healthcare, education and finance" }
    ],
    latest: {
      ko: "2026년 7월 고위험 AI 목록이 나왔습니다. 2026년 8월 15일 이전부터 운영된 시스템은 2027년 3월 1일까지, 의료·교육·금융 분야는 9월 1일까지 의무를 갖춰야 합니다.",
      en: "The list of high-risk AI systems came out in July 2026. Systems running before 15 August 2026 must comply by 1 March 2027, or by 1 September 2027 in healthcare, education and finance."
    },
    sources: [
      { name: "Báo Chính phủ — Decision 33/2026 high-risk list", url: "https://baochinhphu.vn/danh-muc-he-thong-tri-tue-nhan-tao-co-rui-ro-cao-102260702152849868.htm" },
      { name: "Baker McKenzie — Vietnam AI Law", url: "https://www.bakermckenzie.com/en/insight/publications/2026/02/vietnam-artificial-intelligence-law-foundation-and-outlook" },
      { name: "Hogan Lovells — Vietnam's AI law now in force", url: "https://www.hoganlovells.com/en/publications/vietnams-ai-law-now-in-force" },
      { name: "RMIT — Navigating Vietnam's AI law", url: "https://www.rmit.edu.vn/news/all-news/2026/jan/navigating-vietnams-new-law-on-artificial-intelligence" }
    ]
  },
  {
    id: "kz-ai-law",
    flag: "🇰🇿",
    region: "asia",
    jurisdiction: { ko: "카자흐스탄", en: "Kazakhstan" },
    status: "inforce",
    type: { ko: "법률", en: "Law" },
    name: { ko: "카자흐스탄 인공지능법", en: "Kazakhstan Law on Artificial Intelligence" },
    official: "Law No. 230-VIII",
    authority: { ko: "정부가 지정한 AI 주관 기관", en: "The authorised state body for AI" },
    enacted: "2025-11-17",
    inForce: "2026-01-18",
    summary: {
      ko: "중앙아시아에서 AI를 포괄적으로 규율하는 법률로, AI 시스템을 세 단계 위험으로 나누고 금지 행위와 표시 의무를 정했습니다.",
      en: "A comprehensive AI law in Central Asia that sorts systems into three risk levels, bans certain practices and sets labelling duties."
    },
    scope: {
      ko: "카자흐스탄에서 AI 시스템을 소유·운영하거나 이용하는 사업자와 이용자.",
      en: "Owners, operators and users of AI systems in Kazakhstan."
    },
    obligations: {
      ko: [
        "최소·중간·고위험의 3단계 분류와 위험관리 (제17·18조)",
        "사회적 점수화, 조작적 기법, 취약성 악용, 동의 없는 감정 인식 등 금지 (제17조)",
        "AI로 제공되는 상품·서비스임을 이용자에게 고지 (제21조)",
        "딥페이크 등 합성 콘텐츠의 기계판독 표시와 이용자 경고",
        "사람의 창작적 기여가 있는 경우에만 AI 활용 저작물 보호"
      ],
      en: [
        "Three risk classes — minimal, medium, high — with risk management (Art. 17, 18)",
        "Bans on social scoring, manipulation, exploiting vulnerabilities and emotion recognition without consent (Art. 17)",
        "Tell users when goods or services are provided with AI (Art. 21)",
        "Machine-readable marking and visible warnings on deepfakes and other synthetic content",
        "Copyright protection only where a person made a creative contribution"
      ]
    },
    penalties: {
      ko: "합성물 고지 위반이나 고위험 AI의 위험관리 소홀로 피해가 생긴 경우 행정법에 따른 과태료가 부과됩니다.",
      en: "Administrative fines apply for failing to warn about synthetic content and for risk-management failures in high-risk systems that cause harm."
    },
    timeline: [
      { date: "2025-11-17", ko: "대통령 서명", en: "Signed by the President" },
      { date: "2026-01-18", ko: "시행", en: "Takes effect" }
    ],
    latest: {
      ko: "2026년 1월 18일부터 시행 중입니다.",
      en: "In force since 18 January 2026."
    },
    sources: [
      { name: "Adilet — Law on Artificial Intelligence (official text)", url: "https://adilet.zan.kz/eng/docs/Z2500000230/info" },
      { name: "PwC Kazakhstan — AI law", url: "https://www.pwc.com/kz/en/pwc-news/ta-reports/tax-legal-alert-fy19/278-december-2025.html" },
      { name: "EY Kazakhstan — AI law", url: "https://www.ey.com/ru_kz/technical/tax-alerts/2025/12/law-on-artificial-intelligence-kazakhstan" }
    ]
  },
  {
    id: "in-it-rules-sgi",
    flag: "🇮🇳",
    region: "asia",
    jurisdiction: { ko: "인도", en: "India" },
    status: "inforce",
    type: { ko: "시행규칙 개정", en: "Amendment to IT Rules" },
    name: { ko: "인도 IT 규칙 개정 2026 (합성 생성 정보)", en: "India IT Rules Amendment 2026 (Synthetically Generated Information)" },
    authority: { ko: "전자정보기술부(MeitY)", en: "Ministry of Electronics and IT (MeitY)" },
    enacted: "2026-02-10",
    inForce: "2026-02-20",
    summary: {
      ko: "인도는 포괄적 AI법 대신 기존 IT 규칙을 개정해 딥페이크 등 '합성 생성 정보(SGI)'를 규율합니다. 플랫폼에 표시, 검증, 신속 삭제 의무를 부과하며, 이는 인도 최초의 실질적 AI 콘텐츠 규제입니다.",
      en: "Rather than a comprehensive AI law, India amended its IT Rules to cover 'synthetically generated information' such as deepfakes. Platforms must label, verify and quickly remove such content — India's first binding AI-content rules."
    },
    scope: {
      ko: "AI 콘텐츠 생성을 가능하게 하는 중개자와 소셜미디어 플랫폼. 인도 내 등록 이용자 500만 명 이상인 '대형 소셜미디어 중개자(SSMI)'에 추가 의무.",
      en: "Intermediaries that enable AI content creation and social-media platforms; extra duties for 'significant social media intermediaries' with over 5 million registered users in India."
    },
    obligations: {
      ko: [
        "실제처럼 보이는 AI 생성·변조 음성·영상 콘텐츠를 'SGI'로 정의",
        "AI 생성 콘텐츠에 눈에 띄는 표시 및 메타데이터 삽입",
        "대형 플랫폼: 이용자 신고(선언)를 받고 기술적으로 검증한 뒤 표시",
        "불법 콘텐츠 삭제 시한 단축 (민감한 이미지는 더 짧은 시한)",
        "선의의 편집·학술·접근성 목적 변환은 SGI에서 제외"
      ],
      en: [
        "Defines AI-created or altered audio-visual content that looks real as 'SGI'",
        "Prominent labels and embedded metadata on AI-generated content",
        "Large platforms must collect user declarations, verify them technically and label confirmed SGI",
        "Shorter takedown deadlines for unlawful content, with tighter limits for sensitive imagery",
        "Good-faith editing, academic and accessibility uses are excluded"
      ]
    },
    penalties: {
      ko: "의무 위반 시 IT법 제79조에 따른 플랫폼 면책(세이프하버)을 잃을 수 있습니다.",
      en: "Non-compliance can cost platforms their safe-harbour protection under Section 79 of the IT Act."
    },
    timeline: [
      { date: "2025-10-22", ko: "초안 공개", en: "Draft published" },
      { date: "2025-11-05", ko: "AI 거버넌스 가이드라인 발표", en: "AI Governance Guidelines released" },
      { date: "2026-02-10", ko: "개정 규칙 고시", en: "Amendment notified" },
      { date: "2026-02-20", ko: "시행", en: "In force" },
      { date: "2026-12-24", ko: "전자정보기술부, AI 규제 프레임워크 협의안 공개", en: "MeitY publishes consultation paper on a regulatory framework for AI" }
    ],
    latest: {
      ko: "별도의 포괄적 AI법은 아직 없습니다. 전자정보기술부는 2026년 12월 24일 자 협의안을 내고 기존 법 집행, 부문별 규제, 별도 AI법 등 선택지에 대해 의견을 묻고 있습니다(협의안상 마감 2027년 1월 15일, MyGov 포털 표시 1월 31일).",
      en: "India still has no comprehensive AI law. In a consultation paper dated 24 December 2026, MeitY is asking for views on options ranging from enforcing existing laws to sector rules or a dedicated AI law (the paper's deadline is 15 January 2027; the MyGov portal shows 31 January)."
    },
    sources: [
      { name: "Hogan Lovells — India labelling and takedown", url: "https://www.hoganlovells.com/en/publications/india-introduces-mandatory-labelling-for-ai-and-3hour-takedown-for-illegal-content" },
      { name: "Bar & Bench — IT Rules amended", url: "https://www.barandbench.com/news/law-policy/centre-amends-it-rules-to-regulate-ai-generated-content-takedown-timelines-reduced" },
      { name: "MeitY — AI regulatory framework consultation paper (24 Dec 2026)", url: "https://www.meity.gov.in/static/uploads/2026/12/39be1989d4b9e7bbf5232c02ea4886ee.pdf" }
    ]
  },

  /* ───────────────────────── AMERICAS ───────────────────────── */
  {
    id: "us-eo-14365",
    flag: "🇺🇸",
    region: "americas",
    jurisdiction: { ko: "미국 (연방)", en: "United States (federal)" },
    status: "policy",
    type: { ko: "대통령 행정명령", en: "Executive order" },
    name: { ko: "행정명령 14365호: 국가 AI 정책 프레임워크", en: "Executive Order 14365: National Policy Framework for AI" },
    authority: { ko: "백악관, 법무부 AI 소송 태스크포스, 상무부", en: "White House; DOJ AI Litigation Task Force; Department of Commerce" },
    enacted: "2025-12-11",
    inForce: "2025-12-11",
    summary: {
      ko: "미국에는 연방 차원의 포괄적 AI법이 없습니다. 2025년 12월 행정명령은 '50개 주의 제각각 규제' 대신 최소한의 연방 기준을 만들겠다며, 소송과 연방 보조금 조건을 통해 주 AI법에 대응하도록 했습니다.",
      en: "The US has no comprehensive federal AI law. The December 2025 order seeks one 'minimally burdensome' national standard instead of 50 state regimes, using lawsuits and federal-grant conditions to push back on state AI laws."
    },
    scope: {
      ko: "연방 기관에 대한 지시이며, 주 정부의 AI 법률을 간접적으로 겨냥합니다.",
      en: "Directs federal agencies; indirectly targets state AI laws."
    },
    obligations: {
      ko: [
        "법무부에 주 AI법에 소송을 제기할 'AI 소송 태스크포스' 설치",
        "상무부: 국가 정책과 충돌하는 주 AI법 평가, 해당 주의 BEAD 보조금 일부 제한",
        "FTC·FCC: 주법이 AI 출력 변경을 강제하는지 검토, 연방 공시 기준 검토",
        "주법을 선점하는 연방 AI 입법안 마련"
      ],
      en: [
        "Creates a DOJ 'AI Litigation Task Force' to challenge state AI laws",
        "Commerce evaluates conflicting state laws; some BEAD broadband funding can be withheld",
        "FTC and FCC review state laws that force changes to AI outputs and consider a federal disclosure standard",
        "Calls for a federal AI bill that preempts state laws"
      ]
    },
    penalties: {
      ko: "기업에 대한 직접 제재는 없습니다.",
      en: "No direct penalties on companies."
    },
    timeline: [
      { date: "2025-01-23", ko: "행정명령 14179호 (바이든 행정명령 14110호 폐지 후속)", en: "EO 14179 follows revocation of Biden-era EO 14110" },
      { date: "2025-07-23", ko: "AI 행동계획 발표", en: "AI Action Plan released" },
      { date: "2025-12-11", ko: "행정명령 14365호 서명", en: "EO 14365 signed" },
      { date: "2026-06-02", ko: "행정명령 14409호 서명: 프런티어 AI 보안, 자율 사전 제공 체계", en: "EO 14409 signed: frontier AI security and a voluntary early-access framework" },
      { date: "2026-06-04", ko: "초당적 '그레이트 아메리칸 AI법' 초안 공개 (주법 3년 선점 조항)", en: "Bipartisan Great American AI Act discussion draft (3-year preemption clause)" },
      { date: "2026-11-18", ko: "백악관, 의회에 경량 규제 입법 청사진 제시", en: "White House sends Congress a light-touch legislative blueprint" },
      { date: "2026-12-22", ko: "백악관 AI 태스크포스, 기존 법 집행을 요구하는 메모 발표", en: "White House AI task force memo asks agencies to enforce existing laws on AI" }
    ],
    latest: {
      ko: "행정부의 선점 시도는 법원에서 제동이 걸렸고, 초점이 의회로 옮겨갔습니다. 연방 선점 법안은 아직 통과되지 않았습니다. 2026년 12월 22일 백악관 AI 태스크포스는 각 기관에 기존 법으로 AI 위험을 단속하고 필요하면 규정 개정도 검토하라는 메모를 냈습니다.",
      en: "The administration's preemption push stalled in court and the focus has shifted to Congress. No federal preemption law has passed. On 22 December 2026 the White House AI task force issued a memo asking agencies to use existing laws against AI risks and to consider updating rules where needed."
    },
    sources: [
      { name: "White House — EO 14409", url: "https://www.whitehouse.gov/presidential-actions/2026/06/promoting-advanced-artificial-intelligence-innovation-and-security/?ftag=YHF4eb9d17" },
      { name: "Bloomberg Government — task force memo (Dec 2026)", url: "https://news.bgov.com/bloomberg-government-news/white-house-urges-agencies-to-enforce-weigh-updating-ai-rules" },
      { name: "GovInfo — EO 14365", url: "https://www.govinfo.gov/content/pkg/DCPD-202501186/html/DCPD-202501186.htm" },
      { name: "FPF — Great American AI Act", url: "https://fpf.org/blog/frontier-ai-goes-federal-how-the-great-american-ai-act-compares-to-state-laws/" },
      { name: "Steptoe — Federal AI legislative tracker (Nov 2026)", url: "https://www.steptoe.com/a/web/u3UBoABYv2v3ehpGebnt9q/steptoe-federal-ai-legislative-tracker_november-2026.pdf" }
    ]
  },
  {
    id: "us-ca-sb53",
    flag: "🇺🇸",
    region: "americas",
    jurisdiction: { ko: "미국 캘리포니아주", en: "California, US" },
    status: "inforce",
    type: { ko: "주법", en: "State law" },
    name: { ko: "캘리포니아 프런티어 AI 투명성법 (SB 53)", en: "California Transparency in Frontier AI Act (SB 53)" },
    authority: { ko: "캘리포니아주 법무장관, 주 비상서비스국(Cal OES)", en: "California Attorney General; Office of Emergency Services (Cal OES)" },
    enacted: "2025-09-29",
    inForce: "2026-01-01",
    summary: {
      ko: "최첨단(프런티어) AI 모델 개발사에 안전 체계 공개, 투명성 보고서 게시, 중대 안전사고 신고를 의무화한 미국 최초의 주법입니다. 감사·킬스위치 같은 강한 요건 대신 공개와 책임에 초점을 둡니다.",
      en: "The first US state law requiring frontier AI developers to publish safety frameworks and transparency reports and to report critical safety incidents. It focuses on disclosure and accountability rather than audits or kill switches."
    },
    scope: {
      ko: "10^26 FLOPs 이상 연산으로 학습한 프런티어 모델 개발사. 연매출 5억 달러 초과 '대형 프런티어 개발사'는 추가 의무.",
      en: "Developers of frontier models trained with more than 10^26 FLOPs; 'large frontier developers' with over $500 million in annual revenue face extra duties."
    },
    obligations: {
      ko: [
        "대형 개발사: 표준 반영, 재앙적 위험 평가·완화 방법을 담은 '프런티어 AI 프레임워크' 공개",
        "신규·대폭 수정 모델 배포 시 투명성 보고서 게시",
        "중대 안전사고를 15일 이내 Cal OES에 신고 (임박한 위험은 24시간 내)",
        "내부고발자 보호 강화",
        "공공 컴퓨팅 클러스터 'CalCompute' 설립"
      ],
      en: [
        "Large developers publish a 'frontier AI framework' covering standards used and how catastrophic risk is assessed and mitigated",
        "Publish a transparency report when deploying a new or substantially modified model",
        "Report critical safety incidents to Cal OES within 15 days (24 hours if there is imminent danger)",
        "Stronger whistleblower protections",
        "Creates the CalCompute public computing cluster"
      ]
    },
    penalties: {
      ko: "법무장관이 위반 1건당 최대 100만 달러의 민사 벌금을 청구할 수 있습니다.",
      en: "Civil penalties of up to $1 million per violation, enforced by the Attorney General."
    },
    timeline: [
      { date: "2025-09-29", ko: "주지사 서명", en: "Signed by Governor Newsom" },
      { date: "2026-01-01", ko: "시행", en: "In force" }
    ],
    latest: {
      ko: "2026년 9월 캘리포니아는 SB 53과 별도로 AI 법 20여 건을 새로 제정했습니다. AI만으로 해고·징계하는 것을 막는 SB 947과 생성형 AI 표시 의무를 넓힌 SB 1000이 대표적입니다. SB 53과 비슷한 법은 뉴욕과 일리노이에도 있습니다.",
      en: "In September 2026 California enacted over two dozen further AI laws separate from SB 53, including SB 947 on automated dismissal and SB 1000 on generative-AI disclosure. New York and Illinois now have laws similar to SB 53."
    },
    sources: [
      { name: "White & Case — California's fall 2026 AI laws", url: "https://www.whitecase.com/insight-alert/californias-fall-2026-privacy-and-ai-legislative-wave-what-businesses-need-know" },
      { name: "Morrison Foerster — SB 53", url: "https://www.mofo.com/resources/insights/251001-california-enacts-ai-safety-transparency-regulation-tfaia-sb-53" },
      { name: "Clifford Chance — SB 53", url: "https://www.cliffordchance.com/insights/resources/blogs/talking-tech/en/articles/2025/10/sb-53--california-sets-standards-for-ai-transparency.html" }
    ]
  },
  {
    id: "us-ny-raise",
    flag: "🇺🇸",
    region: "americas",
    jurisdiction: { ko: "미국 뉴욕주", en: "New York, US" },
    status: "inforce",
    type: { ko: "주법", en: "State law" },
    name: { ko: "뉴욕 RAISE법 (책임 있는 AI 안전·교육법)", en: "New York RAISE Act (Responsible AI Safety and Education Act)" },
    authority: { ko: "뉴욕주 금융서비스국(DFS) 산하 신설 감독기구", en: "New oversight office within the NY Department of Financial Services" },
    enacted: "2025-12-19",
    inForce: "2027-01-01",
    summary: {
      ko: "프런티어 AI 모델 개발사에 안전 프레임워크 공개, 투명성 보고, 사고 보고를 요구하는 뉴욕주 법입니다. 2026년 3월 개정으로 캘리포니아 SB 53과 유사한 구조가 되었고, 2027년 1월 1일 시행됩니다.",
      en: "A New York law requiring frontier AI developers to publish safety frameworks, issue transparency reports and report incidents. A March 2026 amendment aligned it closely with California's SB 53; it takes effect on 1 January 2027."
    },
    scope: {
      ko: "뉴욕에서 개발·배포·운영되는 프런티어 모델의 개발사, 특히 연매출 5억 달러 초과 대형 개발사.",
      en: "Developers of frontier models developed, deployed or operated in New York — especially large developers with over $500 million in revenue."
    },
    obligations: {
      ko: [
        "대형 개발사의 프런티어 AI 프레임워크 공개",
        "모델 배포 시 출시일, 지원 언어, 출력 형식, 용도 등을 담은 투명성 보고서",
        "중대 위해 사고 보고",
        "대형 개발사의 감독기구 운영비 분담금 납부, 신고 개발사 명단 공개"
      ],
      en: [
        "Large developers publish a frontier AI framework",
        "Transparency report at deployment covering release date, languages, output modalities and intended uses",
        "Report incidents of critical harm",
        "Large developers pay a fee to fund the regulator, which publishes a list of filers"
      ]
    },
    penalties: {
      ko: "주 법무장관에 의한 민사 벌금이 적용됩니다.",
      en: "Civil penalties enforced by the state Attorney General."
    },
    timeline: [
      { date: "2025-06", ko: "주의회 통과 (원안)", en: "Original bill passes the legislature" },
      { date: "2025-12-19", ko: "주지사 서명 (개정 합의 조건)", en: "Signed by Governor Hochul, conditional on amendments" },
      { date: "2026-03-27", ko: "최종 개정안 서명", en: "Final chapter amendment signed" },
      { date: "2027-01-01", ko: "시행", en: "Takes effect" }
    ],
    latest: {
      ko: "2027년 1월 1일 시행됐으며, 연방 선점 논의의 주요 대상 중 하나입니다. 미 하원 에너지·상무위원회는 2027년 2월 9일 프런티어 AI 기업 CEO 청문회를 엽니다.",
      en: "In force since 1 January 2027, and one of the state laws at the centre of the federal preemption debate. The House Energy and Commerce Committee holds a hearing with frontier AI CEOs on 9 February 2027."
    },
    sources: [
      { name: "NY Governor — RAISE Act signing", url: "https://www.governor.ny.gov/news/governor-hochul-signs-nation-leading-legislation-require-ai-frameworks-ai-frontier-models" },
      { name: "Cooley — RAISE Act final version", url: "https://www.cooley.com/news/insight/2026/2026-03-31-new-yorks-frontier-ai-law-gets-a-california-makeover-with-some-key-differences" }
    ]
  },
  {
    id: "us-tx-traiga",
    flag: "🇺🇸",
    region: "americas",
    jurisdiction: { ko: "미국 텍사스주", en: "Texas, US" },
    status: "inforce",
    type: { ko: "주법", en: "State law" },
    name: { ko: "텍사스 책임 있는 AI 거버넌스법 (TRAIGA)", en: "Texas Responsible AI Governance Act (TRAIGA)" },
    official: "HB 149",
    authority: { ko: "텍사스주 법무장관, 텍사스 AI 위원회", en: "Texas Attorney General; Texas AI Council" },
    enacted: "2025-06-22",
    inForce: "2026-01-01",
    summary: {
      ko: "초안의 포괄적 위험 기반 규제에서 대폭 축소되어, 특정 유해 목적의 AI 개발·배포를 금지하는 형태로 시행되었습니다. 정부기관에는 AI 사용 고지 의무를 두고, 규제 샌드박스를 운영합니다.",
      en: "Scaled back from a broad risk-based draft, the final law bans developing or deploying AI for specific harmful purposes, requires government agencies to disclose AI use and sets up a regulatory sandbox."
    },
    scope: {
      ko: "텍사스에서 사업하거나 텍사스 주민에게 AI 제품·서비스를 제공하는 개발자·배포자, 그리고 주 정부기관.",
      en: "Developers and deployers doing business in Texas or serving Texas residents, plus state government agencies."
    },
    obligations: {
      ko: [
        "자해·폭력·범죄 유도, 헌법상 권리 침해, 불법 차별 의도의 AI 개발·배포 금지",
        "아동 성착취물·불법 딥페이크 생성 목적 AI 금지",
        "정부기관의 소비자 대상 AI 사용 고지, 사회적 점수화 금지",
        "최대 36개월 규제 샌드박스 프로그램",
        "텍사스 AI 위원회 설치"
      ],
      en: [
        "Bans AI developed or deployed to incite self-harm, violence or crime, infringe constitutional rights or unlawfully discriminate",
        "Bans AI built to produce child sexual abuse material or unlawful deepfakes",
        "Government agencies must disclose consumer-facing AI and may not do social scoring",
        "A regulatory sandbox for up to 36 months",
        "Creates the Texas AI Council"
      ]
    },
    penalties: {
      ko: "법무장관 단독 집행, 60일 시정 기간 부여. 시정 가능한 위반은 건당 1만~1.2만 달러, 시정 불가 위반은 8만~20만 달러, 지속 위반은 일당 2천~4만 달러.",
      en: "Attorney General enforcement only, with a 60-day cure period. $10,000–12,000 per curable violation, $80,000–200,000 per uncurable violation, and $2,000–40,000 per day for continuing violations."
    },
    timeline: [
      { date: "2025-05-31", ko: "주의회 통과", en: "Passed by the legislature" },
      { date: "2025-06-22", ko: "주지사 서명", en: "Signed by Governor Abbott" },
      { date: "2026-01-01", ko: "시행", en: "In force" }
    ],
    latest: {
      ko: "주 법무장관이 소비자 AI 권리 안내 페이지와 신고 창구를 운영하고 있습니다.",
      en: "The Attorney General's office runs a consumer AI-rights page and complaint channel."
    },
    sources: [
      { name: "Texas Attorney General — TRAIGA", url: "https://www.texasattorneygeneral.gov/consumer-protection/file-consumer-complaint/consumer-ai-rights" },
      { name: "Latham & Watkins — TRAIGA", url: "https://www.lw.com/en/insights/2025/06/texas-signs-responsible-ai-governance-act-into-law" }
    ]
  },
  {
    id: "us-il-sb315",
    flag: "🇺🇸",
    region: "americas",
    jurisdiction: { ko: "미국 일리노이주", en: "Illinois, US" },
    status: "phased",
    type: { ko: "주법", en: "State law" },
    name: { ko: "일리노이 AI 안전조치법 (SB 315)", en: "Illinois Artificial Intelligence Safety Measures Act (SB 315)" },
    official: "Public Act 104-0538",
    authority: { ko: "일리노이주 법무장관, 주 비상관리청", en: "Illinois Attorney General; Illinois Emergency Management Agency" },
    enacted: "2026-07-06",
    inForce: "2027-01-01",
    nextDate: { date: "2028-01-01", label: { ko: "프레임워크·독립 감사 의무 시작", en: "Framework and independent-audit duties begin" } },
    summary: {
      ko: "프런티어 AI 개발사에 안전 프레임워크 공개와 사고 신고를 요구하는 주법으로, 미국에서 처음으로 대형 개발사의 독립 외부 감사를 의무화했습니다. 캘리포니아 SB 53, 뉴욕 RAISE법과 구조가 비슷합니다.",
      en: "A state law requiring frontier AI developers to publish safety frameworks and report incidents, and the first in the US to require independent audits of large developers. It resembles California's SB 53 and New York's RAISE Act."
    },
    scope: {
      ko: "10^26 연산을 넘겨 학습한 프런티어 모델 개발사. 프레임워크와 감사 의무는 전년도 매출 5억 달러를 넘는 대형 개발사에 적용됩니다.",
      en: "Developers of frontier models trained with more than 10^26 operations; framework and audit duties apply to large developers with over $500 million in prior-year revenue."
    },
    obligations: {
      ko: [
        "대형 개발사: 프런티어 AI 프레임워크 공개와 매년 갱신 (2028년부터)",
        "대형 개발사: 매년 독립 외부 감사 (2028년부터)",
        "모델 배포 또는 대폭 수정 전 투명성 보고서 게시",
        "중대 안전사고 72시간 내 신고 (사망·중상 위험이 임박하면 24시간 내)",
        "내부고발자 보호"
      ],
      en: [
        "Large developers: publish a frontier AI framework and update it yearly (from 2028)",
        "Large developers: yearly independent third-party audits (from 2028)",
        "Publish a transparency report before deploying or substantially modifying a model",
        "Report critical safety incidents within 72 hours (24 hours if death or serious injury is imminent)",
        "Whistleblower protection"
      ]
    },
    penalties: {
      ko: "법무장관이 첫 위반에 최대 100만 달러, 이후 위반에 최대 300만 달러의 민사 벌금을 청구할 수 있습니다.",
      en: "Civil penalties of up to $1 million for a first violation and $3 million for later ones, enforced by the Attorney General."
    },
    timeline: [
      { date: "2026-07-06", ko: "주지사 서명", en: "Signed by Governor Pritzker" },
      { date: "2027-01-01", ko: "시행", en: "Takes effect" },
      { date: "2028-01-01", ko: "프레임워크·독립 감사 의무 시작", en: "Framework and independent-audit duties begin" }
    ],
    latest: {
      ko: "2027년 1월 1일 시행됐으며, 핵심인 독립 감사 의무는 1년 뒤인 2028년부터 시작됩니다.",
      en: "The law took effect on 1 January 2027; its main novelty, the independent audit, starts a year later."
    },
    sources: [
      { name: "Illinois General Assembly — Public Act 104-0538", url: "https://ilga.gov/documents/legislation/PublicActs/104/104-0538.htm" },
      { name: "Covington — Illinois frontier model safety law", url: "https://www.insideglobaltech.com/2026/07/07/illinois-enacts-frontier-model-safety-law/" },
      { name: "Crowell — SB 315", url: "https://www.crowell.com/en/insights/client-alerts/illinois-imposes-transparency-and-safety-obligations-on-frontier-ai-systems" },
      { name: "DWT — Illinois frontier AI safety law", url: "https://dwt.com/blogs/artificial-intelligence-law-advisor/2026/07/illinois-frontier-ai-safety-law" }
    ]
  },
  {
    id: "us-ct-sb5",
    flag: "🇺🇸",
    region: "americas",
    jurisdiction: { ko: "미국 코네티컷주", en: "Connecticut, US" },
    status: "phased",
    type: { ko: "주법", en: "State law" },
    name: { ko: "코네티컷 온라인 안전·AI법 (SB 5)", en: "Connecticut online safety and AI law (SB 5)" },
    official: "Public Act 26-15",
    authority: { ko: "코네티컷주 법무장관", en: "Connecticut Attorney General" },
    enacted: "2026-06-02",
    inForce: "2026-10-01",
    nextDate: { date: "2027-10-01", label: { ko: "고용 결정용 AI 의무 적용", en: "Employment-decision duties apply" } },
    summary: {
      ko: "AI 동반자 챗봇, 고용 결정용 AI, 프런티어 개발사 내부고발자 보호를 한 법에 담은 코네티컷주의 종합법입니다. 조항별로 2026년 10월부터 2028년까지 단계적으로 적용됩니다.",
      en: "A broad Connecticut law covering AI companion chatbots, AI in employment decisions and whistleblowers at frontier developers. Its parts apply in stages from October 2026 to 2028."
    },
    scope: {
      ko: "코네티컷에서 AI 동반자 챗봇을 제공하거나, 채용 등 고용 결정에 AI를 쓰는 사업자와 그 개발사, 프런티어 AI 개발사.",
      en: "Providers of AI companions, employers using AI in employment decisions and their suppliers, and frontier AI developers."
    },
    obligations: {
      ko: [
        "AI 동반자 챗봇: 자살·자해 신호 대응 절차, AI임을 알리는 고지, 미성년자 보호 (2027년 1월 1일부터)",
        "고용 결정용 AI: 사용 사실 고지와 결정 전 사전 안내 (2027년 10월 1일부터)",
        "개발사: 고용 AI에 관한 자료를 사용 기업에 제공",
        "프런티어 개발사: 재앙적 위험을 알린 내부고발자 보호"
      ],
      en: [
        "AI companions: protocols for signs of suicide or self-harm, notices that the user is talking to AI, protection of minors (from 1 January 2027)",
        "AI in employment decisions: disclosure and notice before the decision (from 1 October 2027)",
        "Developers: supply documentation on employment tools to the companies using them",
        "Frontier developers: protect whistleblowers who report catastrophic risks"
      ]
    },
    penalties: {
      ko: "고용 AI 위반은 불공정거래행위로 보아 법무장관이 집행하며, 2027년 말까지는 60일의 시정 기간이 주어집니다.",
      en: "Employment-AI breaches are treated as unfair trade practices enforced by the Attorney General, with a 60-day cure period until the end of 2027."
    },
    timeline: [
      { date: "2026-06-02", ko: "주지사, 서명 발표", en: "Governor announces signing" },
      { date: "2026-10-01", ko: "일부 조항 시행", en: "First provisions take effect" },
      { date: "2027-01-01", ko: "AI 동반자 챗봇 의무 적용", en: "AI companion rules apply" },
      { date: "2027-10-01", ko: "고용 결정용 AI 의무 적용", en: "Employment-decision duties apply" },
      { date: "2028-01-01", ko: "소셜미디어 미성년자 보호 규칙 적용", en: "Social media rules for minors apply" }
    ],
    latest: {
      ko: "첫 조항은 2026년 10월부터 시행 중이며, AI 동반자 챗봇 의무는 2027년 1월 1일부터 적용됩니다. 다음은 2027년 10월 1일 고용 결정용 AI 의무입니다.",
      en: "The first provisions have applied since October 2026 and the AI companion rules since 1 January 2027; the employment-decision duties follow on 1 October 2027."
    },
    sources: [
      { name: "Connecticut Governor — Public Act 26-15", url: "https://portal.ct.gov/governor/news/press-releases/2026/06-2026/governor-lamont-signs-legislation-establishing-youth-online-safety-protections?language=en_US" },
      { name: "Morrison Foerster — Connecticut's AI law", url: "https://www.mofo.com/resources/insights/260608-connecticut-enacts-sweeping-ai-law" },
      { name: "DLA Piper — Unpacking SB 5", url: "https://www.dlapiper.com/en-us/insights/publications/2026/05/unpacking-connecticuts-new-ai-law" }
    ]
  },
  {
    id: "us-co-admt",
    flag: "🇺🇸",
    region: "americas",
    jurisdiction: { ko: "미국 콜로라도주", en: "Colorado, US" },
    status: "inforce",
    type: { ko: "주법", en: "State law" },
    name: { ko: "콜로라도 자동화 의사결정 기술법 (SB 26-189)", en: "Colorado Automated Decision-Making Technology Act (SB 26-189)" },
    authority: { ko: "콜로라도주 법무장관", en: "Colorado Attorney General" },
    enacted: "2026-05-14",
    inForce: "2027-01-01",
    nextDate: { date: "2027-01-14", label: { ko: "세부 규칙 시행 (예상)", en: "Implementing rules take effect (expected)" } },
    summary: {
      ko: "미국 최초의 포괄적 주 AI법이었던 2024년 콜로라도 AI법은 시행 직전 폐지되었고, 범위를 크게 줄인 새 법으로 대체되었습니다. 새 법은 고용·주거·교육 등 '중대한 결정'에 쓰이는 자동화 의사결정 기술만 규율합니다.",
      en: "Colorado's 2024 AI Act — the first comprehensive state AI law — was repealed just before it took effect and replaced with a much narrower law covering only automated decision-making technology used in 'consequential decisions' such as jobs, housing and education."
    },
    scope: {
      ko: "고용, 주거, 교육, 금융 등 중대한 결정에 실질적 영향을 미치는 ADMT의 개발자·배포자. HIPAA 대상 기관, FDA 감독 의료기기 등은 예외.",
      en: "Developers and deployers of ADMT that materially influences consequential decisions in areas such as employment, housing, education and lending. HIPAA-covered entities and FDA-regulated devices are carved out."
    },
    obligations: {
      ko: [
        "ADMT 사용 사전 고지, 불리한 결정 후 30일 이내 설명 (§6-1-1704)",
        "불리한 결정에 대한 사람의 재검토 기회 (상업적으로 합리적인 범위, §6-1-1705)",
        "개발자의 기술 문서 제공과 개발자·배포자의 3년 기록 보관 (§§6-1-1702, 1703)",
        "기존 주 차별금지법을 ADMT에 그대로 적용 (별도의 주의의무는 삭제)",
        "구법의 위험관리 프로그램·영향평가 의무 삭제"
      ],
      en: [
        "Notice before ADMT is used, and an explanation within 30 days of an adverse decision (§6-1-1704)",
        "A chance for meaningful human review of adverse decisions, where commercially reasonable (§6-1-1705)",
        "Developers must supply technical documentation; developers and deployers keep records for three years (§§6-1-1702, 1703)",
        "Existing state anti-discrimination law applies to ADMT (the separate duty of care is gone)",
        "The old risk-management programme and impact-assessment duties are removed"
      ]
    },
    penalties: {
      ko: "법무장관 집행. 개인의 소송권은 없습니다.",
      en: "Attorney General enforcement; no private right of action."
    },
    timeline: [
      { date: "2024-05-17", ko: "구 콜로라도 AI법(SB 24-205) 서명", en: "Original Colorado AI Act (SB 24-205) signed" },
      { date: "2025-08", ko: "특별회기: 시행일을 2026년 6월 30일로 연기", en: "Special session delays effective date to 30 June 2026" },
      { date: "2026-04-27", ko: "연방 판사, 구법 집행 정지", en: "Federal magistrate judge stays enforcement of the old law" },
      { date: "2026-05-14", ko: "SB 26-189 서명, 구법 폐지·대체", en: "SB 26-189 signed, repealing and replacing the old law" },
      { date: "2026-12-09", ko: "법무부, 세부 규칙 최종본 제출", en: "Department of Law files final implementing rules" },
      { date: "2026-12-11", ko: "법무장관, 시행 후 첫 3개월 집행 유예 방침 발표", en: "Attorney General says the ADMT Act will not be enforced for its first three months" },
      { date: "2026-12-23", ko: "미 연방 법무부, 구법(SB 24-205) 소송 자진 취하", en: "US Justice Department voluntarily dismisses its suit against the old law (SB 24-205)" },
      { date: "2027-01-01", ko: "새 법 시행", en: "New law takes effect" },
      { date: "2027-01-14", ko: "세부 규칙 시행 (예상)", en: "Implementing rules take effect (expected)" }
    ],
    latest: {
      ko: "새 ADMT법은 2027년 1월 1일 시행됐습니다. FTC는 개정 후에도 충분하지 않다는 입장을 밝혔고, 콜로라도는 연방 선점 논쟁의 대표 사례가 되었습니다. 주 법무부는 2026년 12월 9일 세부 규칙 최종본을 제출했고, 법무장관은 12월 11일 시행 후 첫 3개월 동안은 집행하지 않겠다고 밝혔습니다. 미 연방 법무부는 12월 23일 구법 폐지를 이유로 소송을 취하했지만, 향후 소송 가능성은 열어 두었습니다.",
      en: "The new ADMT Act took effect on 1 January 2027. The FTC has said even the narrowed law goes too far, making Colorado a test case in the federal preemption fight. The state filed its final implementing rules on 9 December 2026, and on 11 December the Attorney General said the ADMT Act will not be enforced for its first three months. On 23 December the US Justice Department dropped its suit because the old law had been repealed, but kept the option to sue again."
    },
    sources: [
      { name: "Colorado Attorney General — rulemaking", url: "https://coag.gov/ai/" },
      { name: "US DOJ — suit dismissed (23 Dec 2026)", url: "https://www.justice.gov/opa/pr/justice-department-secures-relief-colorados-algorithmic-discrimination-law" },
      { name: "Ogletree — rules take effect 14 Jan 2027 amid AG concerns (Dec 2026)", url: "https://ogletree.com/insights-resources/blog-posts/colorado-ai-rules-take-effect-january-14-2027-amid-ag-concerns/" },
      { name: "Colorado General Assembly — SB 26-189", url: "https://leg.colorado.gov/bills/SB26-189" },
      { name: "Covington — Colorado ADMT rules (Dec 2026)", url: "https://www.insideprivacy.com/state-privacy/colorado-adopts-admt-rules-key-requirements-for-deployers-and-developers-of-admt/" },
      { name: "DLA Piper — Colorado pulls back", url: "https://www.dlapiper.com/insights/publications/2026/05/colorado-pulls-back-on-ai-regulation" },
      { name: "Morrison Foerster — Colorado hits reset", url: "https://www.mofo.com/resources/insights/260515-colorado-hits-reset-ai-regulation" },
      { name: "Lowenstein — effective 1 Jan 2027", url: "https://www.lowenstein.com/news-insights/publications/client-alerts/colorados-ai-landscape-how-b2c-companies-should-navigate-uncertainty-as-enforcement-civil-suits-and-federal-action-converge-data-privacy" }
    ]
  },
  {
    id: "br-pl-2338",
    flag: "🇧🇷",
    region: "americas",
    jurisdiction: { ko: "브라질", en: "Brazil" },
    status: "pending",
    type: { ko: "법안", en: "Bill" },
    name: { ko: "브라질 AI 법안 (PL 2338/2023)", en: "Brazil AI Bill (PL 2338/2023)" },
    authority: { ko: "국가데이터보호청(ANPD) 중심의 국가 AI 체계 (제안)", en: "Proposed national AI system coordinated by the data-protection authority (ANPD)" },
    summary: {
      ko: "EU AI법과 유사한 위험 기반 AI 법안으로, 2024년 12월 상원을 만장일치로 통과했습니다. 2026년 선거 일정 등으로 표결이 계속 미뤄지다가, 2026년 12월 하원이 긴급 처리를 의결해 본회의에서 바로 표결할 수 있게 됐습니다.",
      en: "A risk-based AI bill modelled on the EU AI Act that passed the Senate unanimously in December 2024. Votes kept slipping, partly because of the 2026 election, until the Chamber of Deputies approved urgency in December 2026, allowing a direct plenary vote."
    },
    scope: {
      ko: "브라질 내 AI 시스템의 개발·배포·사용 전반 (법안 기준).",
      en: "Development, deployment and use of AI systems in Brazil (as drafted)."
    },
    obligations: {
      ko: [
        "최소위험부터 용납할 수 없는 위험까지 위험 등급 분류",
        "고위험 AI의 영향평가와 거버넌스 의무",
        "AI 학습에 사용된 저작물에 대한 권리자 보상 협상, 연구 목적 예외",
        "국가 AI 규제·거버넌스 체계(SIA) 신설 (PL 6237/2025 병합)"
      ],
      en: [
        "Risk tiers from minimal to unacceptable",
        "Impact assessments and governance duties for high-risk AI",
        "AI developers must negotiate payment with rights holders for training data, with a research exemption",
        "A National System for AI Regulation and Governance (SIA), via the attached bill PL 6237/2025"
      ]
    },
    penalties: {
      ko: "법안은 행정 제재를 규정하지만 아직 법이 아닙니다. 현재는 개인정보보호법(LGPD) 등 기존 법률이 적용됩니다.",
      en: "The bill sets administrative sanctions but is not law. Today, existing laws such as the LGPD data-protection law apply."
    },
    timeline: [
      { date: "2023-05-03", ko: "상원 발의", en: "Introduced in the Senate" },
      { date: "2024-12-10", ko: "상원 통과", en: "Passed by the Senate" },
      { date: "2025-04", ko: "하원 AI 특별위원회 구성", en: "Chamber of Deputies creates special AI committee" },
      { date: "2026-03", ko: "정부안 PL 6237/2025 병합", en: "Government bill PL 6237/2025 attached" },
      { date: "2026-05-27", ko: "예정됐던 본회의 표결 무산", en: "Planned plenary vote does not happen" },
      { date: "2026-12-15", ko: "하원 본회의 안건에 포함 (당일 표결은 없었음)", en: "Placed on the Chamber's plenary agenda (not voted that day)" },
      { date: "2026-12-16", ko: "하원, 긴급 처리 가결 (찬성 298, 반대 154). 법안 표결은 아직", en: "Chamber approves urgency, 298 to 154; the bill itself is not yet voted on" },
      { date: "2026-12-17", ko: "예정된 표결이 미뤄짐. 상원의장, 12월 21일 처리 예고", en: "Planned vote slips; Senate President says it will be taken up on 21 December" },
      { date: "2026-12-21", ko: "하원, 표결을 다시 미루고 2027년 2월에 다루기로", en: "Chamber delays the vote again, to February 2027" }
    ],
    latest: {
      ko: "하원이 2026년 12월 16일 긴급 처리 요청을 찬성 298, 반대 154로 통과시켜 본회의에서 바로 표결할 수 있게 됐지만, 12월 17일과 21일 두 차례 표결이 미뤄졌습니다. 학습 데이터 저작권 보상과 과징금 수준 등을 두고 이견이 남아, 정기 회기가 재개되는 2027년 2월에 다루기로 했습니다. 하원이 내용을 고치면 상원이 다시 심의해야 합니다.",
      en: "The Chamber approved urgency on 16 December 2026 by 298 votes to 154, so the bill can go straight to a plenary vote, but votes planned for 17 and 21 December were both put off. With disagreement over issues such as copyright payment for training data and the level of fines, deputies agreed to take it up in February 2027, when the regular session resumes. If deputies change the text, it goes back to the Senate."
    },
    sources: [
      { name: "Metrópoles — vote moved to February 2027 (Dec 2026)", url: "https://www.metropoles.com/brasil/apos-impasse-camara-decide-adiar-votacao-do-marco-legal-da-ia" },
      { name: "Mobile Time — vote postponed (Dec 2026)", url: "https://mobiletime.com.br/noticias/18/12/2026/marco-legal-de-ia-adia" },
      { name: "Congresso em Foco — urgency approved (Dec 2026)", url: "https://www.congressoemfoco.com.br/noticia/132542/com-relatorio-pendente-camara-aprova-urgencia-ao-marco-legal-da-ia" },
      { name: "Câmara dos Deputados — plenary agenda (Dec 2026)", url: "https://www.camara.leg.br/noticias/1329503-camara-pode-votar-propostas-de-combate-a-violencia-contra-a-mulher" },
      { name: "TozziniFreire — without a legal framework (Aug 2026)", url: "https://tozzinifreire.com.br/en/artigos/sem-marco-legal-anpd-e-setores-avancam-na-regulacao-da-ia" },
      { name: "Chambers — Brazil AI 2026", url: "https://chambers.com/practice-guides/guides/artificial-intelligence-2026/brazil/trends-and-developments" }
    ]
  },
  {
    id: "ca-ai-strategy",
    flag: "🇨🇦",
    region: "americas",
    jurisdiction: { ko: "캐나다", en: "Canada" },
    status: "notenacted",
    type: { ko: "국가 전략 (AI법 폐기)", en: "National strategy (AI act abandoned)" },
    name: { ko: "캐나다 AI 정책: AIDA 폐기와 'AI for All' 전략", en: "Canada: AIDA abandoned, 'AI for All' strategy" },
    authority: { ko: "AI·디지털혁신부 장관", en: "Minister of Artificial Intelligence and Digital Innovation" },
    summary: {
      ko: "캐나다의 첫 AI법안(AIDA)은 2025년 1월 의회 정회로 폐기되었습니다. 새 정부는 AIDA를 그대로 되살리지 않고, 2026년 6월 국가 AI 전략 'AI for All'과 개인정보·온라인 안전 관련 법안으로 접근하고 있습니다.",
      en: "Canada's first AI bill (AIDA) died when Parliament was prorogued in January 2025. The new government won't revive it wholesale; instead it launched the 'AI for All' strategy in June 2026 alongside privacy and online-safety bills."
    },
    scope: {
      ko: "현재 AI 전용 법은 없으며, 개인정보보호법과 분야별 규정이 적용됩니다.",
      en: "No AI-specific law; privacy law and sector rules apply."
    },
    obligations: {
      ko: [
        "AI 전용 의무 없음",
        "2026년 6월: AI 관련 4개 법안(개인정보, 온라인 위해 등) 의회 제출",
        "2026년 7월: AI 투명성에 관한 공개 의견수렴 시작",
        "합의되지 않은 성적 딥페이크 유포 형사처벌 법안 제출"
      ],
      en: [
        "No AI-specific obligations yet",
        "June 2026: four AI-related bills (privacy, online harms and more) before Parliament",
        "July 2026: public consultation on AI transparency launched",
        "A bill criminalising non-consensual sexual deepfakes has been tabled"
      ]
    },
    penalties: {
      ko: "AI 전용 제재는 없습니다.",
      en: "No AI-specific penalties."
    },
    timeline: [
      { date: "2025-01-06", ko: "의회 정회로 AIDA 폐기", en: "AIDA dies when Parliament is prorogued" },
      { date: "2025-05-13", ko: "첫 AI 전담 장관 임명", en: "First AI minister appointed" },
      { date: "2026-06-04", ko: "국가 AI 전략 'AI for All' 발표", en: "'AI for All' national AI strategy launched" },
      { date: "2026-06-15", ko: "개인정보 법안 C-36 발의 (자동화 결정 설명권 포함)", en: "Privacy bill C-36 tabled, with a right to explanation of automated decisions" },
      { date: "2026-07-23", ko: "AI 투명성 공개 의견수렴 시작", en: "Public consultation on AI transparency opens" },
      { date: "2026-11-30", ko: "C-36 하원 2독회 토론 시작", en: "Second-reading debate on C-36 begins" }
    ],
    latest: {
      ko: "정부는 규제에 '과도하게 치중하지 않겠다'는 입장을 유지하고 있으며, 포괄적 AI법 일정은 정해지지 않았습니다.",
      en: "The government says it won't 'over-index' on regulation, and there is no timeline for a comprehensive AI law."
    },
    sources: [
      { name: "Parliament of Canada — Bill C-36", url: "https://www.parl.ca/legisinfo/en/bill/45-1/c-36" },
      { name: "Baker McKenzie — Canada AI strategy", url: "https://www.bakermckenzie.com/en/insight/publications/2026/06/canada-federal-government-releases-refreshed-national-ai-strategy" },
      { name: "Government of Canada — AI transparency consultation", url: "https://www.canada.ca/en/innovation-science-economic-development/news/2026/07/government-of-canada-launches-public-consultation-on-ai-transparency.html" }
    ]
  },

  /* ───────────────────────── INTERNATIONAL ───────────────────────── */
  {
    id: "coe-ai-convention",
    flag: "🌐",
    region: "intl",
    jurisdiction: { ko: "유럽평의회 (국제조약)", en: "Council of Europe (treaty)" },
    status: "pending",
    type: { ko: "국제조약", en: "International treaty" },
    name: { ko: "유럽평의회 AI 기본협약", en: "Council of Europe Framework Convention on AI" },
    official: "CETS No. 225",
    authority: { ko: "유럽평의회, 당사국", en: "Council of Europe; parties to the treaty" },
    enacted: "2024-09-05",
    summary: {
      ko: "AI에 관한 세계 최초의 법적 구속력 있는 국제조약으로, AI 시스템 전 생애주기가 인권·민주주의·법치와 부합하도록 요구합니다. 유럽 밖 국가도 가입할 수 있으며, EU가 비준했습니다.",
      en: "The first legally binding international treaty on AI, requiring that the whole AI lifecycle respect human rights, democracy and the rule of law. Countries outside Europe can join, and the EU has ratified it."
    },
    scope: {
      ko: "당사국의 공공 부문 AI 활동, 그리고 당사국이 선택한 방식에 따른 민간 부문 AI 활동.",
      en: "Public-sector AI activities of the parties, and private-sector activities in the way each party chooses."
    },
    obligations: {
      ko: [
        "AI 활동이 인권, 민주적 절차, 법치를 침해하지 않도록 조치",
        "위험·영향 평가 및 완화",
        "AI로 영향받는 사람에 대한 절차적 보장과 구제 수단",
        "투명성, 감독, 책임성 확보"
      ],
      en: [
        "Ensure AI activities don't undermine human rights, democratic processes or the rule of law",
        "Assess and mitigate risks and impacts",
        "Procedural safeguards and remedies for people affected by AI",
        "Transparency, oversight and accountability"
      ]
    },
    penalties: {
      ko: "조약 자체에 제재는 없으며, 당사국이 국내법으로 이행합니다.",
      en: "No sanctions in the treaty itself; parties implement it through national law."
    },
    timeline: [
      { date: "2024-05-17", ko: "각료위원회 채택", en: "Adopted by the Committee of Ministers" },
      { date: "2024-09-05", ko: "서명 개방 (빌뉴스)", en: "Opened for signature in Vilnius" },
      { date: "2026-05-15", ko: "EU 비준 (EU AI법으로 이행)", en: "EU ratifies, implementing through the EU AI Act" },
      { date: "2026-12-11", ko: "알바니아 비준", en: "Albania ratifies" }
    ],
    latest: {
      ko: "발효하려면 5개국(유럽평의회 회원국 3개국 이상) 비준이 필요하며, 최근 확인 기준 아직 발효 전입니다.",
      en: "It enters into force after five ratifications, including at least three Council of Europe members. At last check it was not yet in force."
    },
    sources: [
      { name: "Council of Europe — Framework Convention", url: "https://www.coe.int/web/artificial-intelligence/the-framework-convention-on-artificial-intelligence" },
      { name: "Council of Europe — EU ratification", url: "https://www.coe.int/en/web/artificial-intelligence/-/european-union-ratifies-the-council-of-europe-framework-convention-on-artificial-intelligence" },
      { name: "Council of Europe Treaty Office — December changes", url: "https://www.coe.int/web/conventions/December" }
    ]
  }
];
