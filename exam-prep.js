// ABC Kingdom - Exam Preparation Module (Test Date: 30.11 - Grades 3-1 & 3-2)
// Covers all 5 test topics + a 12-question Mock Exam:
//   1. Letters A, B, C, D, E, F, L, M, S, T (upper/lower writing + sounds)
//   2. Colors: yellow, brown, green, blue, orange, purple, pink, white, black (listening only -> Hebrew)
//   4. Prepositions: in, on, under, between (identify meaning by picture)
//   5. Vocabulary (15 words): Hebrew meaning + starting letter
//   6. Reading: sat, mat, cat, bell (read + understand meaning)

(function () {
    "use strict";

    // ---------- Exam Curriculum Data (exact match to 30.11 test sheet) ----------

    const EXAM_LETTERS = [
        { u: "A", l: "a", heSound: "אַ / אֶה", cue: "Apple", emoji: "🍎", heWord: "תפוח" },
        { u: "B", l: "b", heSound: "בְּ", cue: "Banana", emoji: "🍌", heWord: "בננה" },
        { u: "C", l: "c", heSound: "קְ", cue: "Cat", emoji: "🐱", heWord: "חתול" },
        { u: "D", l: "d", heSound: "דְּ", cue: "Dog", emoji: "🐶", heWord: "כלב" },
        { u: "E", l: "e", heSound: "אֶ", cue: "Eleven", emoji: "11", heWord: "אחת עשרה" },
        { u: "F", l: "f", heSound: "פְ", cue: "Fish", emoji: "🐟", heWord: "דג" },
        { u: "L", l: "l", heSound: "לְ", cue: "Lemon", emoji: "🍋", heWord: "לימון" },
        { u: "M", l: "m", heSound: "מְ", cue: "Monkey", emoji: "🐵", heWord: "קוף" },
        { u: "S", l: "s", heSound: "סְ", cue: "Sun", emoji: "☀️", heWord: "שמש" },
        { u: "T", l: "t", heSound: "טְ", cue: "Tea", emoji: "🍵", heWord: "תה" },
    ];

    const EXAM_COLORS = [
        { w: "yellow", he: "צהוב", hex: "#ffd93d", border: "#e6b800", textDark: true },
        { w: "brown", he: "חום", hex: "#8b5a2b", border: "#5c3a1a", textDark: false },
        { w: "green", he: "ירוק", hex: "#2bd576", border: "#1aa356", textDark: true },
        { w: "blue", he: "כחול", hex: "#3b82f6", border: "#1d4ed8", textDark: false },
        { w: "orange", he: "כתום", hex: "#ff8c24", border: "#cc6600", textDark: true },
        { w: "purple", he: "סגול", hex: "#9b5de5", border: "#6d28d9", textDark: false },
        { w: "pink", he: "ורוד", hex: "#ff66b2", border: "#db2777", textDark: false },
        { w: "white", he: "לבן", hex: "#f8fafc", border: "#cbd5e1", textDark: true },
        { w: "black", he: "שחור", hex: "#1e293b", border: "#475569", textDark: false },
    ];

    const EXAM_PREPOSITIONS = [
        { w: "in", he: "בתוך" },
        { w: "on", he: "על" },
        { w: "under", he: "מתחת" },
        { w: "between", he: "בין" },
    ];

    const EXAM_VOCAB = [
        { w: "lemon", he: "לימון", e: "🍋", letter: "L" },
        { w: "crayon", he: "צבע פנדה", e: "🖍️", letter: "C" },
        { w: "sleep", he: "לישון", e: "😴", letter: "S" },
        { w: "brush", he: "מברשת", e: "🖌️", letter: "B" },
        { w: "tea", he: "תה", e: "🍵", letter: "T" },
        { w: "listen", he: "להקשיב", e: "👂", letter: "L" },
        { w: "monkey", he: "קוף", e: "🐵", letter: "M" },
        { w: "eleven", he: "אחת עשרה (11)", e: "11", letter: "E", isNum: true },
        { w: "banana", he: "בננה", e: "🍌", letter: "B" },
        { w: "bed", he: "מיטה", e: "🛏️", letter: "B" },
        { w: "clown", he: "ליצן", e: "🤡", letter: "C" },
        { w: "six", he: "שש (6)", e: "6", letter: "S", isNum: true },
        { w: "monster", he: "מפלצת", e: "👾", letter: "M" },
        { w: "mouse", he: "עכבר", e: "🐭", letter: "M" },
        { w: "two", he: "שתיים (2)", e: "2", letter: "T", isNum: true },
    ];

    const EXAM_READING = [
        { w: "sat", he: "ישב / ישבה", parts: ["s", "a", "t"] },
        { w: "mat", he: "שטיח / מחצלת", parts: ["m", "a", "t"] },
        { w: "cat", he: "חתול", parts: ["c", "a", "t"] },
        { w: "bell", he: "פעמון", parts: ["b", "e", "ll"] },
    ];

    const QUESTS = [
        { id: "q1", icon: "🔤", pts: 20, titleKey: "examQ1Title", descKey: "examQ1Desc", hasLearn: true },
        { id: "q2", icon: "🎨", pts: 20, titleKey: "examQ2Title", descKey: "examQ2Desc", hasLearn: true },
        { id: "q3", icon: "📦", pts: 20, titleKey: "examQ3Title", descKey: "examQ3Desc", hasLearn: true },
        { id: "q4a", icon: "🎒", pts: 25, titleKey: "examQ4aTitle", descKey: "examQ4aDesc", hasLearn: true },
        { id: "q4b", icon: "🚀", pts: 25, titleKey: "examQ4bTitle", descKey: "examQ4bDesc", hasLearn: false },
        { id: "q5", icon: "📖", pts: 20, titleKey: "examQ5Title", descKey: "examQ5Desc", hasLearn: true },
    ];
    const MOCK_POINTS = 35;

    let ctx = null;

    // ---------- Visual Helpers (Custom crisp SVGs) ----------

    function renderVisualBadge(item, size = "md") {
        if (item.isNum) {
            const cls = size === "lg" ? "examNumBadge lg" : "examNumBadge";
            return `<span class="${cls}">${ctx.escapeHtml(item.e)}</span>`;
        }
        return `<span class="examEmojiVisual ${size}">${item.e}</span>`;
    }

    function renderReadingSVG(word) {
        if (word === "cat") {
            return `<svg viewBox="0 0 140 110" class="examSvg" aria-label="cat">
              <ellipse cx="70" cy="84" rx="34" ry="18" fill="#ff9f43"/>
              <circle cx="70" cy="48" r="26" fill="#ff9f43"/>
              <polygon points="48,30 43,8 62,23" fill="#ff9f43"/>
              <polygon points="92,30 97,8 78,23" fill="#ff9f43"/>
              <polygon points="50,27 47,14 58,23" fill="#ffd1dc"/>
              <polygon points="90,27 93,14 82,23" fill="#ffd1dc"/>
              <circle cx="60" cy="45" r="4" fill="#1e293b"/>
              <circle cx="80" cy="45" r="4" fill="#1e293b"/>
              <polygon points="70,52 66,57 74,57" fill="#ff6b8b"/>
              <path d="M62 60 Q70 67 78 60" stroke="#1e293b" stroke-width="2.5" fill="none" stroke-linecap="round"/>
              <line x1="38" y1="49" x2="54" y2="51" stroke="#1e293b" stroke-width="2"/>
              <line x1="38" y1="56" x2="54" y2="55" stroke="#1e293b" stroke-width="2"/>
              <line x1="102" y1="49" x2="86" y2="51" stroke="#1e293b" stroke-width="2"/>
              <line x1="102" y1="56" x2="86" y2="55" stroke="#1e293b" stroke-width="2"/>
              <path d="M100 84 Q122 72 115 54" stroke="#e67e22" stroke-width="7" fill="none" stroke-linecap="round"/>
            </svg>`;
        }
        if (word === "mat") {
            return `<svg viewBox="0 0 160 110" class="examSvg" aria-label="mat">
              <g stroke="#ffd166" stroke-width="3" stroke-linecap="round">
                <line x1="14" y1="42" x2="24" y2="42"/><line x1="12" y1="54" x2="22" y2="54"/><line x1="10" y1="66" x2="20" y2="66"/><line x1="8" y1="78" x2="18" y2="78"/>
                <line x1="136" y1="42" x2="146" y2="42"/><line x1="138" y1="54" x2="148" y2="54"/><line x1="140" y1="66" x2="150" y2="66"/><line x1="142" y1="78" x2="152" y2="78"/>
              </g>
              <polygon points="24,34 136,34 146,84 14,84" fill="#e63946" stroke="#ffd166" stroke-width="3"/>
              <polygon points="34,42 126,42 133,76 27,76" fill="#457b9d"/>
              <polygon points="44,50 116,50 121,68 39,68" fill="#2bd576"/>
              <line x1="56" y1="59" x2="104" y2="59" stroke="#ffd166" stroke-width="4" stroke-dasharray="6 5" stroke-linecap="round"/>
            </svg>`;
        }
        if (word === "sat") {
            // Cute character clearly sitting down on a chair
            return `<svg viewBox="0 0 150 115" class="examSvg" aria-label="sat">
              <!-- Chair -->
              <rect x="38" y="34" width="10" height="44" rx="4" fill="#8b5a2b"/>
              <rect x="38" y="68" width="54" height="10" rx="4" fill="#b67c38"/>
              <rect x="40" y="76" width="8" height="28" rx="3" fill="#8b5a2b"/>
              <rect x="82" y="76" width="8" height="28" rx="3" fill="#8b5a2b"/>
              <!-- Sitting person -->
              <circle cx="64" cy="24" r="14" fill="#ffd6a5"/>
              <path d="M50 22 Q64 8 78 22" fill="#5c3a1a"/>
              <circle cx="60" cy="24" r="2" fill="#1e293b"/>
              <circle cx="69" cy="24" r="2" fill="#1e293b"/>
              <path d="M60 30 Q65 34 69 30" stroke="#1e293b" stroke-width="2" fill="none" stroke-linecap="round"/>
              <!-- Torso & bent seated legs -->
              <path d="M54 38 L74 38 L76 68 L54 68 Z" fill="#3b82f6" rx="6"/>
              <path d="M66 62 L98 62 L102 96" stroke="#1d4ed8" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
              <ellipse cx="105" cy="99" rx="9" ry="5" fill="#ff4d6d"/>
              <!-- Arm -->
              <path d="M70 44 L86 56" stroke="#ffd6a5" stroke-width="7" fill="none" stroke-linecap="round"/>
            </svg>`;
        }
        // bell
        return `<svg viewBox="0 0 140 110" class="examSvg" aria-label="bell">
          <path d="M26 36 Q18 46 26 56" stroke="#93c5fd" stroke-width="4" fill="none" stroke-linecap="round"/>
          <path d="M16 28 Q5 46 16 64" stroke="#93c5fd" stroke-width="4" fill="none" stroke-linecap="round"/>
          <path d="M114 36 Q122 46 114 56" stroke="#93c5fd" stroke-width="4" fill="none" stroke-linecap="round"/>
          <path d="M124 28 Q135 46 124 64" stroke="#93c5fd" stroke-width="4" fill="none" stroke-linecap="round"/>
          <circle cx="70" cy="20" r="6" fill="#ffd166"/>
          <path d="M44 74 C44 40 52 24 70 24 C88 24 96 40 96 74 L106 84 L34 84 Z" fill="#ffd166" stroke="#e6a800" stroke-width="3"/>
          <circle cx="70" cy="90" r="9" fill="#d97706"/>
        </svg>`;
    }

    // Crisp preposition scene SVGs with 3 themes so kids learn the spatial relation
    function renderPrepSVG(prep, theme = 0) {
        const subject = (cx, cy, s = 1) => {
            if (theme === 1) {
                // Red/gold star ball
                return `<g transform="translate(${cx},${cy}) scale(${s})">
                  <circle cx="0" cy="0" r="18" fill="#ff4d6d" stroke="#fff" stroke-width="2.5"/>
                  <path d="M-12 -10 Q0 -2 12 -10" stroke="#ffd166" stroke-width="3" fill="none"/>
                  <circle cx="-5" cy="-4" r="4" fill="rgba(255,255,255,0.45)"/>
                </g>`;
            }
            if (theme === 2) {
                // Cute mouse
                return `<g transform="translate(${cx},${cy}) scale(${s})">
                  <circle cx="-11" cy="-12" r="9" fill="#94a3b8"/>
                  <circle cx="11" cy="-12" r="9" fill="#94a3b8"/>
                  <circle cx="-11" cy="-12" r="5" fill="#fda4af"/>
                  <circle cx="11" cy="-12" r="5" fill="#fda4af"/>
                  <circle cx="0" cy="2" r="15" fill="#cbd5e1"/>
                  <circle cx="-5" cy="0" r="2.5" fill="#0f172a"/>
                  <circle cx="5" cy="0" r="2.5" fill="#0f172a"/>
                  <circle cx="0" cy="6" r="3" fill="#fb7185"/>
                </g>`;
            }
            // Cute orange cat (default)
            return `<g transform="translate(${cx},${cy}) scale(${s})">
              <polygon points="-14,-8 -17,-23 -4,-14" fill="#ff9f43"/>
              <polygon points="14,-8 17,-23 4,-14" fill="#ff9f43"/>
              <circle cx="0" cy="0" r="17" fill="#ff9f43"/>
              <circle cx="-6" cy="-2" r="2.6" fill="#0f172a"/>
              <circle cx="6" cy="-2" r="2.6" fill="#0f172a"/>
              <polygon points="0,3 -3,7 3,7" fill="#ff6b8b"/>
              <path d="M-5 10 Q0 14 5 10" stroke="#0f172a" stroke-width="2" fill="none" stroke-linecap="round"/>
            </g>`;
        };

        const table = (x, y, w, h) => `
          <rect x="${x}" y="${y}" width="${w}" height="12" rx="4" fill="#b67c38" stroke="#ffd166" stroke-width="2"/>
          <rect x="${x + 8}" y="${y + 12}" width="10" height="${h}" rx="3" fill="#8b5a2b"/>
          <rect x="${x + w - 18}" y="${y + 12}" width="10" height="${h}" rx="3" fill="#8b5a2b"/>
        `;

        const box = (x, y, w, h, open = false) => {
            if (!open) {
                return `
                  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#c68b47" stroke="#ffd166" stroke-width="2"/>
                  <line x1="${x}" y1="${y + 14}" x2="${x + w}" y2="${y + 14}" stroke="#8b5a2b" stroke-width="3"/>
                `;
            }
            return {
                back: `<polygon points="${x},${y} ${x + 14},${y - 14} ${x + w - 14},${y - 14} ${x + w},${y}" fill="#7c4d1e" stroke="#ffd166" stroke-width="2"/>`,
                front: `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#c68b47" stroke="#ffd166" stroke-width="2"/>`
            };
        };

        let inner = "";
        if (prep === "in") {
            const b = box(64, 72, 92, 56, true);
            inner = b.back + subject(110, 68, 1.15) + b.front;
        } else if (prep === "on") {
            inner = table(48, 76, 124, 46) + subject(110, 56, 1.15);
        } else if (prep === "under") {
            inner = table(44, 46, 132, 74) + subject(110, 102, 1.12);
        } else {
            // between
            inner = box(24, 68, 56, 56, false) + box(140, 68, 56, 56, false) + subject(110, 96, 1.15);
        }

        return `<svg viewBox="0 0 220 140" class="examPrepSvg" aria-label="${prep}">
          <line x1="14" y1="128" x2="206" y2="128" stroke="rgba(255,255,255,0.22)" stroke-width="3" stroke-linecap="round"/>
          ${inner}
        </svg>`;
    }

    // ---------- Progress / Persistence Helpers ----------

    function examState(p) {
        if (!p) return {};
        if (!p.examPrep3011 || typeof p.examPrep3011 !== "object") {
            p.examPrep3011 = {};
        }
        return p.examPrep3011;
    }

    function completedCount(p) {
        const es = examState(p);
        let c = QUESTS.filter(q => !!es[q.id]).length;
        if (es.mockDone) c++;
        return c;
    }

    function totalQuests() {
        return QUESTS.length + 1; // 6 topic quests + 1 mock exam
    }

    function completeQuest(questId, points, extraFn) {
        const p = ctx.getActiveProfile();
        if (!p) return;
        const es = examState(p);
        const firstTime = !es[questId];
        es[questId] = true;
        if (extraFn) extraFn(es);

        let earned = 0;
        let animal = null;
        if (firstTime) {
            earned = points;
            p.stats.points = (p.stats.points || 0) + earned;
            animal = ctx.getNextAnimalFor(`exam:${questId}`);
            p.animals.push(animal);
        }

        ctx.save();
        renderBoard();
        ctx.updateUI();
        ctx.showRewardOverlay({
            expr: ctx.t("examBadgeTitle"),
            points: earned,
            animal,
            firstTime
        });
    }

    // ---------- Board Rendering ----------

    function renderBoard() {
        const container = document.getElementById("examGrid");
        const progressEl = document.getElementById("examProgressCount");
        if (!container) return;
        const p = ctx.getActiveProfile();
        const es = examState(p);

        if (progressEl) {
            progressEl.textContent = `${completedCount(p)}/${totalQuests()}`;
        }

        container.innerHTML = "";

        // 6 Topic Quest Cards
        for (const q of QUESTS) {
            const done = !!es[q.id];
            const card = document.createElement("div");
            card.className = "examCard" + (done ? " done" : "");
            card.innerHTML = `
              <div class="examCardTop">
                <span class="examCardIcon">${q.icon}</span>
                <span class="examCardBadge ${done ? "done" : ""}">${done ? "✅ " + ctx.t("doneLabel") : "+" + q.pts + " " + ctx.t("pointsShort")}</span>
              </div>
              <div class="examCardTitle">${ctx.t(q.titleKey)}</div>
              <div class="examCardDesc">${ctx.t(q.descKey)}</div>
              <div class="examCardActions">
                ${q.hasLearn ? `<button class="btn examLearnBtn" type="button">${ctx.t("examLearnBtn")}</button>` : ""}
                <button class="btn primary examPlayBtn" type="button">${done ? ctx.t("replayLabel") : ctx.t("playLabel")}</button>
              </div>
            `;
            if (q.hasLearn) {
                card.querySelector(".examLearnBtn").addEventListener("click", () => openLearn(q.id));
            }
            card.querySelector(".examPlayBtn").addEventListener("click", () => openGame(q.id));
            container.appendChild(card);
        }

        // Grand Mock Test Card
        const mockDone = !!es.mockDone;
        const best = es.mockBest || 0;
        const boss = document.createElement("div");
        boss.className = "examCard examBossCard" + (mockDone ? " done" : "");
        boss.innerHTML = `
          <div class="examBossLeft">
            <div class="examCardIcon" style="font-size:44px;">🏆</div>
            <div>
              <div class="examCardTitle" style="font-size:20px;">${ctx.t("examMockTitle")}</div>
              <div class="examCardDesc">${ctx.t("examMockDesc")}${mockDone ? ` · <b>${ctx.t("examBestScore", { best, total: 12 })}</b>` : ""}</div>
            </div>
          </div>
          <div class="examCardActions" style="margin-top:0;">
            <span class="examCardBadge ${mockDone ? "done" : ""}">${mockDone ? "✅ " + ctx.t("doneLabel") : "+" + MOCK_POINTS + " " + ctx.t("pointsShort")}</span>
            <button class="btn warn examPlayBtn" type="button" style="font-size:15px; padding:12px 20px;">
              ${mockDone ? ctx.t("examMockReplayBtn") : ctx.t("examMockStartBtn")}
            </button>
          </div>
        `;
        boss.querySelector(".examPlayBtn").addEventListener("click", openMockTest);
        container.appendChild(boss);
    }

    // ---------- Learn Studios (Modal) ----------

    function openLearn(id) {
        ctx.initAudio();
        if (id === "q1") return openLearnLetters();
        if (id === "q2") return openLearnColors();
        if (id === "q3") return openLearnPrepositions();
        if (id === "q4a") return openLearnVocab();
        if (id === "q5") return openLearnReading();
    }

    // Topic 1 Learn: Interactive 10-letter sound + dual Canvas tracing (Upper + Lower)
    function openLearnLetters() {
        let selectedIdx = 0;
        let brushColor = "#ffd166";

        ctx.openExamModal({
            title: ctx.t("examQ1LearnTitle"),
            instr: ctx.t("examQ1LearnInstr"),
            helpText: ctx.t("examQ1LearnHelp"),
            wide: true,
            render: (container, progressPill) => {
                container.innerHTML = `
                  <div class="examLearnWrap">
                    <div class="examLetterBar ltrText" id="exLetterBar"></div>
                    <div class="examLetterStudio">
                      <div class="examLetterInfo">
                        <div class="examBigPair ltrText" id="exBigPair">A a</div>
                        <div class="examSoundChip" id="exSoundHint"></div>
                        <button class="btn primary" id="exSpeakLetterBtn" type="button" style="width:100%;">🔊 ${ctx.t("examHearLetter")}</button>
                      </div>
                      <div class="examCanvasesWrap">
                        <div class="examCanvasCol">
                          <div class="tiny">${ctx.t("examUpperLabel")}</div>
                          <canvas id="exCanvasUpper" width="170" height="170" class="traceCanvas"></canvas>
                          <button class="btn tiny" id="exClearUpper" type="button">✨ ${ctx.t("examClearBtn")}</button>
                        </div>
                        <div class="examCanvasCol">
                          <div class="tiny">${ctx.t("examLowerLabel")}</div>
                          <canvas id="exCanvasLower" width="170" height="170" class="traceCanvas"></canvas>
                          <button class="btn tiny" id="exClearLower" type="button">✨ ${ctx.t("examClearBtn")}</button>
                        </div>
                      </div>
                    </div>
                    <div class="examColorDots" id="exBrushColors">
                      ${["#ffd166", "#2bd576", "#ff66b2", "#38bdf8"].map(c =>
                        `<button type="button" class="brushDot ${c === brushColor ? "active" : ""}" data-c="${c}" style="background:${c};"></button>`
                      ).join("")}
                    </div>
                  </div>
                `;

                const bar = container.querySelector("#exLetterBar");
                const bigPair = container.querySelector("#exBigPair");
                const soundHint = container.querySelector("#exSoundHint");
                const cUpper = container.querySelector("#exCanvasUpper");
                const cLower = container.querySelector("#exCanvasLower");

                const drawGuide = (canvas, char) => {
                    const g = canvas.getContext("2d");
                    g.clearRect(0, 0, canvas.width, canvas.height);
                    // Guide lines (notebook lines!)
                    g.save();
                    g.strokeStyle = "rgba(255,255,255,0.10)";
                    g.lineWidth = 1.5;
                    g.setLineDash([5, 5]);
                    [42, 85, 132].forEach(y => {
                        g.beginPath(); g.moveTo(10, y); g.lineTo(160, y); g.stroke();
                    });
                    g.restore();
                    // Faint guide glyph
                    g.save();
                    g.font = "900 120px system-ui, Segoe UI, Arial, sans-serif";
                    g.textAlign = "center";
                    g.textBaseline = "middle";
                    g.fillStyle = "rgba(255, 255, 255, 0.13)";
                    g.fillText(char, canvas.width / 2, canvas.height / 2 + 6);
                    g.setLineDash([4, 4]);
                    g.strokeStyle = "rgba(255, 209, 102, 0.35)";
                    g.lineWidth = 2;
                    g.strokeText(char, canvas.width / 2, canvas.height / 2 + 6);
                    g.restore();
                };

                const setupCanvas = (canvas) => {
                    const g = canvas.getContext("2d");
                    let drawing = false;
                    let last = null;
                    const pt = (e) => {
                        const r = canvas.getBoundingClientRect();
                        return {
                            x: (e.clientX - r.left) * (canvas.width / r.width),
                            y: (e.clientY - r.top) * (canvas.height / r.height)
                        };
                    };
                    canvas.addEventListener("pointerdown", (e) => {
                        e.preventDefault();
                        canvas.setPointerCapture(e.pointerId);
                        drawing = true;
                        last = pt(e);
                        g.fillStyle = brushColor;
                        g.beginPath();
                        g.arc(last.x, last.y, 4.5, 0, Math.PI * 2);
                        g.fill();
                    });
                    canvas.addEventListener("pointermove", (e) => {
                        if (!drawing) return;
                        const p = pt(e);
                        g.strokeStyle = brushColor;
                        g.lineWidth = 9;
                        g.lineCap = "round";
                        g.lineJoin = "round";
                        g.beginPath();
                        g.moveTo(last.x, last.y);
                        g.lineTo(p.x, p.y);
                        g.stroke();
                        last = p;
                    });
                    const stop = () => { drawing = false; last = null; };
                    canvas.addEventListener("pointerup", stop);
                    canvas.addEventListener("pointercancel", stop);
                };

                setupCanvas(cUpper);
                setupCanvas(cLower);

                const selectLetter = (i) => {
                    selectedIdx = i;
                    const item = EXAM_LETTERS[i];
                    bar.querySelectorAll("button").forEach((b, bi) => b.classList.toggle("active", bi === i));
                    bigPair.textContent = `${item.u} ${item.l}`;
                    soundHint.innerHTML = `
                      <div>צליל: <b style="color:var(--accent);">${ctx.escapeHtml(item.heSound)}</b></div>
                      <div style="margin-top:4px;">${item.emoji} <span class="ltrText">${ctx.escapeHtml(item.cue)}</span> (${ctx.escapeHtml(item.heWord)})</div>
                    `;
                    drawGuide(cUpper, item.u);
                    drawGuide(cLower, item.l);
                    progressPill.textContent = `${i + 1} / ${EXAM_LETTERS.length}`;
                    ctx.speakText(`${item.u}. ${item.cue}`);
                };

                EXAM_LETTERS.forEach((item, i) => {
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.className = "btn examLetterChip";
                    btn.textContent = item.u + item.l;
                    btn.addEventListener("click", () => selectLetter(i));
                    bar.appendChild(btn);
                });

                container.querySelector("#exSpeakLetterBtn").addEventListener("click", () => {
                    const item = EXAM_LETTERS[selectedIdx];
                    ctx.speakText(`${item.u}. ${item.cue}`);
                });
                container.querySelector("#exClearUpper").addEventListener("click", () => drawGuide(cUpper, EXAM_LETTERS[selectedIdx].u));
                container.querySelector("#exClearLower").addEventListener("click", () => drawGuide(cLower, EXAM_LETTERS[selectedIdx].l));

                container.querySelectorAll(".brushDot").forEach(dot => {
                    dot.addEventListener("click", () => {
                        brushColor = dot.dataset.c;
                        container.querySelectorAll(".brushDot").forEach(d => d.classList.toggle("active", d === dot));
                    });
                });

                selectLetter(0);
            }
        });
    }

    // Topic 2 Learn: Colors Listen & Tap Board
    function openLearnColors() {
        let hideEnglish = true;
        ctx.openExamModal({
            title: ctx.t("examQ2LearnTitle"),
            instr: ctx.t("examQ2LearnInstr"),
            helpText: ctx.t("examQ2LearnHelp"),
            wide: true,
            render: (container, progressPill) => {
                container.innerHTML = `
                  <div class="examLearnWrap">
                    <div style="display:flex; justify-content:center; margin-bottom:10px;">
                      <button class="btn tiny" id="toggleEngColorBtn" type="button">👁️ ${ctx.t("examShowEngWords")}</button>
                    </div>
                    <div class="examColorsGrid" id="exColorsLearnGrid"></div>
                  </div>
                `;
                const grid = container.querySelector("#exColorsLearnGrid");
                const toggleBtn = container.querySelector("#toggleEngColorBtn");
                const renderCards = () => {
                    grid.innerHTML = "";
                    for (const c of EXAM_COLORS) {
                        const tile = document.createElement("button");
                        tile.type = "button";
                        tile.className = "examColorTile";
                        tile.style.background = c.hex;
                        tile.style.borderColor = c.border;
                        tile.style.color = c.textDark ? "#0f172a" : "#ffffff";
                        tile.innerHTML = `
                          <div class="ecSpeak">🔊</div>
                          <div class="ecHe">${ctx.escapeHtml(c.he)}</div>
                          <div class="ecEn ltrText" style="display:${hideEnglish ? "none" : "block"};">${ctx.escapeHtml(c.w)}</div>
                        `;
                        tile.addEventListener("click", () => {
                            ctx.speakText(c.w);
                            tile.classList.remove("pop");
                            void tile.offsetWidth;
                            tile.classList.add("pop");
                            progressPill.textContent = `${c.w} = ${c.he}`;
                        });
                        grid.appendChild(tile);
                    }
                };
                toggleBtn.addEventListener("click", () => {
                    hideEnglish = !hideEnglish;
                    toggleBtn.textContent = hideEnglish ? `👁️ ${ctx.t("examShowEngWords")}` : `🙈 ${ctx.t("examHideEngWords")}`;
                    renderCards();
                });
                progressPill.textContent = `9 ${ctx.t("examColorsCount")}`;
                renderCards();
            }
        });
    }

    // Topic 3 Learn: Prepositions Picture Explorer
    function openLearnPrepositions() {
        let theme = 0;
        ctx.openExamModal({
            title: ctx.t("examQ3LearnTitle"),
            instr: ctx.t("examQ3LearnInstr"),
            helpText: ctx.t("examQ3LearnHelp"),
            wide: true,
            render: (container, progressPill) => {
                container.innerHTML = `
                  <div class="examLearnWrap">
                    <div style="display:flex; justify-content:center; margin-bottom:10px;">
                      <button class="btn tiny" id="exSwitchSceneBtn" type="button">🎭 ${ctx.t("examSwitchScene")}</button>
                    </div>
                    <div class="examPrepGrid" id="exPrepLearnGrid"></div>
                  </div>
                `;
                const grid = container.querySelector("#exPrepLearnGrid");
                const renderPrep = () => {
                    grid.innerHTML = "";
                    for (const pr of EXAM_PREPOSITIONS) {
                        const card = document.createElement("button");
                        card.type = "button";
                        card.className = "examPrepCard";
                        card.innerHTML = `
                          ${renderPrepSVG(pr.w, theme)}
                          <div class="epWord ltrText">${ctx.escapeHtml(pr.w)}</div>
                          <div class="epHe">${ctx.escapeHtml(pr.he)} 🔊</div>
                        `;
                        card.addEventListener("click", () => {
                            ctx.speakText(pr.w);
                            progressPill.textContent = `${pr.w} = ${pr.he}`;
                        });
                        grid.appendChild(card);
                    }
                };
                container.querySelector("#exSwitchSceneBtn").addEventListener("click", () => {
                    theme = (theme + 1) % 3;
                    renderPrep();
                });
                progressPill.textContent = "in · on · under · between";
                renderPrep();
            }
        });
    }

    // Topic 4 Learn: All 15 Vocabulary Flashcards
    function openLearnVocab() {
        ctx.openExamModal({
            title: ctx.t("examQ4LearnTitle"),
            instr: ctx.t("examQ4LearnInstr"),
            helpText: ctx.t("examQ4LearnHelp"),
            wide: true,
            render: (container, progressPill) => {
                container.innerHTML = `<div class="examVocabGrid" id="exVocabLearnGrid"></div>`;
                const grid = container.querySelector("#exVocabLearnGrid");
                for (const v of EXAM_VOCAB) {
                    const card = document.createElement("button");
                    card.type = "button";
                    card.className = "examVocabCard";
                    const rest = v.w.slice(1);
                    card.innerHTML = `
                      <div class="evVisual">${renderVisualBadge(v)}</div>
                      <div class="evWord ltrText"><span class="evFirst">${ctx.escapeHtml(v.letter)}</span>${ctx.escapeHtml(rest)}</div>
                      <div class="evHe">${ctx.escapeHtml(v.he)}</div>
                    `;
                    card.addEventListener("click", () => {
                        ctx.speakText(v.w);
                        progressPill.textContent = `${v.w} (${v.letter}) = ${v.he}`;
                    });
                    grid.appendChild(card);
                }
                progressPill.textContent = `${EXAM_VOCAB.length} ${ctx.t("examWordsCount")}`;
            }
        });
    }

    // Topic 5 Learn: Reading Workshop (sat, mat, cat, bell)
    function openLearnReading() {
        ctx.openExamModal({
            title: ctx.t("examQ5LearnTitle"),
            instr: ctx.t("examQ5LearnInstr"),
            helpText: ctx.t("examQ5LearnHelp"),
            wide: true,
            render: (container, progressPill) => {
                container.innerHTML = `<div class="examPrepGrid" id="exReadLearnGrid"></div>`;
                const grid = container.querySelector("#exReadLearnGrid");
                for (const r of EXAM_READING) {
                    const card = document.createElement("button");
                    card.type = "button";
                    card.className = "examPrepCard";
                    const phonics = r.parts.map(pt => `<span class="phonPart">${ctx.escapeHtml(pt)}</span>`).join(" · ");
                    card.innerHTML = `
                      ${renderReadingSVG(r.w)}
                      <div class="epPhonics ltrText">${phonics}</div>
                      <div class="epWord ltrText">${ctx.escapeHtml(r.w)}</div>
                      <div class="epHe">${ctx.escapeHtml(r.he)} 🔊</div>
                    `;
                    card.addEventListener("click", () => {
                        ctx.speakText(r.w);
                        progressPill.textContent = `${r.w} = ${r.he}`;
                    });
                    grid.appendChild(card);
                }
                progressPill.textContent = "sat · mat · cat · bell";
            }
        });
    }

    // ---------- Reusable Quiz Runner Engine ----------

    // Runs a sequence of question objects inside #levelContainer.
    // Each question: { promptHtml, onMount?(box), speakOnStart?, choices?, renderChoices?(wrap, answerFn), isCorrect?(val), feedbackText? }
    function runQuestionRunner({ title, instr, helpText, questions, wide = false, isMock = false, onFinish }) {
        let idx = 0;
        let locked = false;
        let firstTryCorrect = 0;
        let roundHadMistake = false;
        const mistakes = [];

        ctx.openExamModal({
            title,
            instr,
            helpText,
            wide,
            render: (container, progressPill) => {
                const showQ = () => {
                    locked = false;
                    roundHadMistake = false;
                    const q = questions[idx];
                    progressPill.textContent = ctx.t("examProgress", { i: idx + 1, n: questions.length });
                    container.innerHTML = `
                      <div class="examQuizWrap">
                        <div class="examPromptBox" id="exPromptBox">${q.promptHtml}</div>
                        <div class="examFeedback" id="exFeedback"></div>
                        <div class="examChoicesGrid ${q.gridClass || ""}" id="exChoices"></div>
                      </div>
                    `;
                    const promptBox = container.querySelector("#exPromptBox");
                    const feedbackEl = container.querySelector("#exFeedback");
                    const choicesEl = container.querySelector("#exChoices");

                    if (q.onMount) q.onMount(promptBox, choicesEl);
                    if (q.speakOnStart) ctx.speakText(q.speakOnStart);

                    const handlePick = (el, val) => {
                        if (locked) return;
                        if (q.onChoiceTap) q.onChoiceTap(val);

                        const ok = q.isCorrect ? q.isCorrect(val) : !!val.correct;
                        if (ok) {
                            locked = true;
                            ctx.playSound("success");
                            el.classList.add("correct");
                            if (!roundHadMistake) firstTryCorrect++;
                            if (q.speakOnCorrect) ctx.speakText(q.speakOnCorrect);
                            feedbackEl.innerHTML = `<span class="goodMsg">⭐ ${q.successText || ctx.t("examGreat")}</span>`;
                            setTimeout(() => {
                                idx++;
                                if (idx >= questions.length) {
                                    onFinish({ total: questions.length, firstTryCorrect, mistakes });
                                } else {
                                    showQ();
                                }
                            }, q.delayMs || 950);
                        } else {
                            ctx.playSound("error");
                            if (!roundHadMistake) {
                                roundHadMistake = true;
                                if (isMock) mistakes.push(q.reviewLine || "");
                            }
                            el.classList.add("wrong");
                            setTimeout(() => el.classList.remove("wrong"), 450);
                            if (isMock) {
                                // In mock mode, still encourage and show hint or let them retry
                                feedbackEl.innerHTML = `<span class="badMsg">${ctx.t("examTryAgain")}</span>`;
                            } else {
                                feedbackEl.innerHTML = `<span class="badMsg">${ctx.t("examTryAgain")}</span>`;
                            }
                        }
                    };

                    if (q.renderCustom) {
                        q.renderCustom(choicesEl, feedbackEl, () => {
                            if (locked) return;
                            locked = true;
                            ctx.playSound("success");
                            if (!roundHadMistake) firstTryCorrect++;
                            if (q.speakOnCorrect) ctx.speakText(q.speakOnCorrect);
                            feedbackEl.innerHTML = `<span class="goodMsg">⭐ ${q.successText || ctx.t("examGreat")}</span>`;
                            setTimeout(() => {
                                idx++;
                                if (idx >= questions.length) {
                                    onFinish({ total: questions.length, firstTryCorrect, mistakes });
                                } else {
                                    showQ();
                                }
                            }, 950);
                        }, () => {
                            if (!roundHadMistake) {
                                roundHadMistake = true;
                                if (isMock) mistakes.push(q.reviewLine || "");
                            }
                        });
                        return;
                    }

                    for (const ch of q.choices) {
                        const btn = document.createElement("button");
                        btn.type = "button";
                        btn.className = "examChoiceBtn " + (ch.cls || "");
                        if (ch.style) btn.setAttribute("style", ch.style);
                        btn.innerHTML = ch.html;
                        btn.addEventListener("click", () => handlePick(btn, ch));
                        choicesEl.appendChild(btn);
                    }
                };

                showQ();
            }
        });
    }

    // ---------- Question Builders (Shared between Quests & Mock Exam) ----------

    const CONFUSABLE_LOWER = {
        A: ["a", "e", "o", "d"],
        B: ["b", "d", "p", "l"],
        C: ["c", "e", "s", "a"],
        D: ["d", "b", "p", "a"],
        E: ["e", "a", "c", "f"],
        F: ["f", "t", "l", "e"],
        L: ["l", "t", "f", "i"],
        M: ["m", "n", "w", "s"],
        S: ["s", "c", "z", "a"],
        T: ["t", "l", "f", "b"],
    };

    function makeLetterCaseQuestion(item) {
        const lowerPool = CONFUSABLE_LOWER[item.u] || [item.l, "a", "b", "t"];
        const choices = ctx.shuffle(lowerPool).map(ch => ({
            html: `<span class="ltrText" style="font-size:36px; font-weight:1000;">${ch}</span>`,
            correct: ch === item.l,
        }));
        return {
            promptHtml: `
              <div class="examQLabel">${ctx.t("examMatchLowerPrompt")}</div>
              <div class="examHeroGlyph ltrText">${item.u}</div>
            `,
            choices,
            gridClass: "cols4",
            speakOnCorrect: item.u,
            successText: `${item.u} = ${item.l}`,
            reviewLine: `${item.u} → ${item.l} (${item.cue})`,
        };
    }

    function makeLetterSoundQuestion(item) {
        const distractors = ctx.shuffle(EXAM_LETTERS.filter(x => x.u !== item.u)).slice(0, 3);
        const choices = ctx.shuffle([item, ...distractors]).map(x => ({
            html: `<span class="ltrText" style="font-size:28px; font-weight:1000;">${x.u} ${x.l}</span>`,
            correct: x.u === item.u,
        }));
        return {
            promptHtml: `
              <div class="examQLabel">${ctx.t("examLetterSoundPrompt")}</div>
              <div style="display:flex; align-items:center; justify-content:center; gap:12px; flex-wrap:wrap; margin-top:6px;">
                <button class="btn primary exReplayBtn" type="button" style="font-size:18px; padding:12px 20px;">🔊 ${ctx.t("examHearSound")}</button>
                <span class="pill" style="font-size:16px;">צליל: <b style="color:var(--accent); font-size:20px;">${ctx.escapeHtml(item.heSound)}</b></span>
              </div>
            `,
            onMount: (box) => {
                box.querySelector(".exReplayBtn").addEventListener("click", () => ctx.speakText(item.cue));
            },
            speakOnStart: item.cue,
            choices,
            gridClass: "cols2",
            speakOnCorrect: `${item.u}. ${item.cue}`,
            successText: `${item.u} ${item.l} — ${item.cue} ${item.emoji}`,
            reviewLine: `${item.u} ${item.l} (${item.heSound} - ${item.cue})`,
        };
    }

    function makeColorListeningQuestion(c) {
        const hasVoice = ctx.hasSpeechVoice();
        const choices = ctx.shuffle(EXAM_COLORS).map(opt => ({
            html: `<div class="ecQuizHe">${ctx.escapeHtml(opt.he)}</div>`,
            cls: "examColorChoice",
            style: `background:${opt.hex}; border-color:${opt.border}; color:${opt.textDark ? "#0f172a" : "#ffffff"};`,
            correct: opt.w === c.w,
        }));
        return {
            promptHtml: `
              <div class="examQLabel">${ctx.t("examColorListenPrompt")}</div>
              <div style="display:flex; align-items:center; justify-content:center; gap:10px; flex-wrap:wrap; margin-top:8px;">
                <button class="btn primary exReplayBtn" type="button" style="font-size:20px; padding:12px 26px;">🔊 ${ctx.t("examHearColor")}</button>
                ${!hasVoice ? `<span class="pill" style="color:var(--warn);">🔇 ${ctx.t("examNoVoiceHint")}: <b class="ltrText">${ctx.escapeHtml(c.w)}</b></span>` : ""}
              </div>
            `,
            onMount: (box) => {
                box.querySelector(".exReplayBtn").addEventListener("click", () => ctx.speakText(c.w));
            },
            speakOnStart: c.w,
            choices,
            gridClass: "cols3",
            speakOnCorrect: c.w,
            successText: `${c.w} = ${c.he}`,
            reviewLine: `${c.w} = ${c.he}`,
        };
    }

    function makePrepPicToWordQuestion(pr, theme) {
        const choices = ctx.shuffle(EXAM_PREPOSITIONS).map(opt => ({
            html: `<div class="ltrText" style="font-size:24px; font-weight:1000;">${opt.w}</div>`,
            correct: opt.w === pr.w,
        }));
        return {
            promptHtml: `
              <div class="examQLabel">${ctx.t("examPrepPicPrompt")}</div>
              <div class="examStageBox">${renderPrepSVG(pr.w, theme)}</div>
            `,
            choices,
            gridClass: "cols2",
            speakOnCorrect: pr.w,
            successText: `${pr.w} = ${pr.he}`,
            reviewLine: `${pr.w} = ${pr.he}`,
        };
    }

    function makePrepWordToPicQuestion(pr, theme) {
        const choices = ctx.shuffle(EXAM_PREPOSITIONS).map(opt => ({
            html: `${renderPrepSVG(opt.w, theme)}`,
            cls: "examSvgChoice",
            correct: opt.w === pr.w,
        }));
        return {
            promptHtml: `
              <div class="examQLabel">${ctx.t("examPrepWordPrompt")}</div>
              <div style="display:flex; align-items:center; justify-content:center; gap:12px; margin-top:6px;">
                <span class="examHeroWord ltrText">${pr.w}</span>
                <button class="btn tiny exReplayBtn" type="button">🔊</button>
              </div>
            `,
            onMount: (box) => {
                box.querySelector(".exReplayBtn").addEventListener("click", () => ctx.speakText(pr.w));
            },
            speakOnStart: pr.w,
            choices,
            gridClass: "cols2",
            speakOnCorrect: pr.w,
            successText: `${pr.w} = ${pr.he}`,
            reviewLine: `${pr.w} = ${pr.he}`,
        };
    }

    function makeVocabMeaningQuestion(v, reverse = false) {
        const distractors = ctx.shuffle(EXAM_VOCAB.filter(x => x.w !== v.w)).slice(0, 3);
        const pool = ctx.shuffle([v, ...distractors]);
        if (!reverse) {
            return {
                promptHtml: `
                  <div class="examQLabel">${ctx.t("examVocabMeaningPrompt")}</div>
                  <div style="display:flex; align-items:center; justify-content:center; gap:12px; margin-top:6px;">
                    <span class="examHeroWord ltrText">${ctx.escapeHtml(v.w)}</span>
                    <button class="btn tiny exReplayBtn" type="button">🔊</button>
                  </div>
                `,
                onMount: (box) => {
                    box.querySelector(".exReplayBtn").addEventListener("click", () => ctx.speakText(v.w));
                },
                speakOnStart: v.w,
                choices: pool.map(opt => ({
                    html: `<div style="display:flex; flex-direction:column; align-items:center; gap:4px;">
                             ${renderVisualBadge(opt)}
                             <div style="font-size:15px; font-weight:900;">${ctx.escapeHtml(opt.he)}</div>
                           </div>`,
                    correct: opt.w === v.w,
                })),
                gridClass: "cols2",
                speakOnCorrect: v.w,
                successText: `${v.w} = ${v.he}`,
                reviewLine: `${v.w} = ${v.he}`,
            };
        }
        return {
            promptHtml: `
              <div class="examQLabel">${ctx.t("examVocabPickWordPrompt")}</div>
              <div style="display:flex; align-items:center; justify-content:center; gap:10px; margin-top:6px;">
                ${renderVisualBadge(v, "lg")}
                <span style="font-size:24px; font-weight:1000; color:var(--accent);">${ctx.escapeHtml(v.he)}</span>
              </div>
            `,
            choices: pool.map(opt => ({
                html: `<span class="ltrText" style="font-size:22px; font-weight:1000;">${ctx.escapeHtml(opt.w)}</span>`,
                correct: opt.w === v.w,
            })),
            gridClass: "cols2",
            speakOnCorrect: v.w,
            successText: `${v.w} = ${v.he}`,
            reviewLine: `${v.w} = ${v.he}`,
        };
    }

    function makeVocabStartLetterQuestion(v) {
        const choices = EXAM_LETTERS.map(l => ({
            html: `<span class="ltrText" style="font-size:22px; font-weight:1000;">${l.u} ${l.l}</span>`,
            correct: l.u === v.letter,
        }));
        return {
            promptHtml: `
              <div class="examQLabel">${ctx.t("examStartLetterPrompt")}</div>
              <div style="display:flex; align-items:center; justify-content:center; gap:12px; flex-wrap:wrap; margin-top:6px;">
                ${renderVisualBadge(v, "lg")}
                <span style="font-size:24px; font-weight:1000; color:var(--accent);">${ctx.escapeHtml(v.he)}</span>
                <button class="btn tiny exReplayBtn" type="button">🔊</button>
              </div>
            `,
            onMount: (box) => {
                box.querySelector(".exReplayBtn").addEventListener("click", () => ctx.speakText(v.w));
            },
            speakOnStart: v.w,
            choices,
            gridClass: "cols5",
            speakOnCorrect: v.w,
            successText: `${v.letter} — ${v.w} (${v.he})`,
            reviewLine: `${v.w} (${v.he}) → ${v.letter}`,
        };
    }

    // Reading: silent word first -> pick matching picture + Hebrew (never speaks before picking!)
    function makeReadingMatchQuestion(r) {
        const choices = ctx.shuffle(EXAM_READING).map(opt => ({
            html: `<div style="display:flex; flex-direction:column; align-items:center; gap:4px;">
                     ${renderReadingSVG(opt.w)}
                     <div style="font-size:15px; font-weight:900;">${ctx.escapeHtml(opt.he)}</div>
                   </div>`,
            cls: "examSvgChoice",
            correct: opt.w === r.w,
        }));
        return {
            promptHtml: `
              <div class="examQLabel">${ctx.t("examReadMatchPrompt")}</div>
              <div class="examHeroWord ltrText" style="font-size:52px; margin-top:4px;">${ctx.escapeHtml(r.w)}</div>
            `,
            choices,
            gridClass: "cols2",
            speakOnCorrect: r.w,
            successText: `${r.w} = ${r.he}`,
            reviewLine: `${r.w} = ${r.he}`,
        };
    }

    // Reading: build the word from scrambled letter tiles
    function makeReadingBuildQuestion(r) {
        const lettersNeeded = r.w.split("");
        const extra = ctx.pick(["a", "b", "c", "m", "s", "t", "e", "l"].filter(x => !lettersNeeded.includes(x)));
        const bank = ctx.shuffle([...lettersNeeded, extra]);

        return {
            promptHtml: `
              <div class="examQLabel">${ctx.t("examReadBuildPrompt")}</div>
              <div style="display:flex; align-items:center; justify-content:center; gap:12px; margin-top:4px;">
                ${renderReadingSVG(r.w)}
                <div style="font-size:22px; font-weight:1000; color:var(--accent);">${ctx.escapeHtml(r.he)}</div>
              </div>
            `,
            speakOnCorrect: r.w,
            successText: `${r.w} = ${r.he}`,
            reviewLine: `${r.he} → ${r.w}`,
            renderCustom: (wrap, feedbackEl, onWin, onMistake) => {
                wrap.className = "examBuildWrap";
                let typed = [];
                const slotsEl = document.createElement("div");
                slotsEl.className = "examSlots ltrText";
                const bankEl = document.createElement("div");
                bankEl.className = "examTileBank ltrText";
                const resetBtn = document.createElement("button");
                resetBtn.type = "button";
                resetBtn.className = "btn tiny";
                resetBtn.textContent = "↩️ " + ctx.t("examClearBtn");

                const usedIndices = new Set();
                const renderBuild = () => {
                    slotsEl.innerHTML = "";
                    for (let i = 0; i < lettersNeeded.length; i++) {
                        const s = document.createElement("div");
                        s.className = "examSlot" + (typed[i] ? " filled" : "");
                        s.textContent = typed[i] || "";
                        slotsEl.appendChild(s);
                    }
                    bankEl.innerHTML = "";
                    bank.forEach((ch, bi) => {
                        const b = document.createElement("button");
                        b.type = "button";
                        b.className = "btn examTileLetter";
                        b.textContent = ch;
                        b.disabled = usedIndices.has(bi);
                        b.addEventListener("click", () => {
                            if (typed.length >= lettersNeeded.length) return;
                            usedIndices.add(bi);
                            typed.push(ch);
                            renderBuild();
                            if (typed.length === lettersNeeded.length) {
                                if (typed.join("") === r.w) {
                                    onWin();
                                } else {
                                    ctx.playSound("error");
                                    onMistake();
                                    slotsEl.classList.add("wrong");
                                    feedbackEl.innerHTML = `<span class="badMsg">${ctx.t("examTryAgain")}</span>`;
                                    setTimeout(() => {
                                        slotsEl.classList.remove("wrong");
                                        typed = [];
                                        usedIndices.clear();
                                        renderBuild();
                                    }, 500);
                                }
                            }
                        });
                        bankEl.appendChild(b);
                    });
                };

                resetBtn.addEventListener("click", () => {
                    typed = [];
                    usedIndices.clear();
                    renderBuild();
                });

                wrap.appendChild(slotsEl);
                wrap.appendChild(bankEl);
                wrap.appendChild(resetBtn);
                renderBuild();
            }
        };
    }

    // ---------- Open Specific Games ----------

    function openGame(id) {
        ctx.initAudio();
        const qDef = QUESTS.find(x => x.id === id);
        if (!qDef) return;

        if (id === "q1") {
            const shuffled = ctx.shuffle(EXAM_LETTERS);
            const questions = [
                ...shuffled.slice(0, 5).map(makeLetterCaseQuestion),
                ...shuffled.slice(5, 10).map(makeLetterSoundQuestion),
            ];
            runQuestionRunner({
                title: ctx.t(qDef.titleKey),
                instr: ctx.t("examQ1GameInstr"),
                helpText: ctx.t("examQ1GameHelp"),
                questions: ctx.shuffle(questions),
                onFinish: () => completeQuest("q1", qDef.pts),
            });
        } else if (id === "q2") {
            const questions = ctx.shuffle(EXAM_COLORS).map(makeColorListeningQuestion);
            runQuestionRunner({
                title: ctx.t(qDef.titleKey),
                instr: ctx.t("examQ2GameInstr"),
                helpText: ctx.t("examQ2GameHelp"),
                questions,
                onFinish: () => completeQuest("q2", qDef.pts),
            });
        } else if (id === "q3") {
            const prepList = ctx.shuffle([...EXAM_PREPOSITIONS, ...EXAM_PREPOSITIONS]);
            const questions = prepList.map((pr, i) =>
                i % 2 === 0 ? makePrepPicToWordQuestion(pr, i % 3) : makePrepWordToPicQuestion(pr, i % 3)
            );
            runQuestionRunner({
                title: ctx.t(qDef.titleKey),
                instr: ctx.t("examQ3GameInstr"),
                helpText: ctx.t("examQ3GameHelp"),
                questions,
                onFinish: () => completeQuest("q3", qDef.pts),
            });
        } else if (id === "q4a") {
            const questions = ctx.shuffle(EXAM_VOCAB).map((v, i) => makeVocabMeaningQuestion(v, i % 3 === 0));
            runQuestionRunner({
                title: ctx.t(qDef.titleKey),
                instr: ctx.t("examQ4aGameInstr"),
                helpText: ctx.t("examQ4aGameHelp"),
                questions,
                onFinish: () => completeQuest("q4a", qDef.pts),
            });
        } else if (id === "q4b") {
            const questions = ctx.shuffle(EXAM_VOCAB).map(makeVocabStartLetterQuestion);
            runQuestionRunner({
                title: ctx.t(qDef.titleKey),
                instr: ctx.t("examQ4bGameInstr"),
                helpText: ctx.t("examQ4bGameHelp"),
                questions,
                onFinish: () => completeQuest("q4b", qDef.pts),
            });
        } else if (id === "q5") {
            const questions = [
                ...ctx.shuffle(EXAM_READING).map(makeReadingMatchQuestion),
                ...ctx.shuffle(EXAM_READING).map(makeReadingBuildQuestion),
            ];
            runQuestionRunner({
                title: ctx.t(qDef.titleKey),
                instr: ctx.t("examQ5GameInstr"),
                helpText: ctx.t("examQ5GameHelp"),
                questions,
                onFinish: () => completeQuest("q5", qDef.pts),
            });
        }
    }

    // ---------- Grand Mock Exam (12 Mixed Questions Across All 5 Topics) ----------

    function openMockTest() {
        ctx.initAudio();
        const letters = ctx.shuffle(EXAM_LETTERS);
        const colors = ctx.shuffle(EXAM_COLORS);
        const preps = ctx.shuffle(EXAM_PREPOSITIONS);
        const vocab = ctx.shuffle(EXAM_VOCAB);
        const reading = ctx.shuffle(EXAM_READING);

        const questions = [
            makeLetterCaseQuestion(letters[0]),
            makeLetterSoundQuestion(letters[1]),
            makeColorListeningQuestion(colors[0]),
            makeColorListeningQuestion(colors[1]),
            makeColorListeningQuestion(colors[2]),
            makePrepPicToWordQuestion(preps[0], 0),
            makePrepWordToPicQuestion(preps[1], 1),
            makeVocabMeaningQuestion(vocab[0], false),
            makeVocabMeaningQuestion(vocab[1], true),
            makeVocabStartLetterQuestion(vocab[2]),
            makeReadingMatchQuestion(reading[0]),
            makeReadingMatchQuestion(reading[1]),
        ];

        runQuestionRunner({
            title: ctx.t("examMockTitle"),
            instr: ctx.t("examMockInstr"),
            helpText: ctx.t("examMockHelp"),
            questions,
            wide: true,
            isMock: true,
            onFinish: ({ total, firstTryCorrect, mistakes }) => {
                // Show summary & review inside the modal before awarding
                const container = document.getElementById("levelContainer");
                const progressPill = document.getElementById("levelProgressPill");
                progressPill.textContent = `${firstTryCorrect} / ${total}`;
                const reviewHtml = mistakes.length
                    ? `<div class="examReviewBox">
                         <div style="font-weight:900; color:var(--warn); margin-bottom:6px;">${ctx.t("examReviewHeader")}</div>
                         ${mistakes.map(m => `<div class="examReviewItem ltrText">${ctx.escapeHtml(m)}</div>`).join("")}
                       </div>`
                    : `<div class="goodMsg" style="font-size:20px; margin:12px 0;">🌟 ${ctx.t("examPerfectScore")}</div>`;

                container.innerHTML = `
                  <div class="examSummaryBox">
                    <div style="font-size:56px;">🏆</div>
                    <div style="font-size:28px; font-weight:1000; color:var(--accent);">${firstTryCorrect} / ${total}</div>
                    <div class="note" style="font-size:16px; color:var(--text);">${ctx.t("examMockDoneNote")}</div>
                    ${reviewHtml}
                    <button class="btn primary" id="exClaimMockBtn" type="button" style="font-size:18px; padding:12px 26px; margin-top:12px;">
                      🎉 ${ctx.t("examClaimReward")}
                    </button>
                  </div>
                `;
                container.querySelector("#exClaimMockBtn").addEventListener("click", () => {
                    completeQuest("mockDone", MOCK_POINTS, (es) => {
                        es.mockBest = Math.max(es.mockBest || 0, firstTryCorrect);
                    });
                });
            }
        });
    }

    // ---------- Public API ----------

    window.ExamPrep = {
        init(bridge) {
            ctx = bridge;
        },
        renderBoard,
        completedCount,
        totalQuests,
        openLearn,
        openGame,
        openMockTest,
    };
})();
