/* ==========================================================================
   Loki marketing site — main.js
   No dependencies, no build step. Progressive enhancement only: every
   section is readable with JavaScript disabled.
   ========================================================================== */
(function () {
  "use strict";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* ---------------------------------------------------------------------
     Header: scroll shadow + mobile navigation
     --------------------------------------------------------------------- */
  const header = $(".site-header");
  const nav = $("#site-nav");
  const navToggle = $(".nav-toggle");

  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  if (nav && navToggle) {
    const setNav = (open) => {
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
    };
    const navOpen = () => nav.classList.contains("is-open");

    navToggle.addEventListener("click", () => setNav(!navOpen()));
    nav.addEventListener("click", (e) => {
      if (e.target.closest("a")) setNav(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navOpen()) {
        setNav(false);
        navToggle.focus();
      }
    });
    document.addEventListener("click", (e) => {
      if (navOpen() && !e.target.closest(".site-header")) setNav(false);
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 980 && navOpen()) setNav(false);
    });
  }

  /* ---------------------------------------------------------------------
     Footer year
     --------------------------------------------------------------------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------------------------------------------------------------------
     Scroll reveal (only when motion is welcome and IO exists)
     --------------------------------------------------------------------- */
  const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  if ("IntersectionObserver" in window && !reduceQuery.matches) {
    document.documentElement.classList.add("anim");
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.07 }
    );
    $$(".reveal").forEach((el) => revealObserver.observe(el));
    // Anything already above the fold appears immediately on load.
    window.requestAnimationFrame(() => {
      $$(".reveal").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.92) el.classList.add("is-visible");
      });
    });
  }

  /* ---------------------------------------------------------------------
     Screenshot gallery: tabs + lightbox
     --------------------------------------------------------------------- */
  const tabs = $$('[role="tab"][aria-controls^="shot-panel"]');
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls"))).filter(Boolean);

  const selectTab = (index, moveFocus) => {
    tabs.forEach((tab, i) => {
      const on = i === index;
      tab.classList.toggle("is-active", on);
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.tabIndex = on ? 0 : -1;
      if (panels[i]) {
        panels[i].hidden = !on;
        panels[i].classList.toggle("is-active", on);
      }
    });
    const active = tabs[index];
    if (active) {
      // On narrow screens the tab strip scrolls horizontally — keep the
      // selected tab centred when it is changed by keyboard or script.
      const strip = active.parentElement;
      if (strip && strip.scrollWidth > strip.clientWidth + 4) {
        const stripRect = strip.getBoundingClientRect();
        const tabRect = active.getBoundingClientRect();
        const left = strip.scrollLeft + (tabRect.left - stripRect.left) - (strip.clientWidth - tabRect.width) / 2;
        strip.scrollTo({
          left: Math.max(0, left),
          behavior: reduceQuery.matches ? "auto" : "smooth",
        });
      }
      if (moveFocus) active.focus();
    }
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => selectTab(i, false));
    tab.addEventListener("keydown", (e) => {
      let next = null;
      if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
      else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabs.length - 1;
      if (next !== null) {
        e.preventDefault();
        selectTab(next, true);
      }
    });
  });

  const lightbox = $("#lightbox");
  const lbImg = $("#lightbox-img");
  const lbCap = $("#lightbox-cap");
  if (lightbox && lbImg && lbCap && typeof lightbox.showModal === "function") {
    $$("[data-lightbox]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const panel = btn.closest(".shot-panel");
        const img = $("img", btn);
        if (!panel || !img) return;
        lbImg.src = panel.dataset.full || img.currentSrc || img.src;
        lbImg.alt = img.alt || "";
        const kicker = $(".shot-kicker", panel);
        const title = $("h3", panel);
        lbCap.textContent = [kicker && kicker.textContent, title && title.textContent].filter(Boolean).join(" — ");
        lightbox.showModal();
      });
    });
    const lbClose = $(".lightbox-close", lightbox);
    if (lbClose) lbClose.addEventListener("click", () => lightbox.close());
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.close();
    });
  }

  /* ---------------------------------------------------------------------
     Signature hero demo: a timeline-driven replica of the real overlay
     --------------------------------------------------------------------- */
  const replica = $("#ov-replica");
  if (!replica) return;

  const Q_EN = "Tell me about yourself and why you’re interested in this role.";
  const A_EN = "I’m Jordan Ellis, a Senior Product Engineer with seven years of experience building reliable web platforms and turning ambiguous product ideas into shipped features. Recently I’ve been focused on Ledger, a real-time collaboration platform that cut customer onboarding time by 40%. That’s why I’m excited about this Senior Product Engineer opportunity at Northstar Labs.";
  const Q_FR = "Parlez-moi de vous et de votre intérêt pour ce poste.";
  const A_FR = "Je m’appelle Jordan Ellis, ingénieur produit senior avec sept ans d’expérience. Je conçois des plateformes web fiables et je transforme des idées produit floues en fonctionnalités livrées. Récemment, j’ai travaillé sur Ledger, une plateforme collaborative en temps réel qui a réduit de 40 % le temps d’intégration des clients. C’est pourquoi ce poste chez Northstar Labs m’intéresse.";
  const Q_EN_WORDS = Q_EN.split(" ");
  const SOURCE = "Groq · openai/gpt-oss-120b";

  const MODELS = {
    tiny: { name: "Tiny", tag: "Fastest", icon: "#i-zap" },
    base: { name: "Base", tag: "Balanced", icon: "#i-gauge" },
    small: { name: "Small", tag: "Most accurate", icon: "#i-target" },
  };

  const CHAPTERS = [
    {
      name: "Listen",
      dur: 4200,
      caption:
        "<b>Listen.</b> Local Whisper turns the interviewer’s voice into text on your CPU. Speech detected — Loki waits for the question to land.",
    },
    {
      name: "Detect",
      dur: 1900,
      caption:
        "<b>Detect.</b> The pause ends the sentence. The question is isolated and sent with your profile, résumé, and target role to your chosen model.",
    },
    {
      name: "Draft",
      dur: 5600,
      caption:
        "<b>Draft.</b> The answer streams into the overlay as it is generated — first person, grounded in your experience, ready before they finish nodding.",
    },
    {
      name: "Switch",
      dur: 5200,
      caption:
        "<b>Switch.</b> Press Alt+L and the overlay flips to French. Each language keeps its own prewarmed Whisper model — Base is the default for French.",
    },
    {
      name: "Tune",
      dur: 5800,
      caption:
        "<b>Tune.</b> Open the STT picker to swap Whisper models mid-call. Small takes a moment to warm, then answers with the most accurate French transcription.",
    },
  ];

  const els = {
    status: $("#ov-status"),
    lang: $("#ov-lang"),
    langCode: $("#ov-lang-code"),
    picker: $("#ov-picker"),
    modelName: $("#ov-model-name"),
    modelTag: $("#ov-model-tag"),
    modelIcoUse: $("#ov-model-ico use"),
    menu: $("#ov-menu"),
    menuSec: $("#ov-menu-sec"),
    menuItems: $$(".ov-menu-item[data-model]", replica),
    warmingIcon: $("#ov-warm .ov-spin"),
    warmTxt: $("#ov-warm-txt"),
    pendingQ: $("#ov-pending-q"),
    pendingHint: $("#ov-pending-hint"),
    q: $("#ov-q"),
    source: $("#ov-source"),
    a: $("#ov-a"),
    follows: $("#ov-follows"),
    wave: $("#ov-wave"),
    footStt: $("#ov-foot-stt"),
    footLeft: $("#ov-foot-left"),
    footRight: $("#ov-foot-right"),
  };

  const chapterBtns = $$(".demo-chapter");
  const captionEl = $("#demo-caption");
  const toggleBtn = $("#demo-toggle");
  const stageEl = $(".demo-stage");
  const slotEl = $(".demo-overlay-slot");
  const clipEl = $(".demo-overlay-clip");

  /* --- tiny idempotent DOM helpers (no writes when unchanged) --- */
  const setText = (el, text) => {
    if (el && el.textContent !== text) el.textContent = text;
  };
  const setData = (key, value) => {
    const v = String(value);
    if (replica.dataset[key] !== v) replica.dataset[key] = v;
  };
  const setClass = (el, cls, on) => {
    if (el && el.classList.contains(cls) !== !!on) el.classList.toggle(cls, !!on);
  };
  const setAttr = (el, name, value) => {
    if (el && el.getAttribute(name) !== value) el.setAttribute(name, value);
  };

  /* --- scale 640×420 design space to the stage --- */
  const fitOverlay = () => {
    if (!slotEl || !clipEl) return;
    const w = slotEl.clientWidth;
    if (w > 40) clipEl.style.setProperty("--ov-scale", (w / 640).toFixed(5));
  };
  if ("ResizeObserver" in window && slotEl) {
    new ResizeObserver(fitOverlay).observe(slotEl);
  } else {
    window.addEventListener("resize", fitOverlay);
  }
  fitOverlay();

  /* --- waveform bars --- */
  (function buildWaveBars() {
    if (!els.wave) return;
    const lane = document.createElement("span");
    lane.className = "ov-wave-bars";
    lane.setAttribute("aria-hidden", "true");
    const width = els.wave.clientWidth || 400;
    const count = Math.max(24, Math.ceil(width / 4) + 2);
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const bar = document.createElement("i");
      // Deterministic pseudo-random envelope so the waveform looks alive.
      const peak = 0.24 + 0.7 * Math.min(1, Math.abs(Math.sin(i * 1.31) * Math.cos(i * 0.47 + 0.6)) + 0.12 * Math.sin(i * 0.19));
      const delay = (i * 41) % 920;
      bar.style.setProperty("--p", Math.min(1, peak).toFixed(2));
      bar.style.setProperty("--d", String(delay));
      frag.appendChild(bar);
    }
    lane.appendChild(frag);
    els.wave.appendChild(lane);
  })();

  /* --- state setters --- */
  const setStatus = (text) => setText(els.status, "LOKI • " + text);
  const setFootRight = (text) => setText(els.footRight, text);
  const setFootLeft = (text) => setText(els.footLeft, text);
  const setDrafting = (on) => setData("drafting", on ? "true" : "false");
  const setFollows = (on) => setClass(els.follows, "is-done", on);
  const setSource = () => setText(els.source, SOURCE);

  const setAnswer = (text, streaming) => {
    setText(els.a, text);
    setData("streaming", streaming ? "true" : "false");
  };

  const setLang = (lang, swapping) => {
    setData("lang", lang);
    setText(els.langCode, lang === "fr" ? "FR" : "EN");
    setClass(els.lang, "is-swapping", swapping);
  };

  const setWarm = (warming, lang) => {
    setData("warming", warming ? "true" : "false");
    setText(els.warmTxt, warming ? "Warming…" : "Warm");
    setClass(els.footStt, "is-warming", warming);
    setFootLeft((lang === "fr" ? "FR" : "EN") + (warming ? " · Warming…" : " · STT ready"));
  };

  const setModel = (lang, id, hoverId, pressedId) => {
    const m = MODELS[id];
    if (!m) return;
    setText(els.modelName, m.name);
    setText(els.modelTag, m.tag);
    setAttr(els.modelIcoUse, "href", m.icon);
    setText(els.menuSec, lang === "fr" ? "Local Whisper · French" : "Local Whisper · English");
    els.menuItems.forEach((item) => {
      const mid = item.dataset.model;
      setClass(item, "is-active", mid === id);
      setClass(item, "is-hover", mid === hoverId);
      setClass(item, "is-pressed", mid === pressedId);
    });
  };

  const setMenu = (open) => {
    setClass(els.menu, "is-open", open);
    setClass(els.picker, "is-open", open);
  };

  /* --- per-chapter rendering: a pure function of (chapter, elapsed ms) --- */
  function renderChapter(c, t) {
    setSource();

    if (c === 0) {
      /* LISTEN — the question is spoken, word by word */
      setData("chapter", 0);
      setMenu(false);
      setDrafting(false);
      setFollows(false);
      setAnswer("", false);
      setFootRight("Mic + system");
      setLang("en", false);
      setModel("en", "tiny");
      setWarm(false, "en");

      const speakStart = 300;
      const perWord = 230;
      if (t < speakStart) {
        setText(els.pendingQ, "“");
        setText(els.pendingHint, "Listening for the rest of the question…");
        setData("mode", "on");
        setStatus("LISTENING");
        return;
      }
      const count = Math.min(Q_EN_WORDS.length, Math.floor((t - speakStart) / perWord) + 1);
      const done = count >= Q_EN_WORDS.length;
      const speaking = t < speakStart + perWord * Q_EN_WORDS.length + 120;
      setText(els.pendingQ, "“" + Q_EN_WORDS.slice(0, count).join(" ") + (done ? "”" : "…"));
      setText(els.pendingHint, done ? "Got it — drafting your answer…" : "Listening for the rest of the question…");
      setData("mode", speaking ? "speech" : "on");
      setStatus(speaking ? "SPEECH DETECTED" : "LISTENING");
      return;
    }

    if (c === 1) {
      /* DETECT — question isolated, model is drafting */
      setData("chapter", 1);
      setMenu(false);
      setLang("en", false);
      setModel("en", "tiny");
      setWarm(false, "en");
      setText(els.q, "“" + Q_EN + "”");
      setDrafting(true);
      setFollows(false);
      setAnswer("", false);
      setData("mode", "busy");
      setStatus("TRANSCRIBING");
      setFootRight("Transcribing…");
      return;
    }

    if (c === 2) {
      /* DRAFT — the grounded answer streams in */
      setData("chapter", 2);
      setMenu(false);
      setLang("en", false);
      setModel("en", "tiny");
      setWarm(false, "en");
      setText(els.q, "“" + Q_EN + "”");

      const streamStart = 350;
      const streamMs = 3000;
      if (t < streamStart) {
        setDrafting(true);
        setFollows(false);
        setAnswer("", false);
        setData("mode", "busy");
        setStatus("TRANSCRIBING");
        setFootRight("Transcribing…");
      } else if (t < streamStart + streamMs) {
        const n = Math.max(1, Math.floor(((t - streamStart) / streamMs) * A_EN.length));
        setDrafting(false);
        setAnswer(A_EN.slice(0, n), true);
        setFollows(false);
        setData("mode", "on");
        setStatus("TRANSCRIBING");
        setFootRight("Transcribing…");
      } else {
        setDrafting(false);
        setAnswer(A_EN, false);
        setFollows(t >= streamStart + streamMs + 130);
        setData("mode", "on");
        setStatus("LISTENING");
        setFootRight("Mic + system");
      }
      return;
    }

    if (c === 3) {
      /* SWITCH — Alt+L flips EN → FR, warming the French model, then streams */
      setData("chapter", 3);
      setMenu(false);
      const swapStart = 350;
      const swapEnd = 850;
      const warmEnd = 1900;
      const streamStart = 2000;
      const streamMs = 2100;

      if (t < swapEnd) {
        setLang("en", t >= swapStart);
        setModel("en", "tiny");
        setWarm(false, "en");
        setText(els.q, "“" + Q_EN + "”");
        setDrafting(false);
        setAnswer(A_EN, false);
        setFollows(true);
        setData("mode", t >= swapStart ? "busy" : "on");
        setStatus(t >= swapStart ? "TRANSCRIBING" : "LISTENING");
        setFootRight(t >= swapStart ? "Switching language…" : "Mic + system");
        return;
      }

      setLang("fr", false);
      setModel("fr", "base");
      setText(els.q, "“" + Q_FR + "”");

      if (t < warmEnd) {
        setWarm(true, "fr");
        setDrafting(true);
        setFollows(false);
        setAnswer("", false);
        setData("mode", "busy");
        setStatus("LISTENING");
        setFootRight("Warming French model…");
      } else if (t < streamStart + streamMs) {
        setWarm(false, "fr");
        if (t < streamStart) {
          setDrafting(true);
          setFollows(false);
          setAnswer("", false);
          setData("mode", "busy");
        } else {
          const n = Math.max(1, Math.floor(((t - streamStart) / streamMs) * A_FR.length));
          setDrafting(false);
          setAnswer(A_FR.slice(0, n), true);
          setFollows(false);
          setData("mode", "on");
        }
        setStatus("TRANSCRIBING");
        setFootRight("Transcribing…");
      } else {
        setWarm(false, "fr");
        setDrafting(false);
        setAnswer(A_FR, false);
        setFollows(t >= streamStart + streamMs + 130);
        setData("mode", "on");
        setStatus("LISTENING");
        setFootRight("Mic + system");
      }
      return;
    }

    /* TUNE — open the STT picker and upgrade to Small mid-call */
    setData("chapter", 4);
    setLang("fr", false);
    setText(els.q, "“" + Q_FR + "”");
    setDrafting(false);
    setAnswer(A_FR, false);
    setFollows(true);

    const openAt = 450;
    const hoverAt = 1350;
    const pressAt = 1640;
    const clickAt = 1780;
    const warmEnd = 2850;

    const picked = t >= clickAt;
    const menuOpen = t >= openAt && t < clickAt;
    setModel(
      "fr",
      picked ? "small" : "base",
      menuOpen && t >= hoverAt ? "small" : null,
      menuOpen && t >= pressAt ? "small" : null
    );
    setMenu(menuOpen);

    if (t < clickAt) {
      setWarm(false, "fr");
      setData("mode", "on");
      setStatus("LISTENING");
      setFootRight("Mic + system");
    } else if (t < warmEnd) {
      setWarm(true, "fr");
      setData("mode", "busy");
      setStatus("LISTENING");
      setFootRight("Warming Small model…");
    } else {
      setWarm(false, "fr");
      setData("mode", "on");
      setStatus("LISTENING");
      setFootRight("Mic + system");
    }
  }

  /* --- timeline engine --- */
  let cur = 0;
  let t = 0;
  let playing = false;
  let userPaused = false;
  let inView = true;
  let rafId = 0;
  let last = 0;
  let reduced = reduceQuery.matches;

  const render = () => renderChapter(cur, Math.max(0, Math.min(t, CHAPTERS[cur].dur)));

  const syncChapterUI = () => {
    chapterBtns.forEach((btn, i) => {
      const on = i === cur;
      setClass(btn, "is-active", on);
      if (on) btn.setAttribute("aria-current", "step");
      else btn.removeAttribute("aria-current");
      if (!on) btn.style.setProperty("--p", "0");
    });
    if (captionEl) captionEl.innerHTML = CHAPTERS[cur].caption;
  };

  const updateProgress = () => {
    const btn = chapterBtns[cur];
    if (!btn) return;
    const p = reduced ? 1 : Math.max(0, Math.min(1, t / CHAPTERS[cur].dur));
    btn.style.setProperty("--p", p.toFixed(4));
  };

  const syncToggle = () => {
    if (!toggleBtn) return;
    toggleBtn.classList.toggle("is-paused", !playing);
    toggleBtn.setAttribute("aria-label", playing ? "Pause demo" : "Play demo");
    toggleBtn.hidden = reduced;
  };

  const frame = (ts) => {
    rafId = 0;
    if (!playing) return;
    const dt = Math.min(90, Math.max(0, ts - last));
    last = ts;
    t += dt;
    let guard = 0;
    while (t >= CHAPTERS[cur].dur && guard < 6) {
      t -= CHAPTERS[cur].dur;
      cur = (cur + 1) % CHAPTERS.length;
      guard += 1;
      syncChapterUI();
    }
    render();
    updateProgress();
    rafId = window.requestAnimationFrame(frame);
  };

  const start = () => {
    if (playing || reduced) return;
    playing = true;
    last = performance.now();
    if (!rafId) rafId = window.requestAnimationFrame(frame);
    syncToggle();
  };

  const stop = () => {
    playing = false;
    if (rafId) window.cancelAnimationFrame(rafId);
    rafId = 0;
    syncToggle();
  };

  const updatePlayback = () => {
    if (!reduced && !userPaused && inView && !document.hidden) start();
    else stop();
  };

  const goTo = (index) => {
    cur = ((index % CHAPTERS.length) + CHAPTERS.length) % CHAPTERS.length;
    t = reduced ? CHAPTERS[cur].dur - 1 : 0;
    syncChapterUI();
    render();
    updateProgress();
  };

  chapterBtns.forEach((btn, i) => {
    btn.addEventListener("click", () => {
      goTo(Number(btn.dataset.chapter));
      if (!reduced && !userPaused && inView && !document.hidden) start();
    });
  });

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      userPaused = !userPaused;
      updatePlayback();
      syncToggle();
    });
  }

  if ("IntersectionObserver" in window && stageEl) {
    const demoObserver = new IntersectionObserver(
      (entries) => {
        inView = entries[0].isIntersecting;
        if (inView) last = performance.now();
        updatePlayback();
      },
      { threshold: 0.12 }
    );
    demoObserver.observe(stageEl);
  } else {
    inView = true;
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) last = performance.now();
    updatePlayback();
  });

  const onReduceChange = () => {
    reduced = reduceQuery.matches;
    if (reduced) {
      userPaused = false;
      stop();
      t = CHAPTERS[cur].dur - 1;
      syncToggle();
    } else {
      t = 0;
      last = performance.now();
      syncToggle();
      updatePlayback();
    }
    render();
    updateProgress();
  };
  if (typeof reduceQuery.addEventListener === "function") {
    reduceQuery.addEventListener("change", onReduceChange);
  } else if (typeof reduceQuery.addListener === "function") {
    reduceQuery.addListener(onReduceChange);
  }

  /* --- boot --- */
  if (reduced) {
    cur = 2; // show a finished, grounded answer for reduced-motion visitors
    t = CHAPTERS[cur].dur - 1;
  }
  syncChapterUI();
  render();
  updateProgress();
  syncToggle();
  updatePlayback();
})();
