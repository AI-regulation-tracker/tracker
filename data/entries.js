// Tracker data. Add new entries at the top. The site sorts by date automatically.
// Fields: id, date (YYYY-MM-DD), jurisdiction (KR | EU | GLOBAL), category (law | guidance | enforcement | education),
// importance (1-3), title {ko,en}, summary {ko,en}, source {name,url}
window.TRACKER_META = {
  lastUpdated: "2026-12-03",
  deadlines: [
    {
      date: "2027-01-22",
      jurisdiction: "KR",
      label: {
        ko: "AI기본법 과태료 유예기간 종료 (최소 1년, 이후 시점 확정 예정)",
        en: "Korea AI Basic Act fine grace period ends (at least 1 year; exact date TBC)"
      }
    }
  ]
};

window.TRACKER_ENTRIES = [
  {
    id: "kr-2026-01-grace",
    date: "2026-01-22",
    jurisdiction: "KR",
    category: "enforcement",
    importance: 3,
    title: {
      ko: "과기정통부, 과태료 부과 최소 1년 유예",
      en: "MSIT delays administrative fines for at least one year"
    },
    summary: {
      ko: "법 시행과 함께 최소 1년간 과태료 부과와 사실조사를 유예하고, 그 기간 동안 안내·지원 중심으로 운영합니다. 과태료 상한은 3천만 원입니다.",
      en: "Fines and fact-finding are suspended for at least a year after the law takes effect, with the government focusing on guidance and support. The maximum fine is KRW 30 million."
    },
    source: { name: "Korea.net", url: "https://www.korea.net/NewsFocus/policies/view?articleId=286183" }
  },
  {
    id: "kr-2026-01-effective",
    date: "2026-01-22",
    jurisdiction: "KR",
    category: "law",
    importance: 3,
    title: {
      ko: "AI기본법 및 시행령 시행",
      en: "Korea AI Basic Act and Enforcement Decree take effect"
    },
    summary: {
      ko: "산업 진흥과 신뢰·안전·투명성 의무를 함께 담은 국가 AI 법체계가 시행되었습니다. 시행령과 함께 사업자 의무 관련 가이드라인도 공개되었습니다.",
      en: "Korea's national AI framework, combining industry promotion with trust, safety and transparency duties, is now in force. Guidelines on operator obligations were published alongside the decree."
    },
    source: { name: "U.S. Trade.gov", url: "https://www.trade.gov/market-intelligence/south-korea-ai-basic-act" }
  },
  {
    id: "eu-2025-08-gpai",
    date: "2025-08-02",
    jurisdiction: "EU",
    category: "law",
    importance: 2,
    title: {
      ko: "EU AI Act 범용 AI(GPAI) 모델 의무 적용 시작",
      en: "EU AI Act obligations for general-purpose AI models apply"
    },
    summary: {
      ko: "범용 AI 모델 제공자에 대한 투명성·문서화 의무가 적용되기 시작했습니다.",
      en: "Transparency and documentation duties for providers of general-purpose AI models begin to apply."
    },
    source: { name: "EUR-Lex", url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj" }
  },
  {
    id: "eu-2025-02-prohibited",
    date: "2025-02-02",
    jurisdiction: "EU",
    category: "law",
    importance: 2,
    title: {
      ko: "EU AI Act 금지 관행 조항 및 AI 리터러시 의무 적용",
      en: "EU AI Act bans on prohibited practices and AI literacy duty apply"
    },
    summary: {
      ko: "용납할 수 없는 위험의 AI 관행 금지와 함께, 사업자의 AI 리터러시 확보 의무가 적용되기 시작했습니다.",
      en: "Bans on unacceptable-risk AI practices take effect, together with the obligation for organisations to ensure AI literacy among staff."
    },
    source: { name: "EUR-Lex", url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj" }
  },
  {
    id: "eu-2024-08-force",
    date: "2024-08-01",
    jurisdiction: "EU",
    category: "law",
    importance: 1,
    title: {
      ko: "EU AI Act 발효",
      en: "EU AI Act enters into force"
    },
    summary: {
      ko: "규정 (EU) 2024/1689가 발효되었으며, 의무는 단계적으로 적용됩니다.",
      en: "Regulation (EU) 2024/1689 enters into force, with obligations phased in over the following years."
    },
    source: { name: "EUR-Lex", url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj" }
  }
];
