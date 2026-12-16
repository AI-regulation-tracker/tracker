/* Profiler: when does each comparison-matrix duty apply?
   For every jurisdiction and requirement in data/compare.js, PROF_SCOPE lists the profile conditions that trigger it.
   A cell applies when ANY of its groups matches; a group matches when ALL of its flags are in the profile.
   "all" means any AI system or service. Indicative only, derived from the notes in data/compare.js. Last reviewed 2026-12-14. */
window.PROF_USES = [
  { id: "hire", hi: true, ko: "채용·인사", en: "Hiring & HR" },
  { id: "credit", hi: true, ko: "대출·보험 심사", en: "Credit & insurance" },
  { id: "edu", hi: true, ko: "교육·평가", en: "Education & exams" },
  { id: "health", hi: true, ko: "의료·의료기기", en: "Healthcare & medical devices" },
  { id: "infra", hi: true, ko: "에너지·수도·교통", en: "Energy, water & transport" },
  { id: "public", hi: true, ko: "공공서비스·법 집행", en: "Public services & law enforcement" },
  { id: "bio", hi: true, ko: "생체인식", en: "Biometric identification" },
  { id: "other", hi: false, ko: "일반 업무·기타", en: "General business / other" }
];

window.PROF_FLAGS = [
  { id: "pdata", ko: "개인정보를 처리한다", en: "Processes personal data" },
  { id: "gen", ko: "글·이미지·음성·영상을 생성한다", en: "Generates text, images, audio or video" },
  { id: "chat", ko: "사람과 직접 대화하거나 상호작용한다", en: "Talks or interacts directly with people" },
  { id: "gpai", ko: "범용 AI 모델을 다른 기업에 제공한다", en: "Offers a general-purpose model to other companies" },
  { id: "frontier", ko: "초대형(프런티어) 모델을 학습시킨다", en: "Trains very large (frontier) models" },
  { id: "platform", ko: "이용자 게시물을 호스팅하는 플랫폼이다", en: "Hosts user-posted content (platform)" }
];

/* hi = high-risk / high-impact use area; gov = public body; foreign = based outside that jurisdiction;
   a:<use> = that use area; prov = developer/provider role */
window.PROF_SCOPE = {
  eu: { risk: [["hi"], ["frontier"]], impact: [["hi", "gov"], ["a:credit"]], disclose: [["chat"]], label: [["gen"]], data: [["hi"]], oversight: [["hi"]],
        safety: [["hi"], ["frontier"]], incident: [["hi"], ["frontier"]], docs: [["hi"], ["gpai"], ["frontier"]], banned: [["all"]], rep: [["foreign", "hi"], ["foreign", "gpai"]] },
  kr: { risk: [["hi"], ["frontier"]], impact: [["hi"]], disclose: [["hi"], ["gen"]], label: [["gen"]], data: [["hi"]], oversight: [["hi"]],
        safety: [["frontier"]], incident: [["frontier"]], docs: [["hi"], ["frontier"]], rep: [["foreign"]] },
  cn: { risk: [["gen"]], disclose: [["gen"]], label: [["gen"]], data: [["gen"]], safety: [["gen"]], incident: [["gen"]], docs: [["gen"]], banned: [["gen"]] },
  jp: { risk: [["all"]], safety: [["all"]], incident: [["all"]] },
  tw: { risk: [["all"]], disclose: [["all"]], label: [["hi"]], data: [["all"]], oversight: [["all"]], safety: [["all"]] },
  vn: { risk: [["all"]], impact: [["hi"]], disclose: [["chat"]], label: [["gen"]], data: [["hi"]], oversight: [["hi"]], safety: [["hi"]],
        incident: [["hi"]], docs: [["hi"]], banned: [["all"]], rep: [["foreign", "hi"]] },
  in: { label: [["gen"], ["platform"]], docs: [["platform"]] },
  ca: { risk: [["frontier"]], safety: [["frontier"]], incident: [["frontier"]], docs: [["frontier"]] },
  ny: { risk: [["frontier"]], safety: [["frontier"]], incident: [["frontier"]], docs: [["frontier"]] },
  tx: { disclose: [["gov"], ["a:health"]], banned: [["all"]] },
  co: { disclose: [["hi"]], data: [["hi"]], oversight: [["hi"]], docs: [["hi"]] },
  uk: { risk: [["all"]], disclose: [["all"]], data: [["all"]], oversight: [["all"]], safety: [["all"]] }
};

/* Duties that mostly sit with the developer/provider; deployers mainly need evidence from their supplier. */
window.PROF_PROVIDER_SIDE = ["risk", "data", "safety", "docs"];

/* Home-base choices (for the local-representative duty). */
window.PROF_HOME = { eu: "eu", kr: "kr", cn: "cn", jp: "jp", tw: "tw", vn: "vn", in: "in", us: "us", uk: "uk", other: "other" };
