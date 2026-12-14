/* A323TG modulquiz - en fråga i taget, direkt återkoppling, sparar lokalt (a323tg:v2). */
(function () {
  "use strict";
  var KEY = "a323tg:v2";
  var NINETY = 90 * 24 * 3600 * 1000;
  var app = document.getElementById("quizapp");
  if (!app) return;
  var NUM = parseInt(app.getAttribute("data-m"), 10);
  var NEXT = app.getAttribute("data-next") || "";
  var DATA = (window.A323TG_QUIZ || {})[NUM];
  if (!DATA || !DATA.fragor || !DATA.fragor.length) {
    app.innerHTML = "<p class='qcard'>Quizfrågorna kunde inte laddas.</p>";
    return;
  }
  function empty() { return { visited: {}, quiz: {}, lastPage: null, lastTs: 0 }; }
  function load() {
    try { return Object.assign(empty(), JSON.parse(localStorage.getItem(KEY))); }
    catch (e) { return empty(); }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
  var store = load();
  if (store.lastTs && Date.now() - store.lastTs > NINETY) store = empty();
  store.visited[location.pathname] = Date.now();
  store.lastPage = location.pathname;
  store.lastTs = Date.now();
  save();

  var fragor = DATA.fragor;
  var idx = 0, score = 0, locked = false, started = false;

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt !== undefined) e.textContent = txt;
    return e;
  }
  function renderStart() {
    app.innerHTML = "";
    var card = el("div", "qcard");
    card.appendChild(el("h2", null, "Modulquiz · " + DATA.titel));
    card.appendChild(el("p", null, fragor.length + " frågor, en i taget. Välj ett alternativ så får du direkt återkoppling. Klarar du alla rätt sparas resultatet lokalt och modulen markeras som klar på startsidan (✓ Klar)."));
    var saved = store.quiz[NUM];
    if (saved) card.appendChild(el("p", "quizsaved", "Senaste sparade resultat: " + saved.score + " av " + saved.total + " rätt (" + new Date(saved.ts).toLocaleDateString("sv-SE") + ")" + (saved.ok === false ? " · underkänd (✗)" : saved.ok === true ? " · godkänd (✓)" : saved.score === saved.total ? " · godkänd (✓)" : " · underkänd (✗)") + "."));
    var b = el("button", "btn", saved ? "Gör om quizet" : "Starta quizet");
    b.type = "button";
    b.addEventListener("click", function () { started = true; idx = 0; score = 0; renderQ(); });
    card.appendChild(b);
    app.appendChild(card);
  }
  function renderQ() {
    app.innerHTML = "";
    var q = fragor[idx];
    var wrap = el("div", "qcard");
    var prog = el("div", "qprog");
    var fill = el("span");
    fill.style.width = Math.round((idx) / fragor.length * 100) + "%";
    prog.appendChild(fill);
    wrap.appendChild(prog);
    wrap.appendChild(el("div", "qcount", "Fråga " + (idx + 1) + " av " + fragor.length));
    wrap.appendChild(el("p", "qtext", q.fraga));
    var opts = el("div", "qopts");
    Object.keys(q.alternativ).forEach(function (letter) {
      var b = el("button", "optbtn", letter + ". " + q.alternativ[letter]);
      b.type = "button";
      b.addEventListener("click", function () {
        if (locked) return;
        locked = true;
        var ok = letter === q.ratt;
        if (ok) score++;
        b.classList.add(ok ? "ok" : "bad");
        var btns = opts.querySelectorAll(".optbtn");
        btns.forEach(function (x) {
          x.disabled = true;
          var lv = x.textContent.charAt(0);
          if (lv === q.ratt) x.classList.add("ok");
        });
        var fb = el("div", "qfb " + (ok ? "ok" : "bad"), (ok ? "Rätt. " : "Fel. Rätt svar är " + q.ratt + ". ") + (ok ? q.feedbackRatt : q.feedbackFel));
        wrap.appendChild(fb);
        var nb = el("button", "btn qnext", idx + 1 < fragor.length ? "Nästa fråga" : "Se resultat");
        nb.type = "button";
        nb.addEventListener("click", function () {
          locked = false;
          idx++;
          if (idx < fragor.length) renderQ(); else renderResult();
        });
        wrap.appendChild(nb);
        nb.focus();
      });
      opts.appendChild(b);
    });
    wrap.appendChild(opts);
    app.appendChild(wrap);
  }
  function renderResult() {
    app.innerHTML = "";
    var passed = score === fragor.length;
    store.quiz[NUM] = { score: score, total: fragor.length, ts: Date.now(), ok: passed };
    store.lastTs = Date.now();
    save();
    try { document.dispatchEvent(new CustomEvent("a323tg:quizdone", { detail: { num: NUM } })); } catch (e) {}
    var card = el("div", "qcard qresult");
    card.appendChild(el("div", "big", score + " / " + fragor.length));
    card.appendChild(el("p", null, passed ? "Perfekt! Alla rätt." : "Du fick " + score + " av " + fragor.length + " rätt."));
    card.appendChild(el("p", "quizsaved", passed ? "Sparat lokalt: modulen är nu markerad som klar på startsidan (✓ Klar)." : "Underkänt. Gör om quizet tills du får alla rätt för att slutföra modulen."));
    var row = el("p", null);
    if (passed && NEXT) {
      var next = el("a", "btn", "Fortsätt till nästa sida");
      next.href = NEXT;
      row.appendChild(next);
      row.appendChild(document.createTextNode(" "));
    }
    var again = el("button", passed ? "btn secondary" : "btn", "Gör om quizet");
    again.type = "button";
    again.addEventListener("click", function () { location.reload(); });
    var home = el("a", "btn secondary", "Till startsidan");
    home.href = "../../index.html";
    row.appendChild(again); row.appendChild(document.createTextNode(" ")); row.appendChild(home);
    card.appendChild(row);
    app.appendChild(card);
  }
  renderStart();
})();
