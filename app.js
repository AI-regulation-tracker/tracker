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
      navHome: "홈", navLaws: "규제 목록", navTimeline: "타임라인", navUpdates: "뉴스", navCompare: "비교",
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
      navHome: "Home", navLaws: "Laws", navTimeline: "Timeline", navUpdates: "News", navCompare: "Compare",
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
    var jurs = {};
    REGS.forEach(function (r) { jurs[L(r.jurisdiction).split(" (")[0]] = 1; });
    var inforce = REGS.filter(function (r) { return r.status === "inforce" || r.status === "phased"; }).length;
    var ups = upcomingDeadlines();
    var nx = ups[0];

    var h = '<section class="hero"><div class="wrap">' +
      '<span class="eyebrow"><span class="pulse"></span>' + esc(tt.eyebrow) + "</span>" +
      "<h1>" + esc(tt.heroA) + "<br><em>" + esc(tt.heroB) + "</em></h1>" +
      '<p class="lead">' + esc(tt.lead) + "</p>" +
      '<div class="cta"><a class="btn primary" href="#/laws">' + esc(tt.ctaLaws) + ' →</a><a class="btn ghost" href="#/timeline">' + esc(tt.ctaTimeline) + "</a></div>" +
      '<div class="stats">' +
      '<div class="stat"><b>' + REGS.length + "</b><span>" + esc(tt.stLaws) + "</span></div>" +
      '<div class="stat"><b>' + Object.keys(jurs).length + "</b><span>" + esc(tt.stJur) + "</span></div>" +
      '<div class="stat"><b>' + inforce + "</b><span>" + esc(tt.stInforce) + "</span></div>" +
      '<div class="stat"><b>' + ups.length + "</b><span>" + esc(tt.stUpcoming) + "</span></div>" +
      "</div></div></section>";

    h += '<div class="wrap"><section class="block" style="padding-bottom:0">' + topStory(latestMajor()) + "</section>";
    if (nx) {
      var nr = REG_BY_ID[nx.reg];
      h += '<section class="block"><div class="dl-wrap">' +
        '<div class="card dl-hero"><div class="k">' + esc(tt.nextDeadline) + '</div><div class="big">' + daysUntil(nx.date) + "<small>" + esc(tt.daysLeft) + "</small></div>" +
        "<h3>" + (nr ? nr.flag + " " : "") + esc(L(nx.label)) + "</h3><div>" + fmt(nx.date) + "</div>" +
        (nr ? '<p><a href="#/law/' + nr.id + '">' + esc(tt.viewLaw) + "</a></p>" : "") + "</div>" +
        '<div class="card dl-list"><div class="sec-head" style="padding:10px 14px 0;margin:0"><h2 style="font-size:18px">' + esc(tt.upcoming) + '</h2><a href="#/timeline">' + esc(tt.seeAll) + "</a></div>";
      ups.slice(0, 6).forEach(function (d) {
        var r = REG_BY_ID[d.reg];
        h += '<a class="dl-row" href="' + (r ? "#/law/" + r.id : "#/timeline") + '"><span class="dl-days">' + esc(tt.dLeft(daysUntil(d.date))) + "</span>" +
          '<span><div class="t">' + esc(L(d.label)) + '</div><div class="d">' + fmt(d.date) + "</div></span>" +
          '<span class="flag">' + (r ? r.flag : "") + "</span></a>";
      });
      h += "</div></div></section>";
    }

    h += '<section class="block"><div class="sec-head"><div><h2>' + esc(tt.byRegion) + "</h2><p>" + esc(tt.byRegionSub) + '</p></div></div><div class="regions">';
    REGION_ORDER.forEach(function (rg) {
      var list = REGS.filter(function (r) { return r.region === rg; });
      var flags = [];
      list.forEach(function (r) { if (flags.indexOf(r.flag) < 0) flags.push(r.flag); });
      h += '<a class="card region" href="#/laws?region=' + rg + '"><span class="bar" style="background:' + REGION_COLOR[rg] + '"></span>' +
        '<div class="lbl">' + esc(tt.regions[rg]) + '</div><div class="n" style="color:' + REGION_COLOR[rg] + '">' + list.length +
        '<span class="lbl" style="font-size:14px;font-weight:600"> ' + esc(lang === "en" ? (list.length === 1 ? "law" : "laws") : tt.regLbl.trim()) + "</span></div>" +
        '<div class="flags">' + flags.join(" ") + "</div></a>";
    });
    h += "</div></section>";

    h += '<section class="block"><div class="card" style="padding:22px 24px"><div class="sec-head" style="margin:0 0 8px"><div><h2 style="font-size:20px">' + esc(tt.vGrowth) + "</h2><p>" + esc(tt.vGrowthSub) + "</p></div></div>" + growthChart() + "</div></section>";
    h += '<section class="block"><div class="card" style="padding:22px 24px"><div class="sec-head" style="margin:0"><div><h2 style="font-size:20px">' + esc(tt.byStatus) + "</h2><p>" + esc(tt.byStatusSub) + '</p></div></div><div class="statusbar">';
    var leg = '<div class="legend">';
    STATUS_ORDER.forEach(function (s) {
      var n = REGS.filter(function (r) { return r.status === s; }).length;
      if (!n) return;
      h += '<span title="' + esc(tt.status[s]) + '" style="flex:' + n + ";background:" + STATUS_COLOR[s] + '"></span>';
      leg += '<span><i style="background:' + STATUS_COLOR[s] + '"></i>' + esc(tt.status[s]) + " <b>" + n + "</b></span>";
    });
    h += "</div>" + leg + "</div></div></section>";

    if (window.CMP) {
      h += '<section class="block"><div class="card" style="padding:22px 24px"><div class="sec-head" style="margin:0 0 6px"><div><h2 style="font-size:20px">' + esc(tt.cHomeTitle) + "</h2><p>" + esc(tt.cHomeSub) + '</p></div><a href="#/compare">' + esc(tt.cHomeCta) + "</a></div>" + cmpAgreeChart(true) + "</div></section>";
    }
    h += '<section class="block"><div class="sec-head"><div><h2>' + esc(tt.featured) + "</h2><p>" + esc(tt.featuredSub) + '</p></div><a href="#/laws">' + esc(tt.seeAll) + '</a></div><div class="grid">';
    ["eu-ai-act", "kr-ai-basic-act", "jp-ai-promotion-act", "cn-ai-labeling", "us-ca-sb53", "vn-ai-law"].forEach(function (id) {
      if (REG_BY_ID[id]) h += lawCard(REG_BY_ID[id]);
    });
    h += "</div></section>";

    h += '<section class="block"><div class="sec-head"><div><h2>' + esc(tt.latest) + "</h2><p>" + esc(tt.latestSub) + '</p></div><a href="#/updates">' + esc(tt.seeAll) + '</a></div><div class="feed">';
    ENTRIES.slice(0, 5).forEach(function (e) { h += updCard(e); });
    h += "</div></section></div>";
    return h;
  }

  function pageLaws(params) {
    var tt = t(), st = state.laws;
    if (params.region) { st.region = params.region; }
    var h = '<section class="page-head"><div class="wrap"><h1>' + esc(tt.lawsTitle) + "</h1><p>" + esc(tt.lawsSub) + "</p></div></section>" +
      '<div class="wrap">' + (function () {
        var nx = upcomingDeadlines()[0], nr = nx && REG_BY_ID[nx.reg], le = ENTRIES[0], lr = le && le.reg && REG_BY_ID[le.reg];
        return kp([
          { k: tt.kInforce, v: REGS.filter(function (r) { return r.status === "inforce" || r.status === "phased"; }).length + '<small> / ' + REGS.length + "</small>", sub: esc(tt.status.inforce + " · " + tt.status.phased), href: "#/laws", tone: "green" },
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
    if (r.nextDate && daysUntil(r.nextDate.date) >= 0) {
      h += '<div class="count-box"><b>' + esc(tt.dLeft(daysUntil(r.nextDate.date))) + "</b><span>" + esc(L(r.nextDate.label)) + "<br>" + fmt(r.nextDate.date) + "</span></div>";
    }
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
    (function () {
      var rs = R.map(function (q) { return { q: q, n: J.filter(function (j) { return cmpCell(j.id, q.id).lv >= 2; }).length }; }).sort(function (x, y) { return y.n - x.n; });
      var js = J.map(function (j) { return { j: j, n: R.filter(function (q) { return cmpCell(j.id, q.id).lv >= 2; }).length }; }).sort(function (x, y) { return y.n - x.n; });
      h += kp([
        { k: tt.kMost, v: '<span class="kp-txt">' + esc(L(rs[0].q)) + "</span>", sub: esc(tt.kOf(rs[0].n, J.length)), tone: "blue" },
        { k: tt.kRare, v: '<span class="kp-txt">' + esc(L(rs[rs.length - 1].q)) + "</span>", sub: esc(tt.kOf(rs[rs.length - 1].n, J.length)), tone: "red" },
        { k: tt.kWidest, v: js[0].j.flag + " " + esc(L(js[0].j)), sub: esc(tt.kReqs(js[0].n)), href: "#/law/" + js[0].j.regs[0], tone: "teal" }
      ]);
    })();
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
          { k: tt.kActive, v: top ? esc(tt.regions[top]) : "—", sub: top ? esc(tt.kActiveSub) + " · " + byR[top] + " " + esc(tt.vItems) : "", tone: "teal" },
          { k: tt.nLast, v: fmt(last), sub: esc(tt.updSub.split(".")[0]), tone: "amber" }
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
