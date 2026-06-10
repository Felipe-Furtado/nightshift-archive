/* NIGHT SHIFT AT THE ARCHIVE — engine */
(function () {
  "use strict";

  const SAVE_KEY = "nightshift-archive-v1";

  // ---------- state ----------
  let state = {
    booted: false,
    role: null,                 // "operator" | "auditor"
    tapesSeen: [],              // tape ids viewed
    docsSeen: [],               // doc ids viewed
    notes: "",
    caseAnswers: {},            // statementId -> [tokenId|null,...]
    caseSolved: [],             // statementIds verified correct
    smShown: [],                // escalation levels whose message was shown
    ended: false
  };

  function save() { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); }
  function load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) state = Object.assign(state, JSON.parse(raw));
    } catch (e) { /* corrupted save: start fresh */ }
  }

  const $ = (sel) => document.querySelector(sel);

  // ---------- escalation ----------
  // 0 base, 1 after seeing 1029-B or the staff meeting tape,
  // 2 after 3+ case statements solved, 3 after 5+ solved.
  function glitchLevel() {
    const solved = state.caseSolved.length;
    if (solved >= 5) return 3;
    if (solved >= 3) return 2;
    if (state.tapesSeen.includes("WNCB-1029-B") || state.tapesSeen.includes("WNCB-1030-E")) return 1;
    return 0;
  }

  function applyEscalation() {
    const lvl = glitchLevel();
    document.body.dataset.glitch = String(lvl);
    const msg = DATA.signalmaster[lvl];
    if (msg && !state.smShown.includes(lvl)) {
      state.smShown.push(lvl);
      save();
      showSignalmaster(msg);
    }
    updateStatus();
  }

  function showSignalmaster(text) {
    $("#sm-text").textContent = text;
    $("#sm-modal").classList.remove("hidden");
    blip(140, 0.4);
  }

  // ---------- audio (Web Audio, built ambience, no assets) ----------
  let audioCtx = null, ambGain = null, audioOn = false;

  function buildAmbience() {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    ambGain = audioCtx.createGain();
    ambGain.gain.value = 0;
    ambGain.connect(audioCtx.destination);

    // 60 Hz mains hum + faint detuned partner
    [60, 119.7].forEach((f, i) => {
      const osc = audioCtx.createOscillator();
      osc.type = "sine"; osc.frequency.value = f;
      const g = audioCtx.createGain();
      g.gain.value = i === 0 ? 0.05 : 0.018;
      osc.connect(g).connect(ambGain);
      osc.start();
    });

    // filtered noise = tape hiss
    const len = audioCtx.sampleRate * 2;
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * 0.5;
    const noise = audioCtx.createBufferSource();
    noise.buffer = buf; noise.loop = true;
    const lp = audioCtx.createBiquadFilter();
    lp.type = "lowpass"; lp.frequency.value = 900;
    const ng = audioCtx.createGain(); ng.gain.value = 0.025;
    noise.connect(lp).connect(ng).connect(ambGain);
    noise.start();
  }

  function toggleAudio() {
    if (!audioCtx) buildAmbience();
    if (audioCtx.state === "suspended") audioCtx.resume();
    audioOn = !audioOn;
    ambGain.gain.linearRampToValueAtTime(audioOn ? 1 : 0, audioCtx.currentTime + 1.2);
    $("#audio-toggle").textContent = audioOn ? "♪ ON" : "♪ OFF";
  }

  function blip(freq, dur) {
    if (!audioCtx || !audioOn) return;
    const o = audioCtx.createOscillator();
    o.type = "square"; o.frequency.value = freq;
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.04, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
    o.connect(g).connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + dur);
  }

  // ---------- boot ----------
  const BOOT_LINES = [
    "ARCHIVUM/OS v2.4 — MIDWEST MEDIA PRESERVATION CO-OP",
    "(c) 1994 — UNAUTHORIZED ACCESS IS A FEDERAL CRIME",
    "",
    "MEM CHECK ............... 640K OK",
    "DECK A .................. ONLINE",
    "DECK B .................. ONLINE",
    "SHELF INDEX ............. 412 TAPES",
    "REMOTE LINK ............. WNCB-HARTWELL ... CONNECTED",
    "LAST OPERATOR SESSION ... 03/14/1997 02:58 AM",
    "LAST OPERATOR LOGOFF .... [NO LOGOFF RECORDED]",
    "",
    "WARNING: SITE POWER IS SCHEDULED FOR DISCONNECTION.",
    "COMPLETE THE ARCHIVE TONIGHT.",
    "",
    "PRESS ANY KEY — OR JUST WAIT —"
  ];

  function runBoot() {
    const pre = $("#boot-text");
    let line = 0;
    const t = setInterval(() => {
      if (line >= BOOT_LINES.length) { clearInterval(t); setTimeout(toLogin, 900); return; }
      pre.textContent += BOOT_LINES[line] + "\n";
      blip(880, 0.03);
      line++;
    }, 260);
    const skip = () => { clearInterval(t); toLogin(); };
    $("#boot-skip").addEventListener("click", skip);
    document.addEventListener("keydown", skip, { once: true });
  }

  function toLogin() {
    $("#boot").classList.add("hidden");
    if (state.role && !state.ended) { enterDesktop(state.role); return; }
    $("#login").classList.remove("hidden");
  }

  // ---------- desktop / windows ----------
  let zTop = 10;

  const APPS = [
    { id: "deck",  glyph: "▣", label: "TAPE DECK", roles: ["operator", "auditor"] },
    { id: "files", glyph: "🗀", label: "FILE CABINET", roles: ["operator", "auditor"] },
    { id: "case",  glyph: "✎", label: "CASE FILE", roles: ["operator", "auditor"] },
    { id: "notes", glyph: "≡", label: "SHARED NOTES", roles: ["operator", "auditor"] },
    { id: "help",  glyph: "?", label: "READ ME", roles: ["operator", "auditor"] }
  ];

  function enterDesktop(role) {
    state.role = role; save();
    $("#login").classList.add("hidden");
    $("#desktop").classList.remove("hidden");
    $("#mb-user").textContent = "USER: " + role.toUpperCase();
    renderIcons();
    applyEscalation();
    startClock();
    if (state.docsSeen.length === 0 && state.tapesSeen.length === 0) openWin("help");
  }

  function renderIcons() {
    const box = $("#icons");
    box.innerHTML = "";
    APPS.forEach((app) => {
      const b = document.createElement("button");
      b.className = "icon";
      b.innerHTML = `<span class="glyph">${app.glyph}</span>${app.label}`;
      b.addEventListener("click", () => openWin(app.id));
      box.appendChild(b);
    });
  }

  function openWin(appId) {
    blip(660, 0.05);
    const existing = document.querySelector(`.win[data-app="${appId}"]`);
    if (existing) { focusWin(existing); return; }

    const win = document.createElement("div");
    win.className = "win";
    win.dataset.app = appId;
    const offset = document.querySelectorAll(".win").length;
    win.style.left = (130 + offset * 36) + "px";
    win.style.top = (28 + offset * 30) + "px";

    const app = APPS.find((a) => a.id === appId);
    win.innerHTML = `
      <div class="win-title"><span>${app.label}</span>
        <button class="win-close">[X]</button></div>
      <div class="win-body"></div>`;
    $("#windows").appendChild(win);

    win.querySelector(".win-close").addEventListener("click", () => win.remove());
    win.addEventListener("mousedown", () => focusWin(win));
    makeDraggable(win);
    focusWin(win);

    const body = win.querySelector(".win-body");
    if (appId === "deck") renderDeck(body);
    if (appId === "files") renderFiles(body);
    if (appId === "case") renderCase(body);
    if (appId === "notes") renderNotes(body);
    if (appId === "help") renderHelp(body);
  }

  function focusWin(win) {
    document.querySelectorAll(".win").forEach((w) => w.classList.remove("active"));
    win.classList.add("active");
    win.style.zIndex = ++zTop;
  }

  function makeDraggable(win) {
    const bar = win.querySelector(".win-title");
    bar.addEventListener("mousedown", (e) => {
      if (e.target.classList.contains("win-close")) return;
      const sx = e.clientX - win.offsetLeft, sy = e.clientY - win.offsetTop;
      const move = (ev) => {
        win.style.left = Math.max(0, ev.clientX - sx) + "px";
        win.style.top = Math.max(0, ev.clientY - sy) + "px";
      };
      const up = () => {
        document.removeEventListener("mousemove", move);
        document.removeEventListener("mouseup", up);
      };
      document.addEventListener("mousemove", move);
      document.addEventListener("mouseup", up);
    });
  }

  // ---------- TAPE DECK ----------
  function renderDeck(body) {
    body.innerHTML = `
      <div class="deck-search">
        <input type="text" id="deck-input" placeholder="SEARCH THE SHELF..." maxlength="40">
        <button class="ghost-btn" id="deck-go">RUN</button>
      </div>
      <p class="deck-hint">412 tapes on shelf. The index matches on words spoken or written on the reels.
      Results cap at 5 — be specific. Try a NAME, a PLACE, a THING.</p>
      <div id="deck-results"></div>`;
    const input = body.querySelector("#deck-input");
    const go = () => deckSearch(input.value, body.querySelector("#deck-results"));
    body.querySelector("#deck-go").addEventListener("click", go);
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
    input.focus();
  }

  function deckSearch(query, resultsBox) {
    const q = query.trim().toLowerCase();
    resultsBox.innerHTML = "";
    if (q.length < 2) {
      resultsBox.innerHTML = `<p class="dim">QUERY TOO SHORT.</p>`;
      return;
    }
    blip(520, 0.06);
    const lvl = glitchLevel();
    const hits = DATA.tapes.filter((t) =>
      t.keys.some((k) => k.includes(q) || q.includes(k)) ||
      t.id.toLowerCase().includes(q) ||
      t.label.toLowerCase().includes(q)
    ).slice(0, 5);

    if (hits.length === 0) {
      resultsBox.innerHTML = `<p class="dim">NO REELS MATCH "${escapeHtml(q.toUpperCase())}". THE SHELF KEEPS ITS SECRETS.</p>`;
      return;
    }
    hits.forEach((t) => {
      const locked = t.locked && lvl < t.locked;
      const btn = document.createElement("button");
      btn.className = "tape-result" + (state.tapesSeen.includes(t.id) ? " seen" : "");
      if (locked) {
        btn.innerHTML = `<span class="tid">${t.id}</span> — ${t.label}<br><span class="tape-locked">${t.lockedLabel}</span>`;
        btn.disabled = true;
      } else {
        btn.innerHTML = `<span class="tid">${t.id}</span> — ${t.label}`;
        btn.addEventListener("click", () => playTape(t));
      }
      resultsBox.appendChild(btn);
    });
  }

  function playTape(tape) {
    if (!state.tapesSeen.includes(tape.id)) {
      state.tapesSeen.push(tape.id);
      save();
    }
    openViewer(tape.id + " — " + tape.label, tape.body);
    applyEscalation();
  }

  // ---------- FILE CABINET ----------
  function renderFiles(body) {
    const docs = DATA.docs[state.role] || [];
    const other = state.role === "operator" ? "AUDITOR" : "OPERATOR";
    body.innerHTML = `<p class="dim small" style="margin-bottom:10px">
      DRAWER: ${state.role.toUpperCase()}. The ${other} drawer is locked under this login —
      switch users (top right) or ask your partner what's in theirs.</p>`;
    docs.forEach((d) => {
      const btn = document.createElement("button");
      btn.className = "doc-item";
      const seen = state.docsSeen.includes(d.id) ? ` <span class="seen-mark">✓</span>` : "";
      btn.innerHTML = `▸ ${d.title}${seen}`;
      btn.addEventListener("click", () => {
        if (!state.docsSeen.includes(d.id)) { state.docsSeen.push(d.id); save(); }
        openViewer(d.title, d.body);
        renderFiles(body);
      });
      body.appendChild(btn);
    });
  }

  // ---------- viewer (tape/doc reader window) ----------
  function openViewer(title, text) {
    const win = document.createElement("div");
    win.className = "win";
    const offset = document.querySelectorAll(".win").length;
    win.style.left = (170 + offset * 24) + "px";
    win.style.top = (40 + offset * 22) + "px";
    win.innerHTML = `
      <div class="win-title"><span>${escapeHtml(title)}</span>
        <button class="win-close">[X]</button></div>
      <div class="win-body"><pre></pre></div>`;
    win.querySelector("pre").textContent = text;
    $("#windows").appendChild(win);
    win.querySelector(".win-close").addEventListener("click", () => win.remove());
    win.addEventListener("mousedown", () => focusWin(win));
    makeDraggable(win);
    focusWin(win);
  }

  // ---------- NOTES ----------
  function renderNotes(body) {
    body.innerHTML = `
      <p class="dim small" style="margin-bottom:8px">Shared between both users. Saves itself. Write down names, times, account numbers.</p>
      <textarea id="notes-area" spellcheck="false"></textarea>`;
    const ta = body.querySelector("#notes-area");
    ta.value = state.notes;
    ta.addEventListener("input", () => { state.notes = ta.value; save(); });
  }

  // ---------- HELP ----------
  function renderHelp(body) {
    body.innerHTML = `<pre>WELCOME, ARCHIVISTS. TWO OF YOU, ONE TERMINAL. GOOD.

YOUR JOB TONIGHT
  Digitize what's left of WNCB Channel 9 and complete the
  Historical Society's COLD CASE ADDENDUM (the CASE FILE icon).

HOW IT WORKS
  ▣ TAPE DECK    — search 412 reels by keyword. Words you read
                   on one tape are search terms for the next.
  🗀 FILE CABINET — paperwork. EACH LOGIN SEES A DIFFERENT DRAWER.
                   The OPERATOR holds station logs and memos; the
                   AUDITOR holds people, money, and the sheriff.
                   You will need both. Talk to each other.
  ✎ CASE FILE    — fill the blanks. VERIFY a statement and the
                   Society tells you how many blanks are right —
                   not which ones. Deduce the rest.
  ≡ SHARED NOTES — one notepad for both of you.

START HERE
  The work order in the FILE CABINET names your first searches.
  If the cabinet is in the other user's drawer, switch users —
  top right corner.

HOUSE RULES (SUGGESTED)
  One of you drives, one of you takes notes. Swap when you
  switch users. Lights low. Don't read ahead on each other.

— MIDWEST MEDIA PRESERVATION CO-OP
  "what is recorded is not gone"</pre>`;
  }

  // ---------- CASE FILE ----------
  function renderCase(body) {
    body.innerHTML = `<p class="cf-intro">${DATA.caseFile.intro}</p>`;
    let selectedBlank = null;

    DATA.caseFile.statements.forEach((st) => {
      const solved = state.caseSolved.includes(st.id);
      if (!state.caseAnswers[st.id]) state.caseAnswers[st.id] = st.blanks.map(() => null);
      const answers = state.caseAnswers[st.id];

      const div = document.createElement("div");
      div.className = "cf-statement" + (solved ? " solved" : "");

      let html = st.text.replace(/\{(\d+)\}/g, (_, idx) => {
        const tok = answers[+idx] ? tokenLabel(answers[+idx]) : "·······";
        const cls = answers[+idx] ? "" : " empty";
        return `<span class="cf-blank${cls}" data-st="${st.id}" data-idx="${idx}">${tok}</span>`;
      });
      div.innerHTML = html + `<div class="cf-feedback" data-fb="${st.id}"></div>`;

      if (!solved) {
        const vbtn = document.createElement("button");
        vbtn.className = "ghost-btn cf-verify";
        vbtn.textContent = "VERIFY STATEMENT";
        vbtn.addEventListener("click", () => verifyStatement(st, div, body));
        div.appendChild(vbtn);
        div.querySelectorAll(".cf-blank").forEach((bl) => {
          bl.addEventListener("click", () => {
            body.querySelectorAll(".cf-blank").forEach((b) => b.classList.remove("selected"));
            bl.classList.add("selected");
            selectedBlank = bl;
          });
        });
      }
      body.appendChild(div);
    });

    // word bank
    const bank = document.createElement("div");
    bank.className = "cf-bank";
    bank.innerHTML = `<div class="cf-bank-label">EVIDENCE TOKENS — click a blank, then a token</div>`;
    shuffled(DATA.caseFile.tokens).forEach((tok) => {
      const b = document.createElement("button");
      b.className = "cf-token";
      b.textContent = tok.label;
      b.addEventListener("click", () => {
        if (!selectedBlank) return;
        const stId = selectedBlank.dataset.st, idx = +selectedBlank.dataset.idx;
        if (state.caseSolved.includes(stId)) return;
        state.caseAnswers[stId][idx] = tok.id;
        save();
        selectedBlank.textContent = tok.label;
        selectedBlank.classList.remove("empty");
        blip(700, 0.04);
      });
      bank.appendChild(b);
    });
    body.appendChild(bank);
  }

  function verifyStatement(st, div, body) {
    const answers = state.caseAnswers[st.id];
    const fb = div.querySelector(`[data-fb="${st.id}"]`);
    if (answers.some((a) => !a)) {
      fb.textContent = "INCOMPLETE — FILL EVERY BLANK.";
      fb.className = "cf-feedback wrong";
      return;
    }
    const correct = answers.filter((a, i) => a === st.blanks[i]).length;
    if (correct === st.blanks.length) {
      state.caseSolved.push(st.id);
      save();
      blip(1040, 0.25);
      renderCase(body);
      applyEscalation();
      checkEnding();
    } else if (correct > 0) {
      fb.textContent = `THE SOCIETY REPLIES: ${correct} OF ${st.blanks.length} CORRECT. NOT WHICH.`;
      fb.className = "cf-feedback partial";
      blip(300, 0.15);
    } else {
      fb.textContent = "THE SOCIETY REPLIES: NONE OF THIS IS TRUE.";
      fb.className = "cf-feedback wrong";
      blip(180, 0.25);
    }
  }

  function tokenLabel(id) {
    const t = DATA.caseFile.tokens.find((t) => t.id === id);
    return t ? t.label : "?";
  }

  // ---------- ending ----------
  function checkEnding() {
    if (state.caseSolved.length < DATA.caseFile.statements.length) return;
    state.ended = true;
    save();
    setTimeout(() => {
      $("#sm-modal").classList.add("hidden");
      $("#desktop").classList.add("hidden");
      const screen = $("#ending");
      screen.classList.remove("hidden");
      typeOut($("#ending-text"),
        DATA.ending.confirm + "\n\n" + DATA.ending.final,
        () => $("#ending-restart").classList.remove("hidden"));
    }, 1200);
  }

  function typeOut(pre, text, done) {
    pre.textContent = "";
    let i = 0;
    const t = setInterval(() => {
      pre.textContent += text[i++];
      if (i % 7 === 0) blip(900 + Math.random() * 200, 0.012);
      if (i >= text.length) { clearInterval(t); done && done(); }
    }, 22);
    document.addEventListener("keydown", function skip() {
      clearInterval(t);
      pre.textContent = text;
      done && done();
    }, { once: true });
  }

  // ---------- chrome ----------
  function updateStatus() {
    const total = DATA.caseFile.statements.length;
    $("#status-progress").textContent =
      `TAPES VIEWED: ${state.tapesSeen.length}  |  CASE FILE: ${state.caseSolved.length}/${total} VERIFIED`;
    const lvl = glitchLevel();
    const moods = [
      "SHIFT IN PROGRESS — 412 TAPES ON SHELF",
      "SHIFT IN PROGRESS — INDEX BEHAVING ODDLY",
      "SHIFT IN PROGRESS — UNREGISTERED USER ON LINK",
      "SHIFT IN PROGRESS — THE TRANSMITTER IS WARM"
    ];
    $("#status-text").textContent = moods[lvl];
  }

  function startClock() {
    // diegetic clock: always the dead of night, creeping toward 4 AM
    const el = $("#mb-clock");
    let mins = 3 * 60 + (state.tapesSeen.length * 3) % 50;
    setInterval(() => {
      mins = Math.min(mins + 1, 3 * 60 + 58); // never reaches 4 AM
      const h = Math.floor(mins / 60), m = String(mins % 60).padStart(2, "0");
      el.textContent = `0${h}:${m} AM`;
    }, 30000);
    const h = Math.floor(mins / 60), m = String(mins % 60).padStart(2, "0");
    el.textContent = `0${h}:${m} AM`;
  }

  // ---------- utils ----------
  function shuffled(arr) {
    const a = arr.slice();
    // deterministic-enough shuffle seeded by save state length (stable per session)
    let seed = 7 + state.tapesSeen.length;
    for (let i = a.length - 1; i > 0; i--) {
      seed = (seed * 9301 + 49297) % 233280;
      const j = seed % (i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  // ---------- wiring ----------
  document.querySelectorAll(".role-card").forEach((b) =>
    b.addEventListener("click", () => enterDesktop(b.dataset.role)));

  $("#switch-user").addEventListener("click", () => {
    const next = state.role === "operator" ? "auditor" : "operator";
    document.querySelectorAll(".win").forEach((w) => w.remove());
    enterDesktop(next);
  });

  $("#audio-toggle").addEventListener("click", toggleAudio);

  $("#reset-game").addEventListener("click", () => {
    if (confirm("WIPE SHIFT? All progress, notes, and the case file will be erased.")) {
      localStorage.removeItem(SAVE_KEY);
      location.reload();
    }
  });

  $("#sm-close").addEventListener("click", () => $("#sm-modal").classList.add("hidden"));
  $("#ending-restart").addEventListener("click", () => {
    localStorage.removeItem(SAVE_KEY);
    location.reload();
  });

  // ---------- start ----------
  load();
  if (state.ended) {
    $("#boot").classList.add("hidden");
    $("#ending").classList.remove("hidden");
    $("#ending-text").textContent = DATA.ending.confirm + "\n\n" + DATA.ending.final;
    $("#ending-restart").classList.remove("hidden");
  } else {
    runBoot();
  }
})();
