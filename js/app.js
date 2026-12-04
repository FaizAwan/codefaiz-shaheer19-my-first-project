/* =========================================================
   ELITE XI - Interactions & Data
   Preloader, navbar, mobile menu, reveal on scroll,
   countdown, counters, tabs, standings, World Cup nations,
   legends, squad, contact form and back-to-top.
   Edit the data arrays below to update content.
   ========================================================= */

(function () {
  "use strict";

  /* ---------- Data (edit freely) ---------- */
  const upcomingMatches = [
    { comp: "Premier Division", date: "Sat 14 Mar, 17:30", home: "Elite XI FC", away: "Riverside City", venue: "Harbour Arena" },
    { comp: "Premier Division", date: "Sat 21 Mar, 15:00", home: "Ironbridge", away: "Elite XI FC", venue: "Iron Park" },
    { comp: "Cup Quarter-Final", date: "Wed 25 Mar, 19:45", home: "Elite XI FC", away: "Westgate United", venue: "Harbour Arena" }
  ];

  const recentResults = [
    { comp: "Premier Division", date: "Sat 07 Mar", home: "Elite XI FC", away: "Lakeside", hs: 3, as: 2, result: "win" },
    { comp: "Premier Division", date: "Wed 04 Mar", home: "Seaview Town", away: "Elite XI FC", hs: 1, as: 1, result: "draw" },
    { comp: "Cup Last 16", date: "Sat 28 Feb", home: "Elite XI FC", away: "Hillcrest", hs: 0, as: 2, result: "loss" }
  ];

  const standings = [
    { club: "Elite XI FC", p: 28, w: 18, d: 5, l: 5, gf: 52, ga: 26 },
    { club: "Riverside City", p: 28, w: 17, d: 6, l: 5, gf: 49, ga: 27 },
    { club: "Ironbridge", p: 28, w: 15, d: 8, l: 5, gf: 44, ga: 28 },
    { club: "Lakeside", p: 28, w: 13, d: 7, l: 8, gf: 41, ga: 34 },
    { club: "Seaview Town", p: 28, w: 11, d: 9, l: 8, gf: 37, ga: 33 },
    { club: "Hillcrest", p: 28, w: 10, d: 6, l: 12, gf: 33, ga: 40 },
    { club: "Westgate United", p: 28, w: 7, d: 8, l: 13, gf: 29, ga: 43 },
    { club: "Old Mill FC", p: 28, w: 4, d: 6, l: 18, gf: 21, ga: 55 }
  ];

  /* World Cup nations - confederation used for filtering.
     Squads listed are illustrative highlights; verify before publishing. */
  const nations = [
    {
      name: "Argentina", flag: "AR", conf: "CONMEBOL", coach: "Lionel Scaloni",
      players: [
        { name: "Lionel Messi", pos: "Forward", club: "Inter Miami", goals: 13, apps: 19 },
        { name: "Julián Álvarez", pos: "Forward", club: "Atlético Madrid", goals: 8, apps: 16 },
        { name: "Enzo Fernández", pos: "Midfielder", club: "Chelsea", goals: 3, apps: 18 },
        { name: "Emiliano Martínez", pos: "Goalkeeper", club: "Aston Villa", goals: 0, apps: 22 }
      ]
    },
    {
      name: "France", flag: "FR", conf: "UEFA", coach: "Didier Deschamps",
      players: [
        { name: "Kylian Mbappé", pos: "Forward", club: "Real Madrid", goals: 12, apps: 20 },
        { name: "Antoine Griezmann", pos: "Forward", club: "Atlético Madrid", goals: 7, apps: 21 },
        { name: "Aurélien Tchouaméni", pos: "Midfielder", club: "Real Madrid", goals: 1, apps: 15 },
        { name: "Mike Maignan", pos: "Goalkeeper", club: "AC Milan", goals: 0, apps: 17 }
      ]
    },
    {
      name: "Brazil", flag: "BR", conf: "CONMEBOL", coach: "Dorival Júnior",
      players: [
        { name: "Vinícius Júnior", pos: "Winger", club: "Real Madrid", goals: 9, apps: 18 },
        { name: "Raphinha", pos: "Winger", club: "Barcelona", goals: 6, apps: 16 },
        { name: "Marquinhos", pos: "Defender", club: "PSG", goals: 2, apps: 24 },
        { name: "Alisson", pos: "Goalkeeper", club: "Liverpool", goals: 0, apps: 33 }
      ]
    },
    {
      name: "Portugal", flag: "PT", conf: "UEFA", coach: "Roberto Martínez",
      players: [
        { name: "Cristiano Ronaldo", pos: "Forward", club: "Al Nassr", goals: 14, apps: 22 },
        { name: "Bruno Fernandes", pos: "Midfielder", club: "Manchester United", goals: 5, apps: 20 },
        { name: "Bernardo Silva", pos: "Midfielder", club: "Manchester City", goals: 4, apps: 19 },
        { name: "Rúben Dias", pos: "Defender", club: "Manchester City", goals: 1, apps: 18 }
      ]
    },
    {
      name: "England", flag: "EN", conf: "UEFA", coach: "Thomas Tuchel",
      players: [
        { name: "Harry Kane", pos: "Forward", club: "Bayern Munich", goals: 24, apps: 22 },
        { name: "Jude Bellingham", pos: "Midfielder", club: "Real Madrid", goals: 8, apps: 16 },
        { name: "Bukayo Saka", pos: "Winger", club: "Arsenal", goals: 6, apps: 20 },
        { name: "Jordan Pickford", pos: "Goalkeeper", club: "Everton", goals: 0, apps: 25 }
      ]
    },
    {
      name: "Spain", flag: "ES", conf: "UEFA", coach: "Luis de la Fuente",
      players: [
        { name: "Lamine Yamal", pos: "Winger", club: "Barcelona", goals: 5, apps: 15 },
        { name: "Rodri", pos: "Midfielder", club: "Manchester City", goals: 3, apps: 21 },
        { name: "Pedri", pos: "Midfielder", club: "Barcelona", goals: 2, apps: 18 },
        { name: "Unai Simón", pos: "Goalkeeper", club: "Athletic Club", goals: 0, apps: 24 }
      ]
    },
    {
      name: "Germany", flag: "DE", conf: "UEFA", coach: "Julian Nagelsmann",
      players: [
        { name: "Jamal Musiala", pos: "Midfielder", club: "Bayern Munich", goals: 7, apps: 17 },
        { name: "Florian Wirtz", pos: "Midfielder", club: "Bayer Leverkusen", goals: 5, apps: 16 },
        { name: "Joshua Kimmich", pos: "Midfielder", club: "Bayern Munich", goals: 4, apps: 26 },
        { name: "Manuel Neuer", pos: "Goalkeeper", club: "Bayern Munich", goals: 0, apps: 42 }
      ]
    },
    {
      name: "Norway", flag: "NO", conf: "UEFA", coach: "Ståle Solbakken",
      players: [
        { name: "Erling Haaland", pos: "Forward", club: "Manchester City", goals: 22, apps: 19 },
        { name: "Martin Ødegaard", pos: "Midfielder", club: "Arsenal", goals: 6, apps: 21 },
        { name: "Alexander Sørloth", pos: "Forward", club: "Atlético Madrid", goals: 5, apps: 15 },
        { name: "Ørjan Nyland", pos: "Goalkeeper", club: "Sevilla", goals: 0, apps: 16 }
      ]
    },
    {
      name: "Poland", flag: "PL", conf: "UEFA", coach: "Jan Urban",
      players: [
        { name: "Robert Lewandowski", pos: "Forward", club: "Barcelona", goals: 19, apps: 23 },
        { name: "Piotr Zieliński", pos: "Midfielder", club: "Inter Milan", goals: 4, apps: 20 },
        { name: "Nicola Zalewski", pos: "Defender", club: "Roma", goals: 2, apps: 14 },
        { name: "Wojciech Szczęsny", pos: "Goalkeeper", club: "Barcelona", goals: 0, apps: 25 }
      ]
    },
    {
      name: "Belgium", flag: "BE", conf: "UEFA", coach: "Rudi Garcia",
      players: [
        { name: "Kevin De Bruyne", pos: "Midfielder", club: "Napoli", goals: 9, apps: 22 },
        { name: "Romelu Lukaku", pos: "Forward", club: "Napoli", goals: 15, apps: 24 },
        { name: "Jérémy Doku", pos: "Winger", club: "Manchester City", goals: 3, apps: 13 },
        { name: "Thibaut Courtois", pos: "Goalkeeper", club: "Real Madrid", goals: 0, apps: 30 }
      ]
    },
    {
      name: "Netherlands", flag: "NL", conf: "UEFA", coach: "Ronald Koeman",
      players: [
        { name: "Virgil van Dijk", pos: "Defender", club: "Liverpool", goals: 3, apps: 24 },
        { name: "Cody Gakpo", pos: "Forward", club: "Liverpool", goals: 6, apps: 19 },
        { name: "Frenkie de Jong", pos: "Midfielder", club: "Barcelona", goals: 1, apps: 18 },
        { name: "Bart Verbruggen", pos: "Goalkeeper", club: "Brighton", goals: 0, apps: 10 }
      ]
    },
    {
      name: "Morocco", flag: "MA", conf: "CAF", coach: "Walid Regragui",
      players: [
        { name: "Achraf Hakimi", pos: "Defender", club: "PSG", goals: 5, apps: 25 },
        { name: "Hakim Ziyech", pos: "Winger", club: "Galatasaray", goals: 4, apps: 27 },
        { name: "Youssef En-Nesyri", pos: "Forward", club: "Fenerbahçe", goals: 7, apps: 26 },
        { name: "Yassine Bounou", pos: "Goalkeeper", club: "Al Hilal", goals: 0, apps: 30 }
      ]
    },
    {
      name: "Senegal", flag: "SN", conf: "CAF", coach: "Pape Thiaw",
      players: [
        { name: "Sadio Mané", pos: "Forward", club: "Al Nassr", goals: 14, apps: 22 },
        { name: "Kalidou Koulibaly", pos: "Defender", club: "Al Hilal", goals: 2, apps: 26 },
        { name: "Nicolas Jackson", pos: "Forward", club: "Chelsea", goals: 6, apps: 15 },
        { name: "Édouard Mendy", pos: "Goalkeeper", club: "Al Ahli", goals: 0, apps: 25 }
      ]
    },
    {
      name: "Nigeria", flag: "NG", conf: "CAF", coach: "Éric Chelle",
      players: [
        { name: "Victor Osimhen", pos: "Forward", club: "Galatasaray", goals: 21, apps: 22 },
        { name: "Ademola Lookman", pos: "Winger", club: "Atalanta", goals: 8, apps: 17 },
        { name: "Wilfred Ndidi", pos: "Midfielder", club: "Leicester City", goals: 1, apps: 28 },
        { name: "Stanley Nwabali", pos: "Goalkeeper", club: "Chippa United", goals: 0, apps: 12 }
      ]
    },
    {
      name: "USA", flag: "US", conf: "CONCACAF", coach: "Mauricio Pochettino",
      players: [
        { name: "Christian Pulisic", pos: "Winger", club: "AC Milan", goals: 10, apps: 26 },
        { name: "Weston McKennie", pos: "Midfielder", club: "Juventus", goals: 3, apps: 24 },
        { name: "Folarin Balogun", pos: "Forward", club: "Monaco", goals: 6, apps: 18 },
        { name: "Matt Turner", pos: "Goalkeeper", club: "Nottingham Forest", goals: 0, apps: 20 }
      ]
    },
    {
      name: "Mexico", flag: "MX", conf: "CONCACAF", coach: "Javier Aguirre",
      players: [
        { name: "Santiago Giménez", pos: "Forward", club: "AC Milan", goals: 9, apps: 16 },
        { name: "Hirving Lozano", pos: "Winger", club: "San Diego FC", goals: 7, apps: 33 },
        { name: "Edson Álvarez", pos: "Midfielder", club: "West Ham", goals: 1, apps: 25 },
        { name: "Guillermo Ochoa", pos: "Goalkeeper", club: "AEL Limassol", goals: 0, apps: 140 }
      ]
    },
    {
      name: "Japan", flag: "JP", conf: "AFC", coach: "Hajime Moriyasu",
      players: [
        { name: "Takefusa Kubo", pos: "Winger", club: "Real Sociedad", goals: 6, apps: 20 },
        { name: "Kaoru Mitoma", pos: "Winger", club: "Brighton", goals: 5, apps: 22 },
        { name: "Wataru Endō", pos: "Midfielder", club: "Liverpool", goals: 2, apps: 27 },
        { name: "Zion Suzuki", pos: "Goalkeeper", club: "Parma", goals: 0, apps: 10 }
      ]
    },
    {
      name: "South Korea", flag: "KR", conf: "AFC", coach: "Hong Myung-bo",
      players: [
        { name: "Son Heung-min", pos: "Forward", club: "Tottenham", goals: 17, apps: 24 },
        { name: "Hwang Hee-chan", pos: "Forward", club: "Wolves", goals: 8, apps: 18 },
        { name: "Kim Min-jae", pos: "Defender", club: "Bayern Munich", goals: 2, apps: 26 },
        { name: "Jo Hyeon-woo", pos: "Goalkeeper", club: "Ulsan HD", goals: 0, apps: 33 }
      ]
    },
    {
      name: "Australia", flag: "AU", conf: "AFC", coach: "Tony Popovic",
      players: [
        { name: "Mathew Ryan", pos: "Goalkeeper", club: "Real Sociedad", goals: 0, apps: 60 },
        { name: "Harry Souttar", pos: "Defender", club: "Leicester City", goals: 2, apps: 26 },
        { name: "Mathew Leckie", pos: "Winger", club: "Melbourne City", goals: 7, apps: 50 },
        { name: "Jackson Irvine", pos: "Midfielder", club: "St. Pauli", goals: 5, apps: 45 }
      ]
    }
  ];

  /* Legends & global stars */
  const legends = [
    { name: "Lionel Messi", nation: "Argentina", pos: "Forward", club: "Inter Miami", highlight: "8× Ballon d'Or · 2022 World Cup winner", initials: "LM" },
    { name: "Cristiano Ronaldo", nation: "Portugal", pos: "Forward", club: "Al Nassr", highlight: "5× Ballon d'Or · All-time top international scorer", initials: "CR" },
    { name: "Robert Lewandowski", nation: "Poland", pos: "Forward", club: "Barcelona", highlight: "Multiple Golden Boot · Bundesliga legend", initials: "RL" },
    { name: "Kylian Mbappé", nation: "France", pos: "Forward", club: "Real Madrid", highlight: "2018 World Cup winner · World Cup Golden Boot 2022", initials: "KM" },
    { name: "Erling Haaland", nation: "Norway", pos: "Forward", club: "Manchester City", highlight: "Record-breaking Premier League scorer", initials: "EH" },
    { name: "Kevin De Bruyne", nation: "Belgium", pos: "Midfielder", club: "Napoli", highlight: "Elite playmaker · Premier League champion", initials: "KB" },
    { name: "Mohamed Salah", nation: "Egypt", pos: "Winger", club: "Liverpool", highlight: "Premier League Golden Boot · Africa's finest", initials: "MS" },
    { name: "Harry Kane", nation: "England", pos: "Forward", club: "Bayern Munich", highlight: "Record England scorer · Bundesliga goal machine", initials: "HK" }
  ];

  const squad = [
    { no: 1, name: "Adrian Vale", pos: "Goalkeeper", apps: 26, goals: 0 },
    { no: 4, name: "Marcus Holt", pos: "Defender", apps: 27, goals: 2 },
    { no: 5, name: "Daniel Reyes", pos: "Defender", apps: 25, goals: 1 },
    { no: 8, name: "Leon Carter", pos: "Midfielder", apps: 28, goals: 6 },
    { no: 10, name: "Julian Shaw", pos: "Forward", apps: 27, goals: 17 },
    { no: 11, name: "Kai Anderson", pos: "Winger", apps: 24, goals: 9 }
  ];

  /* ---------- Helpers ---------- */
  const $ = (sel, scope = document) => scope.querySelector(sel);
  const $$ = (sel, scope = document) => Array.from(scope.querySelectorAll(sel));
  const escapeHtml = (str) =>
    String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Preloader ---------- */
  function initPreloader() {
    const pre = $("#preloader");
    if (!pre) return;
    window.addEventListener("load", () => {
      setTimeout(() => pre.classList.add("hide"), 600);
    });
    setTimeout(() => pre.classList.add("hide"), 3000);
  }

  /* ---------- Navbar scroll state + active link ---------- */
  function initNavbar() {
    const nav = $("#navbar");
    const links = $$(".nav-links a");
    const sections = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);

    const onScroll = () => {
      nav.classList.toggle("scrolled", window.scrollY > 40);
      let current = "";
      sections.forEach((sec) => {
        if (sec.getBoundingClientRect().top <= 160) current = "#" + sec.id;
      });
      links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === current));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Mobile menu ---------- */
  function initMobileMenu() {
    const toggle = $("#menuToggle");
    const menu = $("#navLinks");
    if (!toggle || !menu) return;

    const setOpen = (open) => {
      toggle.classList.toggle("open", open);
      menu.classList.toggle("open", open);
      document.body.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };

    toggle.addEventListener("click", () => setOpen(!menu.classList.contains("open")));
    $$(".nav-links a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    window.addEventListener("resize", () => {
      if (window.innerWidth > 960) setOpen(false);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    const items = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((el) => observer.observe(el));
  }

  /* ---------- Animated counters ---------- */
  function animateCount(el) {
    const target = parseInt(el.dataset.count, 10) || 0;
    const duration = 1800;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      el.textContent = Math.round(target * eased).toLocaleString("en-GB");
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  function initCounters() {
    const counters = $$(".stat-number");
    if (!counters.length || !("IntersectionObserver" in window)) {
      counters.forEach((c) => (c.textContent = Number(c.dataset.count).toLocaleString("en-GB")));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((c) => observer.observe(c));
  }

  /* ---------- Match countdown ---------- */
  function initCountdown() {
    const wrap = $("#countdown");
    if (!wrap) return;

    const now = new Date();
    const target = new Date(now);
    const daysUntilSat = (6 - now.getDay() + 7) % 7 || 7;
    target.setDate(now.getDate() + daysUntilSat);
    target.setHours(17, 30, 0, 0);

    const pad = (n) => String(n).padStart(2, "0");

    const update = () => {
      let diff = Math.max(0, target - new Date());
      const days = Math.floor(diff / 86400000);
      diff %= 86400000;
      const hours = Math.floor(diff / 3600000);
      diff %= 3600000;
      const minutes = Math.floor(diff / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);
      const values = { days, hours, minutes, seconds };
      Object.keys(values).forEach((unit) => {
        const el = wrap.querySelector(`[data-unit="${unit}"]`);
        if (el) el.textContent = pad(values[unit]);
      });
    };

    update();
    setInterval(update, 1000);
  }

  /* ---------- Matches (tabs) ---------- */
  function matchCard(m, isResult) {
    const badgeText = m.result === "win" ? "WIN" : m.result === "draw" ? "DRAW" : "LOSS";
    const status = isResult
      ? `<span class="badge ${m.result}">${badgeText}</span><span>${escapeHtml(m.venue || "Full time")}</span>`
      : `<span>${escapeHtml(m.date)}</span><span>${escapeHtml(m.venue)}</span>`;
    const scoreHome = `<span class="score">${isResult ? m.hs : "-"}</span>`;
    const scoreAway = `<span class="score">${isResult ? m.as : "-"}</span>`;

    return `
      <article class="match-card glass">
        <div class="match-comp"><span>${escapeHtml(m.comp)}</span><span>${escapeHtml(m.date)}</span></div>
        <div class="match-row"><span>${escapeHtml(m.home)}</span>${scoreHome}</div>
        <div class="match-row"><span>${escapeHtml(m.away)}</span>${scoreAway}</div>
        <div class="match-status">${status}</div>
      </article>`;
  }

  function renderMatches(type) {
    const grid = $("#matchGrid");
    if (!grid) return;
    const list = type === "results" ? recentResults : upcomingMatches;
    grid.innerHTML = list.map((m) => matchCard(m, type === "results")).join("");
  }

  function initTabs() {
    const tabs = $$(".tab");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        renderMatches(tab.dataset.tab);
      });
    });
    renderMatches("upcoming");
  }

  /* ---------- Standings ---------- */
  function renderStandings() {
    const body = $("#standingsBody");
    if (!body) return;

    const sorted = [...standings].sort((a, b) => {
      const ptsA = a.w * 3 + a.d;
      const ptsB = b.w * 3 + b.d;
      if (ptsB !== ptsA) return ptsB - ptsA;
      return b.gf - b.ga - (a.gf - a.ga);
    });

    body.innerHTML = sorted
      .map((t, i) => {
        const pts = t.w * 3 + t.d;
        const gd = t.gf - t.ga;
        const gdText = gd > 0 ? `+${gd}` : gd;
        const initials = t.club.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
        const highlight = t.club === "Elite XI FC" ? "highlight" : "";
        return `
          <tr class="${highlight}">
            <td>${i + 1}</td>
            <td class="club"><span class="mini-crest">${escapeHtml(initials)}</span>${escapeHtml(t.club)}</td>
            <td>${t.p}</td>
            <td>${t.w}</td>
            <td>${t.d}</td>
            <td>${t.l}</td>
            <td>${gdText}</td>
            <td class="pts">${pts}</td>
          </tr>`;
      })
      .join("");
  }

  /* ---------- World Cup nations ---------- */
  let activeConf = "All";
  let activeNation = null;

  function renderConfFilter() {
    const wrap = $("#teamFilter");
    if (!wrap) return;
    const confs = ["All", ...new Set(nations.map((n) => n.conf))];
    wrap.innerHTML = confs
      .map(
        (c) => `<button class="tab ${c === activeConf ? "active" : ""}" data-conf="${c}" role="tab">${c}</button>`
      )
      .join("");

    $$(".tab", wrap).forEach((btn) => {
      btn.addEventListener("click", () => {
        activeConf = btn.dataset.conf;
        activeNation = null;
        renderConfFilter();
        renderNations();
        renderNationDetail();
      });
    });
  }

  function renderNations() {
    const grid = $("#nationGrid");
    if (!grid) return;
    const list = activeConf === "All" ? nations : nations.filter((n) => n.conf === activeConf);

    grid.innerHTML = list
      .map(
        (n) => `
        <button class="nation-card glass ${activeNation === n.name ? "selected" : ""}" data-nation="${escapeHtml(n.name)}">
          <span class="flag">${escapeHtml(n.flag)}</span>
          <span class="nation-name">${escapeHtml(n.name)}</span>
          <span class="nation-conf">${escapeHtml(n.conf)}</span>
        </button>`
      )
      .join("");

    $$(".nation-card", grid).forEach((card) => {
      card.addEventListener("click", () => {
        activeNation = card.dataset.nation;
        renderNations();
        renderNationDetail();
        const detail = $("#nationDetail");
        if (detail && window.innerWidth < 960) {
          detail.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    });
  }

  function renderNationDetail() {
    const box = $("#nationDetail");
    if (!box) return;
    const nation = nations.find((n) => n.name === activeNation);

    if (!nation) {
      box.innerHTML = `<p class="muted detail-empty">Choose a nation above to view its squad highlights.</p>`;
      return;
    }

    box.innerHTML = `
      <div class="detail-head">
        <div>
          <span class="eyebrow">${escapeHtml(nation.conf)}</span>
          <h3>${escapeHtml(nation.name)}</h3>
          <p class="muted">Head coach: <strong>${escapeHtml(nation.coach)}</strong></p>
        </div>
        <span class="detail-flag">${escapeHtml(nation.flag)}</span>
      </div>
      <div class="player-table-wrap">
        <table class="players-table">
          <thead>
            <tr><th class="left">Player</th><th>Position</th><th class="left">Club</th><th>Apps</th><th>Goals</th></tr>
          </thead>
          <tbody>
            ${nation.players
              .map(
                (p) => `
              <tr>
                <td class="left name">${escapeHtml(p.name)}</td>
                <td>${escapeHtml(p.pos)}</td>
                <td class="left">${escapeHtml(p.club)}</td>
                <td>${p.apps}</td>
                <td>${p.goals}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>`;
  }

  function initWorldCup() {
    if (!$("#nationGrid")) return;
    renderConfFilter();
    renderNations();
    renderNationDetail();
  }

  /* ---------- Legends ---------- */
  function renderLegends() {
    const grid = $("#legendGrid");
    if (!grid) return;

    grid.innerHTML = legends
      .map(
        (l, i) => `
        <article class="legend-card glass reveal" style="--delay:${(i % 4) * 0.1}s">
          <div class="legend-avatar">${escapeHtml(l.initials)}</div>
          <div class="legend-pos">${escapeHtml(l.pos)} &middot; ${escapeHtml(l.nation)}</div>
          <h3 class="legend-name">${escapeHtml(l.name)}</h3>
          <p class="legend-club">${escapeHtml(l.club)}</p>
          <p class="legend-highlight">${escapeHtml(l.highlight)}</p>
        </article>`
      )
      .join("");
  }

  /* ---------- Squad ---------- */
  function renderSquad() {
    const grid = $("#squadGrid");
    if (!grid) return;
    grid.innerHTML = squad
      .map(
        (p) => `
        <article class="player glass reveal">
          <span class="player-number">${p.no}</span>
          <div class="player-pos">${escapeHtml(p.pos)}</div>
          <h3 class="player-name">${escapeHtml(p.name)}</h3>
          <div class="player-stats">
            <div><strong>${p.apps}</strong><small>Apps</small></div>
            <div><strong>${p.goals}</strong><small>Goals</small></div>
          </div>
        </article>`
      )
      .join("");
  }

  /* ---------- Contact form ---------- */
  function initContactForm() {
    const form = $("#contactForm");
    if (!form) return;
    const status = $("#formStatus");
    const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;
      $$(".field", form).forEach((f) => f.classList.remove("error"));

      const name = $("#name", form);
      const email = $("#email", form);
      const message = $("#message", form);

      if (!name.value.trim()) {
        name.closest(".field").classList.add("error");
        valid = false;
      }
      if (!validEmail(email.value.trim())) {
        email.closest(".field").classList.add("error");
        valid = false;
      }
      if (message.value.trim().length < 10) {
        message.closest(".field").classList.add("error");
        valid = false;
      }

      if (!valid) {
        status.textContent = "Please complete all fields correctly.";
        status.className = "form-status error";
        return;
      }

      status.textContent = "Thank you! Our team will be in touch within two working days.";
      status.className = "form-status success";
      form.reset();
    });
  }

  /* ---------- Back to top ---------- */
  function initBackToTop() {
    const btn = $("#backToTop");
    if (!btn) return;
    window.addEventListener("scroll", () => btn.classList.toggle("show", window.scrollY > 600), { passive: true });
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  function setYear() {
    const y = $("#year");
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initPreloader();
    initNavbar();
    initMobileMenu();
    renderSquad();
    renderLegends();
    renderStandings();
    initTabs();
    initWorldCup();
    initCountdown();
    initCounters();
    initContactForm();
    initBackToTop();
    setYear();
    initReveal();
  });
})();