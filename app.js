(function () {
  "use strict";

  var REGS = window.TRACKER_REGULATIONS || [];
  var ENTRIES = (window.TRACKER_ENTRIES || []).slice().sort(function (a, b) {
    return b.date.localeCompare(a.date) || (b.importance || 1) - (a.importance || 1);
  });
  var META = window.TRACKER_META || {};
  var REG_BY_ID = {};
  REGS.forEach(function (r) { REG_BY_ID[r.id] = r; });

  var REGION_ORDER = ["europe", "asia", "americas", "intl"];
  var STATUS_ORDER = ["inforce", "phased", "pending", "policy", "notenacted"];
  var REGION_COLOR = { europe: "var(--europe)", asia: "var(--asia)", americas: "var(--americas)", intl: "var(--intl)" };
  var REGION_SOFT = { europe: "var(--europe-soft)", asia: "var(--asia-soft)", americas: "var(--americas-soft)", intl: "var(--intl-soft)" };
  var REGION_GRAD = {
    europe: "linear-gradient(135deg,#111C33,#2563EB)",
    asia: "linear-gradient(135deg,#111C33,#C2412D)",
    americas: "linear-gradient(135deg,#111C33,#0D9488)",
    intl: "linear-gradient(135deg,#111C33,#7C3AED)"
  };
  var STATUS_COLOR = { inforce: "var(--s-inforce)", phased: "var(--s-phased)", pending: "var(--s-pending)", policy: "var(--s-policy)", notenacted: "var(--s-notenacted)" };

  var T = {
    ko: {
      brand: "AI 규제 트래커",
      navHome: "홈", navLaws: "규제 목록", navTimeline: "타임라인", navUpdates: "뉴스", navCompare: "비교", navProfiler: "내 의무",
      pTitle: "내 AI에 적용되는 의무 찾기", pSub: "사업 지역, 활용 분야, AI 유형을 고르면 각 규제에서 적용될 가능성이 높은 의무를 바로 보여 줍니다.",
      pQ1: "어디에서 서비스하나요?", pQ1s: "여러 곳을 고를 수 있습니다.", pQ2: "회사 본사는 어디인가요?", pQ2s: "국내 대리인 의무 판단에 씁니다.",
      pQ3: "주로 어디에 쓰나요?", pQ3s: "채용·대출·의료 같은 분야는 대부분 고위험(고영향) AI로 분류됩니다.", pQ4: "어떤 AI인가요?", pQ4s: "해당하는 것을 모두 고르세요.",
      pQ5: "역할과 조직", pRoleP: "개발·제공", pRoleD: "도입·이용", pOrgC: "기업", pOrgG: "공공기관",
      homeOther: "그 밖의 지역", homeUS: "미국",
      pPick: "서비스 지역을 하나 이상 고르세요.",
      pKDuties: "적용 가능 의무", pKDutiesSub: function (n) { return n + "개 관할 기준"; }, pKCommon: "모든 지역 공통", pKCommonSub: "한 번 준비해 여러 곳에 활용",
      pKSoon: "가장 가까운 시행일", pKNone: "선택한 지역에 예정된 시행일 없음",
      pMatrix: "의무 × 지역", pMatrixSub: "● 구속력 있는 의무  ◐ 범위가 좁은 의무  ○ 원칙·노력 의무  ? 확인 필요  · 이 프로필에는 해당 없음",
      pKBind: "구속력 있는 의무", pKBindSub: function (a, n) { return n + "개 관할 중 " + a + "곳에서 발생"; }, pKTop: "가장 많은 곳에서 요구", pKTopSub: function (k, n) { return n + "곳 중 " + k + "곳에서 구속력 있음"; },
      pPri: "무엇부터 준비할까", pPriSub: "각 의무를 몇 개 관할에서 요구하는지 보여 줍니다. 위에 있을수록 여러 시장에 한 번에 대응됩니다.",
      pLoad: "관할별 부담", pLoadSub: "이 프로필에 해당하는 의무 수(구속력 정도별)", pLvB: "구속력", pLvN: "좁은 범위", pLvS: "원칙·노력", pLvU: "확인 필요",
      pIn: function (k, n) { return n + "곳 중 " + k; }, pMdPri: "우선순위",
      pFlow: "답변이 의무로 이어지는 방식", pFlowSub: "왼쪽은 선택한 답변, 가운데는 법이 보는 조건, 오른쪽은 그 조건으로 발생하는 의무입니다. 선이 굵을수록 더 많은 관할에서 적용됩니다.",
      pFlowA: "내 답변", pFlowC: "법적 조건", pFlowD: "의무",
      cAll: "모든 AI", cHi: "고위험·고영향 활용", cGen: "생성형 AI", cChat: "사람과 상호작용", cGpai: "범용 모델 제공", cFrontier: "프런티어 모델", cPlatform: "플랫폼", cGov: "공공기관", cForeign: "해외 사업자", cHealth: "의료 분야", cCredit: "대출·보험 분야",
      aUse: "활용", aBase: "본사", aAny: "AI 시스템 운영",
      pRange: "상한과 하한: 의무별 차이", pRangeSub: "\"AI법상 없음\"은 해당 AI 법에 이 프로필 대상 의무가 없다는 뜻이며, 개인정보·차별금지·분야별 법 등 다른 법이 적용될 수 있습니다. 같은 의무라도 나라마다 강도가 다릅니다. 띠의 오른쪽 끝이 가장 엄격한 수준(상한), 왼쪽 끝이 가장 느슨한 수준(하한)입니다. 줄을 누르면 나라별 내용을 비교합니다.",
      lv0: "AI법상 없음", lv1: "원칙·노력", lv2: "좁은 범위", lv3: "구속력", lvU: "확인 필요", pCeil: "상한", pFloor: "하한", pGap: function (n) { return n ? n + "단계 차이" : "차이 없음"; },
      pLayers: "적용 층위", pLayersSub: "모든 시장에 공통으로 깔리는 기본 층 위에, 시장별로 추가 층이 쌓입니다.",
      pL1: "공통 기본 층", pL1s: "선택한 모든 관할에서 구속력 있음", pL2: "시장별 추가 층", pL2s: "해당 시장에서만 구속력 있음", pL3: "원칙·확인 필요", pL3s: "구속력은 없거나 아직 확인되지 않음", pLNone: "해당 없음",
      pWhy: "적용 이유", pNotReq: "AI법상 없음",
      pOther: "AI 법 밖에서 함께 볼 법", pOtherSub: "개인정보·차별금지·금융·의료·사이버보안·플랫폼 법 등 활용 분야와 데이터에 따라 함께 적용되는 법입니다.", pOtherCov: "현재 EU와 한국만 정리되어 있습니다. 다른 관할은 순차 추가 예정입니다.",
      pKOther: "함께 볼 다른 법", pKOtherSub: function (n) { return n + "개 조항이 이 프로필에 해당"; }, pAlso: "다른 법에서", pOtherLaw: "다른 법이 다룸", pFrom: "적용 시작", pSrc: "출처", pNoOther: "이 프로필에 해당하는 다른 법이 없습니다.",
      pCommon: "공통", pBy: "지역별 상세", pFine: "제재", pNext: "다음 일정", pNotHit: function (n) { return "이 프로필에 해당하지 않는 항목 " + n + "개"; },
      pProvSide: "주로 개발·제공자의 의무입니다. 공급자에게 근거 자료를 요청하세요.", pUnver: "아직 확인되지 않은 항목", pNoDuty: "이 프로필에 해당하는 의무가 없습니다.",
      pCopy: "요약 복사", pCopied: "복사했습니다", pShare: "링크 복사", pPrint: "인쇄", pReset: "초기화",
      pDisc: "참고용 안내입니다. 법률 자문이 아니며, 실제 적용 여부는 각 법령 원문과 전문가 검토로 확인해야 합니다.", pLaw: "법령 보기",
      dExplore: "둘러보기", dLawsT: "규제 목록", dLawsH: function (n, j) { return j + "개 관할, " + n + "개 법·정책"; }, dLawsS: "의무·제재·적용 범위를 한 장에",
      dTlT: "타임라인", dTlH: function (d) { return "다음 마감까지 " + d; }, dTlS: "지난 일정과 다가올 시행일",
      dCmpT: "나라별 비교", dCmpH: "누가 무엇을 요구하나", dCmpS: "신뢰성 요건 11개 × 12개 법·제도",
      dNewsT: "뉴스", dNewsS: "2일마다 업데이트", heroUpd: "업데이트",
      kNew: "NEW", kTop: "주요 소식", kRead: "자세히 →", kKey: "핵심 요약",
      kInforce: "시행 중인 법", kNextDl: "다음 마감", kLatest: "최근 변화", kDays: function (n) { return n === 0 ? "오늘" : "D-" + n; },
      kStatus: "현재 상태", kBinding: "의무 요건", kBindingSub: function (n) { return "신뢰성 요건 11개 중 " + n + "개가 의무"; }, kPenalty: "최대 제재", kNoNext: "예정된 일정 없음", kNoNews: "관련 뉴스 없음",
      kSoon: "다가오는 일정", kSoonSub: "90일 이내", kNone90: "90일 안에 예정된 일정이 없습니다",
      k30: "최근 30일 소식", k30Sub: function (n) { return "그중 주요 소식 " + n + "건"; }, kActive: "가장 활발한 지역", kActiveSub: "최근 30일 기준",
      kMost: "가장 흔한 의무", kRare: "가장 드문 의무", kWidest: "가장 넓은 규제", kOf: function (n, all) { return all + "곳 중 " + n + "곳"; }, kReqs: function (n) { return "요건 " + n + "개 의무"; },
      vGrowth: "AI 법은 얼마나 빨리 늘고 있나", vGrowthSub: "이 사이트가 추적하는 규제의 연도별 누적 수", vPassed: "제정·공포", vLive: "시행",
      vMix: "지금 보고 있는 목록", vByStatus: "상태별", vByRegion: "지역별", vLaws: "개",
      vProfile: "신뢰성 요건 프로필", vProfileCta: "다른 나라와 비교 →", vNews: "월별 뉴스", vNewsNone: "아직 관련 뉴스가 없습니다.",
      vGantt: "모든 규제의 일정 한눈에", vGanttSub: "막대를 누르면 규제 상세로 이동합니다. 날짜가 정해지지 않은 규제는 제외했습니다.", vWait: "제정 후 시행 전", vLiveBar: "시행 중", vNext: "다음 주요 일정",
      vActivity: "월별 뉴스 추이", vActivitySub: "최근 12개월, 지역별", vByCat: "유형별", vByImp: "중요도별", vItems: "건",
      cTitle: "나라별 신뢰할 수 있는 AI 요건 비교", cSub: "12개 법·제도가 위험관리, 투명성, 사람의 감독 같은 신뢰성 요건을 어떻게 다루는지 조항 단위로 비교합니다.",
      cLv: { 3: "법적 의무", 2: "의무 (적용 범위 좁음)", 1: "원칙·권고·노력 의무", 0: "규정 없음", "-1": "확인 중" },
      cFig1: "어디서 공통되고 어디서 갈리나", cFig1Sub: "요건별로 법적 의무로 정한 곳의 수 (12곳 중)",
      cFig2: "나라별 규제 범위", cFig2Sub: "11개 요건 중 몇 개를 의무로 정했는지",
      cMatrix: "요건 × 나라 매트릭스", cMatrixSub: "칸을 누르면 조항과 내용이 나옵니다. 요건 이름을 누르면 AI 생애주기 툴킷의 관련 도구로 이동합니다.",
      cVs: "두 곳 나란히 비교", cVsSub: "공통점과 차이를 한눈에 봅니다.",
      cBoth: "둘 다 의무", cOnly: function (x) { return x + "만 의무"; }, cNeither: "둘 다 의무 아님",
      cFine: "최대 제재", cReq: "요건", cPick: "칸을 눌러 세부 내용을 보세요.", cLaw: "규제 상세 →", cTools: "관련 도구 →",
      cBinding: function (n, all) { return n + " / " + all + "곳 의무"; }, cHomeTitle: "나라별로 무엇이 같고 다른가", cHomeSub: "신뢰성 요건 11개를 12개 법·제도에서 비교했습니다.", cHomeCta: "비교 매트릭스 보기 →",
      cNote: "법 조문과 공식 자료를 바탕으로 정리했으며 법률 자문이 아닙니다. 하위 법령·가이드라인에 따라 달라질 수 있습니다.",
      eyebrow: "세계 AI 규제 현황", heroA: "전 세계 AI 규제를", heroB: "한눈에, 두 언어로",
      lead: "EU, 한국, 일본, 중국, 미국 각 주 등 주요 AI 법과 정책의 의무, 시행 일정, 제재를 한국어와 영어로 정리합니다.",
      ctaLaws: "규제 목록 보기", ctaTimeline: "타임라인 보기",
      stLaws: "추적 중인 규제", stJur: "국가·지역", stInforce: "시행 중", stUpcoming: "다가오는 기한",
      nextDeadline: "다음 주요 기한", daysLeft: "일 남음", upcoming: "다가오는 일정", seeAll: "전체 보기 →",
      byRegion: "지역별 현황", byRegionSub: "지역을 눌러 해당 규제만 볼 수 있습니다.",
      byStatus: "시행 상태", byStatusSub: "추적 중인 규제의 현재 단계",
      latest: "최신 업데이트", latestSub: "최근 변화부터 순서대로",
      featured: "주요 규제", featuredSub: "지금 가장 많이 묻는 법들",
      regions: { europe: "유럽", asia: "아시아·태평양", americas: "미주", intl: "국제" },
      regLbl: "개 규제",
      status: { inforce: "시행 중", phased: "단계적 시행", pending: "계류·미발효", policy: "정책·행정명령", notenacted: "법 없음" },
      lawsTitle: "AI 규제 목록", lawsSub: "국가·지역별 AI 법과 정책. 카드를 눌러 의무, 일정, 제재를 자세히 볼 수 있습니다.",
      search: "검색 (예: 딥페이크, 고위험, 투명성)", searchUpd: "뉴스 검색",
      fRegion: "지역", fStatus: "상태", fType: "유형", all: "전체",
      nLaws: function (n) { return n + "개 규제"; }, nItems: function (n) { return n + "건"; },
      empty: "조건에 맞는 항목이 없습니다.",
      inForce: "시행", enacted: "제정·채택", next: "다음 일정",
      back: "← 규제 목록", overview: "개요", scope: "적용 대상", obligations: "주요 의무", penalties: "제재·집행",
      timeline: "주요 일정", latestStatus: "최신 동향", related: "관련 업데이트", sources: "출처",
      jur: "관할", type: "유형", authority: "주관기관", official: "공식 명칭",
      today: "오늘", prev: "이전 규제", nextLaw: "다음 규제",
      tlTitle: "AI 규제 타임라인", tlSub: "모든 규제의 주요 일정을 시간순으로 모았습니다. 점선은 앞으로 다가올 일정입니다.",
      updTitle: "AI 규제 뉴스", updSub: "세계 AI 법·가이드라인·집행의 최신 변화를 한국어와 영어로 정리합니다. 매주 갱신됩니다.",
      nLast: "마지막 업데이트", nRecent: "최근 2주의 변화", nRecentSub: "가장 최근에 바뀐 것부터", nAll: "전체 소식", nMajor: "주요 소식만",
      imp: { 3: "주요", 2: "주목", 1: "참고" }, why: "왜 중요한가", copyLink: "링크 복사", copied: "복사됨", rss: "RSS 구독",
      backNews: "← 뉴스 목록", moreOnLaw: "이 규제의 다른 소식", notFoundNews: "해당 소식을 찾을 수 없습니다.",
      cat: { law: "법령", guidance: "가이드라인", enforcement: "집행", policy: "정책" },
      viewLaw: "규제 상세 →", source: "출처",
      dLeft: function (d) { return d > 0 ? "D-" + d : d === 0 ? "D-day" : "지남"; },
      footer: "요약은 각 출처를 바탕으로 직접 작성했으며 법률 자문이 아닙니다. 정확한 내용은 원문과 출처를 확인하세요. 상태가 '확정 전'인 일정은 바뀔 수 있습니다.",
      lastUpdated: "최종 업데이트", notFound: "해당 규제를 찾을 수 없습니다."
    },
    en: {
      brand: "AI Regulation Tracker",
      navHome: "Home", navLaws: "Laws", navTimeline: "Timeline", navUpdates: "News", navCompare: "Compare", navProfiler: "My duties",
      pTitle: "Which duties apply to my AI?", pSub: "Pick where you operate, what the AI is used for and what kind of AI it is. You'll see the duties each law is likely to place on you.",
      pQ1: "Where do you offer it?", pQ1s: "Pick one or more.", pQ2: "Where is your company based?", pQ2s: "Used for the local-representative duty.",
      pQ3: "What is it mainly used for?", pQ3s: "Hiring, lending, health and similar uses are usually high-risk (high-impact) AI.", pQ4: "What kind of AI is it?", pQ4s: "Pick all that apply.",
      pQ5: "Your role and organisation", pRoleP: "Developer / provider", pRoleD: "Deployer / user", pOrgC: "Company", pOrgG: "Public body",
      homeOther: "Elsewhere", homeUS: "United States",
      pPick: "Pick at least one place where you offer the AI.",
      pKDuties: "Duties that may apply", pKDutiesSub: function (n) { return "across " + n + (n === 1 ? " jurisdiction" : " jurisdictions"); }, pKCommon: "Needed everywhere you picked", pKCommonSub: "Prepare once, reuse in every market",
      pKSoon: "Nearest start date", pKNone: "No upcoming start dates for your picks",
      pMatrix: "Duties × jurisdictions", pMatrixSub: "● binding  ◐ binding, narrow scope  ○ principle or effort duty  ? not verified  · not triggered by your profile",
      pKBind: "Binding duties", pKBindSub: function (a, n) { return "in " + a + " of " + n + " jurisdictions"; }, pKTop: "Most widely required", pKTopSub: function (k, n) { return "binding in " + k + " of " + n; },
      pPri: "What to prepare first", pPriSub: "How many of your markets require each duty. The higher it sits, the more markets one piece of work covers.",
      pLoad: "Load by jurisdiction", pLoadSub: "Duties triggered by this profile, by strength", pLvB: "Binding", pLvN: "Narrow scope", pLvS: "Principle / effort", pLvU: "Not verified",
      pIn: function (k, n) { return k + " of " + n; }, pMdPri: "Priorities",
      pFlow: "How your answers lead to duties", pFlowSub: "Left: your answers. Middle: the conditions laws look at. Right: the duties those conditions trigger. Thicker lines mean more jurisdictions.",
      pFlowA: "Your answers", pFlowC: "Legal conditions", pFlowD: "Duties",
      cAll: "Any AI", cHi: "High-risk / high-impact use", cGen: "Generative AI", cChat: "Interacts with people", cGpai: "General-purpose model", cFrontier: "Frontier model", cPlatform: "Platform", cGov: "Public body", cForeign: "Based abroad", cHealth: "Healthcare use", cCredit: "Credit & insurance use",
      aUse: "Use", aBase: "Based in", aAny: "Runs an AI system",
      pRange: "Upper and lower limits by duty", pRangeSub: "\"Not in AI law\" means the AI law doesn't require it for this profile; other laws (privacy, anti-discrimination, sector rules) may still apply. The same duty differs in strength across countries. The right end of each band is the strictest level (upper limit), the left end the weakest (lower limit). Click a row to compare what each country requires.",
      lv0: "Not in AI law", lv1: "Principle / effort", lv2: "Narrow scope", lv3: "Binding", lvU: "Not verified", pCeil: "Upper limit", pFloor: "Lower limit", pGap: function (n) { return n ? n + "-level gap" : "No gap"; },
      pLayers: "Layers that apply", pLayersSub: "A shared base layer applies in every market; each market then adds its own layer on top.",
      pL1: "Shared base layer", pL1s: "Binding in every jurisdiction you picked", pL2: "Market add-on layers", pL2s: "Binding only in that market", pL3: "Principles / to verify", pL3s: "Not binding, or not verified yet", pLNone: "None",
      pWhy: "Why", pNotReq: "Not in AI law",
      pOther: "Laws beyond the AI acts", pOtherSub: "Privacy, equality, finance, medical-device, cybersecurity and platform laws that also apply, depending on the use and the data.", pOtherCov: "So far this covers the EU and Korea. Other jurisdictions will follow.",
      pKOther: "Other laws to check", pKOtherSub: function (n) { return n + " provisions match this profile"; }, pAlso: "From other laws", pOtherLaw: "Covered by another law", pFrom: "Applies from", pSrc: "Source", pNoOther: "No other laws match this profile.",
      pCommon: "Common", pBy: "By jurisdiction", pFine: "Penalties", pNext: "Next date", pNotHit: function (n) { return n + (n === 1 ? " item doesn't" : " items don't") + " apply to this profile"; },
      pProvSide: "Mostly the developer's duty. Ask your supplier for evidence.", pUnver: "Not verified yet", pNoDuty: "No duties triggered by this profile.",
      pCopy: "Copy summary", pCopied: "Copied", pShare: "Copy link", pPrint: "Print", pReset: "Reset",
      pDisc: "For orientation only. This is not legal advice; check each law's text and get expert review before relying on it.", pLaw: "Open law",
      dExplore: "Explore", dLawsT: "Laws", dLawsH: function (n, j) { return n + " laws across " + j + " jurisdictions"; }, dLawsS: "Obligations, penalties and scope on one page each",
      dTlT: "Timeline", dTlH: function (d) { return "Next deadline in " + d; }, dTlS: "Past milestones and upcoming dates",
      dCmpT: "Compare", dCmpH: "Who requires what", dCmpS: "11 trust requirements × 12 laws",
      dNewsT: "News", dNewsS: "Updated every 2 days", heroUpd: "Updated",
      kNew: "NEW", kTop: "Top story", kRead: "Read more →", kKey: "Key points",
      kInforce: "Laws in force", kNextDl: "Next deadline", kLatest: "Latest change", kDays: function (n) { return n === 0 ? "Today" : n + (n === 1 ? " day" : " days"); },
      kStatus: "Status", kBinding: "Binding requirements", kBindingSub: function (n) { return n + " of 11 trust requirements are binding"; }, kPenalty: "Maximum penalty", kNoNext: "No upcoming date", kNoNews: "No related news",
      kSoon: "Coming up", kSoonSub: "Within 90 days", kNone90: "Nothing scheduled in the next 90 days",
      k30: "News in the last 30 days", k30Sub: function (n) { return n + " of them major"; }, kActive: "Most active region", kActiveSub: "Last 30 days",
      kMost: "Most common duty", kRare: "Rarest duty", kWidest: "Broadest rules", kOf: function (n, all) { return n + " of " + all; }, kReqs: function (n) { return n + " binding requirements"; },
      vGrowth: "How fast AI laws are arriving", vGrowthSub: "Cumulative number of tracked regulations, by year", vPassed: "Passed", vLive: "In force",
      vMix: "What's in this list", vByStatus: "By status", vByRegion: "By region", vLaws: "laws",
      vProfile: "Trust requirements profile", vProfileCta: "Compare with another jurisdiction →", vNews: "News by month", vNewsNone: "No related news yet.",
      vGantt: "Every law's timeline at a glance", vGanttSub: "Click a bar to open the law. Regulations without fixed dates are left out.", vWait: "Passed, not yet in force", vLiveBar: "In force", vNext: "Next key date",
      vActivity: "News activity by month", vActivitySub: "Last 12 months, by region", vByCat: "By type", vByImp: "By importance", vItems: "items",
      cTitle: "Trustworthy AI requirements, country by country", cSub: "How 12 laws and frameworks handle risk management, transparency, human oversight and other trust requirements — compared article by article.",
      cLv: { 3: "Binding", 2: "Binding, narrow scope", 1: "Principle / guidance / effort duty", 0: "Not addressed", "-1": "Not verified yet" },
      cFig1: "Where they agree — and where they don't", cFig1Sub: "How many of the 12 make each requirement binding",
      cFig2: "How much each one requires", cFig2Sub: "Binding requirements out of 11",
      cMatrix: "Requirement × jurisdiction matrix", cMatrixSub: "Click a cell for the article and details. Click a requirement to see related tools in the AI Lifecycle Toolkit.",
      cVs: "Compare two side by side", cVsSub: "See what they share and where they differ.",
      cBoth: "Both require", cOnly: function (x) { return "Only " + x; }, cNeither: "Neither requires",
      cFine: "Maximum penalty", cReq: "Requirement", cPick: "Click a cell to see the details.", cLaw: "Law details →", cTools: "Related tools →",
      cBinding: function (n, all) { return n + " of " + all + " binding"; }, cHomeTitle: "What's common, what's different", cHomeSub: "11 trust requirements compared across 12 laws and frameworks.", cHomeCta: "Open the comparison →",
      cNote: "Based on legal texts and official sources; not legal advice. Implementing rules and guidance may change the picture.",
      eyebrow: "Global AI rules", heroA: "Every major AI law,", heroB: "one clear view",
      lead: "Obligations, deadlines and penalties for the AI laws and policies that matter — the EU, Korea, Japan, China, US states and more — in English and Korean.",
      ctaLaws: "Browse laws", ctaTimeline: "See timeline",
      stLaws: "Laws tracked", stJur: "Jurisdictions", stInforce: "In force", stUpcoming: "Upcoming deadlines",
      nextDeadline: "Next key deadline", daysLeft: "days left", upcoming: "Upcoming dates", seeAll: "See all →",
      byRegion: "By region", byRegionSub: "Pick a region to filter the list.",
      byStatus: "Where things stand", byStatusSub: "Current stage of every law we track",
      latest: "Latest updates", latestSub: "Most recent first",
      featured: "Key laws", featuredSub: "The ones people ask about most",
      regions: { europe: "Europe", asia: "Asia-Pacific", americas: "Americas", intl: "International" },
      regLbl: " laws",
      status: { inforce: "In force", phased: "Phasing in", pending: "Pending", policy: "Policy / EO", notenacted: "No law" },
      lawsTitle: "AI laws and policies", lawsSub: "AI rules by country and region. Open a card for obligations, deadlines and penalties.",
      search: "Search (e.g. deepfake, high-risk, transparency)", searchUpd: "Search news",
      fRegion: "Region", fStatus: "Status", fType: "Type", all: "All",
      nLaws: function (n) { return n + (n === 1 ? " law" : " laws"); }, nItems: function (n) { return n + (n === 1 ? " item" : " items"); },
      empty: "Nothing matches these filters.",
      inForce: "In force", enacted: "Adopted", next: "Next date",
      back: "← All laws", overview: "Overview", scope: "Who it applies to", obligations: "Key obligations", penalties: "Penalties & enforcement",
      timeline: "Timeline", latestStatus: "Latest", related: "Related updates", sources: "Sources",
      jur: "Jurisdiction", type: "Type", authority: "Authority", official: "Official name",
      today: "Today", prev: "Previous", nextLaw: "Next",
      tlTitle: "AI regulation timeline", tlSub: "Every key date across all tracked laws, in order. Dashed rows are still ahead.",
      updTitle: "AI regulation news", updSub: "The latest changes in AI laws, guidance and enforcement worldwide, in English and Korean. Updated weekly.",
      nLast: "Last updated", nRecent: "What changed in the last two weeks", nRecentSub: "Newest first", nAll: "All news", nMajor: "Major only",
      imp: { 3: "Major", 2: "Notable", 1: "Minor" }, why: "Why it matters", copyLink: "Copy link", copied: "Copied", rss: "Subscribe (RSS)",
      backNews: "← All news", moreOnLaw: "More news on this law", notFoundNews: "We couldn't find that news item.",
      cat: { law: "Law", guidance: "Guidance", enforcement: "Enforcement", policy: "Policy" },
      viewLaw: "Law details →", source: "Source",
      dLeft: function (d) { return d > 0 ? d + " days" : d === 0 ? "Today" : "Passed"; },
      footer: "Summaries are written from the cited sources and are not legal advice. Check the original text. Dates marked as not yet confirmed may change.",
      lastUpdated: "Last updated", notFound: "We couldn't find that law."
    }
  };

  var MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var lang = "ko";
  try {
    var saved = localStorage.getItem("tracker-lang");
    if (saved === "ko" || saved === "en") lang = saved;
    else if ((navigator.language || "").indexOf("ko") !== 0) lang = "en";
  } catch (e) {}

  var state = {
    laws: { region: "all", status: "all", q: "" },
    upd: { region: "all", cat: "all", q: "", major: false },
    tl: { region: "all" }
  };

  /* ---------- helpers ---------- */
  function t() { return T[lang]; }
  function L(o) { return o ? (o[lang] != null ? o[lang] : o.en) : ""; }
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function todayStr() { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function today() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function toDate(s) {
    var p = String(s).split("-");
    return new Date(+p[0], p[1] ? +p[1] - 1 : 0, p[2] ? +p[2] : 1);
  }
  function sortKey(s) { var p = String(s).split("-"); return p[0] + "-" + (p[1] || "00") + "-" + (p[2] || "00"); }
  function daysUntil(s) { return Math.round((toDate(s) - today()) / 86400000); }
  function isFuture(s) {
    var p = String(s).split("-");
    if (p.length === 3) return daysUntil(s) > 0;
    var now = today();
    if (p.length === 2) return +p[0] > now.getFullYear() || (+p[0] === now.getFullYear() && +p[1] - 1 > now.getMonth());
    return +p[0] > now.getFullYear();
  }
  function fmt(s) {
    if (!s) return "—";
    var p = String(s).split("-");
    if (lang === "ko") {
      return p[0] + "년" + (p[1] ? " " + (+p[1]) + "월" : "") + (p[2] ? " " + (+p[2]) + "일" : "");
    }
    return (p[2] ? (+p[2]) + " " : "") + (p[1] ? MONTHS_EN[+p[1] - 1] + " " : "") + p[0];
  }
  function pill(status) { return '<span class="pill ' + status + '">' + esc(t().status[status]) + "</span>"; }
  function regionTag(r) {
    return '<span class="rtag" style="color:' + REGION_COLOR[r] + ";background:" + REGION_SOFT[r] + '">' + esc(t().regions[r]) + "</span>";
  }
  function searchBox(id, ph, val) {
    return '<div class="search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
      '<input type="search" id="' + id + '" autocomplete="off" placeholder="' + esc(ph) + '" value="' + esc(val) + '"></div>';
  }
  function chipRow(label, key, values, labels, current) {
    var h = '<div class="chips" data-key="' + key + '"><span class="lbl">' + esc(label) + "</span>";
    h += '<button class="chip' + (current === "all" ? " on" : "") + '" data-v="all">' + esc(t().all) + "</button>";
    values.forEach(function (v) {
      h += '<button class="chip' + (current === v ? " on" : "") + '" data-v="' + v + '">' + esc(labels[v]) + "</button>";
    });
    return h + "</div>";
  }
  function upcomingDeadlines() {
    return (META.deadlines || []).filter(function (d) { return daysUntil(d.date) >= 0; })
      .sort(function (a, b) { return a.date.localeCompare(b.date); });
  }
  function lawCard(r) {
    var key = r.nextDate && daysUntil(r.nextDate.date) >= 0
      ? '<span>' + esc(t().next) + ' <b>' + fmt(r.nextDate.date) + "</b></span>"
      : r.inForce ? '<span>' + esc(t().inForce) + ' <b>' + fmt(r.inForce) + "</b></span>"
      : r.enacted ? '<span>' + esc(t().enacted) + ' <b>' + fmt(r.enacted) + "</b></span>" : "<span></span>";
    return '<a class="card law fade" href="#/law/' + r.id + '">' +
      '<span class="bar" style="background:' + REGION_COLOR[r.region] + '"></span>' +
      '<div class="top"><span class="jur"><span class="flag">' + r.flag + "</span>" + esc(L(r.jurisdiction)) + "</span>" + pill(r.status) + "</div>" +
      "<h3>" + esc(L(r.name)) + "</h3><p>" + esc(L(r.summary)) + "</p>" +
      '<div class="meta">' + key + "<span>" + esc(L(r.type)) + "</span></div></a>";
  }
  function updCard(e, hl) {
    var r = e.reg && REG_BY_ID[e.reg];
    var region = e.region || (r && r.region) || "intl";
    var d = toDate(e.date);
    var sub = lang === "ko" ? ["일", "월", "화", "수", "목", "금", "토"][d.getDay()] + "요일" : d.toLocaleDateString("en-GB", { weekday: "long" });
    var im = e.importance || 1;
    return '<article class="card upd fade imp-' + im + (hl ? " hl" : "") + '"><div class="date">' + fmt(e.date) + "<small>" + sub + "</small></div><div>" +
      '<span class="impb impb-' + im + '">' + esc(t().imp[im]) + "</span>" + newBadge(e.date) +
      '<h3><a class="ttl" href="#/updates/' + esc(e.id) + '">' + (r ? '<span class="flag">' + r.flag + "</span> " : "") + esc(L(e.title)) + "</a></h3>" +
      "<p>" + esc(L(e.summary)) + "</p>" +
      (e.impact ? '<p class="why"><b>' + esc(t().why) + ":</b> " + esc(L(e.impact)) + "</p>" : "") +
      '<div class="row">' + regionTag(region) +
      '<span class="rtag" style="background:var(--bg);color:var(--ink-2)">' + esc(t().cat[e.category] || e.category) + "</span>" +

      (r ? '<a href="#/law/' + r.id + '">' + esc(t().viewLaw) + "</a>" : "") +
      (e.source ? '<a href="' + esc(e.source.url) + '" target="_blank" rel="noopener">' + esc(t().source) + ": " + esc(e.source.name) + " ↗</a>" : "") +
      "</div></div></article>";
  }
  function bindChips(scope, st, rerender) {
    scope.querySelectorAll(".chips").forEach(function (row) {
      row.addEventListener("click", function (ev) {
        var b = ev.target.closest(".chip");
        if (!b) return;
        st[row.getAttribute("data-key")] = b.getAttribute("data-v");
        rerender();
      });
    });
  }

  /* ---------- profiler ---------- */
  var US_J = { ca: 1, ny: 1, tx: 1, co: 1 };
  function profParse(p) {
    var sp = function (v) { return v ? String(v).split(",").filter(Boolean) : []; };
    return { j: p.j ? sp(p.j) : ["eu", "kr"], home: p.home || "kr", use: p.use || "other", f: p.f == null ? ["pdata"] : sp(p.f), role: p.role === "dep" ? "dep" : "prov", org: p.org === "gov" ? "gov" : "co" };
  }
  function profHash(pf) {
    return "#/profiler?j=" + pf.j.join(",") + "&home=" + pf.home + "&use=" + pf.use + "&f=" + pf.f.join(",") + "&role=" + pf.role + "&org=" + pf.org;
  }
  function profFlags(pf, j) {
    var u = (window.PROF_USES || []).filter(function (x) { return x.id === pf.use; })[0] || {};
    var set = { all: 1 }; pf.f.forEach(function (x) { set[x] = 1; });
    if (u.hi) set.hi = 1; set["a:" + pf.use] = 1;
    if (pf.org === "gov") set.gov = 1;
    if (pf.role === "prov") set.prov = 1;
    var hj = US_J[j] ? "us" : j; if (pf.home !== hj) set.foreign = 1;
    return set;
  }
  function profApplies(pf, j, q) {
    var sc = ((window.PROF_SCOPE || {})[j] || {})[q]; if (!sc) return false;
    var set = profFlags(pf, j);
    return sc.some(function (g) { return g.every(function (x) { return set[x]; }); });
  }
  function profResult(pf) {
    var R = window.CMP_REQS, out = {};
    pf.j.forEach(function (j) {
      out[j] = R.map(function (q) { var c = (window.CMP[j] || {})[q.id] || { lv: 0 }; return { q: q, c: c, hit: c.lv !== 0 && profApplies(pf, j, q.id) }; });
    });
    return out;
  }
  var PF_CONDS = [["all", "cAll", "#64748B"], ["hi", "cHi", "#DC2626"], ["a:health", "cHealth", "#E11D48"], ["a:credit", "cCredit", "#E11D48"], ["gen", "cGen", "#7C3AED"], ["chat", "cChat", "#0891B2"], ["gpai", "cGpai", "#4F46E5"], ["frontier", "cFrontier", "#9333EA"], ["platform", "cPlatform", "#0D9488"], ["gov", "cGov", "#CA8A04"], ["foreign", "cForeign", "#EA580C"]];
  function domLinks(pf, j) {
    var set = profFlags(pf, j);
    return (window.DOM_LAWS || []).filter(function (d) { return d.j === j && d.when.some(function (g) { return g.every(function (x) { return set[x]; }); }); });
  }
  function domFor(pf, j, q) { return domLinks(pf, j).filter(function (d) { return d.duties.indexOf(q) >= 0; }); }
  function profWhy(pf, j, q) {
    var sc = ((window.PROF_SCOPE || {})[j] || {})[q] || [], set = profFlags(pf, j);
    var g = sc.filter(function (g) { return g.every(function (x) { return set[x]; }); })[0];
    return g ? g.filter(function (x) { return x !== "prov"; }) : [];
  }
  function condLabel(c) { var d = PF_CONDS.filter(function (x) { return x[0] === c; })[0]; return d ? t()[d[1]] : c; }
  function condColor(c) { var d = PF_CONDS.filter(function (x) { return x[0] === c; })[0]; return d ? d[2] : "#64748B"; }
  var PF_COL = { b: "#2563EB", n: "#93C5FD", s: "#CBD5E1", u: "#F59E0B" };
  function profStats(pf, res, js) {
    return window.CMP_REQS.map(function (q) {
      var o = { q: q, b: 0, n: 0, s: 0, u: 0, where: [] };
      js.forEach(function (x) { var r = res[x.id].filter(function (y) { return y.q.id === q.id; })[0]; if (!r.hit) return; var lv = r.c.lv; o[lv === 3 ? "b" : lv === 2 ? "n" : lv === 1 ? "s" : "u"]++; o.where.push(x); });
      o.bind = o.b + o.n; o.tot = o.where.length; return o;
    }).filter(function (o) { return o.tot; }).sort(function (a, b) { return b.bind - a.bind || b.tot - a.tot; });
  }
  function pfBar(parts, max) {
    return '<span class="pf-bar">' + parts.filter(function (p) { return p[0]; }).map(function (p) { return '<span style="width:' + (p[0] / max * 100) + "%;background:" + p[1] + '" title="' + esc(p[2] + ": " + p[0]) + '"></span>'; }).join("") + "</span>";
  }
  function pfLegend() {
    var tt = t();
    return '<div class="pf-leg">' + [["b", tt.pLvB], ["n", tt.pLvN], ["s", tt.pLvS], ["u", tt.pLvU]].map(function (x) { return '<span><i style="background:' + PF_COL[x[0]] + '"></i>' + esc(x[1]) + "</span>"; }).join("") + "</div>";
  }
  function pageProfiler(params) {
    var tt = t(), pf = profParse(params || {}), J = window.CMP_JURIS, R = window.CMP_REQS;
    var chip = function (grp, val, on, label) { return '<button type="button" class="chip' + (on ? " on" : "") + '" data-g="' + grp + '" data-v="' + val + '">' + label + "</button>"; };
    var homes = [["kr", "🇰🇷 " + L({ ko: "한국", en: "Korea" })], ["eu", "🇪🇺 EU"], ["us", "🇺🇸 " + tt.homeUS], ["cn", "🇨🇳 " + L({ ko: "중국", en: "China" })], ["jp", "🇯🇵 " + L({ ko: "일본", en: "Japan" })], ["uk", "🇬🇧 " + L({ ko: "영국", en: "UK" })], ["other", "🌐 " + tt.homeOther]];
    var h = '<section class="page-head"><div class="wrap"><h1>' + esc(tt.pTitle) + "</h1><p>" + esc(tt.pSub) + "</p></div></section><div class=\"wrap\">";
    h += '<section class="block"><div class="card pf-form">' +
      '<div class="pf-q"><div class="pf-h"><span class="pf-n">1</span><div><b>' + esc(tt.pQ1) + "</b><small>" + esc(tt.pQ1s) + '</small></div></div><div class="chips">' + J.map(function (x) { return chip("j", x.id, pf.j.indexOf(x.id) >= 0, x.flag + " " + esc(L(x))); }).join("") + "</div></div>" +
      '<div class="pf-q"><div class="pf-h"><span class="pf-n">2</span><div><b>' + esc(tt.pQ3) + "</b><small>" + esc(tt.pQ3s) + '</small></div></div><div class="chips">' + PROF_USES.map(function (x) { return chip("use", x.id, pf.use === x.id, (x.hi ? '<i class="pf-hi"></i>' : "") + esc(L(x))); }).join("") + "</div></div>" +
      '<div class="pf-q"><div class="pf-h"><span class="pf-n">3</span><div><b>' + esc(tt.pQ4) + "</b><small>" + esc(tt.pQ4s) + '</small></div></div><div class="chips">' + PROF_FLAGS.map(function (x) { return chip("f", x.id, pf.f.indexOf(x.id) >= 0, esc(L(x))); }).join("") + "</div></div>" +
      '<div class="pf-q pf-row"><div><div class="pf-h"><span class="pf-n">4</span><div><b>' + esc(tt.pQ5) + '</b></div></div><div class="chips">' + chip("role", "prov", pf.role === "prov", esc(tt.pRoleP)) + chip("role", "dep", pf.role === "dep", esc(tt.pRoleD)) + '<span class="pf-sep"></span>' + chip("org", "co", pf.org === "co", esc(tt.pOrgC)) + chip("org", "gov", pf.org === "gov", esc(tt.pOrgG)) + "</div></div>" +
      '<div><div class="pf-h"><span class="pf-n">5</span><div><b>' + esc(tt.pQ2) + "</b><small>" + esc(tt.pQ2s) + '</small></div></div><div class="chips">' + homes.map(function (x) { return chip("home", x[0], pf.home === x[0], esc(x[1])); }).join("") + "</div></div></div>" +
      "</div></section>";
    h += '<div id="pf-out">' + profOut(pf) + "</div></div>";
    return { html: h, after: function () {
      document.querySelectorAll(".pf-form .chip").forEach(function (b) {
        b.addEventListener("click", function () {
          var g = b.getAttribute("data-g"), v = b.getAttribute("data-v");
          if (g === "j" || g === "f") { var a = pf[g], k = a.indexOf(v); if (k >= 0) a.splice(k, 1); else a.push(v); b.classList.toggle("on"); }
          else { pf[g] = v; document.querySelectorAll('.pf-form .chip[data-g="' + g + '"]').forEach(function (x) { x.classList.toggle("on", x === b); }); }
          try { history.replaceState(null, "", profHash(pf)); } catch (e) {}
          $("pf-out").innerHTML = profOut(pf); bindProfOut(pf);
        });
      });
      bindProfOut(pf);
    } };
  }
  function profOut(pf) {
    var tt = t(), J = window.CMP_JURIS, R = window.CMP_REQS;
    if (!pf.j.length) return '<section class="block"><p class="empty">' + esc(tt.pPick) + "</p></section>";
    var js = J.filter(function (x) { return pf.j.indexOf(x.id) >= 0; }), res = profResult(pf);
    var rows = R.filter(function (q) { return js.some(function (x) { return res[x.id].filter(function (r) { return r.q.id === q.id; })[0].hit; }); });
    var cell = function (j, q) { return res[j].filter(function (r) { return r.q.id === q; })[0]; };
    var common = rows.filter(function (q) { return js.every(function (x) { var r = cell(x.id, q.id); return r.hit && r.c.lv >= 2; }); });
    var dates = [];
    js.forEach(function (x) { x.regs.forEach(function (id) { var r = REG_BY_ID[id]; if (r && r.nextDate && daysUntil(r.nextDate.date) >= 0) dates.push({ r: r, d: r.nextDate }); }); });
    dates.sort(function (a, b) { return a.d.date.localeCompare(b.d.date); });
    var st = profStats(pf, res, js), nb = 0, jb = 0;
    js.forEach(function (x) { var k = res[x.id].filter(function (r) { return r.hit && r.c.lv >= 2; }).length; nb += k; if (k) jb++; });
    var top = st[0];
    var h = kp([
      { k: tt.pKBind, v: String(nb), sub: esc(tt.pKBindSub(jb, js.length)), tone: "blue" },
      top && top.bind ? { k: tt.pKTop, v: '<span class="kp-txt">' + esc(L(top.q)) + "</span>", sub: esc(tt.pKTopSub(top.bind, js.length)) + (js.length > 1 && common.length ? " · " + esc(tt.pKCommon) + ": " + common.length : ""), tone: "green" }
        : { k: tt.pKTop, v: "—", sub: esc(tt.pNoDuty), tone: "green" },
      (function () { var n = 0, kinds = {}; js.forEach(function (x) { domLinks(pf, x.id).forEach(function (d) { n++; kinds[d.kind] = 1; }); }); return { k: tt.pKOther, v: String(n), sub: esc(tt.pKOtherSub(n)) + (n ? " · " + Object.keys(kinds).map(function (k) { return esc(L(DOM_KINDS[k])); }).join(", ") : ""), href: "#pf-other", tone: "red" }; })(),
      dates[0] ? { k: tt.pKSoon + " · " + fmt(dates[0].d.date), v: esc(tt.kDays(daysUntil(dates[0].d.date))), sub: dates[0].r.flag + " " + esc(L(dates[0].r.jurisdiction)) + " · " + esc(L(dates[0].d.label)) + (dates[1] && dates[1].d.date === dates[0].d.date ? " (+" + (dates.filter(function (d) { return d.d.date === dates[0].d.date; }).length - 1) + ")" : ""), href: "#/law/" + dates[0].r.id, tone: "amber" }
               : { k: tt.pKSoon, v: "—", sub: esc(tt.pKNone), tone: "amber" }
    ]);
    if (st.length) {
      h += profFlow(pf, res, js);
      // floor / ceiling strip
      var LV = [[0, tt.lv0], [1, tt.lv1], [2, tt.lv2], [3, tt.lv3]];
      h += '<section class="block"><div class="sec-head"><div><h2>' + esc(tt.pRange) + "</h2><p>" + esc(tt.pRangeSub) + '</p></div><div class="pf-acts"><button type="button" class="chip" id="pf-copy">' + esc(tt.pCopy) + '</button><button type="button" class="chip" id="pf-share">' + esc(tt.pShare) + '</button><button type="button" class="chip" id="pf-print">' + esc(tt.pPrint) + "</button></div></div>" +
        '<div class="card pf-range"><div class="pf-rg-h"><span></span><div class="pf-rg-scale">' + LV.map(function (l) { return "<span>" + esc(l[1]) + "</span>"; }).join("") + "</div><span></span></div>";
      st.forEach(function (o) {
        var by = { 0: [], 1: [], 2: [], 3: [], u: [] };
        js.forEach(function (x) { var r = cell(x.id, o.q.id), lv = r.hit ? r.c.lv : 0; (lv < 0 ? by.u : by[lv]).push({ x: x, r: r, lv: lv, dom: domFor(pf, x.id, o.q.id) }); });
        var lvs = [0, 1, 2, 3].filter(function (k) { return by[k].length; }), lo = lvs[0], hi = lvs[lvs.length - 1];
        var fl = function (arr) { return arr.map(function (e) { var o2 = e.lv === 0 && e.dom && e.dom.length; return '<span class="pf-f' + (o2 ? " pf-f-o" : "") + '" title="' + esc(L(e.x) + (o2 ? " · " + tt.pOtherLaw + ": " + e.dom.map(function (d) { return L(d.law) + " " + L(d.ref); }).join("; ") : "")) + '">' + e.x.flag + "</span>"; }).join(""); };
        h += '<details class="pf-rg"><summary><span class="pf-rg-l">' + esc(L(o.q)) + '</span><div class="pf-rg-strip">' +
          (lvs.length ? '<span class="pf-band" style="left:' + (lo * 25) + "%;width:" + ((hi - lo + 1) * 25) + '%"></span>' : "") +
          [0, 1, 2, 3].map(function (k) { return '<div class="pf-rg-c c' + k + '">' + fl(by[k]) + "</div>"; }).join("") + "</div>" +
          '<span class="pf-rg-g">' + (by.u.length ? '<span class="pf-u" title="' + esc(tt.lvU) + '">?' + fl(by.u) + "</span>" : "") + "<b>" + esc(tt.pGap(lvs.length ? hi - lo : 0)) + "</b></span></summary>" +
          '<div class="pf-rg-d">' + [3, 2, 1].concat(["u", 0]).filter(function (k) { return by[k].length; }).map(function (k) {
            var tag = k === hi && k ? tt.pCeil : k === lo && lvs.length > 1 ? tt.pFloor : "";
            return '<div class="pf-rg-lv"><div class="pf-rg-k k' + k + '">' + esc(k === "u" ? tt.lvU : LV[k][1]) + (tag ? " · <b>" + esc(tag) + "</b>" : "") + "</div>" +
              (k === 0 ? '<p class="muted">' + by[0].map(function (e) { return e.x.flag + " " + esc(L(e.x)); }).join(" · ") + "</p>" + by[0].filter(function (e) { return e.dom.length; }).map(function (e) { return e.dom.map(function (d) { return '<p class="pf-dom"><b>' + e.x.flag + " " + esc(tt.pOtherLaw) + ":</b> " + esc(L(d.law)) + ' <span class="pf-ref">' + esc(L(d.ref)) + "</span> " + esc(L(d.note)) + "</p>"; }).join(""); }).join("") :
              by[k].map(function (e) { var ref = cmpRef(e.r.c); return '<p><b>' + e.x.flag + " " + esc(L(e.x)) + "</b>" + (ref ? ' <span class="pf-ref">' + esc(ref) + "</span>" : "") + " " + esc(k === "u" ? tt.pUnver : L(e.r.c.n)) + "</p>"; }).join("")) + "</div>";
          }).join("") + "</div></details>";
      });
      h += '<p class="pf-cov pf-rg-leg"><span class="pf-f pf-f-o">🏳</span> ' + esc(tt.pOtherLaw) + " · " + esc(tt.pOtherCov) + "</p></div></section>";
      // layers
      var L1 = js.length > 1 ? common : st.filter(function (o) { return o.bind; }).map(function (o) { return o.q; });
      var chipQ = function (q) { return '<span class="pf-q-chip">' + esc(L(q)) + "</span>"; };
      var addOns = js.map(function (x) { return { x: x, qs: res[x.id].filter(function (r) { return r.hit && r.c.lv >= 2 && L1.indexOf(r.q) < 0; }).map(function (r) { return r.q; }) }; }).filter(function (a) { return a.qs.length; });
      var soft = st.filter(function (o) { return !o.bind; }).map(function (o) { return o.q; });
      h += '<section class="block pf-viz"><div class="card pf-layers"><h2>' + esc(tt.pLayers) + '</h2><p class="muted">' + esc(tt.pLayersSub) + "</p>" +
        '<div class="pf-ly l3"><div class="pf-ly-h"><b>' + esc(tt.pL3) + "</b><small>" + esc(tt.pL3s) + '</small></div><div class="pf-ly-b">' + (soft.length ? soft.map(chipQ).join("") : '<span class="muted">' + esc(tt.pLNone) + "</span>") + "</div></div>" +
        '<div class="pf-ly l2"><div class="pf-ly-h"><b>' + esc(tt.pL2) + "</b><small>" + esc(tt.pL2s) + '</small></div><div class="pf-ly-b pf-ly-m">' + (addOns.length ? addOns.map(function (a) { return '<div><span class="pf-ly-f">' + a.x.flag + " " + esc(L(a.x)) + " <b>" + a.qs.length + '</b></span><span class="pf-ly-t">' + a.qs.map(function (q) { return esc(L(q)); }).join(" · ") + "</span></div>"; }).join("") : '<span class="muted">' + esc(tt.pLNone) + "</span>") + "</div></div>" +
        '<div class="pf-ly l1"><div class="pf-ly-h"><b>' + esc(tt.pL1) + "</b><small>" + esc(tt.pL1s) + '</small></div><div class="pf-ly-b">' + (L1.length ? L1.map(chipQ).join("") : '<span class="muted">' + esc(tt.pLNone) + "</span>") + "</div></div></div>";
      if (js.length > 1) {
        var ld = js.map(function (x) { var c = { b: 0, n: 0, s: 0, u: 0 }; res[x.id].forEach(function (r) { if (!r.hit) return; var lv = r.c.lv; c[lv === 3 ? "b" : lv === 2 ? "n" : lv === 1 ? "s" : "u"]++; }); c.x = x; c.t = c.b + c.n + c.s + c.u; return c; })
          .sort(function (a, b2) { return (b2.b + b2.n) - (a.b + a.n) || b2.t - a.t; });
        var mx = Math.max.apply(null, ld.map(function (c) { return c.t; }).concat([1]));
        h += '<div class="card pf-load"><h2>' + esc(tt.pLoad) + '</h2><p class="muted">' + esc(tt.pLoadSub) + "</p>" + pfLegend() + '<div class="pf-rows">' + ld.map(function (c) {
          return '<a class="pf-r" href="#pf-' + c.x.id + '"><span class="pf-rl">' + c.x.flag + " " + esc(L(c.x)) + "</span>" + pfBar([[c.b, PF_COL.b, tt.pLvB], [c.n, PF_COL.n, tt.pLvN], [c.s, PF_COL.s, tt.pLvS], [c.u, PF_COL.u, tt.pLvU]], mx) + '<span class="pf-rn"><b>' + (c.b + c.n) + "</b>" + (c.s + c.u ? "+" + (c.s + c.u) : "") + "</span></a>";
        }).join("") + "</div></div>";
      }
      h += "</section>";
    }
    // other laws
    (function () {
      var any = 0, inner = js.map(function (x) {
        if ((window.DOM_COVERED || []).indexOf(x.id) < 0) return "";
        var ls = domLinks(pf, x.id); any += ls.length;
        var byK = {}; ls.forEach(function (d) { (byK[d.kind] = byK[d.kind] || []).push(d); });
        return '<div class="pf-oj"><div class="pf-oj-h"><span class="pf-fl">' + x.flag + "</span><b>" + esc(L(x)) + '</b><span class="pf-cnt">' + ls.length + "</span></div>" +
          (ls.length ? Object.keys(DOM_KINDS).filter(function (k) { return byK[k]; }).map(function (k) {
            return '<div class="pf-ok"><span class="pf-ok-t" style="--c:' + DOM_KINDS[k].color + '">' + esc(L(DOM_KINDS[k])) + "</span>" + byK[k].map(function (d) {
              return '<div class="pf-ol"><div><b>' + esc(L(d.law)) + '</b> <span class="pf-ref">' + esc(L(d.ref)) + "</span>" + (d.from && daysUntil(d.from) > 0 ? ' <span class="pf-from">' + esc(tt.pFrom) + " " + fmt(d.from) + "</span>" : "") + "</div><p>" + esc(L(d.note)) + '</p><div class="pf-ol-f">' + d.duties.map(function (q) { var qq = window.CMP_REQS.filter(function (z) { return z.id === q; })[0]; return '<span class="pf-q-chip">' + esc(L(qq)) + "</span>"; }).join("") + '<a href="' + esc(d.source.url) + '" target="_blank" rel="noopener">' + esc(tt.pSrc) + ": " + esc(d.source.name) + " ↗</a></div></div>";
            }).join("") + "</div>";
          }).join("") : '<p class="muted">' + esc(tt.pNoOther) + "</p>") + "</div>";
      }).join("");
      h += '<section class="block" id="pf-other"><div class="sec-head"><div><h2>' + esc(tt.pOther) + "</h2><p>" + esc(tt.pOtherSub) + '</p></div></div><div class="card pf-other">' + (inner || '<p class="muted">' + esc(tt.pNoOther) + "</p>") + '<p class="pf-cov">' + esc(tt.pOtherCov) + "</p></div></section>";
    })();
    // per jurisdiction
    h += '<section class="block"><div class="sec-head"><div><h2>' + esc(tt.pBy) + '</h2></div></div><div class="pf-js">';
    js.forEach(function (x) {
      var list = res[x.id], hit = list.filter(function (r) { return r.hit; }), miss = list.filter(function (r) { return !r.hit && r.c.lv !== 0; });
      var nx = x.regs.map(function (id) { return REG_BY_ID[id]; }).filter(function (r) { return r && r.nextDate && daysUntil(r.nextDate.date) >= 0; })[0];
      var fine = window.CMP[x.id] && window.CMP[x.id].fine;
      h += '<article class="card pf-j" id="pf-' + x.id + '"><header><span class="pf-fl">' + x.flag + "</span><div><b>" + esc(L(x)) + "</b><small>" + x.regs.map(function (id) { var r = REG_BY_ID[id]; return r ? '<a href="#/law/' + id + '">' + esc(L(r.name)) + "</a>" : ""; }).join(" · ") + '</small></div><span class="pf-cnt">' + hit.length + "</span></header>" +
        '<div class="pf-meta">' + (fine ? "<span><em>" + esc(tt.pFine) + "</em>" + esc(L(fine)) + "</span>" : "") + (nx ? "<span><em>" + esc(tt.pNext) + "</em>" + fmt(nx.nextDate.date) + " · " + esc(L(nx.nextDate.label)) + "</span>" : "") + "</div>" +
        (hit.length ? "<ul>" + hit.map(function (r) {
          var prov = pf.role === "dep" && PROF_PROVIDER_SIDE.indexOf(r.q.id) >= 0, ref = cmpRef(r.c);
          return '<li class="pl' + (r.c.lv < 0 ? "u" : r.c.lv) + (prov ? " prov" : "") + '"><span class="pf-sym">' + cmpSym(r.c.lv) + "</span><div><b>" + esc(L(r.q)) + "</b>" + (ref ? ' <span class="pf-ref">' + esc(ref) + "</span>" : "") +
            "<p>" + esc(r.c.lv < 0 ? tt.pUnver : L(r.c.n)) + "</p>" + '<p class="pf-why"><em>' + esc(tt.pWhy) + "</em>" + profWhy(pf, x.id, r.q.id).map(function (c) { return '<span style="--c:' + condColor(c) + '">' + esc(condLabel(c)) + "</span>"; }).join("") + "</p>" + (prov ? '<p class="pf-note">' + esc(tt.pProvSide) + "</p>" : "") + "</div></li>";
        }).join("") + "</ul>" : '<p class="muted">' + esc(tt.pNoDuty) + "</p>") +
        (function () { var ls = domLinks(pf, x.id); return ls.length ? '<div class="pf-also"><em>' + esc(tt.pAlso) + "</em>" + ls.map(function (d) { return '<span style="--c:' + DOM_KINDS[d.kind].color + '" title="' + esc(L(d.note)) + '">' + esc(L(d.law).split(" (")[0]) + " " + esc(L(d.ref)) + "</span>"; }).join("") + "</div>" : ""; })() +
        (miss.length ? '<details><summary>' + esc(tt.pNotHit(miss.length)) + "</summary><ul class=\"pf-miss\">" + miss.map(function (r) { return "<li>" + esc(L(r.q)) + " — <span>" + esc(L(r.c.n)) + "</span></li>"; }).join("") + "</ul></details>" : "") +
        "</article>";
    });
    h += '</div></section><p class="pf-disc">' + esc(tt.pDisc) + "</p>";
    return h;
  }
  function profFlow(pf, res, js) {
    var tt = t();
    // duties hit and conditions used
    var dut = [], condW = {}, link2 = {};
    window.CMP_REQS.forEach(function (q) {
      js.forEach(function (x) {
        var r = res[x.id].filter(function (y) { return y.q.id === q.id; })[0]; if (!r.hit) return;
        if (dut.indexOf(q) < 0) dut.push(q);
        profWhy(pf, x.id, q.id).forEach(function (c) { condW[c] = 1; var k = c + "|" + q.id; link2[k] = (link2[k] || 0) + 1; });
      });
    });
    if (!dut.length) return "";
    var conds = PF_CONDS.filter(function (c) { return condW[c[0]]; }).map(function (c) { return c[0]; });
    var u = (window.PROF_USES || []).filter(function (x) { return x.id === pf.use; })[0];
    var ans = [{ id: "any", label: tt.aAny, gives: ["all"] }];
    if (u) ans.push({ id: "use", label: tt.aUse + ": " + L(u), gives: ["hi", "a:health", "a:credit"].filter(function (c) { return (c === "hi" && u.hi) || c === "a:" + u.id; }) });
    PROF_FLAGS.forEach(function (f) { if (pf.f.indexOf(f.id) >= 0) ans.push({ id: f.id, label: L(f), gives: [f.id] }); });
    if (pf.org === "gov") ans.push({ id: "gov", label: tt.pOrgG, gives: ["gov"] });
    var hl = { kr: "🇰🇷", eu: "🇪🇺", us: "🇺🇸", cn: "🇨🇳", jp: "🇯🇵", uk: "🇬🇧", other: "🌐" }[pf.home] || "";
    ans.push({ id: "home", label: tt.aBase + " " + hl, gives: ["foreign"] });
    ans = ans.filter(function (a) { return a.gives.some(function (g) { return condW[g]; }); });
    var W = 980, rowH = 34, n = Math.max(ans.length, conds.length, dut.length), H = n * rowH + 40;
    var X = [0, 360, 700], BW = [250, 230, 280];
    var y = function (i, len) { var off = (n - len) * rowH / 2; return 34 + off + i * rowH; };
    var svg = '<svg viewBox="0 0 ' + W + " " + H + '" class="pf-flow-svg" role="img" aria-label="' + esc(tt.pFlow) + '">';
    [tt.pFlowA, tt.pFlowC, tt.pFlowD].forEach(function (lb, i) { svg += '<text x="' + X[i] + '" y="14" class="pf-fl-h">' + esc(lb) + "</text>"; });
    ans.forEach(function (a, i) { a.gives.forEach(function (g) { var j = conds.indexOf(g); if (j < 0) return; var y1 = y(i, ans.length) + 12, y2 = y(j, conds.length) + 12;
      svg += '<path d="M' + (X[0] + BW[0]) + " " + y1 + " C" + (X[0] + BW[0] + 60) + " " + y1 + " " + (X[1] - 60) + " " + y2 + " " + X[1] + " " + y2 + '" stroke="' + condColor(g) + '" stroke-width="3" fill="none" opacity=".55"/>'; }); });
    Object.keys(link2).forEach(function (k) { var p = k.split("|"), i = conds.indexOf(p[0]), j = dut.map(function (q) { return q.id; }).indexOf(p[1]); var y1 = y(i, conds.length) + 12, y2 = y(j, dut.length) + 12;
      svg += '<path d="M' + (X[1] + BW[1]) + " " + y1 + " C" + (X[1] + BW[1] + 60) + " " + y1 + " " + (X[2] - 60) + " " + y2 + " " + X[2] + " " + y2 + '" stroke="' + condColor(p[0]) + '" stroke-width="' + (1.5 + link2[k] * 1.6) + '" fill="none" opacity=".45"><title>' + esc(condLabel(p[0]) + " → " + L(dut[j]) + ": " + link2[k]) + "</title></path>"; });
    var box = function (x, yy, w, label, col, cls) { return '<g class="' + cls + '"><rect x="' + x + '" y="' + yy + '" width="' + w + '" height="24" rx="7" fill="' + (col || "var(--card)") + '" ' + (col ? "" : 'stroke="var(--line)"') + '/><text x="' + (x + 10) + '" y="' + (yy + 16.5) + '">' + esc(label) + "</text></g>"; };
    ans.forEach(function (a, i) { svg += box(X[0], y(i, ans.length), BW[0], a.label, null, "pf-n-a"); });
    conds.forEach(function (c, i) { svg += box(X[1], y(i, conds.length), BW[1], condLabel(c), condColor(c), "pf-n-c"); });
    dut.forEach(function (q, i) { var k = js.filter(function (x) { return res[x.id].filter(function (r) { return r.q.id === q.id && r.hit; }).length; }).length; svg += box(X[2], y(i, dut.length), BW[2], L(q) + "  ·  " + k, null, "pf-n-d"); });
    svg += "</svg>";
    var list = '<div class="pf-flow-l">' + conds.map(function (c) {
      var from = ans.filter(function (a) { return a.gives.indexOf(c) >= 0; }).map(function (a) { return esc(a.label); }).join(", ");
      var to = dut.filter(function (q) { return link2[c + "|" + q.id]; }).map(function (q) { return '<span class="pf-q-chip">' + esc(L(q)) + " · " + link2[c + "|" + q.id] + "</span>"; }).join("");
      return '<div class="pf-fl-r"><div class="pf-fl-a">' + from + ' →</div><span class="pf-fl-c" style="background:' + condColor(c) + '">' + esc(condLabel(c)) + '</span><div class="pf-ly-b">' + to + "</div></div>";
    }).join("") + "</div>";
    return '<section class="block"><div class="card pf-flow"><h2>' + esc(tt.pFlow) + '</h2><p class="muted">' + esc(tt.pFlowSub) + '</p><div class="pf-flow-w">' + svg + "</div>" + list + "</div></section>";
  }
  function profMarkdown(pf) {
    var tt = t(), res = profResult(pf), out = ["# " + tt.pTitle, ""];
    var jsel = window.CMP_JURIS.filter(function (x) { return pf.j.indexOf(x.id) >= 0; });
    out.push("## " + tt.pMdPri);
    profStats(pf, res, jsel).forEach(function (o) { out.push("- " + L(o.q) + ": " + tt.pLvB + " " + tt.pIn(o.bind, jsel.length) + " (" + o.where.map(function (x) { return L(x); }).join(", ") + ")"); });
    out.push("");
    window.CMP_JURIS.filter(function (x) { return pf.j.indexOf(x.id) >= 0; }).forEach(function (x) {
      out.push("## " + x.flag + " " + L(x));
      res[x.id].filter(function (r) { return r.hit; }).forEach(function (r) { var ref = cmpRef(r.c); out.push("- " + cmpSym(r.c.lv) + " " + L(r.q) + (ref ? " (" + ref + ")" : "") + ": " + (r.c.lv < 0 ? tt.pUnver : L(r.c.n))); });
      var f = window.CMP[x.id].fine; if (f) out.push("- " + tt.pFine + ": " + L(f));
      domLinks(pf, x.id).forEach(function (d) { out.push("- " + tt.pAlso + ": " + L(d.law) + " " + L(d.ref) + " — " + L(d.note) + " (" + d.source.url + ")"); });
      out.push("");
    });
    out.push(tt.pDisc, location.href.split("#")[0] + profHash(pf));
    return out.join("\n");
  }
  function bindProfOut(pf) {
    var tt = t();
    var flash = function (b, txt) { var o = b.textContent; b.textContent = txt; setTimeout(function () { b.textContent = o; }, 1400); };
    var cp = function (txt, b) { try { navigator.clipboard.writeText(txt).then(function () { flash(b, tt.pCopied); }); } catch (e) {} };
    var c = $("pf-copy"); if (c) c.addEventListener("click", function () { cp(profMarkdown(pf), c); });
    var s2 = $("pf-share"); if (s2) s2.addEventListener("click", function () { cp(location.href.split("#")[0] + profHash(pf), s2); });
    var pr = $("pf-print"); if (pr) pr.addEventListener("click", function () { document.querySelectorAll(".pf-j details").forEach(function (d) { d.open = true; }); window.print(); });
    document.querySelectorAll(".pf-mx a, .pf-load a").forEach(function (a) { a.addEventListener("click", function (ev) { ev.preventDefault(); var el = document.getElementById(a.getAttribute("href").slice(1)); if (el) { el.scrollIntoView({ behavior: "smooth", block: "start" }); el.classList.add("pf-flash"); setTimeout(function () { el.classList.remove("pf-flash"); }, 1200); } }); });
  }

  /* ---------- pages ---------- */
  function isNew(d) { var n = -daysUntil(d); return n >= 0 && n <= 7; }
  function newBadge(d) { return isNew(d) ? '<span class="newb">' + esc(t().kNew) + "</span>" : ""; }
  // Key-point tiles: [{k, v, sub, href, tone}]
  function kp(items) {
    return '<section class="kp-wrap"><div class="kp-lbl">' + esc(t().kKey) + '</div><div class="kp kp-' + items.length + '">' + items.map(function (x) {
      var inner = '<span class="kp-k">' + esc(x.k) + '</span><b class="kp-v">' + x.v + "</b>" + (x.sub ? '<span class="kp-s">' + x.sub + "</span>" : "");
      return x.href ? '<a class="kp-t tone-' + (x.tone || "blue") + '" href="' + x.href + '">' + inner + "</a>" : '<div class="kp-t tone-' + (x.tone || "blue") + '">' + inner + "</div>";
    }).join("") + "</div></section>";
  }
  function latestMajor() { return ENTRIES.filter(function (e) { return (e.importance || 1) === 3; })[0] || ENTRIES[0]; }
  function topStory(e) {
    if (!e) return "";
    var r = e.reg && REG_BY_ID[e.reg], tt = t();
    return '<a class="topstory" href="#/updates/' + esc(e.id) + '"><span class="ts-k">' + (isNew(e.date) ? '<span class="pulse"></span>' : "") + esc(tt.kTop) + " · " + fmt(e.date) + newBadge(e.date) + "</span>" +
      '<span class="ts-t">' + (r ? r.flag + " " : "") + esc(L(e.title)) + "</span>" +
      '<span class="ts-s">' + esc(L(e.impact || e.summary)) + '</span><span class="ts-r">' + esc(tt.kRead) + "</span></a>";
  }
  function shortPenalty(r) {
    var cj = (window.CMP_JURIS || []).filter(function (j) { return j.regs.indexOf(r.id) >= 0; })[0];
    var f = cj && window.CMP[cj.id] && window.CMP[cj.id].fine;
    if (f) return L(f);
    var p = L(r.penalties) || "—"; var cut = p.split(/(?<=[.;。])\s/)[0];
    return cut.length > 90 ? cut.slice(0, 88) + "…" : cut;
  }

  function ms(d) { return d ? toDate(d).getTime() : null; }
  function monthsBack(n) {
    var now = toDate(todayStr()), out = [];
    for (var k = n - 1; k >= 0; k--) { var d = new Date(now.getFullYear(), now.getMonth() - k, 1); out.push(d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0")); }
    return out;
  }
  function monLabel(m) { var d = toDate(m + "-01"); return lang === "ko" ? (d.getMonth() + 1) + "월" : d.toLocaleDateString("en-GB", { month: "short" }); }
  function growthChart() {
    var tt = t(), y0 = 2023, y1 = Math.max(new Date().getFullYear() + 1, 2027), xs = [], passed = [], live = [];
    for (var y = y0; y <= y1; y++) {
      xs.push(String(y));
      var end = Date.UTC(y, 11, 31, 23, 59);
      passed.push(REGS.filter(function (r) { return r.enacted && ms(r.enacted) <= end; }).length);
      live.push(REGS.filter(function (r) { return r.inForce && ms(r.inForce) <= end; }).length);
    }
    var ti = new Date().getFullYear() - y0;
    return CH.lines(xs, [{ name: tt.vPassed, color: "#2563EB", ys: passed }, { name: tt.vLive, color: "#0D9488", ys: live }], { todayIndex: ti >= 0 && ti < xs.length ? ti : null, todayLabel: tt.today });
  }
  function lawsMix(list) {
    var tt = t();
    var st = STATUS_ORDER.map(function (k) { return { v: list.filter(function (r) { return r.status === k; }).length, color: STATUS_COLOR[k], label: tt.status[k] }; });
    var rg = REGION_ORDER.map(function (k) { return { v: list.filter(function (r) { return r.region === k; }).length, color: REGION_COLOR[k], label: tt.regions[k], href: "#/laws?region=" + k }; });
    return '<div class="card vis-mix"><div><h3>' + esc(tt.vByStatus) + "</h3>" + CH.donut(st, { n: list.length, label: tt.vLaws }) + "</div>" +
      "<div><h3>" + esc(tt.vByRegion) + "</h3>" + CH.hbars(rg) + "</div></div>";
  }

  function pageHome() {
    var tt = t();
    var jurs = {}; REGS.forEach(function (r) { jurs[L(r.jurisdiction).split(" (")[0]] = 1; });
    var nj = Object.keys(jurs).length, ups = upcomingDeadlines(), nx = ups[0], nr = nx && REG_BY_ID[nx.reg];
    var top = latestMajor(), tr = top && top.reg && REG_BY_ID[top.reg], last = (window.TRACKER_META || {}).lastUpdated;
    var h = '<section class="hero hero-min"><div class="wrap">' +
      '<span class="eyebrow"><span class="pulse"></span>' + esc(tt.heroUpd) + " · " + fmt(last) + "</span>" +
      "<h1>" + esc(tt.heroA) + "<br><em>" + esc(tt.heroB) + "</em></h1>" +
      '<p class="lead">' + esc(tt.lead) + "</p>" +
      '<div class="cta"><a class="btn primary" href="#/laws">' + esc(tt.ctaLaws) + ' →</a><a class="btn ghost" href="#/compare">' + esc(tt.dCmpH) + "</a></div>" +
      (top ? '<a class="ticker" href="#/updates/' + esc(top.id) + '"><span class="tk-k">' + (isNew(top.date) ? esc(tt.kNew) : esc(tt.kTop)) + '</span><span class="tk-t">' + (tr ? tr.flag + " " : "") + esc(L(top.title)) + '</span><span class="tk-d">' + fmt(top.date) + " →</span></a>" : "") +
      "</div></section>";
    // doors
    var flags = []; REGS.forEach(function (r) { if (flags.indexOf(r.flag) < 0) flags.push(r.flag); });
    var mini = "";
    if (window.CMP_JURIS) {
      var J = window.CMP_JURIS.slice(0, 6), Q = window.CMP_REQS.slice(0, 5);
      mini = '<div class="door-mx">' + Q.map(function (q) { return J.map(function (j) { return '<i class="m lv' + cmpCell(j.id, q.id).lv + '"></i>'; }).join(""); }).join("") + "</div>";
    }
    var dots = '<div class="door-dots">' + ups.slice(0, 6).map(function (d, i) { return '<i style="left:' + (6 + i * 17) + '%"></i>'; }).join("") + "<span></span></div>";
    var le = ENTRIES[0], ler = le && le.reg && REG_BY_ID[le.reg];
    h += '<div class="wrap"><section class="block doors-sec"><div class="kp-lbl">' + esc(tt.dExplore) + '</div><div class="doors">' +
      '<a class="door d-laws" href="#/laws"><span class="door-k">' + esc(tt.dLawsT) + '</span><b class="door-h">' + esc(tt.dLawsH(REGS.length, nj)) + '</b><span class="door-s">' + esc(tt.dLawsS) + '</span><span class="door-v flags">' + flags.join(" ") + '</span><span class="door-go">→</span></a>' +
      '<a class="door d-tl" href="#/timeline"><span class="door-k">' + esc(tt.dTlT) + '</span><b class="door-h">' + (nx ? esc(tt.dTlH(tt.kDays(daysUntil(nx.date)))) : esc(tt.dTlS)) + '</b><span class="door-s">' + (nx ? (nr ? nr.flag + " " : "") + esc(L(nx.label)) : "") + '</span><span class="door-v">' + dots + '</span><span class="door-go">→</span></a>' +
      '<a class="door d-cmp" href="#/compare"><span class="door-k">' + esc(tt.dCmpT) + '</span><b class="door-h">' + esc(tt.dCmpH) + '</b><span class="door-s">' + esc(tt.dCmpS) + '</span><span class="door-v">' + mini + '</span><span class="door-go">→</span></a>' +
      '<a class="door d-news" href="#/updates"><span class="door-k">' + esc(tt.dNewsT) + (le ? newBadge(le.date) : "") + '</span><b class="door-h">' + (le ? (ler ? ler.flag + " " : "") + esc(L(le.title)) : "") + '</b><span class="door-s">' + (le ? fmt(le.date) + " · " : "") + esc(tt.dNewsS) + '</span><span class="door-go">→</span></a>' +
      "</div></section></div>";
    return h;
  }


  function pageLaws(params) {
    var tt = t(), st = state.laws;
    if (params.region) { st.region = params.region; }
    var h = '<section class="page-head"><div class="wrap"><h1>' + esc(tt.lawsTitle) + "</h1><p>" + esc(tt.lawsSub) + "</p></div></section>" +
      '<div class="wrap">' + (function () {
        var nx = upcomingDeadlines()[0], nr = nx && REG_BY_ID[nx.reg], le = ENTRIES[0], lr = le && le.reg && REG_BY_ID[le.reg];
        return kp([
          nx ? { k: tt.kNextDl, v: esc(tt.kDays(daysUntil(nx.date))), sub: (nr ? nr.flag + " " : "") + esc(L(nx.label)), href: nr ? "#/law/" + nr.id : "#/timeline", tone: "amber" } : { k: tt.kNextDl, v: "—", sub: esc(tt.kNoNext), tone: "amber" },
          le ? { k: tt.kLatest, v: fmt(le.date) + newBadge(le.date), sub: (lr ? lr.flag + " " : "") + esc(L(le.title)), href: "#/updates/" + le.id, tone: "blue" } : null
        ].filter(Boolean));
      })() + '<div class="filters">' + searchBox("q-laws", tt.search, st.q) +
      chipRow(tt.fRegion, "region", REGION_ORDER, tt.regions, st.region) +
      chipRow(tt.fStatus, "status", STATUS_ORDER, tt.status, st.status) +
      '</div><div id="laws-mix"></div><p class="count" id="laws-count"></p><div class="grid" id="laws-grid"></div></div>';
    return { html: h, after: function () {
      var q = $("q-laws");
      function draw() {
        var s = st.q.trim().toLowerCase();
        var list = REGS.filter(function (r) {
          if (st.region !== "all" && r.region !== st.region) return false;
          if (st.status !== "all" && r.status !== st.status) return false;
          if (!s) return true;
          var hay = [r.name.ko, r.name.en, r.summary.ko, r.summary.en, r.jurisdiction.ko, r.jurisdiction.en, r.official || "",
            (r.obligations.ko || []).join(" "), (r.obligations.en || []).join(" ")].join(" ").toLowerCase();
          return hay.indexOf(s) !== -1;
        });
        $("laws-count").textContent = tt.nLaws(list.length);
        $("laws-mix").innerHTML = list.length ? lawsMix(list) : "";
        $("laws-grid").innerHTML = list.length ? list.map(lawCard).join("") : '<p class="empty">' + esc(tt.empty) + "</p>";
        document.querySelectorAll(".chips").forEach(function (row) {
          var key = row.getAttribute("data-key");
          row.querySelectorAll(".chip").forEach(function (c) { c.classList.toggle("on", c.getAttribute("data-v") === st[key]); });
        });
      }
      q.addEventListener("input", function () { st.q = q.value; draw(); });
      bindChips(document, st, draw);
      draw();
    } };
  }

  function pageLaw(id) {
    var tt = t(), r = REG_BY_ID[id];
    if (!r) return '<div class="wrap"><p class="empty">' + esc(tt.notFound) + ' <a href="#/laws">' + esc(tt.back) + "</a></p></div>";
    var idx = REGS.indexOf(r), prev = REGS[(idx - 1 + REGS.length) % REGS.length], next = REGS[(idx + 1) % REGS.length];
    var color = REGION_COLOR[r.region];

    var h = '<section class="law-hero" style="background:' + REGION_GRAD[r.region] + '"><div class="wrap">' +
      '<a class="crumb" href="#/laws">' + esc(tt.back) + "</a>" +
      '<div class="bigflag">' + r.flag + "</div><h1>" + esc(L(r.name)) + "</h1>" +
      (r.official ? '<div class="official">' + esc(r.official) + "</div>" : "") +
      '<div class="tags">' + pill(r.status) + '<span class="tag">' + esc(L(r.jurisdiction)) + '</span><span class="tag">' + esc(L(r.type)) + '</span><span class="tag">' + esc(tt.regions[r.region]) + "</span></div>" +
      "</div></section>";

    var cj0 = (window.CMP_JURIS || []).filter(function (j) { return j.regs.indexOf(r.id) >= 0; })[0];
    var nb = cj0 ? window.CMP_REQS.filter(function (q) { return cmpCell(cj0.id, q.id).lv >= 2; }).length : null;
    var le0 = ENTRIES.filter(function (e) { return e.reg === r.id; })[0];
    var hasNext = r.nextDate && daysUntil(r.nextDate.date) >= 0;
    h += '<div class="wrap">' + kp([
      { k: tt.kStatus, v: esc(tt.status[r.status]), sub: hasNext ? esc(tt.kDays(daysUntil(r.nextDate.date))) + " · " + esc(L(r.nextDate.label)) : esc(tt.kNoNext), tone: hasNext ? "amber" : "green" },
      nb != null ? { k: tt.kBinding, v: nb + "<small> / 11</small>", sub: esc(tt.kBindingSub(nb)), href: "#/compare?a=" + cj0.id + "&b=" + (cj0.id === "eu" ? "kr" : "eu"), tone: "blue" } : null,
      { k: tt.kPenalty, v: '<span class="kp-txt">' + esc(shortPenalty(r)) + "</span>", tone: "red" },
      le0 ? { k: tt.kLatest, v: fmt(le0.date) + newBadge(le0.date), sub: esc(L(le0.title)), href: "#/updates/" + le0.id, tone: "teal" } : { k: tt.kLatest, v: "—", sub: esc(tt.kNoNews), tone: "teal" }
    ].filter(Boolean)) + "</div>";
    h += '<div class="wrap"><div class="detail"><article class="article">';
    var n = 0;
    function sec(title, body) { n++; return '<section><h2><span class="num">' + String(n).padStart(2, "0") + "</span>" + esc(title) + "</h2>" + body + "</section>"; }

    h += sec(tt.overview, '<p class="lede">' + esc(L(r.summary)) + "</p>");
    h += sec(tt.scope, "<p>" + esc(L(r.scope)) + "</p>");
    var ob = (r.obligations[lang] || r.obligations.en || []);
    h += sec(tt.obligations, '<ol class="oblig">' + ob.map(function (o, i) {
      return '<li><b style="background:' + color + '">' + (i + 1) + "</b><span>" + esc(o) + "</span></li>";
    }).join("") + "</ol>");
    var cj = (window.CMP_JURIS || []).filter(function (j) { return j.regs.indexOf(r.id) >= 0; })[0];
    if (cj) {
      h += sec(tt.vProfile, '<div class="prof">' + window.CMP_REQS.map(function (q) {
        var c = cmpCell(cj.id, q.id);
        return '<div class="prof-row"><i class="lv lv' + c.lv + '">' + cmpSym(c.lv) + '</i><span class="prof-q">' + esc(L(q)) + '</span><span class="prof-n">' + (c.ref ? "<b>" + esc(cmpRef(c)) + "</b> " : "") + esc(L(c.n)) + "</span></div>";
      }).join("") + "</div>" + cmpLegend() + '<p><a class="more" href="#/compare?a=' + cj.id + "&b=" + (cj.id === "eu" ? "kr" : "eu") + '">' + esc(tt.vProfileCta) + "</a></p>");
    }
    h += sec(tt.penalties, '<div class="callout warn"><p>' + esc(L(r.penalties)) + "</p></div>");

    var tl = (r.timeline || []).slice().sort(function (a, b) { return sortKey(a.date).localeCompare(sortKey(b.date)); });
    var tlh = '<ol class="tl">', todayPlaced = false;
    tl.forEach(function (ev) {
      var fut = isFuture(ev.date);
      if (fut && !todayPlaced) { tlh += '<li class="today"><div class="when">' + fmt(todayStr()) + '</div><div class="what">' + esc(tt.today) + "</div></li>"; todayPlaced = true; }
      tlh += '<li class="' + (fut ? "future" : "past") + '"><div class="when">' + fmt(ev.date) + (fut && ev.date.length === 10 ? " · " + esc(tt.dLeft(daysUntil(ev.date))) : "") + '</div><div class="what">' + esc(ev[lang] || ev.en) + "</div></li>";
    });
    if (!todayPlaced) tlh += '<li class="today"><div class="when">' + fmt(todayStr()) + '</div><div class="what">' + esc(tt.today) + "</div></li>";
    var trk = CH.track(tl.map(function (ev) { return { t: ms(ev.date), label: fmt(ev.date), sub: "", future: isFuture(ev.date) }; }), ms(todayStr()), tt.today);
    h += sec(tt.timeline, trk + tlh + "</ol>");

    if (r.latest) h += sec(tt.latestStatus, '<div class="callout" style="border-left-color:' + color + '"><p>' + esc(L(r.latest)) + "</p></div>");

    var rel = ENTRIES.filter(function (e) { return e.reg === r.id; });
    if (rel.length) h += sec(tt.related, '<div class="feed">' + rel.map(updCard).join("") + "</div>");

    h += sec(tt.sources, '<ul class="sources">' + (r.sources || []).map(function (s) {
      return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener"><span>' + esc(s.name) + "</span><span>↗</span></a></li>";
    }).join("") + "</ul>");

    h += '<div class="pager"><a class="card" href="#/law/' + prev.id + '"><span>← ' + esc(tt.prev) + "</span><div>" + prev.flag + " " + esc(L(prev.name)) + "</div></a>" +
      '<a class="card next" href="#/law/' + next.id + '"><span>' + esc(tt.nextLaw) + " →</span><div>" + next.flag + " " + esc(L(next.name)) + "</div></a></div>";
    h += "</article>";

    // facts sidebar
    h += '<aside class="card facts">';
    h += "<dl>" +
      "<dt>" + esc(tt.jur) + "</dt><dd>" + r.flag + " " + esc(L(r.jurisdiction)) + "</dd>" +
      "<dt>" + esc(tt.type) + "</dt><dd>" + esc(L(r.type)) + "</dd>" +
      (r.official ? "<dt>" + esc(tt.official) + "</dt><dd>" + esc(r.official) + "</dd>" : "") +
      "<dt>" + esc(tt.authority) + "</dt><dd>" + esc(L(r.authority)) + "</dd>" +
      (r.enacted ? "<dt>" + esc(tt.enacted) + "</dt><dd>" + fmt(r.enacted) + "</dd>" : "") +
      (r.inForce ? "<dt>" + esc(tt.inForce) + "</dt><dd>" + fmt(r.inForce) + "</dd>" : "") +
      "<dt>" + esc(tt.fStatus) + "</dt><dd>" + pill(r.status) + "</dd>" +
      "</dl>";
    var mons = monthsBack(12), relAll = ENTRIES.filter(function (e) { return e.reg === r.id; });
    h += '<div class="side-vis"><h4>' + esc(tt.vNews) + "</h4>" + (relAll.length ? CH.columns(mons.map(function (m) {
      var n = relAll.filter(function (e) { return e.date.slice(0, 7) === m; }).length;
      return { label: monLabel(m), parts: [{ v: n, color: color, k: tt.vItems }] };
    }), { h: 70 }) : '<p class="muted small">' + esc(tt.vNewsNone) + "</p>") + "</div><div style='height:14px'></div></aside>";
    h += "</div></div>";
    return h;
  }

  var CMP_COLOR = { 3: "#1D4ED8", 2: "#60A5FA", 1: "#CBD5E1", 0: "transparent", "-1": "transparent" };
  function cmpCell(j, q) { return (window.CMP[j] || {})[q] || { lv: -1, n: { ko: "확인 중", en: "Not verified yet" } }; }
  function cmpRef(c) { return c.ref ? (typeof c.ref === "string" ? c.ref : L(c.ref)) : ""; }
  function cmpSym(lv) { return lv === 3 ? "●" : lv === 2 ? "◐" : lv === 1 ? "○" : lv === 0 ? "–" : "?"; }
  function cmpLegend() {
    var tt = t();
    return '<div class="cmp-legend">' + [3, 2, 1, 0, -1].map(function (lv) { return '<span><i class="lv lv' + lv + '">' + cmpSym(lv) + "</i>" + esc(tt.cLv[lv]) + "</span>"; }).join("") + "</div>";
  }
  function cmpAgreeChart(compact) {
    var tt = t(), J = window.CMP_JURIS, R = window.CMP_REQS.slice();
    var rows = R.map(function (q) {
      var c = { 3: 0, 2: 0, 1: 0 };
      J.forEach(function (j) { var lv = cmpCell(j.id, q.id).lv; if (c[lv] !== undefined) c[lv]++; });
      return { q: q, c: c, bind: c[3] + c[2] };
    }).sort(function (a, b) { return b.bind - a.bind || b.c[1] - a.c[1]; });
    var h = '<div class="hbar' + (compact ? " compact" : "") + '">';
    rows.forEach(function (r) {
      var lab = L(r.q);
      h += '<div class="hb-row"><span class="hb-lab">' + esc(lab) + '</span><span class="hb-track">' +
        [3, 2, 1].map(function (lv) { return r.c[lv] ? '<span class="hb-seg lv' + lv + '" style="width:' + (r.c[lv] / J.length * 100) + '%" title="' + esc(tt.cLv[lv]) + ": " + r.c[lv] + '"></span>' : ""; }).join("") +
        '</span><span class="hb-n">' + esc(tt.cBinding(r.bind, J.length)) + "</span></div>";
    });
    return h + "</div>" + cmpLegend();
  }
  function cmpCoverChart() {
    var tt = t(), J = window.CMP_JURIS, R = window.CMP_REQS;
    var rows = J.map(function (j) {
      var c = { 3: 0, 2: 0, 1: 0 };
      R.forEach(function (q) { var lv = cmpCell(j.id, q.id).lv; if (c[lv] !== undefined) c[lv]++; });
      return { j: j, c: c, bind: c[3] + c[2] };
    }).sort(function (a, b) { return b.bind - a.bind || b.c[3] - a.c[3] || b.c[1] - a.c[1]; });
    var h = '<div class="hbar">';
    rows.forEach(function (r) {
      h += '<div class="hb-row"><span class="hb-lab">' + r.j.flag + " " + esc(L(r.j)) + '</span><span class="hb-track">' +
        [3, 2, 1].map(function (lv) { return r.c[lv] ? '<span class="hb-seg lv' + lv + '" style="width:' + (r.c[lv] / R.length * 100) + '%" title="' + esc(tt.cLv[lv]) + ": " + r.c[lv] + '"></span>' : ""; }).join("") +
        '</span><span class="hb-n">' + r.bind + " / " + R.length + "</span></div>";
    });
    return h + "</div>";
  }
  function pageCompare(params) {
    var tt = t(), J = window.CMP_JURIS, R = window.CMP_REQS;
    if (!J) return '<div class="wrap"><p class="empty">—</p></div>';
    var a = params.a || "eu", b = params.b || "kr";
    var TK = "https://ai-regulation-tracker.github.io/toolkit/#/trust/";
    var h = '<section class="page-head"><div class="wrap"><h1>' + esc(tt.cTitle) + "</h1><p>" + esc(tt.cSub) + "</p></div></section><div class=\"wrap\">";
    h += '<section class="block"><div class="cmp-figs"><div class="card fig"><h2>' + esc(tt.cFig1) + "</h2><p class=\"muted\">" + esc(tt.cFig1Sub) + "</p>" + cmpAgreeChart(false) + "</div>" +
      '<div class="card fig"><h2>' + esc(tt.cFig2) + "</h2><p class=\"muted\">" + esc(tt.cFig2Sub) + "</p>" + cmpCoverChart() + "</div></div></section>";
    // matrix
    h += '<section class="block"><div class="sec-head"><div><h2>' + esc(tt.cMatrix) + "</h2><p>" + esc(tt.cMatrixSub) + "</p></div></div>" + cmpLegend() +
      '<div class="cmp-scroll"><table class="cmp"><thead><tr><th class="rq">' + esc(tt.cReq) + "</th>" +
      J.map(function (j) { return '<th><a href="#/law/' + j.regs[0] + '"><span class="fl">' + j.flag + "</span>" + esc(L(j)) + "</a></th>"; }).join("") + "</tr></thead><tbody>";
    R.forEach(function (q) {
      h += '<tr><th class="rq"><a href="' + TK + q.trust + '" target="_blank" rel="noopener">' + esc(L(q)) + "</a></th>";
      J.forEach(function (j) {
        var c = cmpCell(j.id, q.id);
        h += '<td><button type="button" class="cc lv' + c.lv + '" data-j="' + j.id + '" data-q="' + q.id + '" title="' + esc(L(j) + " · " + L(q) + (c.ref ? " · " + cmpRef(c) : "")) + '">' + cmpSym(c.lv) + "</button></td>";
      });
      h += "</tr>";
    });
    h += '<tr class="fine-row"><th class="rq">' + esc(tt.cFine) + "</th>" + J.map(function (j) { var f = (window.CMP[j.id] || {}).fine; return "<td>" + (f ? esc(L(f)) : "—") + "</td>"; }).join("") + "</tr>";
    h += '</tbody></table></div><div class="card cmp-detail" id="cmp-detail"><p class="muted">' + esc(tt.cPick) + "</p></div></section>";
    // vs
    var opts = function (sel) { return J.map(function (j) { return '<option value="' + j.id + '"' + (j.id === sel ? " selected" : "") + ">" + j.flag + " " + esc(L(j)) + "</option>"; }).join(""); };
    h += '<section class="block"><div class="sec-head"><div><h2>' + esc(tt.cVs) + "</h2><p>" + esc(tt.cVsSub) + '</p></div></div>' +
      '<div class="vs-pick"><select id="vs-a">' + opts(a) + '</select><span>vs</span><select id="vs-b">' + opts(b) + '</select></div><div id="vs-out"></div></section>';
    h += '<p class="muted small cmp-note">' + esc(tt.cNote) + "</p></div>";
    return { html: h, after: function () {
      function detail(jid, qid) {
        var j = J.filter(function (x) { return x.id === jid; })[0], q = R.filter(function (x) { return x.id === qid; })[0], c = cmpCell(jid, qid);
        $("cmp-detail").innerHTML = '<div class="cd-head"><span class="lv lv' + c.lv + '">' + cmpSym(c.lv) + "</span><b>" + j.flag + " " + esc(L(j)) + " · " + esc(L(q)) + "</b>" +
          '<span class="cd-lv">' + esc(tt.cLv[c.lv]) + "</span></div>" + (c.ref ? '<div class="cd-ref">' + esc(cmpRef(c)) + "</div>" : "") + "<p>" + esc(L(c.n)) + "</p>" +
          '<p class="cd-links"><a href="#/law/' + j.regs[0] + '">' + esc(tt.cLaw) + '</a><a href="' + TK + q.trust + '" target="_blank" rel="noopener">' + esc(tt.cTools) + "</a></p>";
        document.querySelectorAll(".cc.sel").forEach(function (x) { x.classList.remove("sel"); });
        var btn = document.querySelector('.cc[data-j="' + jid + '"][data-q="' + qid + '"]'); if (btn) btn.classList.add("sel");
      }
      document.querySelector("table.cmp").addEventListener("click", function (ev) {
        var bt = ev.target.closest(".cc"); if (!bt) return; detail(bt.getAttribute("data-j"), bt.getAttribute("data-q"));
      });
      function vs() {
        var A = $("vs-a").value, B = $("vs-b").value;
        var ja = J.filter(function (x) { return x.id === A; })[0], jb = J.filter(function (x) { return x.id === B; })[0];
        var groups = { both: [], a: [], b: [], none: [] };
        R.forEach(function (q) {
          var ca = cmpCell(A, q.id).lv >= 2, cb = cmpCell(B, q.id).lv >= 2;
          groups[ca && cb ? "both" : ca ? "a" : cb ? "b" : "none"].push(q);
        });
        var chip = function (k, label, cls) { return '<div class="vs-sum ' + cls + '"><b>' + groups[k].length + "</b><span>" + esc(label) + "</span><small>" + groups[k].map(function (q) { return esc(L(q)); }).join(" · ") + "</small></div>"; };
        var out = '<div class="vs-sums">' + chip("both", tt.cBoth, "both") + chip("a", tt.cOnly(L(ja)), "onlya") + chip("b", tt.cOnly(L(jb)), "onlyb") + chip("none", tt.cNeither, "none") + "</div>";
        out += '<div class="vs-table">' + '<div class="vs-row vs-h"><span>' + esc(tt.cReq) + "</span><span>" + ja.flag + " " + esc(L(ja)) + "</span><span>" + jb.flag + " " + esc(L(jb)) + "</span></div>";
        R.forEach(function (q) {
          var ca = cmpCell(A, q.id), cb = cmpCell(B, q.id);
          var tag = ca.lv >= 2 && cb.lv >= 2 ? "both" : ca.lv >= 2 ? "onlya" : cb.lv >= 2 ? "onlyb" : "none";
          var cell = function (c) { return '<span class="vs-c"><i class="lv lv' + c.lv + '">' + cmpSym(c.lv) + "</i><span>" + (c.ref ? "<b>" + esc(cmpRef(c)) + "</b> " : "") + esc(L(c.n)) + "</span></span>"; };
          out += '<div class="vs-row ' + tag + '"><span class="vs-q">' + esc(L(q)) + "</span>" + cell(ca) + cell(cb) + "</div>";
        });
        var fa = (window.CMP[A] || {}).fine, fb = (window.CMP[B] || {}).fine;
        out += '<div class="vs-row"><span class="vs-q">' + esc(tt.cFine) + '</span><span class="vs-c"><span>' + (fa ? esc(L(fa)) : "—") + '</span></span><span class="vs-c"><span>' + (fb ? esc(L(fb)) : "—") + "</span></span></div></div>";
        $("vs-out").innerHTML = out;
        try { history.replaceState(null, "", "#/compare?a=" + A + "&b=" + B); } catch (e) {}
      }
      $("vs-a").addEventListener("change", vs); $("vs-b").addEventListener("change", vs); vs();
    } };
  }

  function pageTimeline() {
    var tt = t(), st = state.tl;
    var h = '<section class="page-head"><div class="wrap"><h1>' + esc(tt.tlTitle) + "</h1><p>" + esc(tt.tlSub) + "</p></div></section>" +
      '<div class="wrap">' + (function () {
        var soon = upcomingDeadlines().filter(function (d) { return daysUntil(d.date) <= 90; }).slice(0, 3);
        if (!soon.length) return kp([{ k: tt.kSoon, v: "—", sub: esc(tt.kNone90), tone: "amber" }]);
        return kp(soon.map(function (d) { var r = REG_BY_ID[d.reg]; return { k: tt.kSoon + " · " + fmt(d.date), v: esc(tt.kDays(daysUntil(d.date))), sub: (r ? r.flag + " " : "") + esc(L(d.label)), href: r ? "#/law/" + r.id : "#/timeline", tone: daysUntil(d.date) <= 30 ? "red" : "amber" }; }));
      })() + '<div class="filters">' + chipRow(tt.fRegion, "region", REGION_ORDER, tt.regions, st.region) + '</div>' +
      '<section class="block"><div class="card fig"><h2>' + esc(tt.vGrowth) + '</h2><p class="muted">' + esc(tt.vGrowthSub) + "</p>" + growthChart() + "</div></section>" +
      '<section class="block"><div class="card fig"><h2>' + esc(tt.vGantt) + '</h2><p class="muted">' + esc(tt.vGanttSub) + '</p><div id="tl-gantt"></div></div></section><div id="tl-body"></div></div>';
    return { html: h, after: function () {
      function draw() {
        var evs = [];
        REGS.forEach(function (r) {
          if (st.region !== "all" && r.region !== st.region) return;
          (r.timeline || []).forEach(function (ev) { evs.push({ date: ev.date, text: ev[lang] || ev.en, r: r }); });
        });
        evs.sort(function (a, b) { return sortKey(a.date).localeCompare(sortKey(b.date)); });
        var out = "", year = null, open = false, todayPlaced = false;
        evs.forEach(function (ev) {
          var y = ev.date.slice(0, 4), fut = isFuture(ev.date);
          if (fut && !todayPlaced) {
            if (open) { out += "</ul>"; open = false; }
            out += '<div class="today-line" id="today">' + esc(tt.today) + " · " + fmt(todayStr()) + "</div>";
            todayPlaced = true;
          }
          if (y !== year) {
            if (open) { out += "</ul>"; open = false; }
            out += '<div class="year"><h2>' + y + "</h2></div>";
            year = y;
          }
          if (!open) { out += "<ul class='tl-big'>"; open = true; }
          out += '<li class="' + (fut ? "future" : "past") + '"><a href="#/law/' + ev.r.id + '"><span class="when">' + fmt(ev.date) + '</span><span class="flag">' + ev.r.flag +
            '</span><span class="w">' + esc(ev.text) + "<small>" + esc(L(ev.r.name)) + "</small></span>" + pill(ev.r.status) + "</a></li>";
        });
        if (open) out += "</ul>";
        $("tl-body").innerHTML = out || '<p class="empty">' + esc(tt.empty) + "</p>";
        var now = ms(todayStr());
        var gr = REGS.filter(function (r) { return (st.region === "all" || r.region === st.region) && (r.enacted || r.inForce); }).map(function (r) {
          var nx = r.nextDate && ms(r.nextDate.date) >= now ? ms(r.nextDate.date) : null;
          return { label: L(r.name).replace(/\s*\(.*\)$/, ""), flag: r.flag, href: "#/law/" + r.id, a: ms(r.enacted || r.inForce), b: r.inForce && r.status !== "pending" ? ms(r.inForce) : null, n: nx, nLabel: r.nextDate ? L(r.nextDate.label) : "", color: REGION_COLOR[r.region] };
        }).sort(function (x, y) { return (x.b || x.a) - (y.b || y.a); });
        var mins = gr.map(function (g) { return g.a; }), maxs = gr.map(function (g) { return g.n || g.b || g.a; });
        $("tl-gantt").innerHTML = gr.length ? CH.gantt(gr, Date.UTC(new Date(Math.min.apply(null, mins)).getFullYear(), 0, 1), Math.max(Date.UTC(new Date(Math.max.apply(null, maxs.concat([now]))).getFullYear() + 1, 0, 1), now), now, { wait: tt.vWait, live: tt.vLiveBar, next: tt.vNext, today: tt.today }) : "";
        document.querySelectorAll(".chips .chip").forEach(function (c) { c.classList.toggle("on", c.getAttribute("data-v") === st.region); });
      }
      bindChips(document, st, draw);
      draw();
    } };
  }

  function newsVis() {
    var tt = t(), mons = monthsBack(12);
    var cols = mons.map(function (m) {
      return { label: monLabel(m), parts: REGION_ORDER.map(function (rg) {
        return { k: tt.regions[rg], color: REGION_COLOR[rg], v: ENTRIES.filter(function (e) { var r = e.reg && REG_BY_ID[e.reg]; return e.date.slice(0, 7) === m && (e.region || (r && r.region)) === rg; }).length };
      }) };
    });
    var CATC = { law: "#2563EB", guidance: "#0D9488", enforcement: "#DC2626", policy: "#F59E0B" };
    var cat = ["law", "guidance", "enforcement", "policy"].map(function (k) { return { v: ENTRIES.filter(function (e) { return e.category === k; }).length, color: CATC[k], label: tt.cat[k] }; });
    var IMPC = { 3: "#DC2626", 2: "#F59E0B", 1: "#94A3B8" };
    var imp = [3, 2, 1].map(function (k) { return { v: ENTRIES.filter(function (e) { return (e.importance || 1) === k; }).length, color: IMPC[k], label: tt.imp[k] }; });
    return '<div class="card fig nv-main"><h2>' + esc(tt.vActivity) + '</h2><p class="muted">' + esc(tt.vActivitySub) + "</p>" + CH.columns(cols, { h: 150 }) +
      '<ul class="ch-leg row">' + REGION_ORDER.map(function (rg) { return '<li><i style="background:' + REGION_COLOR[rg] + '"></i>' + esc(tt.regions[rg]) + "</li>"; }).join("") + "</ul></div>" +
      '<div class="card fig"><h2>' + esc(tt.vByCat) + "</h2>" + CH.donut(cat, { n: ENTRIES.length, label: tt.vItems }) + "</div>" +
      '<div class="card fig"><h2>' + esc(tt.vByImp) + "</h2>" + CH.donut(imp, { n: ENTRIES.length, label: tt.vItems }) + "</div>";
  }

  function pageUpdates() {
    var tt = t(), st = state.upd;
    var last = (window.TRACKER_META || {}).lastUpdated || (ENTRIES[0] && ENTRIES[0].date);
    var cut = new Date(toDate(last).getTime() - 14 * 864e5);
    var recent = ENTRIES.filter(function (e) { return toDate(e.date) >= cut; }).slice(0, 6);
    if (!recent.length) recent = ENTRIES.slice(0, 3);
    var h = '<section class="page-head"><div class="wrap"><h1>' + esc(tt.updTitle) + "</h1><p>" + esc(tt.updSub) + "</p>" +
      '<div class="news-meta"><span>' + esc(tt.nLast) + ": <b>" + fmt(last) + '</b></span><a class="rss" href="feed-' + lang + '.xml" target="_blank" rel="noopener">' +
      '<svg viewBox="0 0 24 24" width="14" height="14"><circle cx="5" cy="19" r="2" fill="currentColor"/><path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>' + esc(tt.rss) + "</a></div></div></section>" +
      '<div class="wrap">' + (function () {
        var c30 = ENTRIES.filter(function (e) { var n = -daysUntil(e.date); return n >= 0 && n <= 30; });
        var maj = c30.filter(function (e) { return (e.importance || 1) === 3; }).length;
        var byR = {}; c30.forEach(function (e) { var r = e.reg && REG_BY_ID[e.reg]; var rg = e.region || (r && r.region); byR[rg] = (byR[rg] || 0) + 1; });
        var top = Object.keys(byR).sort(function (a, b) { return byR[b] - byR[a]; })[0];
        return '<section class="block" style="padding-bottom:0">' + topStory(latestMajor()) + "</section>" + kp([
          { k: tt.k30, v: String(c30.length), sub: esc(tt.k30Sub(maj)), tone: "blue" },
          { k: tt.kActive, v: top ? esc(tt.regions[top]) : "—", sub: top ? esc(tt.kActiveSub) + " · " + byR[top] + " " + esc(tt.vItems) : "", tone: "teal" }
        ]);
      })() + '<section class="block"><div class="news-vis">' + newsVis() + "</div></section>" +
      '<section class="block"><div class="sec-head"><div><h2>' + esc(tt.nRecent) + "</h2><p>" + esc(tt.nRecentSub) + '</p></div></div><div class="feed">' +
      recent.map(function (e) { return updCard(e, true); }).join("") + "</div></section>" +
      '<section class="block"><div class="sec-head"><div><h2>' + esc(tt.nAll) + '</h2></div></div><div class="filters">' + searchBox("q-upd", tt.searchUpd, st.q) +
      chipRow(tt.fRegion, "region", REGION_ORDER, tt.regions, st.region) +
      chipRow(tt.fType, "cat", ["law", "guidance", "enforcement", "policy"], tt.cat, st.cat) +
      '<div><button type="button" class="major-t' + (st.major ? " on" : "") + '" id="major-t">' + esc(tt.nMajor) + "</button></div>" +
      '</div><p class="count" id="upd-count"></p><div id="upd-list"></div></section></div>';
    return { html: h, after: function () {
      var q = $("q-upd");
      function draw() {
        var s = st.q.trim().toLowerCase();
        var list = ENTRIES.filter(function (e) {
          var r = e.reg && REG_BY_ID[e.reg];
          var region = e.region || (r && r.region);
          if (st.major && (e.importance || 1) < 3) return false;
          if (st.region !== "all" && region !== st.region) return false;
          if (st.cat !== "all" && e.category !== st.cat) return false;
          if (!s) return true;
          return [e.title.ko, e.title.en, e.summary.ko, e.summary.en, e.impact ? e.impact.ko + " " + e.impact.en : "", e.source ? e.source.name : ""].join(" ").toLowerCase().indexOf(s) !== -1;
        });
        $("upd-count").textContent = tt.nItems(list.length);
        var out = "", cur = "";
        list.forEach(function (e) {
          var m = e.date.slice(0, 7);
          if (m !== cur) {
            if (cur) out += "</div>";
            cur = m; var d = toDate(m + "-01");
            out += '<h3 class="month">' + esc(lang === "ko" ? d.getFullYear() + "년 " + (d.getMonth() + 1) + "월" : d.toLocaleDateString("en-GB", { month: "long", year: "numeric" })) + '</h3><div class="feed">';
          }
          out += updCard(e);
        });
        if (cur) out += "</div>";
        $("upd-list").innerHTML = list.length ? out : '<p class="empty">' + esc(tt.empty) + "</p>";
        $("major-t").classList.toggle("on", st.major);
        document.querySelectorAll(".chips").forEach(function (row) {
          var key = row.getAttribute("data-key");
          row.querySelectorAll(".chip").forEach(function (c) { c.classList.toggle("on", c.getAttribute("data-v") === st[key]); });
        });
      }
      q.addEventListener("input", function () { st.q = q.value; draw(); });
      $("major-t").addEventListener("click", function () { st.major = !st.major; draw(); });
      bindChips(document, st, draw);
      draw();
    } };
  }

  function pageNewsItem(id) {
    var tt = t(), e = ENTRIES.filter(function (x) { return x.id === id; })[0];
    if (!e) return '<div class="wrap"><p class="empty">' + esc(tt.notFoundNews) + ' <a href="#/updates">' + esc(tt.backNews) + "</a></p></div>";
    var r = e.reg && REG_BY_ID[e.reg];
    var h = '<section class="page-head"><div class="wrap"><a class="crumb" href="#/updates">' + esc(tt.backNews) + "</a></div></section>" +
      '<div class="wrap narrow"><div class="feed" style="margin-top:22px">' + updCard(e, true) + "</div>" +
      '<p><button type="button" class="copy-l" id="copy-link">' + esc(tt.copyLink) + "</button></p>";
    if (r) {
      var more = ENTRIES.filter(function (x) { return x.reg === r.id && x.id !== e.id; }).slice(0, 5);
      if (more.length) h += '<section class="block"><div class="sec-head"><div><h2>' + esc(tt.moreOnLaw) + '</h2></div><a href="#/law/' + r.id + '">' + esc(tt.viewLaw) + '</a></div><div class="feed">' + more.map(function (x) { return updCard(x); }).join("") + "</div></section>";
    }
    h += "</div>";
    return { html: h, after: function () {
      $("copy-link").addEventListener("click", function () {
        var b = $("copy-link");
        try { navigator.clipboard.writeText(location.href).then(function () { b.textContent = tt.copied; setTimeout(function () { b.textContent = tt.copyLink; }, 1500); }); } catch (err) {}
      });
    } };
  }


  /* ---------- router ---------- */
  function parseHash() {
    var raw = (location.hash || "#/").slice(1);
    var parts = raw.split("?"), path = parts[0] || "/", params = {};
    (parts[1] || "").split("&").forEach(function (kv) { if (!kv) return; var p = kv.split("="); params[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || ""); });
    return { path: path, params: params };
  }

  function render(keepScroll) {
    var tt = t(), route = parseHash(), app = $("app"), out, name = "home";
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = tt[el.getAttribute("data-i18n")];
      if (typeof v === "string") el.textContent = v;
    });
    document.querySelectorAll(".lang button").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-lang") === lang); });
    $("foot-updated").textContent = fmt(META.lastUpdated);

    var m;
    if (route.path === "/laws") { out = pageLaws(route.params); name = "laws"; }
    else if ((m = route.path.match(/^\/law\/(.+)$/))) { out = pageLaw(m[1]); name = "laws"; var rr = REG_BY_ID[m[1]]; document.title = (rr ? L(rr.name) + " · " : "") + tt.brand; }
    else if (route.path === "/timeline") { out = pageTimeline(); name = "timeline"; }
    else if (route.path === "/compare") { out = pageCompare(route.params || {}); name = "compare"; }
    else if (route.path === "/profiler") { out = pageProfiler(route.params || {}); name = "profiler"; }
    else if (route.path === "/updates" || route.path === "/news") { out = pageUpdates(); name = "updates"; }
    else if ((m = route.path.match(/^\/(?:updates|news)\/(.+)$/))) { out = pageNewsItem(decodeURIComponent(m[1])); name = "updates"; var ne = ENTRIES.filter(function (x) { return x.id === m[1]; })[0]; if (ne) document.title = L(ne.title) + " · " + t().brand; }
    else { out = pageHome(); }
    if (!m || (name !== "laws" && name !== "updates")) document.title = tt.brand + " · AI Regulation Tracker";

    document.querySelectorAll("#nav-links a").forEach(function (a) { a.classList.toggle("active", a.getAttribute("data-route") === name); });
    var nn = document.querySelector('#nav-links a[data-route="updates"]'); if (nn) nn.classList.toggle("has-new", !!(ENTRIES[0] && isNew(ENTRIES[0].date)));
    if (typeof out === "string") { app.innerHTML = '<div class="fade">' + out + "</div>"; }
    else { app.innerHTML = '<div class="fade">' + out.html + "</div>"; out.after(); }
    if (!keepScroll) window.scrollTo(0, 0);
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.getAttribute("data-lang");
      try { localStorage.setItem("tracker-lang", lang); } catch (e) {}
      render(true);
    });
  });
  window.addEventListener("hashchange", function () { render(false); });
  render(false);
})();
