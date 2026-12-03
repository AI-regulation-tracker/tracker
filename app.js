(function () {
  var T = {
    ko: {
      brand: "AI 규제 트래커",
      heroTitle: "한국·EU AI 규제, 한눈에",
      heroSub: "AI 법·가이드라인·집행 소식을 매주 한국어와 영어로 정리합니다.",
      lastUpdated: "최종 업데이트",
      deadlines: "다가오는 주요 일정",
      search: "검색 (예: 과태료, GPAI, 투명성)",
      all: "전체",
      jur: { KR: "한국", EU: "EU", GLOBAL: "글로벌" },
      cat: { law: "법령", guidance: "가이드라인", enforcement: "집행", education: "교육·리터러시" },
      count: function (n) { return n + "건"; },
      empty: "조건에 맞는 항목이 없습니다.",
      source: "출처",
      dLeft: function (d) { return d > 0 ? "D-" + d : d === 0 ? "D-day" : "지남"; },
      footer: "요약은 원문을 바탕으로 직접 작성했으며 법률 자문이 아닙니다. 정확한 내용은 출처를 확인하세요."
    },
    en: {
      brand: "AI Regulation Tracker",
      heroTitle: "Korea & EU AI regulation at a glance",
      heroSub: "Weekly updates on AI laws, guidance and enforcement, in Korean and English.",
      lastUpdated: "Last updated",
      deadlines: "Upcoming key dates",
      search: "Search (e.g. fines, GPAI, transparency)",
      all: "All",
      jur: { KR: "Korea", EU: "EU", GLOBAL: "Global" },
      cat: { law: "Law", guidance: "Guidance", enforcement: "Enforcement", education: "Education & literacy" },
      count: function (n) { return n + (n === 1 ? " item" : " items"); },
      empty: "No items match these filters.",
      source: "Source",
      dLeft: function (d) { return d > 0 ? d + " days" : d === 0 ? "Today" : "Passed"; },
      footer: "Summaries are written from the original sources and are not legal advice. Check the source for exact wording."
    }
  };

  var entries = (window.TRACKER_ENTRIES || []).slice().sort(function (a, b) {
    return b.date.localeCompare(a.date) || b.importance - a.importance;
  });
  var meta = window.TRACKER_META || {};
  var state = { lang: "ko", jur: "all", cat: "all", q: "" };

  try {
    var saved = localStorage.getItem("tracker-lang");
    if (saved === "ko" || saved === "en") state.lang = saved;
    else if ((navigator.language || "").indexOf("ko") !== 0) state.lang = "en";
  } catch (e) {}

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function chips(el, key, values, labels) {
    var t = T[state.lang];
    var html = '<button class="chip' + (state[key] === "all" ? " on" : "") + '" data-v="all">' + t.all + "</button>";
    values.forEach(function (v) {
      html += '<button class="chip' + (state[key] === v ? " on" : "") + '" data-v="' + v + '">' + esc(labels[v] || v) + "</button>";
    });
    el.innerHTML = html;
    el.onclick = function (ev) {
      var b = ev.target.closest(".chip");
      if (!b) return;
      state[key] = b.getAttribute("data-v");
      render();
    };
  }

  function renderDeadlines() {
    var t = T[state.lang];
    var list = (meta.deadlines || []).slice().sort(function (a, b) { return a.date.localeCompare(b.date); });
    $("deadlines-section").style.display = list.length ? "" : "none";
    var today = new Date(); today.setHours(0, 0, 0, 0);
    $("deadlines").innerHTML = list.map(function (d) {
      var diff = Math.round((new Date(d.date + "T00:00:00") - today) / 86400000);
      return '<li><span class="days">' + t.dLeft(diff) + "</span><span>" + esc(d.date) + " · " +
        esc(d.label[state.lang]) + "</span></li>";
    }).join("");
  }

  function render() {
    var t = T[state.lang];
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = t[el.getAttribute("data-i18n")];
      if (typeof v === "string") el.textContent = v;
    });
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang") === state.lang);
    });
    $("search").placeholder = t.search;
    $("last-updated").textContent = meta.lastUpdated || "";

    chips($("jur-chips"), "jur", ["KR", "EU", "GLOBAL"], t.jur);
    chips($("cat-chips"), "cat", ["law", "guidance", "enforcement", "education"], t.cat);
    renderDeadlines();

    var q = state.q.trim().toLowerCase();
    var shown = entries.filter(function (e) {
      if (state.jur !== "all" && e.jurisdiction !== state.jur) return false;
      if (state.cat !== "all" && e.category !== state.cat) return false;
      if (!q) return true;
      var hay = [e.title.ko, e.title.en, e.summary.ko, e.summary.en, e.source.name].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    $("count").textContent = t.count(shown.length);
    $("list").innerHTML = shown.length ? shown.map(function (e) {
      return '<article class="card">' +
        '<div class="meta"><span class="tag ' + e.jurisdiction + '">' + esc(t.jur[e.jurisdiction] || e.jurisdiction) + "</span>" +
        '<span class="tag cat">' + esc(t.cat[e.category] || e.category) + "</span>" +
        "<span>" + esc(e.date) + "</span>" +
        '<span class="imp" title="importance">' + "●".repeat(e.importance || 1) + "</span></div>" +
        "<h3>" + esc(e.title[state.lang]) + "</h3>" +
        "<p>" + esc(e.summary[state.lang]) + "</p>" +
        '<a href="' + esc(e.source.url) + '" target="_blank" rel="noopener">' + t.source + ": " + esc(e.source.name) + " ↗</a>" +
        "</article>";
    }).join("") : '<p class="empty">' + t.empty + "</p>";
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      state.lang = b.getAttribute("data-lang");
      try { localStorage.setItem("tracker-lang", state.lang); } catch (e) {}
      render();
    });
  });
  $("search").addEventListener("input", function (ev) { state.q = ev.target.value; render(); });

  render();
})();
