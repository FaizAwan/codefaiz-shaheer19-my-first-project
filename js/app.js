/* =========================================================
   Northshore FC - Interactions
   Preloader, navbar, mobile menu, reveal on scroll,
   countdown, animated counters, tabs, standings, squad,
   contact form validation and back-to-top.
   ========================================================= */

(function () {
  "use strict";

  /* ---------- Data (edit freely) ---------- */
  const upcomingMatches = [
    { comp: "Premier Division", date: "Sat 14 Mar, 17:30", home: "Northshore", away: "Riverside City", venue: "Harbour Arena" },
    { comp: "Premier Division", date: "Sat 21 Mar, 15:00", home: "Ironbridge", away: "Northshore", venue: "Iron Park" },
    { comp: "Cup Quarter-Final", date: "Wed 25 Mar, 19:45", home: "Northshore", away: "Westgate United", venue: "Harbour Arena" }
  ];

  const recentResults = [
    { comp: "Premier Division", date: "Sat 07 Mar", home: "Northshore", away: "Lakeside", hs: 3, as: 2, result: "win" },
    { comp: "Premier Division", date: "Wed 04 Mar", home: "Seaview Town", away: "Northshore", hs: 1, as: 1, result: "draw" },
    { comp: "Cup Last 16", date: "Sat 28 Feb", home: "Northshore", away: "Hillcrest", hs: 0, as: 2, result: "loss" }
  ];

  const standings = [
    { club: "Northshore", p: 28, w: 18, d: 5, l: 5, gf: 52, ga: 26 },
    { club: "Riverside City", p: 28, w: 17, d: 6, l: 5, gf: 49, ga: 27 },
    { club: "Ironbridge", p: 28, w: 15, d: 8, l: 5, gf: 44, ga: 28 },
    { club: "Lakeside", p: 28, w: 13, d: 7, l: 8, gf: 41, ga: 34 },
    { club: "Seaview Town", p: 28, w: 11, d: 9, l: 8, gf: 37, ga: 33 },
    { club: "Hillcrest", p: 28, w: 10, d: 6, l: 12, gf: 33, ga: 40 },
    { club: "Westgate United", p: 28, w: 7, d: 8, l: 13, gf: 29, ga: 43 },
    { club: "Old Mill FC", p: 28, w: 4, d: 6, l: 18, gf: 21, ga: 55 }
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

  /* ---------- Preloader ---------- */
  function initPreloader() {
    const pre = $("#preloader");
    if (!pre) return;
    window.addEventListener("load", () => {
      setTimeout(() => pre.classList.add("hide"), 600);
    });
    // Safety net in case load is slow
    setTimeout(() => pre.classList.add("hide"), 3000);
  }

  /* ---------- Navbar scroll state + active link ---------- */
  function initNavbar() {
    const nav = $("#navbar");
    const links = $$(".nav-links a");
    const sections = links
      .map((a) => $(a.getAttribute("href")))
      .filter(Boolean);

    const onScroll = () => {
      nav.classList.toggle("scrolled", window.scrollY > 40);

      let current = "";
      sections.forEach((sec) => {
        const top = sec.getBoundingClientRect().top;
        if (top <= 160) current = "#" + sec.id;
      });
      links.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === current);
      });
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

    toggle.addEventListener("click", () => {
      setOpen(!menu.classList.contains("open"));
    });

    $$(".nav-links a").forEach((a) =>
      a.addEventListener("click", () => setOpen(false))
    );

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

    const format = (n) => n.toLocaleString("en-GB");

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      el.textContent = format(Math.round(target * eased));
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

    // Target: next Saturday at 17:30 local time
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
    const status = isResult
      ? `<span class="badge ${m.result}">${m.result === "win" ? "WIN" : m.result === "draw" ? "DRAW" : "LOSS"}</span>
         <span>${m.venue || "Full time"}</span>`
      : `<span>${m.date}</span><span>${m.venue}</span>`;

    const scoreHome = isResult ? `<span class="score">${m.hs}</span>` : `<span class="score">-</span>`;
    const scoreAway = isResult ? `<span class="score">${m.as}</span>` : `<span class="score">-</span>`;

    return `
      <article class="match-card glass">
        <div class="match-comp"><span>${m.comp}</span><span>${m.date}</span></div>
        <div class="match-row"><span>${m.home}</span>${scoreHome}</div>
        <div class="match-row"><span>${m.away}</span>${scoreAway}</div>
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
      return (b.gf - b.ga) - (a.gf - a.ga);
    });

    body.innerHTML = sorted
      .map((t, i) => {
        const pts = t.w * 3 + t.d;
        const gd = t.gf - t.ga;
        const gdText = gd > 0 ? `+${gd}` : gd;
        const initials = t.club
          .split(" ")
          .map((w) => w[0])
          .join("")
          .slice(0, 2)
          .toUpperCase();
        const highlight = t.club === "Northshore" ? "highlight" : "";
        return `
          <tr class="${highlight}">
            <td>${i + 1}</td>
            <td class="club"><span class="mini-crest">${initials}</span>${t.club}</td>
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

  /* ---------- Squad ---------- */
  function renderSquad() {
    const grid = $("#squadGrid");
    if (!grid) return;

    grid.innerHTML = squad
      .map(
        (p) => `
        <article class="player glass reveal">
          <span class="player-number">${p.no}</span>
          <div class="player-pos">${p.pos}</div>
          <h3 class="player-name">${p.name}</h3>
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

    window.addEventListener(
      "scroll",
      () => btn.classList.toggle("show", window.scrollY > 600),
      { passive: true }
    );

    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Footer year ---------- */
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
    renderStandings();
    initTabs();
    initCountdown();
    initCounters();
    initContactForm();
    initBackToTop();
    setYear();
    // Reveal observer runs last so dynamically rendered cards are included
    initReveal();
  });
})();