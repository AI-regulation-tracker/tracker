// News feed + key dates. Add new updates at the top of TRACKER_ENTRIES.
// Fields: id, date (YYYY-MM-DD), reg (regulation id from regulations.js, optional),
// region (europe | asia | americas | intl), category (law | guidance | enforcement | policy),
// importance (1-3), title {ko,en}, summary {ko,en}, source {name,url}
window.TRACKER_META = {
  lastUpdated: "2027-01-01",
  deadlines: [
    { date: "2027-01-01", reg: "us-ny-raise", label: { ko: "뉴욕 RAISE법 시행", en: "New York RAISE Act takes effect" } },
    { date: "2027-01-01", reg: "us-co-admt", label: { ko: "콜로라도 ADMT법 시행", en: "Colorado ADMT Act takes effect" } },
    { date: "2027-01-01", reg: "us-il-sb315", label: { ko: "일리노이 AI 안전조치법 시행", en: "Illinois AI Safety Measures Act takes effect" } },
    { date: "2027-01-01", label: { ko: "뉴욕 미성년자 AI 챗봇 보호법 시행", en: "New York law on AI chatbots and minors takes effect" } },
    { date: "2027-01-01", reg: "us-ct-sb5", label: { ko: "코네티컷 AI 동반자 챗봇 의무 적용", en: "Connecticut AI companion rules apply" } },
    { date: "2027-01-01", label: { ko: "캘리포니아 CCPA 자동화 의사결정 규칙 준수 시작", en: "California CCPA rules on automated decisions apply" } },
    { date: "2027-01-08", reg: "eu-ai-act", label: { ko: "EU AI법 신규 금지 조항 지침 초안 의견 마감", en: "Comments close on EU draft guidelines for the new AI Act bans" } },
    { date: "2027-01-14", reg: "us-co-admt", label: { ko: "콜로라도 ADMT·챗봇 세부 규칙 시행 (예상)", en: "Colorado ADMT and chatbot rules take effect (expected)" } },
    { date: "2027-01-15", reg: "eu-ai-act", label: { ko: "EU 기본권 영향평가 양식 초안 의견 마감", en: "Comments close on EU draft fundamental rights impact assessment template" } },
    { date: "2027-01-15", reg: "in-it-rules-sgi", label: { ko: "인도 AI 규제 프레임워크 협의안 의견 마감 (MyGov 포털은 1월 31일로 표시, 확정 전)", en: "Comments close on India's AI regulatory framework consultation paper (MyGov portal shows 31 Jan; TBC)" } },
    { date: "2027-01-22", reg: "kr-ai-basic-act", label: { ko: "한국 AI기본법 과태료 계도기간 종료 예상 (연장 검토 중, 확정 전)", en: "Korea AI Basic Act fine grace period expected to end (extension under review; TBC)" } },
    { date: "2027-01-26", reg: "uk-approach", label: { ko: "영국 AI 챗봇 온라인안전법 적용안 의견 마감", en: "UK consultation on AI chatbots and the Online Safety Act closes" } },
    { date: "2027-02-09", label: { ko: "미 하원 에너지·상무위원회, AI 기업 CEO 청문회", en: "US House Energy and Commerce hearing with AI company CEOs" } },
    { date: "2027-03-01", reg: "vn-ai-law", label: { ko: "베트남 기존 고위험 AI 의무 준수 기한 (의료·교육·금융 제외)", en: "Vietnam deadline for existing high-risk AI (outside healthcare, education and finance)" } },
    { date: "2027-03-09", label: { ko: "한국 개인정보 보호법 AI 개발 특례 시행", en: "Korea's PIPA exception for AI development takes effect" } },
    { date: "2027-04-21", reg: "kr-ai-basic-act", label: { ko: "개정 AI기본법 시행: 공공 재원 학습데이터 제공 의무", en: "Korea: duty to share publicly funded AI training data applies" } },
    { date: "2027-07-01", label: { ko: "캘리포니아 SB 947 시행: 자동화 단독 해고·징계 금지", en: "California SB 947: no firing or discipline by automated system alone" } },
    { date: "2027-09-01", reg: "vn-ai-law", label: { ko: "베트남 기존 의료·교육·금융 AI 유예 종료", en: "Vietnam grace for legacy healthcare, education and finance AI ends" } },
    { date: "2027-10-01", reg: "us-ct-sb5", label: { ko: "코네티컷 고용 AI 고지 의무 적용", en: "Connecticut notice duties for AI in employment decisions apply" } },
    { date: "2027-12-02", reg: "eu-ai-act", label: { ko: "EU AI법 부속서 III 고위험 의무 적용", en: "EU AI Act Annex III high-risk obligations apply" } },
    { date: "2028-01-01", reg: "us-il-sb315", label: { ko: "일리노이 프런티어 AI 독립 감사 의무 시작", en: "Illinois independent audits of frontier AI begin" } },
    { date: "2028-08-02", reg: "eu-ai-act", label: { ko: "EU AI법 제품 내장형 고위험 의무 적용", en: "EU AI Act high-risk rules for AI in regulated products apply" } }
  ]
};
window.TRACKER_ENTRIES = [
  {
    id: "us-2027-01-state-laws", date: "2027-01-01", reg: "us-ny-raise", region: "americas", category: "law", importance: 3,
    title: { ko: "뉴욕 RAISE법·일리노이 AI 안전조치법·콜로라도 ADMT법 등 미국 주 AI법 1월 1일 일제히 시행", en: "New York's RAISE Act, Illinois' AI Safety Measures Act, Colorado's ADMT Act and other state AI laws take effect on 1 January" },
    summary: { ko: "2027년 1월 1일 뉴욕 RAISE법과 일리노이 AI 안전조치법이 시행돼 프런티어 AI 개발사에 안전 프레임워크 공개와 사고 보고 등의 의무가 생겼고, 일리노이의 독립 감사 의무는 2028년부터 적용됩니다. 같은 날 고용·주거·교육·금융 등 중대한 결정에 쓰이는 자동화 의사결정 기술(ADMT)을 규율하는 콜로라도 ADMT법과 코네티컷의 AI 동반자 챗봇 의무도 적용되기 시작했습니다. 콜로라도 법무장관은 시행 후 첫 3개월 동안은 ADMT법을 집행하지 않겠다고 밝힌 바 있습니다.", en: "On 1 January 2027 New York's RAISE Act and Illinois' AI Safety Measures Act took effect, requiring frontier AI developers to publish safety frameworks and report incidents, among other duties; Illinois' independent audits start in 2028. The same day Colorado's ADMT Act, covering automated decision-making technology used in consequential decisions such as jobs, housing, education and lending, and Connecticut's rules for AI companion chatbots began to apply. Colorado's Attorney General has said the ADMT Act will not be enforced for its first three months." },
    impact: { ko: "뉴욕·일리노이에서 모델을 제공하는 프런티어 AI 개발사(특히 매출 5억 달러 초과 대형 개발사)는 프레임워크 공개와 사고 보고 체계를 갖춰야 하고, 콜로라도에서 중대한 결정에 ADMT를 쓰는 기업은 사전 고지·설명·재검토 절차를 마련해야 합니다.", en: "Frontier AI developers serving New York or Illinois, especially large developers with over $500 million in revenue, need published frameworks and incident reporting in place, and companies using ADMT for consequential decisions in Colorado need notice, explanation and human-review procedures." },
    source: { name: "Wiley — RAISE Act takes effect 1 January 2027", url: "https://www.wiley.law/alert-New-York-Finalizes-RAISE-Act-for-Frontier-AI-Models-Law-Takes-Effect-January-1-2027" }
  },
  {
    id: "us-2026-12-house-hearing", date: "2026-12-29", reg: "us-eo-14365", region: "americas", category: "policy", importance: 2,
    title: { ko: "미 하원 에너지·상무위원회, 2월 9일 프런티어 AI 기업 CEO 5명 청문회 개최", en: "US House Energy and Commerce Committee sets 9 February hearing with five frontier AI CEOs" },
    summary: { ko: "차기 하원 에너지·상무위원장인 프랭크 펄론 의원은 12월 29일 위원회가 2027년 2월 9일 앤트로픽, 구글·알파벳, 메타, 오픈AI, 스페이스X의 CEO가 출석하는 청문회를 연다고 발표했습니다. 펄론 의원은 의회가 AI 규칙을 정해야 하며 이들 기업이 그 과정에 참여하기를 바란다고 밝혔습니다. 청문회 자체가 법을 만드는 것은 아니지만, 연방 AI 입법과 주법 선점 논의의 흐름을 보여 줄 자리입니다.", en: "On 29 December Frank Pallone, the incoming chair of the House Energy and Commerce Committee, announced that the committee will hold a hearing on 9 February 2027 with the CEOs of Anthropic, Google and Alphabet, Meta, OpenAI and SpaceX. Pallone said Congress should set rules for AI and that he hopes these companies will take part. A hearing does not make law, but it will signal where federal AI legislation and the debate over pre-empting state laws are heading." },
    source: { name: "House Energy and Commerce Committee Democrats", url: "https://democrats-energycommerce.house.gov/media/press-releases/pallone-announces-february-9-hearing-ai-ceos" }
  },
  {
    id: "cn-2026-12-ai-law-draft", date: "2026-12-28", reg: "cn-genai-measures", region: "asia", category: "law", importance: 3,
    title: { ko: "중국, 첫 포괄적 'AI법' 초안 전인대 상무위원회 1차 심의 착수", en: "China sends its first comprehensive AI law to the top legislature for a first reading" },
    summary: { ko: "국무원이 제출한 '인공지능법' 초안이 12월 28일 개막한 제14기 전인대 상무위원회 제26차 회의에서 1차 심의에 들어갔습니다. 신화통신에 따르면 초안은 6개 장 81개 조로 AI 발전·거버넌스·국제협력을 다루며, 분야·등급별로 차등 규제하는 체계를 도입하고 안전 의무를 다하지 않은 경우의 법적 책임을 정합니다. 초안 전문은 아직 공개되지 않았고, 1차 심의만으로는 법이 되지 않습니다.", en: "A draft Artificial Intelligence Law submitted by the State Council went to its first reading at the 26th session of the 14th NPC Standing Committee, which opened on 28 December. According to Xinhua, the draft has 81 articles in six chapters covering AI development, governance and international cooperation; it sets up a tiered, category-based regulatory system and legal liability for failing to meet safety obligations. The full text has not been published, and a first reading does not make it law." },
    impact: { ko: "중국에서 AI 서비스를 제공하는 기업은 지금은 생성형 AI 잠정 방법과 AI 생성물 표시 규정을 계속 지키면서, 초안 공개와 의견수렴 일정을 지켜봐야 합니다.", en: "Companies offering AI services in China must keep complying with the generative AI measures and labelling rules for now, and should watch for publication of the draft text and any comment period." },
    source: { name: "China Daily Asia (Xinhua)", url: "https://www.chinadailyasia.com/hk/article/644870" }
  },
  {
    id: "kr-2026-12-pipc-agentic", date: "2026-12-28", region: "asia", category: "guidance", importance: 2,
    title: { ko: "개인정보위, 'AI 에이전트' 첫 개인정보 처리 안내서 발표", en: "Korea's privacy regulator issues its first guide on personal data and AI agents" },
    summary: { ko: "개인정보보호위원회는 12월 28일 '에이전틱 AI 개인정보 처리 안내서'를 내고, AI 에이전트가 스스로 작업하더라도 처리 목적과 범위를 실질적으로 정하는 운영 사업자가 개인정보처리자로서 보호 책임을 진다고 밝혔습니다. 에이전트는 작업에 필요한 정보만 쓰고, 이용자가 에이전트가 기억한 정보를 보고 고치고 지울 수 있어야 하며, 결제나 대량 삭제처럼 되돌리기 어려운 작업은 미리 이용자 의사를 확인하도록 권고했습니다. 새 법적 의무를 만드는 것은 아니지만 현행 개인정보 보호법에 근거한 원칙이며, 해외 사업자에게도 적용됩니다.", en: "On 28 December the Personal Information Protection Commission published a guide on personal data processing by agentic AI. It says the company that in practice decides the purpose and scope of processing is the data controller even when an agent acts on its own. Agents should use only the data a task needs, users should be able to view, edit and delete what an agent remembers, and the user's intent should be confirmed before hard-to-reverse actions such as payments or mass deletion. The guide creates no new legal duties but applies principles of the current Personal Information Protection Act, including to foreign providers." },
    source: { name: "이투데이", url: "https://www.etoday.co.kr/news/view/2665819" }
  },
  {
    id: "us-2026-12-chip-export", date: "2026-12-27", region: "americas", category: "law", importance: 2,
    title: { ko: "트럼프, AI 칩 수출통제 강화법에 서명 거부…서명 없이 법률로 성립시키기로", en: "Trump refuses to sign AI chip export-control bill but will let it become law" },
    summary: { ko: "트럼프 대통령은 12월 27일 의회를 통과한 '2026 수출통제 현대화법'이 불필요하고 대중국 관계를 해친다며 서명하지 않겠다고 밝혔지만, 거부권은 행사하지 않고 서명 없이 법률이 되도록 두겠다고 했습니다. 이 법은 수출되는 첨단 AI 칩에 위치 확인 기술 등 우회 수출 방지 장치를 요구하고, 대중국 칩 판매 승인 시 의회 통보를 의무화하며, 엔비디아 블랙웰 칩의 중국 판매를 금지하고 수출통제 위반 처벌을 강화합니다.", en: "On 27 December President Trump said he would not sign the Export Controls Modernization Act of 2026, calling it unnecessary and harmful to relations with China, but that he would let it become law without his signature rather than veto it. The act requires exported advanced AI chips to carry location verification or other safeguards against diversion, makes the administration notify Congress when certain chip sales to China are approved, bans sales of Nvidia's Blackwell chips to China and raises penalties for export-control violations." },
    source: { name: "CNBC", url: "https://www.cnbc.com/2026/12/27/trump-chip-export-control-bill.html" }
  },
  {
    id: "in-2026-12-consultation", date: "2026-12-24", reg: "in-it-rules-sgi", region: "asia", category: "policy", importance: 2,
    title: { ko: "인도 전자정보기술부, AI 규제 프레임워크 협의안 공개", en: "India's IT ministry opens consultation on a regulatory framework for AI" },
    summary: { ko: "인도 전자정보기술부(MeitY)는 12월 24일 자 협의안에서 기존 법으로 AI 위험에 충분히 대응할 수 있는지, 별도 AI법이나 부문별 규제가 필요한지 등을 26개 질문으로 묻고 있습니다. AI 가치사슬 전반의 책임 분담, AI 에이전트, 프런티어 모델 출시 전 평가, AI 안전연구소의 역할 등이 쟁점이며, 정부의 최종 결정이 아니라는 점을 문서에 밝혔습니다. 협의안은 2027년 1월 15일까지 의견을 받는다고 적었지만 MyGov 포털은 1월 31일로 표시하고 있습니다.", en: "In a consultation paper dated 24 December, India's Ministry of Electronics and IT (MeitY) asks 26 questions, including whether existing laws are enough to deal with AI risks or whether a dedicated AI law or sector rules are needed. Topics include how duties are split across the AI value chain, AI agents, pre-release testing of frontier models and the role of an AI Safety Institute; the paper says it is not a final government decision. It sets a comment deadline of 15 January 2027, while the MyGov portal shows 31 January." },
    source: { name: "MeitY — Consultation paper (PDF)", url: "https://www.meity.gov.in/static/uploads/2026/12/39be1989d4b9e7bbf5232c02ea4886ee.pdf" }
  },
  {
    id: "us-co-2026-12-doj-drop", date: "2026-12-23", reg: "us-co-admt", region: "americas", category: "enforcement", importance: 2,
    title: { ko: "미 법무부, 콜로라도 구 AI법 소송 취하", en: "US Justice Department drops its suit against Colorado's old AI law" },
    summary: { ko: "법무부는 12월 23일 콜로라도가 '알고리즘 차별' 조항을 담은 구 AI법(SB 24-205)을 폐지했다는 이유로 xAI 소송에 참가해 제기했던 소를 자진 취하했고, xAI도 소송을 취하했습니다. 취하는 향후 소송을 막지 않는 방식이며, 법무부는 주의 AI 규제를 계속 지켜보겠다고 밝혔습니다. 대체 입법인 ADMT법은 2027년 1월 1일 시행됩니다.", en: "On 23 December the Justice Department voluntarily dismissed the complaint it had filed in xAI's case after Colorado repealed its old AI Act (SB 24-205) with its 'algorithmic discrimination' provisions; xAI has also dropped its suit. The dismissal is without prejudice, and the Department said it will keep watching state efforts to regulate AI. The replacement ADMT Act takes effect on 1 January 2027." },
    source: { name: "US Department of Justice", url: "https://www.justice.gov/opa/pr/justice-department-secures-relief-colorados-algorithmic-discrimination-law" }
  },
  {
    id: "nl-2026-12-meta-glasses", date: "2026-12-24", region: "europe", category: "enforcement", importance: 2,
    title: { ko: "네덜란드 법원, 메타 카메라 안경 판매 금지·AI 학습 이용 금지 결정", en: "Dutch court bans sales of Meta camera glasses and their use for AI training" },
    summary: { ko: "암스테르담 지방법원은 12월 24일 Offlimits·The Firewall 재단과 소비자단체 Consumentenbond가 낸 가처분 사건에서, 카메라가 달린 메타 스마트 안경을 네덜란드에서 즉시 판매하지 못하게 하고 네덜란드 거주자를 찍은 녹화물을 AI 모델 학습에 쓰지 말라고 명령했습니다. 법원은 주변 사람이 모르게 촬영돼 개인정보가 대규모로 침해될 위험을 근거로 들었고, 위반 시 하루 10만 유로의 강제금을 정했습니다. 메타는 항소하겠다고 밝혔습니다.", en: "On 24 December the Amsterdam District Court, in summary proceedings brought by the Offlimits and The Firewall foundations and the consumer group Consumentenbond, ordered Meta to stop offering its camera-equipped smart glasses in the Netherlands with immediate effect and barred it from using recordings of people in the Netherlands to train AI models. The court pointed to the risk of large-scale privacy violations from filming bystanders without their knowledge and set penalties of €100,000 per day for non-compliance; Meta said it will appeal." },
    source: { name: "TechCrunch", url: "https://techcrunch.com/2026/12/24/dutch-court-bans-sale-of-meta-pervert-glasses-citing-public-privacy-risks/" }
  },
  {
    id: "us-2026-12-wh-memo", date: "2026-12-22", reg: "us-eo-14365", region: "americas", category: "policy", importance: 2,
    title: { ko: "백악관 AI 태스크포스, 기존 법으로 AI 위험 단속하라는 메모 발표", en: "White House AI task force tells agencies to use existing laws against AI risks" },
    summary: { ko: "새 규칙을 만들지는 않고, 아동·가족 보호, 사기·금융범죄, 사이버 공격·핵심 기반시설, 국가안보 등 분야에서 법무부·재무부·FTC 등이 이미 가진 권한을 적극 집행하라고 요구했습니다. FTC는 AI 성능·안전성에 관한 허위·과장 주장을 단속하게 되며, 메모는 필요하면 규정을 고치거나 새로 만드는 방안도 검토하라고 했습니다.", en: "The memo creates no new rules. It asks agencies such as the Justice Department, Treasury and the FTC to enforce the powers they already have on AI harms to children and families, fraud and financial crime, cyberattacks and critical infrastructure, and national security; the FTC is to act on false or misleading claims about AI performance or safety. It also asks agencies to consider updating rules or issuing new ones where needed." },
    source: { name: "Bloomberg Government", url: "https://news.bgov.com/bloomberg-government-news/white-house-urges-agencies-to-enforce-weigh-updating-ai-rules" }
  },
  {
    id: "br-2026-12-feb", date: "2026-12-21", reg: "br-pl-2338", region: "americas", category: "law", importance: 2,
    title: { ko: "브라질 AI 법안 하원 표결, 2027년 2월로 다시 연기", en: "Brazil's Chamber delays the AI bill vote again, to February 2027" },
    summary: { ko: "하원은 12월 21일 PL 2338/2023 표결을 다시 미루고, 정기 회기가 재개되는 2027년 2월에 다루기로 했습니다. 12월 들어 두 번째 연기로, 학습 데이터에 쓰인 저작물 보상 문제와 과징금 수준 등을 두고 이견이 남았습니다.", en: "On 21 December the Chamber of Deputies again put off its vote on PL 2338/2023 and agreed to take it up in February 2027, when the regular session resumes. It is the second delay this month, with disagreement remaining over issues such as paying rights holders for works used in AI training and the level of fines." },
    source: { name: "Metrópoles", url: "https://www.metropoles.com/brasil/apos-impasse-camara-decide-adiar-votacao-do-marco-legal-da-ia" }
  },
  {
    id: "us-2026-12-ny-provenance", date: "2026-12-20", region: "americas", category: "law", importance: 2,
    title: { ko: "뉴욕주, AI 생성물 출처 메타데이터·학습 데이터 공개 법 서명", en: "New York signs laws on AI content metadata and training-data summaries" },
    summary: { ko: "호컬 주지사가 두 법안에 서명했습니다. 디지털 콘텐츠 출처법(S6954B/A6540E)은 AI 제공자가 AI 생성물에 AI로 만들었다는 메타데이터를 넣도록 하고, 학습 데이터 투명성 법안(A6578B/S6955A)은 AI 개발사가 모델 개발에 쓴 데이터셋의 개요를 공개하도록 합니다.", en: "Governor Hochul signed two bills. The Digital Content Provenance Act (S6954B/A6540E) requires AI providers to include metadata showing that content is AI-generated, and the training-data transparency bill (A6578B/S6955A) requires AI developers to publish a high-level summary of the datasets used to build their models." },
    source: { name: "New York Governor", url: "https://www.governor.ny.gov/news/ai-safety-governor-hochul-signs-legislation-help-identify-deepfakes-and-increase-transparency" }
  },
  {
    id: "us-co-2026-12-pause", date: "2026-12-11", reg: "us-co-admt", region: "americas", category: "enforcement", importance: 2,
    title: { ko: "콜로라도 법무장관, ADMT법 시행 후 첫 3개월은 집행하지 않기로", en: "Colorado attorney general will not enforce the ADMT Act for its first three months" },
    summary: { ko: "와이저 법무장관은 법이 복잡해 준비할 시간이 필요하다며 시행 후 3개월 동안 집행하지 않겠다고 밝혔습니다. 또 ADMT법과 챗봇안전법이 정부기관과 학교에는 적용되지 않는 것으로 보인다며, 주의회에 두 법을 명확히 해 달라고 요청했습니다.", en: "Attorney General Phil Weiser said his office will not enforce the ADMT Act for the first three months after it takes effect, citing its complexity and the time businesses need to comply. He also said the ADMT Act and the Chatbot Safety Act do not appear to cover government bodies or schools, and asked lawmakers to clarify both laws." },
    source: { name: "Ogletree Deakins", url: "https://ogletree.com/insights-resources/blog-posts/colorado-ai-rules-take-effect-january-14-2027-amid-ag-concerns/" }
  },
  {
    id: "kr-2026-12-hearing", date: "2026-12-18", reg: "kr-ai-basic-act", region: "asia", category: "policy", importance: 3,
    title: { ko: "과기정통부, AI기본법 제도개선 공청회 개최: 'AI 운용자' 신설안 공개", en: "Korea holds public hearing on AI Basic Act reform, proposes new 'AI operator' role" },
    summary: { ko: "전문가 49명의 연구반이 마련한 개선안은 고영향 AI로 사람에 관한 결정을 내리는 병원·은행·채용 기업을 'AI 운용자'로 정해 당사자 고지와 사람의 관리·감독을 맡기고, 업무상 딥페이크를 게시하는 사람에게도 표시 의무를 지우며, 고성능 AI 개발사에 중대 안전사고 보고 의무를 두는 내용입니다. 확정된 개정안은 아니며, 정부는 과태료 계도기간 연장 여부를 아직 정하지 않았다고 밝혔습니다.", en: "An expert group of 49 proposed an 'AI operator' role for hospitals, banks and employers that use high-impact AI to decide about people, who would have to tell those affected and keep humans overseeing the results. People who post deepfakes in the course of business would have to label them, and developers of high-performance AI would report serious safety incidents. This is not a final bill, and the government said it has not decided whether to extend the fine grace period." },
    impact: { ko: "확정되면 고영향 AI를 업무에 쓰는 병원·은행·채용 기업도 고지와 감독 의무를 지게 되므로, 내년 상반기로 예정된 추가 공청회와 국회 논의를 지켜봐야 합니다.", en: "If adopted, hospitals, banks and employers using high-impact AI would carry notice and oversight duties themselves, so they should follow the further hearing planned for the first half of next year and the bill talks with the National Assembly." },
    source: { name: "AI타임스", url: "https://www.aitimes.com/news/articleView.html?idxno=218615" }
  },
  {
    id: "us-2026-12-pa-ads", date: "2026-12-21", region: "americas", category: "law", importance: 2,
    title: { ko: "미국 펜실베이니아주, AI 기만광고법 시행", en: "Pennsylvania's AI Deceptive Advertising Act takes effect" },
    summary: { ko: "AI로 만들거나 크게 고친 이미지·영상·음성을 써서 상품·서비스에 대해 소비자를 오인하게 하는 광고는 AI로 생성·수정한 콘텐츠라는 사실을 분명히 밝혀야 합니다(SB 806). 명백한 허구, 패러디·풍자, 텍스트만 있는 광고는 예외이며, 위반 시 법원이 최대 3,000달러의 민사벌금을 부과할 수 있습니다.", en: "Ads that use AI-generated or significantly AI-modified content in a way that gives consumers a false impression of the goods or services must clearly say the content was made or changed with AI (SB 806). Evidently fictional content, parody and satire, and text-only content are exempt; courts can impose civil fines of up to $3,000." },
    source: { name: "Covington — Inside Global Tech", url: "https://www.insideglobaltech.com/2026/11/09/pennsylvania-enacts-artificial-intelligence-deceptive-advertising-act/" }
  },
  {
    id: "br-2026-12-postponed", date: "2026-12-17", reg: "br-pl-2338", region: "americas", category: "law", importance: 1,
    title: { ko: "브라질 AI 법안 하원 표결, 12월 21일로 연기", en: "Brazil's Chamber pushes AI bill vote to 21 December" },
    summary: { ko: "12월 17일 예정됐던 PL 2338/2023 표결이 의회 합동회의가 길어지면서 미뤄졌고, 다비 아우콜룸브리 상원의장이 21일(월) 하원과 상원에서 다루기로 했다고 밝혔습니다. 이 글을 쓰는 시점에 표결은 이뤄지지 않았습니다.", en: "The vote on PL 2338/2023 planned for 17 December slipped after a joint session of Congress ran long; Senate President Davi Alcolumbre said both houses would take it up on Monday, 21 December. No vote had taken place at the time of writing." },
    source: { name: "Mobile Time", url: "https://mobiletime.com.br/noticias/18/12/2026/marco-legal-de-ia-adia" }
  },
  {
    id: "uk-2026-12-tenyear", date: "2026-12-17", reg: "uk-approach", region: "europe", category: "policy", importance: 1,
    title: { ko: "영국 10개년 계획 발표: 경찰 AI 도구 공개 등록부 추진", en: "UK ten-year plan promises a public register of police AI tools" },
    summary: { ko: "정부는 'Hope for Britain' 계획에서 경찰이 쓰는 모든 AI 도구를 공개 등록부에 올리고 얼굴인식의 법적 근거를 더 명확히 하겠다고 밝혔습니다. AI 전략도 곧 내놓을 예정이지만, 포괄적 AI법은 언급하지 않았습니다.", en: "The 'Hope for Britain' plan commits to a public register of every AI tool the police use and a clearer legal framework for facial recognition. An AI Strategy is to follow shortly; the announcement does not mention a general AI law." },
    source: { name: "GOV.UK", url: "https://www.gov.uk/government/news/prime-minister-launches-hope-for-britain-a-ten-year-plan-to-put-people-and-places-back-in-control" }
  },
  {
    id: "us-2026-12-states-suit", date: "2026-12-16", region: "americas", category: "enforcement", importance: 3,
    title: { ko: "미국 4개 주, 프런티어 AI 기업들에 안전 소송 제기", en: "Four US states sue frontier AI developers over safety" },
    summary: { ko: "뉴멕시코·로드아일랜드·켄터키·뉴햄프셔주 법무장관이 OpenAI, 앤트로픽, 구글, 메타, 스페이스X와 중국 AI 기업 4곳을 로드아일랜드 연방지방법원에 제소했습니다. 독립적인 안전 평가를 거치기 전에는 고위험 AI를 새로 학습·출시하지 못하게 해 달라는 청구로, 법원 판단은 아직 나오지 않았습니다.", en: "The attorneys general of New Mexico, Rhode Island, Kentucky and New Hampshire sued OpenAI, Anthropic, Google, Meta, SpaceX and four Chinese AI companies in federal court in Rhode Island. They want training and release of new high-risk AI barred until independent assessment shows it is reasonably safe. These are allegations; the court has not ruled." },
    impact: { ko: "피고 기업뿐 아니라 프런티어 모델을 개발하는 기업이라면, AI 전용 법이 없어도 과실·공적 생활방해 같은 기존 법리로 책임을 물을 수 있다는 점을 염두에 두고 소송 경과를 지켜봐야 합니다.", en: "Frontier developers should follow the case: it relies on existing law such as negligence and public nuisance rather than an AI statute, and asks for court-approved safety monitors." },
    source: { name: "New Mexico Department of Justice", url: "https://nmdoj.gov/press-release/attorney-general-raul-torrez-leads-bipartisan-lawsuit-against-major-ai-companies-seeking-independent-safety-oversight-and-safer-development-practices/" }
  },
  {
    id: "us-2026-12-ftc-gemini", date: "2026-12-16", region: "americas", category: "enforcement", importance: 3,
    title: { ko: "미국 FTC, 아동 대상 제미나이 문제로 구글과 10억 달러 합의", en: "FTC and Google agree $1 billion settlement over Gemini and children" },
    summary: { ko: "FTC는 구글이 부모와 학교에 제대로 알리거나 동의를 받지 않고 13세 미만 이용자에게 제미나이를 기본으로 켜 두어 아동 온라인 개인정보 보호규칙(COPPA)을 위반했다고 주장했습니다. 합의안은 캘리포니아 북부 연방지방법원에 제출됐으며, 판사가 승인해야 효력이 생깁니다.", en: "The FTC alleges Google broke the COPPA children's privacy rule by turning Gemini on by default for under-13s without adequate notice to, or consent from, parents and schools. The proposed order was filed in federal court in Northern California and takes effect only once a judge approves it." },
    impact: { ko: "아동이 쓸 수 있는 서비스에 생성형 AI를 넣는 기업은 기본 활성화 여부, 부모 동의 절차, AI 기능을 끄는 설정을 점검해야 합니다.", en: "Companies adding generative AI to services children use should check default settings, parental consent and whether the AI features can be switched off." },
    source: { name: "FTC", url: "https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-will-require-google-pay-record-1-billion-settle-charges-it-violated-childrens-privacy-law" }
  },
  {
    id: "br-2026-12-urgency", date: "2026-12-16", reg: "br-pl-2338", region: "americas", category: "law", importance: 2,
    title: { ko: "브라질 하원, AI 법안 긴급 처리 가결", en: "Brazil's Chamber fast-tracks the AI bill" },
    summary: { ko: "하원이 PL 2338/2023의 긴급 처리 요청을 찬성 298, 반대 154, 기권 2로 통과시켜, 위원회 심사를 마치지 않아도 본회의에서 바로 표결할 수 있게 됐습니다. 법안 자체는 아직 표결하지 않았고 보고관 의견서도 나오지 않았습니다.", en: "Deputies approved urgency for PL 2338/2023 by 298 votes to 154 with two abstentions, so it can go straight to the plenary without finishing committee review. The bill itself has not been voted on, and the rapporteur's report had not been filed." },
    source: { name: "Congresso em Foco", url: "https://www.congressoemfoco.com.br/noticia/132542/com-relatorio-pendente-camara-aprova-urgencia-ao-marco-legal-da-ia" }
  },
  {
    id: "eu-2026-12-csam", date: "2026-12-15", region: "europe", category: "law", importance: 2,
    title: { ko: "유럽의회, 아동 성착취물 생성용 AI를 범죄로 규정한 지침 승인", en: "European Parliament approves directive criminalising AI built to make child abuse material" },
    summary: { ko: "찬성 637, 반대 2, 기권 9로 통과됐습니다. 아동 성착취물을 만들도록 특별히 설계하거나 개조한 AI를 취득·보유·유포하는 행위가 범죄가 됩니다. 이사회의 공식 승인이 남아 있고, 이후 회원국은 3년 안에 국내법에 반영해야 합니다.", en: "The vote was 637 to 2 with 9 abstentions. Acquiring, possessing or distributing AI systems specifically designed or adapted to generate child sexual abuse material becomes an offence. The Council must still formally approve the directive; Member States then have three years to transpose it." },
    source: { name: "The Brussels Times", url: "https://www.brusselstimes.com/eu-affairs/2451647/meps-back-tighter-child-abuse-laws-to-target-ai-crime-and-delay-prosecutions" }
  },
  {
    id: "eu-2026-12-qja", date: "2026-12-15", region: "europe", category: "policy", importance: 2,
    title: { ko: "EU 집행위, 알고리즘만으로 해고하지 못하게 하는 '양질의 일자리법' 제안", en: "EU Commission proposes Quality Jobs Act barring dismissal by algorithm" },
    summary: { ko: "해고나 중대한 징계는 사람이 결정하도록 하고, 노동자가 알고리즘의 중요한 결정에 대해 설명과 사람의 재검토를 요구할 수 있게 하는 지침안입니다(COM(2026) 1190). 아직 법이 아니며, 유럽의회와 이사회의 심의를 거쳐야 합니다.", en: "The draft directive (COM(2026) 1190) would require a human to decide on dismissals and serious disciplinary measures, and let workers ask for an explanation and human review of significant algorithmic decisions. It is not law yet: Parliament and the Council still have to agree on it." },
    source: { name: "European Commission", url: "https://employment-social-affairs.ec.europa.eu/document/download/2e4e1407-74c5-4b47-a36b-b5c86b7dbd83_en?filename=2026_Quality+Jobs+Act.pdf" }
  },
  {
    id: "br-2026-12-agenda", date: "2026-12-15", reg: "br-pl-2338", region: "americas", category: "law", importance: 2,
    title: { ko: "브라질 AI 법안, 하원 본회의 안건에 올라", en: "Brazil's AI bill reaches the Chamber's plenary agenda" },
    summary: { ko: "하원은 12월 15일 본회의 안건에 PL 2338/2023을 올렸고, 정부도 휴회 전 우선 처리 법안으로 꼽았습니다. 법안을 표결하려면 긴급 처리 요청부터 통과해야 하며, 이 글을 쓰는 시점에 표결 결과는 확인되지 않았습니다.", en: "The Chamber of Deputies put PL 2338/2023 on its 15 December plenary agenda, and the government named it a priority before the recess. Deputies must first approve an urgency request, and no vote result was confirmed at the time of writing." },
    source: { name: "Câmara dos Deputados", url: "https://www.camara.leg.br/noticias/1329503-camara-pode-votar-propostas-de-combate-a-violencia-contra-a-mulher" }
  },
  {
    id: "uk-2026-12-plan", date: "2026-12-15", reg: "uk-approach", region: "europe", category: "policy", importance: 2,
    title: { ko: "영국 총리, 공공서비스 AI 결정에 고지·설명 원칙 예고", en: "UK PM says people should be told when AI shapes public-service decisions" },
    summary: { ko: "AI가 중요한 공공서비스 결정에 실질적으로 쓰이면 당사자가 그 사실을 알고, 이해할 수 있는 설명을 듣고, 잘못을 바로잡아 줄 담당자와 연락할 수 있어야 한다고 밝혔습니다. 12월 17일 발표될 '영국을 위한 계획(Plan for Britain)'에 담길 정책 방향으로, 입법 계획은 언급되지 않았습니다.", en: "Where AI plays a material part in an important public-service decision, people should know, get an explanation they can understand and be able to reach someone who can fix a mistake. This is policy for the Plan for Britain, due on 17 December; the announcement mentions no legislation." },
    source: { name: "GOV.UK", url: "https://www.gov.uk/government/news/prime-minister-plan-for-britain-will-treat-ai-as-foundational-to-the-economy" }
  },
  {
    id: "au-2026-12-adm", date: "2026-12-10", region: "asia", category: "law", importance: 2,
    title: { ko: "호주, 개인정보처리방침에 자동화 의사결정 공개 의무 시행", en: "Australia: privacy policies must now disclose automated decision-making" },
    summary: { ko: "12월 10일부터 개인정보보호법(Privacy Act) 적용 대상 기관은 개인에게 중대한 영향을 줄 수 있는 결정을 컴퓨터 프로그램이 내리거나 실질적으로 뒷받침할 경우, 사용하는 개인정보의 종류와 해당 결정의 유형을 개인정보처리방침에 밝혀야 합니다(APP 1.7–1.9). 개인정보보호청(OAIC)은 9월에 안내 자료를 냈습니다.", en: "From 10 December, organisations covered by the Privacy Act must state in their privacy policy the kinds of personal information used and the kinds of decisions made, or substantially supported, by computer programs where those decisions could significantly affect individuals (APP 1.7–1.9). The OAIC published guidance in September." },
    source: { name: "OAIC", url: "https://www.oaic.gov.au/news/media-centre/new-resources-on-transparency-for-use-of-ai-and-automated-decision-making" }
  },
  {
    id: "eu-2026-12-pld", date: "2026-12-09", region: "europe", category: "law", importance: 2,
    title: { ko: "EU 개정 제조물책임지침 적용 시작, AI·소프트웨어도 대상", en: "EU's revised Product Liability Directive kicks in, covering AI and software" },
    summary: { ko: "회원국의 국내법 전환 기한이 12월 9일로 끝나, 12월 9일부터 시장에 나오는 제품에는 새 지침이 적용됩니다. 소프트웨어와 AI 시스템도 제품에 포함되며, 출시 후 업데이트나 기계학습으로 드러난 결함에 대해서도 제조자가 책임질 수 있습니다.", en: "The deadline for Member States to transpose the directive passed on 9 December, so the new rules apply to products placed on the market after 8 December. Software and AI systems count as products, and manufacturers can be liable for defects that surface after release, including through updates or machine learning." },
    source: { name: "European Commission", url: "https://single-market-economy.ec.europa.eu/single-market/goods/free-movement-sectors/liability-defective-products_en" }
  },
  {
    id: "us-co-2026-12-rules", date: "2026-12-09", reg: "us-co-admt", region: "americas", category: "law", importance: 2,
    title: { ko: "콜로라도 법무부, 자동화 의사결정·챗봇 세부 규칙 최종본 제출", en: "Colorado files final rules on automated decisions and AI chatbots" },
    summary: { ko: "11월 19일 채택한 규칙을 법무장관 의견을 받아 12월 9일 주 국무장관실에 제출했습니다. 결정에 '실질적 영향'을 준 것으로 보는 기준과 사람의 재검토 방식을 구체화했으며, 2027년 1월 14일 시행될 예정입니다.", en: "The rules adopted on 19 November were filed with the Secretary of State on 9 December after a formal Attorney General opinion. They spell out when a tool is presumed to have materially influenced a decision and how human review should work, and are expected to take effect on 14 January 2027." },
    source: { name: "Colorado Attorney General", url: "https://coag.gov/ai/" }
  },
  {
    id: "uk-2026-12-adm", date: "2026-12-09", reg: "uk-approach", region: "europe", category: "guidance", importance: 2,
    title: { ko: "영국 ICO, 자동화 의사결정 최종 지침 발표", en: "UK's ICO issues final guidance on automated decision-making" },
    summary: { ko: "데이터(이용·접근)법으로 바뀐 규칙을 반영한 지침입니다. 의미 있는 사람의 관여 없이 중대한 결정을 내리면, 당사자가 결정을 이해하고 이의를 제기할 수 있도록 보호조치를 갖춰야 합니다.", en: "The guidance reflects the rules changed by the Data (Use and Access) Act. Where significant decisions are made without meaningful human involvement, organisations need safeguards so people can understand and challenge them." },
    source: { name: "ICO", url: "https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2026/12/organisations-urged-to-check-whether-they-are-making-automated-decisions/" }
  },
  {
    id: "uk-2026-12-osa", date: "2026-12-08", reg: "uk-approach", region: "europe", category: "policy", importance: 2,
    title: { ko: "영국, AI 챗봇에 온라인안전법 불법 콘텐츠 의무 적용 추진", en: "UK consults on applying Online Safety Act illegal-content duties to AI chatbots" },
    summary: { ko: "온라인안전법 제216A조 권한으로 관련 생성형 AI 챗봇을 불법 콘텐츠 의무 대상에 넣는 방안입니다. 의견은 2027년 1월 26일까지 받습니다.", en: "The government proposes using section 216A of the Online Safety Act to bring relevant generative AI chatbots under its illegal-content duties. Responses are due by 26 January 2027." },
    source: { name: "GOV.UK", url: "https://www.gov.uk/government/consultations/ai-chatbots-closing-gaps-and-updating-the-online-safety-acts-illegal-content-duties" }
  },
  {
    id: "uk-2026-12-nolaw", date: "2026-12-06", reg: "uk-approach", region: "europe", category: "policy", importance: 2,
    title: { ko: "영국 산업부 장관, 독립 AI법 제정 요구 거부", en: "UK Business Secretary rejects calls for a standalone AI law" },
    summary: { ko: "조너선 레이놀즈 장관은 BBC 인터뷰에서 새 AI법을 만들면 해외에서 개발되는 프런티어 모델을 쓰지 못하게 될 수 있다며 역효과를 우려했습니다. 의회 위원회의 입법 권고가 나온 지 3주 만입니다.", en: "Speaking to the BBC, Jonathan Reynolds said a new AI law could backfire by costing Britain access to frontier models built abroad. It comes three weeks after a parliamentary committee urged legislation." },
    source: { name: "The Guardian", url: "https://www.theguardian.com/technology/2026/dec/06/business-secretary-jonathan-reynolds-rejects-calls-new-uk-law-regulate-ai" }
  },
  {
    id: "kr-2026-12-grace-review", date: "2026-12-03", reg: "kr-ai-basic-act", region: "asia", category: "policy", importance: 3,
    title: { ko: "과기정통부, AI기본법 과태료 계도기간 연장 검토", en: "MSIT weighs extending the AI Basic Act fine grace period" },
    summary: { ko: "내년 초 끝나는 계도기간을 늘릴지 논의 중이지만 연장 여부와 기간은 정해지지 않았습니다. 12월 중하순 공청회에서 제도 개선안을 공개할 예정입니다.", en: "The ministry is discussing whether to extend the grace period that ends early next year, with no decision yet on whether or how long. Proposed revisions are due at a public hearing in mid-to-late December." },
    impact: { ko: "계도기간 연장 여부에 따라 과태료 부과 시점이 달라지므로, 12월 공청회 결과를 확인한 뒤 대응 일정을 조정해야 합니다.", en: "When fines can start depends on this decision, so companies should check the outcome of the December hearing before fixing their compliance timeline." },
    source: { name: "디지털투데이", url: "https://www.digitaltoday.co.kr/news/articleView.html?idxno=720018" }
  },
  {
    id: "eu-2026-12-marking", date: "2026-12-02", reg: "eu-ai-act", region: "europe", category: "law", importance: 3,
    title: { ko: "EU AI법, 기존 생성형 AI의 기계판독 표시 유예 종료", en: "EU AI Act: marking grace period ends for existing generative AI" },
    summary: { ko: "2026년 8월 2일 이전에 EU 시장에 나온 생성형 AI 시스템도 이제 출력물에 AI 생성임을 기계가 읽을 수 있는 방식으로 표시해야 합니다(제50조 제2항).", en: "Generative AI systems placed on the EU market before 2 August 2026 must now mark their output as AI-generated in a machine-readable way (Article 50(2))." },
    impact: { ko: "이미 서비스 중인 챗봇·이미지 생성기 등 대부분의 생성형 AI가 대상이므로, 워터마크나 메타데이터 표시가 적용됐는지 지금 확인해야 합니다.", en: "This covers most generative AI already in service, such as chatbots and image generators, so providers should confirm watermarking or metadata marking is in place now." },
    source: { name: "VinciWorks", url: "https://vinciworks.com/?p=41550" }
  },
  {
    id: "eu-2026-12-dsa-rfi", date: "2026-12-02", reg: "eu-ai-act", region: "europe", category: "enforcement", importance: 2,
    title: { ko: "EU, 앱 마켓·검색엔진에 '누디파이' 앱 관련 정보 요청", en: "EU asks app stores and search engines about nudification apps" },
    summary: { ko: "AI법 금지 적용 첫날 집행위원회는 디지털서비스법(DSA)에 따라 구글 플레이, 애플 앱스토어, 구글 검색, 메타에 누디파이 앱의 유통 현황과 미성년자 보호 조치를 묻는 정보 요청을 보냈습니다.", en: "On the day the AI Act ban took effect, the Commission used the Digital Services Act to ask Google Play, Apple's App Store, Google Search and Meta how nudification apps reach users and what they do to keep minors away from them." },
    source: { name: "Euronews", url: "https://www.euronews.com/2026/12/02/eu-ban-on-sexualised-ai-deepfake-apps-takes-effect" }
  },
  {
    id: "eu-2026-12-nudify", date: "2026-12-02", reg: "eu-ai-act", region: "europe", category: "law", importance: 3,
    title: { ko: "EU AI법 '누디파이' 앱 금지 적용 시작", en: "EU AI Act ban on 'nudification' apps starts to apply" },
    summary: { ko: "동의 없는 성적 딥페이크나 아동 성착취물을 만드는 AI는 EU에서 출시·사용할 수 없으며, 위반 시 최대 3,500만 유로 또는 전 세계 매출 7%의 과징금이 부과될 수 있습니다. 지침 초안 의견은 2027년 1월 8일까지 받습니다.", en: "AI that creates non-consensual intimate deepfakes or child sexual abuse material can no longer be sold or used in the EU, with fines of up to €35 million or 7% of global turnover. Comments on draft guidelines are open until 8 January 2027." },
    impact: { ko: "개발사뿐 아니라 이런 앱을 운영하거나 사용하는 사람도 금지 대상이므로, 이미지·영상 생성 서비스는 성적 딥페이크 생성을 막는 안전장치를 점검해야 합니다.", en: "The ban reaches those who run or use these apps, not just developers, so image and video generation services should check their safeguards against sexual deepfakes." },
    source: { name: "European Commission", url: "https://digital-strategy.ec.europa.eu/en/news/eu-ban-ai-nudification-apps-starts-apply" }
  },
  {
    id: "uk-2026-11-committee", date: "2026-11-18", reg: "uk-approach", region: "europe", category: "policy", importance: 2,
    title: { ko: "영국 의회 위원회, 'AI 안전·보안법' 제정 권고", en: "UK parliamentary committee calls for an AI Safety and Security Bill" },
    summary: { ko: "프런티어 모델의 위해 방지 의무, 모델 접근 요건, 중대 사고 보고 의무를 담은 법안을 정부에 권고했습니다.", en: "The committee urged a bill with a duty to prevent harm from frontier models, model-access requirements and mandatory reporting of serious incidents." },
    source: { name: "Akin", url: "https://www.akingump.com/en/insights/ai-law-and-regulation-tracker/uk-parliamentary-committee-report-on-ai-safety-and-security-gaps-identified-potential-legislation-proposed" }
  },
  {
    id: "kr-2026-11-revise", date: "2026-11-16", reg: "kr-ai-basic-act", region: "asia", category: "guidance", importance: 3,
    title: { ko: "과기정통부, AI기본법 하위 법령 정비 예고", en: "MSIT to revise AI Basic Act subordinate rules" },
    summary: { ko: "제도개선 연구반에서 모은 현장 의견을 반영해, 기업 혁신을 막지 않으면서 기본권을 보호하도록 세부 규정을 손보겠다고 밝혔습니다.", en: "Drawing on its review group's findings, the ministry said it will rework detailed rules so they protect rights without blocking business innovation." },
    impact: { ko: "시행령·가이드라인의 세부 기준이 바뀔 수 있으므로, 고영향 AI 판단과 사업자 의무 준비는 개정안이 나올 때까지 확정하지 말고 진행 상황을 지켜봐야 합니다.", en: "Detailed rules and guidelines may change, so companies should keep their high-impact AI assessments and compliance plans provisional until the revised texts are out." },
    source: { name: "ZDNet Korea", url: "https://zdnet.co.kr/view?no=20261116144303" }
  },
  {
    id: "eu-2026-11-fria", date: "2026-11-16", reg: "eu-ai-act", region: "europe", category: "guidance", importance: 2,
    title: { ko: "EU 집행위, 기본권 영향평가 양식 초안 공개", en: "EU Commission publishes draft template for fundamental rights impact assessments" },
    summary: { ko: "AI법에 따라 일부 고위험 AI 배포자가 해야 하는 기본권 영향평가의 양식 초안입니다. 의견은 2027년 1월 15일까지 받습니다.", en: "The draft covers the fundamental rights impact assessment that certain deployers of high-risk AI must carry out under the AI Act. Feedback is open until 15 January 2027." },
    source: { name: "European Commission", url: "https://digital-strategy.ec.europa.eu/en/news/commission-seeks-feedback-draft-template-fundamental-rights-impact-assessment-under-ai-act" }
  },
  {
    id: "br-2026-11-stalled", date: "2026-11-05", reg: "br-pl-2338", region: "americas", category: "law", importance: 1,
    title: { ko: "브라질 AI 법안, 하원 위원회에서 여전히 계류", en: "Brazil's AI bill still stuck in Chamber committee" },
    summary: { ko: "상원 통과 2년이 지났지만 하원 특별위원회는 보고관 의견을 기다리고 있으며, 표결 일정은 없습니다.", en: "Two years after Senate approval, the Chamber's special committee is still waiting for the rapporteur's opinion, with no vote scheduled." },
    source: { name: "The Rio Times", url: "https://www.riotimesonline.com/brazil-ai-bill-news-copyright/" }
  },
  {
    id: "us-ny-2026-10-minors", date: "2026-10-28", region: "americas", category: "law", importance: 2,
    title: { ko: "뉴욕주, 미성년자 대상 AI 챗봇의 위험 기능 금지법 서명", en: "New York signs law barring unsafe AI chatbot features for minors" },
    summary: { ko: "AI가 진짜 사람인 척하거나 미성년자와 연인 관계를 내세우는 기능 등을 금지하고 이용자 연령 확인을 요구합니다. 2027년 1월 1일 시행되며, 위반 1건당 최대 2만 5천 달러의 민사 벌금이 부과될 수 있습니다.", en: "The law bars features such as claiming to be a real person or a romantic partner, and requires age checks. It takes effect on 1 January 2027, with civil penalties of up to $25,000 per violation." },
    source: { name: "New York Governor", url: "https://www.governor.ny.gov/news/governor-hochul-signs-nation-leading-legislation-protect-kids-ai-chatbots-and-ensure-baby" }
  },
  {
    id: "it-2026-10-decree179", date: "2026-10-23", reg: "italy-ai-law", region: "europe", category: "law", importance: 2,
    title: { ko: "이탈리아, AI 감독기관 권한과 과징금 정한 시행 법령 시행", en: "Italy's decree on AI supervisors and fines takes effect" },
    summary: { ko: "입법명령 제179/2026호는 ACN과 AgID의 감독 권한을 정하고, 금지 관행에 최대 3,500만 유로 또는 매출 7%의 과징금을 규정합니다. 경찰의 AI 이용과 민·형사 책임을 다룬 제160/2026호는 9월 30일 먼저 시행됐습니다.", en: "Legislative Decree 179/2026 sets out the powers of ACN and AgID and fines of up to €35 million or 7% of turnover for prohibited practices. Decree 160/2026, on police use of AI and civil and criminal liability, took effect earlier, on 30 September." },
    source: { name: "Sistema Penale", url: "https://www.sistemapenale.it/it/notizie/intelligenza-artificiale-pubblicati-in-gazzetta-ufficiale-i-decreti-attuativi-dlgs-160-2026-179-2026" }
  },
  {
    id: "kr-2026-10-data", date: "2026-10-20", reg: "kr-ai-basic-act", region: "asia", category: "law", importance: 2,
    title: { ko: "개정 AI기본법 공포: 공공 재원으로 만든 AI 학습데이터 제공 의무화", en: "Korea amends AI Basic Act: publicly funded AI training data must be shared" },
    summary: { ko: "국가기관과 정부 출연금·보조금을 받는 사업자는 사업에서 만든 학습용데이터를 통합제공시스템에 연계하거나 제공해야 합니다(제15조의2). 영업비밀 등 예외가 있으며, 2027년 4월 21일 시행됩니다.", en: "Public bodies and recipients of government funding or subsidies must link or supply the training data they produce to a shared national system (Article 15-2), with exceptions such as trade secrets. It applies from 21 April 2027." },
    source: { name: "법률신문 (대륙아주)", url: "https://www.lawtimes.co.kr/news/articleView.html?idxno=228919" }
  },
  {
    id: "eu-2026-10-rfi", date: "2026-10-14", reg: "eu-ai-act", region: "europe", category: "enforcement", importance: 3,
    title: { ko: "EU AI 사무국, AI법에 따른 첫 공식 정보 요청", en: "EU AI Office sends its first formal information requests under the AI Act" },
    summary: { ko: "비르쿠넨 수석부집행위원장은 가장 앞선 모델을 만드는 전 세계 개발사에 보안, 외부 평가, 출시 후 모니터링에 관한 정보를 요청했다고 밝혔습니다. 집행위는 대상 기업을 공개하지 않았습니다.", en: "Executive Vice-President Virkkunen said providers of the most advanced models worldwide had been asked about security, external evaluation and post-market monitoring. The Commission has not named the companies." },
    impact: { ko: "범용 AI 모델 제공자에 대한 실제 감독이 시작됐다는 뜻이므로, 보안·평가·모니터링 기록을 바로 제출할 수 있게 정리해 두어야 합니다.", en: "Supervision of general-purpose AI providers has begun in practice, so they should have records on security, evaluation and monitoring ready to hand over." },
    source: { name: "Reed Smith", url: "https://www.reedsmith.com/our-insights/blogs/technology-law-dispatch/102o6as/eu-ai-act-the-ai-office-sends-its-first-requests-for-information-to-leading-ai/" }
  },
  {
    id: "eu-2026-10-en18286", date: "2026-10-14", reg: "eu-ai-act", region: "europe", category: "guidance", importance: 2,
    title: { ko: "EU AI법 첫 조화표준 EN 18286 관보 게재", en: "First harmonised standard for the EU AI Act, EN 18286, is published" },
    summary: { ko: "고위험 AI 제공자의 품질경영시스템(제17조)에 관한 표준입니다. 이 표준을 따르면 해당 요건을 지킨 것으로 추정받을 수 있습니다.", en: "It covers the quality management system required of high-risk AI providers (Article 17). Following it gives a presumption of conformity with the matching requirements." },
    source: { name: "CEN-CENELEC", url: "https://www.cencenelec.eu/news-events/news/2026/en-in-the-spotlight/2026-10-15-en-18286-2026-published-in-ojeu/" }
  },
  {
    id: "sg-2026-10-mas", date: "2026-10-07", region: "asia", category: "guidance", importance: 2,
    title: { ko: "싱가포르 통화청, 금융권 AI 위험관리 지침 확정", en: "Singapore's MAS finalises AI risk management guidelines for finance" },
    summary: { ko: "생성형 AI와 AI 에이전트를 포함해 AI를 쓰는 모든 금융기관에 적용되는 감독 기대사항입니다. 2027년 10월 7일부터 적용되고, 일부 항목은 2028년 10월까지 준비하면 됩니다.", en: "The guidelines set supervisory expectations for all financial institutions using AI, including generative AI and agents. They apply from 7 October 2027, with some sections due by October 2028." },
    source: { name: "Allen & Gledhill", url: "https://www.allenandgledhill.com/sg/publication/articles/34686/mas-publishes-ai-risk-management-guidelines-setting-out-supervisory-expectations-on-responsible-ai-adoption" }
  },
  {
    id: "kr-2026-10-network", date: "2026-10-01", region: "asia", category: "law", importance: 2,
    title: { ko: "개정 정보통신망법 시행: 반복 해킹 사고에 매출 최대 3% 과징금", en: "Korea's amended Network Act: fines up to 3% of revenue for repeated security breaches" },
    summary: { ko: "고의나 중과실로 중대한 침해사고를 되풀이한 기업에는 관련 매출의 최대 3%까지 과징금이 부과됩니다. 시정명령이나 자료 제출 요구를 따르지 않으면 이행강제금도 물게 됩니다.", en: "Companies that repeatedly suffer serious intrusions through intent or gross negligence can be fined up to 3% of related revenue. Ignoring corrective orders or data requests brings daily compulsory fines." },
    source: { name: "전자신문", url: "https://www.etnews.com/20260930000210" }
  },
  {
    id: "us-ca-2026-09-package", date: "2026-09-30", region: "americas", category: "law", importance: 3,
    title: { ko: "캘리포니아, AI 법안 20여 건 서명: AI 단독 해고 금지, 표시 의무 확대", en: "California signs over two dozen AI laws, limiting firing by algorithm and widening labelling" },
    summary: { ko: "SB 947은 2027년 7월 1일부터 고용주가 자동화 시스템만으로 징계·해고하지 못하게 합니다. SB 1000은 즉시 시행되어, 생성형 AI 표시 의무를 이용자 수와 관계없이 모든 제공자로 넓혔습니다.", en: "SB 947 stops employers from relying solely on automated systems to discipline or dismiss workers from 1 July 2027. SB 1000 took effect at once and extends generative-AI disclosure duties to providers of any size." },
    impact: { ko: "캘리포니아의 고용주는 해고·징계 절차에 사람의 검토를 넣어야 하고, 규모가 작은 생성형 AI 제공자도 이제 표시 의무 대상인지 확인해야 합니다.", en: "Employers in California need a human review step in discipline and dismissal, and smaller generative-AI providers should check whether the disclosure duties now cover them." },
    source: { name: "White & Case", url: "https://www.whitecase.com/insight-alert/californias-fall-2026-privacy-and-ai-legislative-wave-what-businesses-need-know" }
  },
  {
    id: "kr-2026-09-pipa-fine", date: "2026-09-11", region: "asia", category: "law", importance: 3,
    title: { ko: "개정 개인정보 보호법 시행: 과징금 최대 매출 10%, 유출 가능성만 있어도 통지", en: "Korea's amended PIPA: fines up to 10% of revenue and notice of possible leaks" },
    summary: { ko: "과징금 상한은 원칙적으로 매출의 3%지만, 3년 내 같은 위반 반복, 고의·중과실로 1천만 명 이상 피해, 시정명령 불이행으로 인한 유출에는 10%까지 부과됩니다. 유출 가능성을 알게 된 때에도 당사자에게 알려야 합니다.", en: "The cap stays at 3% of revenue in general but rises to 10% for repeat violations within three years, harm to 10 million or more people through intent or gross negligence, or leaks after ignoring a corrective order. People must also be told when a leak is possible, not just confirmed." },
    impact: { ko: "개인정보를 다루는 AI 서비스도 대상이므로, 유출이 확정되기 전에도 72시간 안에 통지할 수 있도록 대응 절차를 고쳐야 합니다.", en: "AI services that handle personal data are covered too, so incident plans should allow for notice within 72 hours even before a leak is confirmed." },
    source: { name: "법률신문 (린)", url: "https://www.lawtimes.co.kr/news/articleView.html?idxno=226177" }
  },
  {
    id: "kr-2026-09-pipa-ai", date: "2026-09-08", region: "asia", category: "law", importance: 2,
    title: { ko: "AI 개발 특례 담은 개정 개인정보 보호법 공포, 2027년 3월 9일 시행", en: "Korea promulgates PIPA amendment easing use of personal data for AI development" },
    summary: { ko: "적법하게 수집한 개인정보를 가명처리 없이 AI 개발에 쓸 수 있는 길을 열되, 강화된 안전조치와 공익 등의 요건을 갖추고 개인정보위의 심의·의결을 거치도록 했습니다. 시행령 개정안 의견은 2027년 1월 4일까지 받습니다.", en: "Lawfully collected personal data can be used to develop AI without pseudonymisation, but only with stronger safeguards, a public-interest or similar purpose, and approval by the privacy regulator (PIPC). It applies from 9 March 2027; comments on the draft decree close on 4 January 2027." },
    source: { name: "법무법인 태평양", url: "https://www.bkl.co.kr/law/insight/newsletter/6749" }
  },
  {
    id: "kr-2026-08-ethics", date: "2026-08-21", reg: "kr-ai-basic-act", region: "asia", category: "guidance", importance: 2,
    title: { ko: "정부, '대한민국 인공지능 윤리원칙' 제정", en: "Korea adopts national AI ethics principles" },
    summary: { ko: "AI기본법 제27조를 바탕으로 인간의 존엄성 등 3대 가치와 투명성·안전성 등 7대 원칙을 담았습니다. 법적 구속력은 없는 자율 규범입니다.", en: "Based on Article 27 of the AI Basic Act, the text sets three core values, such as human dignity, and seven principles, including transparency and safety. It is voluntary, not legally binding." },
    source: { name: "김·장 법률사무소", url: "https://www.kimchang.com/ko/insights/detail.kc?sch_section=4&idx=35698" }
  },
  {
    id: "vn-2026-08-penalties", date: "2026-08-19", reg: "vn-ai-law", region: "asia", category: "law", importance: 2,
    title: { ko: "베트남, AI·딥페이크로 본인 인증을 속이면 과태료", en: "Vietnam sets fines for using AI deepfakes to pass identity checks" },
    summary: { ko: "사이버보안·개인정보 제재 시행령 제330/2026호에 따라, AI나 딥페이크로 얼굴·목소리를 꾸며 계정을 인증하면 개인은 3천만~5천만 동, 조직은 그 두 배의 과태료를 물게 됩니다.", en: "Under Decree 330/2026 on cybersecurity and personal data penalties, faking a face or voice with AI to verify an account costs individuals VND 30–50 million, and organisations twice that." },
    source: { name: "LuatVietnam", url: "https://luatvietnam.vn/tin-van-ban-moi/dung-ai-deepfake-gia-mao-khuon-mat-de-xac-thuc-tai-khoan-bi-phat-den-50-trieu-dong-230-111794-article.html" }
  },
  {
    id: "eu-2026-08-art50", date: "2026-08-02", reg: "eu-ai-act", region: "europe", category: "enforcement", importance: 3,
    title: { ko: "EU AI법 투명성 의무(제50조)와 집행 권한 본격 가동", en: "EU AI Act transparency duties (Art. 50) and enforcement powers kick in" },
    summary: { ko: "챗봇 고지, 딥페이크 표시 의무가 적용되고 범용 AI 모델에 대한 집행 권한이 가동됐습니다. 고위험 AI 의무는 옴니버스로 연기되었습니다.", en: "Chatbot disclosure and deepfake labelling now apply, and enforcement powers over general-purpose AI models are live. High-risk duties were postponed by the Omnibus." },
    impact: { ko: "EU에서 챗봇을 운영하거나 생성형 콘텐츠를 배포하는 기업은 지금부터 고지·표시 의무를 지켜야 하며, 범용 AI 모델 제공자는 실제 집행을 받을 수 있습니다.", en: "Anyone running a chatbot or publishing AI-generated content in the EU must now meet the disclosure and labelling duties, and general-purpose AI model providers face real enforcement." },
    source: { name: "법률신문 (화우)", url: "https://www.lawtimes.co.kr/news/articleViewAmp.html?idxno=223727" }
  },
  {
    id: "eu-2026-07-omnibus", date: "2026-07-27", reg: "eu-ai-act", region: "europe", category: "law", importance: 3,
    title: { ko: "EU 'AI 디지털 옴니버스' 발효: 고위험 의무 2027~2028년으로 연기", en: "EU Digital Omnibus on AI in force: high-risk duties pushed to 2027–2028" },
    summary: { ko: "단독형 고위험 AI는 2027년 12월 2일, 제품 내장형은 2028년 8월 2일부터 적용됩니다. 성적 딥페이크 금지도 추가되었습니다.", en: "Stand-alone high-risk AI rules now apply from 2 December 2027 and product-embedded ones from 2 August 2028. A ban on sexual deepfakes was also added." },
    impact: { ko: "고위험 AI 의무 준비 기간이 1~2년 늘어났지만 의무 내용 자체는 그대로이므로, 준비를 멈추기보다 일정을 다시 잡는 계기로 보는 것이 맞습니다.", en: "High-risk compliance gets one to two more years, but the duties themselves are unchanged — a reason to re-plan, not to stop preparing." },
    source: { name: "Orrick", url: "https://www.orrick.com/ja-JP/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes" }
  },
  {
    id: "kr-2026-07-amended", date: "2026-07-21", reg: "kr-ai-basic-act", region: "asia", category: "law", importance: 2,
    title: { ko: "개정 AI기본법 시행: 공공조달 우대, AI 제품·서비스 확인제", en: "Amended Korean AI Basic Act applies: procurement preference and AI product confirmation" },
    summary: { ko: "공공 분야 AI 도입 촉진, AI 취약계층 지원, AI연구소 설립 요건 등 진흥 조항이 시행령과 함께 시행되었습니다.", en: "Promotion provisions — public-sector AI adoption, support for AI-vulnerable groups, rules for AI research institutes — took effect with the revised decree." },
    source: { name: "법률신문 (화우)", url: "https://www.lawtimes.co.kr/news/articleViewAmp.html?idxno=223727" }
  },
  {
    id: "eu-2026-07-art50guide", date: "2026-07-20", reg: "eu-ai-act", region: "europe", category: "guidance", importance: 2,
    title: { ko: "EU 집행위, AI 투명성 의무(제50조) 최종 지침 발표", en: "EU Commission issues final guidelines on AI transparency duties (Article 50)" },
    summary: { ko: "챗봇 고지와 딥페이크·AI 생성물 표시 의무가 누구에게 어떻게 적용되는지 설명합니다. 함께 쓰이는 'AI 생성 콘텐츠 투명성 행동규범'은 의무 이행에 적절한 수단으로 인정받았지만, 참여는 자율입니다.", en: "They explain who must disclose chatbots and label deepfakes and AI-generated content, and how. The companion code of practice was assessed as an adequate way to comply, though signing up is voluntary." },
    source: { name: "European Commission", url: "https://digital-strategy.ec.europa.eu/en/policies/guidelines-transparency-ai-generated-content" }
  },
  {
    id: "jp-2026-07-appi", date: "2026-07-17", region: "asia", category: "law", importance: 2,
    title: { ko: "일본, 개인정보보호법 개정 공포: AI 개발 시 동의 예외, 과징금 신설", en: "Japan promulgates privacy law reform: consent exception for AI development, new fines" },
    summary: { ko: "통계 작성에 해당하는 AI 개발이라면 공표와 서면 합의 등의 조건 아래 동의 없이 개인정보를 제공받을 수 있습니다. 위반으로 얻은 이익만큼 물리는 과징금 제도도 처음 도입되며, 대부분 공포 후 2년 안에 시행됩니다.", en: "AI development that counts as producing statistics can use shared personal data without consent, subject to conditions such as public notice and a written agreement. Administrative fines based on the gains from a violation are introduced for the first time. Most changes apply within two years." },
    source: { name: "個人情報保護委員会", url: "https://www.ppc.go.jp/personalinfo/legal/r8kaiseihogohou/" }
  },
  {
    id: "cn-2026-07-anthro", date: "2026-07-15", reg: "cn-genai-measures", region: "asia", category: "law", importance: 2,
    title: { ko: "중국, 사람처럼 대화하는 AI 서비스 관리 규정 시행", en: "China's rules on human-like AI interaction services take effect" },
    summary: { ko: "국가인터넷정보판공실 등 5개 부처가 4월 10일 공포한 잠정 규정으로, 제공자에게 안전 관리와 미성년자·고령자·개인정보 보호, 안전 평가 등을 요구합니다.", en: "The interim measures, issued on 10 April by the CAC and four other agencies, require providers to manage safety, protect minors, older users and personal information, and carry out security assessments." },
    source: { name: "Xinhua", url: "https://www.news.cn/politics/20260410/bc2a2172b4d64a539cf253e75044b494/c.html" }
  },
  {
    id: "jp-2026-07-plan2", date: "2026-07-14", reg: "jp-ai-promotion-act", region: "asia", category: "policy", importance: 2,
    title: { ko: "일본, 제2차 AI 기본계획 각의 결정", en: "Japan adopts its second AI Basic Plan" },
    summary: { ko: "'AI 전환(AX)'과 신뢰할 수 있는 AI로 국가 경쟁력을 높이겠다는 방향을 제시했습니다.", en: "The plan centres on AI transformation and trustworthy AI as levers for national competitiveness." },
    source: { name: "Cabinet Office (Japan)", url: "https://www8.cao.go.jp/cstp/ai/ai_plan/aiplan_g_eng_20260714.pdf" }
  },
  {
    id: "eu-2026-07-edpb", date: "2026-07-08", region: "europe", category: "guidance", importance: 2,
    title: { ko: "EDPB, 생성형 AI 웹 스크래핑·익명화 지침 초안 채택", en: "EDPB adopts draft guidelines on web scraping for generative AI and on anonymisation" },
    summary: { ko: "개인정보가 포함된 웹 자료를 AI 학습용으로 수집할 때도 GDPR이 적용되며, 민감정보에는 일반적인 예외가 없다고 밝혔습니다. 의견 수렴은 10월 30일 끝났고, 아직 최종본은 아닙니다.", en: "The drafts say GDPR applies when scraped web data includes personal data, with no general exemption for sensitive data. The consultation closed on 30 October; the guidelines are not final." },
    source: { name: "EDPB", url: "https://www.edpb.europa.eu/news/edpb-sheds-light-on-anonymisation-and-web-scraping-for-generative-ai-and-adopts-final-version_en" }
  },
  {
    id: "tw-2026-07-risk", date: "2026-07-07", reg: "tw-ai-basic-act", region: "asia", category: "guidance", importance: 2,
    title: { ko: "대만 디지털발전부, AI 위험 분류 체계 발표", en: "Taiwan's digital ministry publishes its AI risk-classification framework" },
    summary: { ko: "AI 기본법 제16조에 따라 위험을 3개 범주 20개 항목으로 나누고, 활용 현황 파악부터 대응까지 4단계 절차를 권고합니다. 각 부처가 분야별 규칙을 만들 때 참고하는 기준입니다.", en: "Issued under Article 16 of the AI Basic Act, it sorts risks into three categories and 20 types and recommends four steps, from listing uses to responding to risks. Ministries are to draw on it when writing sector rules." },
    source: { name: "iThome", url: "https://www.ithome.com.tw/news/177184" }
  },
  {
    id: "us-il-2026-07-sb315", date: "2026-07-06", reg: "us-il-sb315", region: "americas", category: "law", importance: 3,
    title: { ko: "일리노이주, 프런티어 AI 외부 감사 의무화법 서명", en: "Illinois signs law requiring independent audits of frontier AI developers" },
    summary: { ko: "연매출 5억 달러를 넘는 대형 개발사는 2028년 1월 1일부터 안전 프레임워크를 공개하고 매년 독립 감사를 받아야 합니다. 중대 안전사고는 72시간 안에 신고해야 하며, 법은 2027년 1월 1일 시행됩니다.", en: "From 1 January 2028, developers with over $500 million in revenue must publish a safety framework and undergo yearly independent audits. Critical safety incidents must be reported within 72 hours. The law takes effect on 1 January 2027." },
    impact: { ko: "캘리포니아·뉴욕에는 없는 외부 감사 의무가 생겼으므로, 대형 프런티어 AI 개발사는 2028년 전에 독립 감사인을 확보해야 합니다.", en: "It adds an audit duty that California and New York do not have, so large frontier developers need an independent auditor in place before 2028." },
    source: { name: "Covington", url: "https://www.insideglobaltech.com/2026/07/07/illinois-enacts-frontier-model-safety-law/" }
  },
  {
    id: "vn-2026-07-list", date: "2026-07-02", reg: "vn-ai-law", region: "asia", category: "law", importance: 2,
    title: { ko: "베트남, 고위험 AI 시스템 목록 확정", en: "Vietnam publishes its list of high-risk AI systems" },
    summary: { ko: "총리 결정 제33/2026호는 교육 자동 채점, 자동 대출 심사, AI 수술 보조 등을 고위험으로 정했습니다. 2026년 8월 15일 이전부터 운영된 시스템은 2027년 3월 1일까지, 의료·교육·금융은 9월 1일까지 의무를 갖춰야 합니다.", en: "Decision 33/2026 lists uses such as automated grading, automated credit decisions and AI-assisted surgery. Systems running before 15 August 2026 must comply by 1 March 2027, or by 1 September 2027 in healthcare, education and finance." },
    source: { name: "Báo Chính phủ", url: "https://baochinhphu.vn/danh-muc-he-thong-tri-tue-nhan-tao-co-rui-ro-cao-102260702152849868.htm" }
  },
  {
    id: "ca-2026-06-c36", date: "2026-06-15", reg: "ca-ai-strategy", region: "americas", category: "law", importance: 2,
    title: { ko: "캐나다, 자동화 결정 설명권 담은 개인정보 법안(C-36) 발의", en: "Canada tables privacy bill C-36 with a right to explanation of automated decisions" },
    summary: { ko: "법적 효과나 그에 준하는 영향을 주는 자동화 결정을 요청에 따라 설명하고, 사람이 다시 검토할 수 있게 하는 내용입니다. 11월 30일 하원 2독회 토론이 시작됐으며 아직 법이 아닙니다.", en: "Organisations would have to explain automated decisions with legal or similarly significant effects on request and allow human review. Second-reading debate began on 30 November; it is not law." },
    source: { name: "Parliament of Canada", url: "https://www.parl.ca/legisinfo/en/bill/45-1/c-36" }
  },
  {
    id: "ca-2026-06-strategy", date: "2026-06-04", reg: "ca-ai-strategy", region: "americas", category: "policy", importance: 2,
    title: { ko: "캐나다, 국가 AI 전략 'AI for All' 발표", en: "Canada launches 'AI for All' national AI strategy" },
    summary: { ko: "AIDA 폐기 후 공백을 메우는 전략으로, 포괄적 AI법 대신 개인정보·아동 보호 입법을 예고했습니다.", en: "The strategy fills the gap left by AIDA, promising privacy and child-protection laws rather than a comprehensive AI act." },
    source: { name: "Baker McKenzie", url: "https://www.bakermckenzie.com/en/insight/publications/2026/06/canada-federal-government-releases-refreshed-national-ai-strategy" }
  },
  {
    id: "us-2026-06-gaaia", date: "2026-06-04", reg: "us-eo-14365", region: "americas", category: "law", importance: 2,
    title: { ko: "미 하원, 주 AI법 3년 선점 담은 초당적 법안 초안 공개", en: "Bipartisan US House draft would preempt state AI laws for three years" },
    summary: { ko: "'그레이트 아메리칸 AI법' 초안은 프런티어 모델 안전 규정과 함께, AI 모델 개발을 직접 규율하는 주법을 3년간 선점합니다.", en: "The Great American AI Act draft pairs frontier-model safety rules with a three-year preemption of state laws that regulate AI model development." },
    source: { name: "FPF", url: "https://fpf.org/blog/frontier-ai-goes-federal-how-the-great-american-ai-act-compares-to-state-laws/" }
  },
  {
    id: "us-ct-2026-06-sb5", date: "2026-06-02", reg: "us-ct-sb5", region: "americas", category: "law", importance: 2,
    title: { ko: "코네티컷주, AI 챗봇·채용 AI 규율하는 종합법 제정", en: "Connecticut enacts broad law on AI companions and AI in hiring" },
    summary: { ko: "AI 동반자 챗봇은 2027년 1월 1일부터 자해 위험 신호에 대응하는 절차와 AI 고지를 갖춰야 합니다. 채용 등 고용 결정에 쓰는 AI의 고지 의무는 2027년 10월 1일부터 적용됩니다.", en: "From 1 January 2027, AI companion chatbots need protocols for signs of self-harm and must disclose they are AI. Notice duties for AI used in employment decisions apply from 1 October 2027." },
    source: { name: "Connecticut Governor", url: "https://portal.ct.gov/governor/news/press-releases/2026/06-2026/governor-lamont-signs-legislation-establishing-youth-online-safety-protections?language=en_US" }
  },
  {
    id: "us-2026-06-eo14409", date: "2026-06-02", reg: "us-eo-14365", region: "americas", category: "policy", importance: 3,
    title: { ko: "트럼프, 프런티어 AI 보안 행정명령 14409호 서명", en: "Trump signs EO 14409 on frontier AI security" },
    summary: { ko: "개발사가 원하면 신모델을 다른 협력사에 내놓기 최대 30일 전에 정부에 먼저 제공하는 자율 체계를 만들도록 했습니다. 의무 허가나 사전 승인 제도는 두지 않는다고 못 박았습니다.", en: "It calls for a voluntary framework under which developers can give the government access to new frontier models up to 30 days before other trusted partners. It states that it creates no mandatory licensing or pre-clearance." },
    impact: { ko: "프런티어 모델 개발사가 대상이며 참여는 자율이므로, 법적 의무는 여전히 캘리포니아·뉴욕·일리노이 등 주법을 기준으로 확인해야 합니다.", en: "It concerns frontier developers and is optional, so binding duties still come from state laws such as those of California, New York and Illinois." },
    source: { name: "White House", url: "https://www.whitehouse.gov/presidential-actions/2026/06/promoting-advanced-artificial-intelligence-innovation-and-security/?ftag=YHF4eb9d17" }
  },
  {
    id: "us-2026-05-tida", date: "2026-05-19", region: "americas", category: "enforcement", importance: 2,
    title: { ko: "미국, 동의 없는 성적 이미지 48시간 내 삭제 의무 집행 시작", en: "US begins enforcing 48-hour removal of non-consensual intimate images" },
    summary: { ko: "'테이크 잇 다운법'에 따라 플랫폼은 유효한 신고를 받으면 48시간 안에 해당 이미지와 동일 사본을 지워야 합니다. AI로 만든 딥페이크도 대상이며, FTC가 집행합니다.", en: "Under the TAKE IT DOWN Act, platforms must remove the images and known identical copies within 48 hours of a valid request. AI-made deepfakes are covered, and the FTC enforces the rule." },
    source: { name: "FTC", url: "https://www.ftc.gov/news-events/news/press-releases/2026/05/ftc-begins-enforcing-take-it-down-act" }
  },
  {
    id: "us-co-2026-05-replace", date: "2026-05-14", reg: "us-co-admt", region: "americas", category: "law", importance: 3,
    title: { ko: "콜로라도, 시행 직전 AI법 폐지하고 축소된 ADMT법으로 대체", en: "Colorado repeals its AI Act weeks before launch, replaces it with narrower ADMT law" },
    summary: { ko: "영향평가와 차별 방지 주의의무가 사라지고, 중대한 결정에 쓰이는 자동화 의사결정 기술만 규율합니다. 2027년 1월 시행.", en: "Impact assessments and the anti-discrimination duty of care are gone; only automated decision tools used in consequential decisions are covered. Effective January 2027." },
    impact: { ko: "미국에서 가장 포괄적이던 주(州) AI 법이 크게 축소되어, 콜로라도 대응 부담이 줄고 다른 주들이 따를 모델도 바뀌었습니다.", en: "The most comprehensive US state AI law has been sharply narrowed, cutting the compliance load in Colorado and changing the template other states may follow." },
    source: { name: "DLA Piper", url: "https://www.dlapiper.com/insights/publications/2026/05/colorado-pulls-back-on-ai-regulation" }
  },
  {
    id: "cn-2026-05-agents", date: "2026-05-08", reg: "cn-genai-measures", region: "asia", category: "guidance", importance: 1,
    title: { ko: "중국, AI 에이전트 활용·관리 시행 의견 발표", en: "China issues policy opinions on AI agents" },
    summary: { ko: "안전하고 통제 가능한 개발을 원칙으로, 민감 분야의 AI 에이전트를 등록·검사 등으로 차등 관리하겠다는 정책 문서입니다.", en: "The policy document calls for safe, controllable development and tiered management of agents in sensitive fields, including filing and testing." },
    source: { name: "CAC", url: "https://www.cac.gov.cn/2026-05/08/c_1779979789523320.htm" }
  },
  {
    id: "vn-2026-05-decree", date: "2026-05-01", reg: "vn-ai-law", region: "asia", category: "guidance", importance: 1,
    title: { ko: "베트남 AI법 시행령(제142/2026호) 시행", en: "Vietnam's AI Law implementing decree (No. 142/2026) takes effect" },
    summary: { ko: "외국 기업을 포함해 AI 제공자·개발자·배포자·이용자 모두에 적용되는 세부 규정입니다.", en: "Detailed rules applying to all AI providers, developers, deployers and users, including foreign companies." },
    source: { name: "Morrison Foerster", url: "https://www.mofo.com/artificial-intelligence/vietnam" }
  },
  {
    id: "us-ny-2026-03-final", date: "2026-03-27", reg: "us-ny-raise", region: "americas", category: "law", importance: 2,
    title: { ko: "뉴욕 RAISE법 최종 개정안 서명", en: "New York signs final RAISE Act amendments" },
    summary: { ko: "캘리포니아 SB 53과 유사한 구조로 정비되었고, 금융서비스국에 감독기구가 신설됩니다. 2027년 1월 1일 시행.", en: "The law now closely mirrors California's SB 53 and sets up an oversight office in the Department of Financial Services. Effective 1 January 2027." },
    source: { name: "Cooley", url: "https://www.cooley.com/news/insight/2026/2026-03-31-new-yorks-frontier-ai-law-gets-a-california-makeover-with-some-key-differences" }
  },
  {
    id: "vn-2026-03-effective", date: "2026-03-01", reg: "vn-ai-law", region: "asia", category: "law", importance: 2,
    title: { ko: "베트남 AI법 시행, 동남아 최초", en: "Vietnam's AI Law takes effect — a first in Southeast Asia" },
    summary: { ko: "EU AI법의 영향을 받은 3단계 위험 분류, 국가 AI 데이터베이스, 샌드박스를 도입했습니다.", en: "Brings in an EU-influenced three-tier risk classification, a national AI database and a sandbox." },
    source: { name: "Hogan Lovells", url: "https://www.hoganlovells.com/en/publications/vietnams-ai-law-now-in-force" }
  },
  {
    id: "in-2026-02-sgi", date: "2026-02-20", reg: "in-it-rules-sgi", region: "asia", category: "law", importance: 2,
    title: { ko: "인도, AI 생성 콘텐츠 표시·신속 삭제 규칙 시행", en: "India's AI-content labelling and fast-takedown rules take effect" },
    summary: { ko: "딥페이크 등 합성 생성 정보에 표시와 메타데이터를 의무화하고, 대형 플랫폼에 검증 책임을 지웠습니다.", en: "Labels and metadata are now mandatory for deepfakes and other synthetic content, and large platforms must verify user declarations." },
    source: { name: "Hogan Lovells", url: "https://www.hoganlovells.com/en/publications/india-introduces-mandatory-labelling-for-ai-and-3hour-takedown-for-illegal-content" }
  },
  {
    id: "kr-2026-01-grace", date: "2026-01-22", reg: "kr-ai-basic-act", region: "asia", category: "enforcement", importance: 3,
    title: { ko: "과기정통부, 과태료 부과 최소 1년 유예", en: "MSIT delays administrative fines for at least one year" },
    summary: { ko: "시행과 함께 최소 1년간 과태료 부과와 사실조사를 유예하고, 그 기간 동안 안내·지원 중심으로 운영합니다. 과태료 상한은 3천만 원입니다.", en: "Fines and fact-finding are suspended for at least a year after the law takes effect, with the government focusing on guidance and support. The maximum fine is KRW 30 million." },
    impact: { ko: "계도기간에는 과태료가 부과되지 않지만 의무 자체는 이미 시행 중이므로, 이 기간을 준비 기간으로 써야 합니다.", en: "No fines during the grace period, but the duties are already in force — use the time to get compliant." },
    source: { name: "Korea.net", url: "https://www.korea.net/NewsFocus/policies/view?articleId=286183" }
  },
  {
    id: "kr-2026-01-effective", date: "2026-01-22", reg: "kr-ai-basic-act", region: "asia", category: "law", importance: 3,
    title: { ko: "AI기본법 및 시행령 시행", en: "Korea AI Basic Act and Enforcement Decree take effect" },
    summary: { ko: "산업 진흥과 신뢰·안전·투명성 의무를 함께 담은 국가 AI 법체계가 시행되었고, 사업자 의무에 관한 가이드라인 5종도 공개되었습니다.", en: "Korea's national AI framework, combining industry promotion with trust, safety and transparency duties, is now in force, along with five guidelines on operator obligations." },
    impact: { ko: "한국에서 AI를 개발하거나 제공하는 사업자는 고영향 AI 판단, 생성형 AI 표시, 투명성 의무 등을 지켜야 하며, 일정 규모 이상의 해외 사업자는 국내 대리인을 지정해야 합니다.", en: "Companies developing or providing AI in Korea now have duties on high-impact AI assessment, generative-AI labelling and transparency, and larger foreign companies must appoint a local representative." },
    source: { name: "U.S. Trade.gov", url: "https://www.trade.gov/market-intelligence/south-korea-ai-basic-act" }
  },
  {
    id: "kz-2026-01-effective", date: "2026-01-18", reg: "kz-ai-law", region: "asia", category: "law", importance: 2,
    title: { ko: "카자흐스탄 AI법 시행", en: "Kazakhstan's AI law takes effect" },
    summary: { ko: "AI 시스템을 세 단계 위험으로 나누고 사회적 점수화, 조작적 기법 등을 금지합니다. 합성 콘텐츠에는 기계가 읽을 수 있는 표시와 이용자 경고가 필요합니다.", en: "The law sorts AI systems into three risk levels and bans practices such as social scoring and manipulation. Synthetic content needs machine-readable marking and a visible warning." },
    source: { name: "EY", url: "https://www.ey.com/ru_kz/technical/tax-alerts/2025/12/law-on-artificial-intelligence-kazakhstan" }
  },
  {
    id: "tw-2026-01-effective", date: "2026-01-14", reg: "tw-ai-basic-act", region: "asia", category: "law", importance: 2,
    title: { ko: "대만 AI 기본법 공포·시행", en: "Taiwan's AI Basic Act promulgated and in force" },
    summary: { ko: "국가과학기술위원회를 주관기관으로, 7대 원칙과 위험 분류 체계 마련을 규정했습니다.", en: "Names the NSTC as lead authority and sets seven principles plus a risk-classification framework." },
    source: { name: "Stanford FSI", url: "https://fsi.stanford.edu/publication/taiwans-ai-basic-act-can-be-model-asia" }
  },
  {
    id: "us-2026-01-statelaws", date: "2026-01-01", reg: "us-ca-sb53", region: "americas", category: "law", importance: 3,
    title: { ko: "캘리포니아 SB 53·텍사스 TRAIGA 동시 시행", en: "California SB 53 and Texas TRAIGA take effect" },
    summary: { ko: "프런티어 AI 투명성(캘리포니아)과 유해 목적 AI 금지(텍사스)가 같은 날 시행되며 미국 주 단위 AI 규제가 본격화했습니다.", en: "Frontier-AI transparency in California and bans on harmful-purpose AI in Texas started on the same day, marking the arrival of state-level AI rules in the US." },
    impact: { ko: "연방 차원의 AI 법이 없는 상태에서 주별 규칙이 먼저 적용되기 시작해, 미국에서 서비스하는 기업은 주마다 다른 의무를 따로 확인해야 합니다.", en: "With no federal AI law, state rules now apply first, so companies operating in the US have to track obligations state by state." },
    source: { name: "Texas Attorney General", url: "https://www.texasattorneygeneral.gov/consumer-protection/file-consumer-complaint/consumer-ai-rights" }
  },
  {
    id: "cn-2026-01-csl", date: "2026-01-01", reg: "cn-genai-measures", region: "asia", category: "law", importance: 2,
    title: { ko: "중국, AI 조항 신설한 개정 사이버보안법 시행", en: "China's amended Cybersecurity Law, with a new AI article, takes effect" },
    summary: { ko: "신설된 제20조는 AI 연구와 인프라를 지원하면서 윤리 규범, 위험 모니터링·평가, 안전 감독을 강화하도록 했습니다.", en: "New Article 20 backs AI research and infrastructure while calling for stronger ethics rules, risk monitoring and assessment, and safety supervision." },
    source: { name: "CAC", url: "https://www.cac.gov.cn/2026-01/02/c_1769093523928606.htm" }
  },
  {
    id: "us-2025-12-eo", date: "2025-12-11", reg: "us-eo-14365", region: "americas", category: "policy", importance: 3,
    title: { ko: "트럼프, 주 AI법 견제 행정명령 14365호 서명", en: "Trump signs EO 14365 targeting state AI laws" },
    summary: { ko: "법무부 AI 소송 태스크포스를 만들고, 상충하는 주법을 가진 주의 일부 연방 보조금을 제한할 수 있도록 했습니다.", en: "Creates a DOJ AI Litigation Task Force and allows some federal funding to be withheld from states with conflicting AI laws." },
    impact: { ko: "연방 정부가 주(州) AI 법에 대해 소송과 예산 압박에 나설 수 있게 되어, 주별 AI 법이 계속 유지될지 불확실성이 커졌습니다.", en: "The federal government can now challenge state AI laws in court and through funding, adding uncertainty about whether those laws will survive." },
    source: { name: "GovInfo", url: "https://www.govinfo.gov/content/pkg/DCPD-202501186/html/DCPD-202501186.htm" }
  },
  {
    id: "jp-2025-12-plan1", date: "2025-12-23", reg: "jp-ai-promotion-act", region: "asia", category: "policy", importance: 1,
    title: { ko: "일본, 첫 AI 기본계획 각의 결정", en: "Japan adopts its first AI Basic Plan" },
    summary: { ko: "'신뢰할 수 있는 AI'를 통한 일본 재도약을 내걸고 AI 활용·개발 전략을 정리했습니다.", en: "Sets out strategies to adopt and build AI under the banner of rebooting Japan through trustworthy AI." },
    source: { name: "OECD.AI", url: "https://oecd.ai/en/dashboards/policy-initiatives/ai-basic-plan" }
  },
  {
    id: "it-2025-10-effective", date: "2025-10-10", reg: "italy-ai-law", region: "europe", category: "law", importance: 2,
    title: { ko: "이탈리아, EU 최초 국가 AI법 시행", en: "Italy's national AI law — the EU's first — takes effect" },
    summary: { ko: "AgID와 ACN을 감독기관으로 지정하고 의료·노동·저작권 분야 규칙과 딥페이크 처벌 조항을 신설했습니다.", en: "Names AgID and ACN as supervisors and adds rules for healthcare, work and copyright, plus a deepfake offence." },
    source: { name: "OECD.AI", url: "https://oecd.ai/en/dashboards/policy-initiatives/italy-ai-law-1322025" }
  },
  {
    id: "cn-2025-09-labels", date: "2025-09-01", reg: "cn-ai-labeling", region: "asia", category: "law", importance: 2,
    title: { ko: "중국, AI 생성 콘텐츠 표시 의무 시행", en: "China's mandatory AI-content labelling takes effect" },
    summary: { ko: "AI가 만든 텍스트·이미지·음성·영상에 보이는 표시와 메타데이터 표시를 모두 요구합니다.", en: "Visible labels and metadata labels are now required on AI-generated text, images, audio and video." },
    source: { name: "Caixin Global", url: "https://www.caixinglobal.com/2025-09-03/china-enforces-ai-content-labeling-rules-to-curb-misuse-102358308.html" }
  },
  {
    id: "eu-2025-08-gpai", date: "2025-08-02", reg: "eu-ai-act", region: "europe", category: "law", importance: 2,
    title: { ko: "EU AI법 범용 AI(GPAI) 모델 의무 적용", en: "EU AI Act obligations for general-purpose AI models apply" },
    summary: { ko: "범용 AI 모델 제공자의 기술 문서, 저작권 정책, 학습 데이터 요약 공개 의무가 시작됐습니다.", en: "Providers of general-purpose AI models must now keep technical documentation, adopt a copyright policy and publish a training-data summary." },
    source: { name: "EUR-Lex", url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj" }
  },
  {
    id: "eu-2025-02-prohibited", date: "2025-02-02", reg: "eu-ai-act", region: "europe", category: "law", importance: 2,
    title: { ko: "EU AI법 금지 관행 및 AI 리터러시 의무 적용", en: "EU AI Act bans and AI literacy duty apply" },
    summary: { ko: "용납할 수 없는 위험의 AI 관행이 금지되고, 사업자의 직원 AI 리터러시 확보 의무가 시작됐습니다.", en: "Unacceptable-risk AI practices are banned, and organisations must ensure AI literacy among staff." },
    source: { name: "EUR-Lex", url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj" }
  }
];
