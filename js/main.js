/* A323TG Digitala verktyg - interaktivt lager: config, lokal progression, quiz, videor, Canvas-länkar, agentnedladdning. */
(function () {
  "use strict";
  var scriptSrc = ((document.currentScript && document.currentScript.src) || "").split("?")[0].split("#")[0];
  var BASE = /js\/main\.js$/.test(scriptSrc) ? scriptSrc.replace(/js\/main\.js$/, "") : scriptSrc.replace(/[^/]*$/, "");
  var VER = "20261219";
  var KEY = "a323tg:v2";
  var OLDKEY = "a323tg:v1";
  var NINETY_DAYS = 90 * 24 * 3600 * 1000;
  var config = {};
  var modulesData = null;
  var store = null;

  function loadJSON(url) {
    return fetch(url, { cache: "no-cache" }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
  }
  function loadScriptOnce(src) {
    return new Promise(function (resolve) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = function () { resolve(true); };
      s.onerror = function () { resolve(false); };
      document.head.appendChild(s);
    });
  }
  function emptyStore() { return { visited: {}, quiz: {}, lastPage: null, lastTs: 0 }; }
  function loadStore() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) return Object.assign(emptyStore(), JSON.parse(raw));
      var old = JSON.parse(localStorage.getItem(OLDKEY) || "null");
      if (old && old.users && old.current && old.users[old.current]) {
        var u = old.users[old.current];
        var s = emptyStore();
        s.visited = u.visited || {}; s.quiz = u.quiz || {}; s.lastPage = u.lastPage || null; s.lastTs = u.lastTs || 0;
        return s;
      }
    } catch (e) {}
    return emptyStore();
  }
  function saveStore() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
  function cleanup() {
    var now = Date.now();
    if (store.lastTs && now - store.lastTs > NINETY_DAYS) {
      store = emptyStore();
      saveStore();
    }
  }
  function recordVisit() {
    var p = location.pathname;
    if (/settings\.html$/.test(p) || /canvas_lankar\.html$/.test(p)) return;
    store.visited[p] = Date.now();
    store.lastPage = p;
    store.lastTs = Date.now();
    saveStore();
  }
  function markVisitedLinks() {
    var links = document.querySelectorAll("a[href]");
    for (var i = 0; i < links.length; i++) {
      var a = links[i], h = a.getAttribute("href");
      if (!h || h.charAt(0) === "#" || /^(https?:|mailto:)/i.test(h)) continue;
      var url;
      try { url = new URL(h, location.href); } catch (e) { continue; }
      if (store.visited[url.pathname]) a.classList.add("visited");
    }
  }
  function moduleNumberFromTitle() {
    var m = /^Modul (\d+)/.exec(document.title || "");
    return m ? parseInt(m[1], 10) : null;
  }
  function moduleDir(mod) {
    return "/" + mod.block + "/" + mod.slug + "/";
  }
  function moduleStart(mod) {
    return BASE + mod.block + "/" + mod.slug + "/01_modulstart.html";
  }
  function quizPassed(q) {
    if (!q) return false;
    if (q.ok === true) return true;
    if (q.ok === false) return false;
    return q.score === q.total;
  }
  function quizDoneCount() {
    var n = 0;
    Object.keys(store.quiz).forEach(function (k) { if (quizPassed(store.quiz[k])) n++; });
    return n;
  }

  /* ---------- Progressionkod: 21 quiz-tillstånd som EN 6-teckens kod (js/progress-code.js) ---------- */
  function progressCodec() { return window.A323TG_PROGRESS || null; }
  function isStartPage() {
    if (!/index\.html$/.test(location.pathname)) return false;
    var pageDir = location.pathname.replace(/[^/]*$/, "");
    var rootDir = new URL(BASE, location.href).pathname;
    return pageDir === rootDir;
  }
  function quizTotalFor(num) { return num === 21 ? 16 : 6; }
  function statesFromStore() {
    var s = [];
    for (var i = 1; i <= 21; i++) {
      var q = store.quiz[i];
      s.push(!q ? 0 : (quizPassed(q) ? 1 : 2));
    }
    return s;
  }
  function applyStates(states) {
    for (var i = 0; i < 21; i++) {
      var num = i + 1;
      var t = quizTotalFor(num);
      if (states[i] === 0) delete store.quiz[num];
      else if (states[i] === 1) store.quiz[num] = { score: t, total: t, ts: Date.now(), ok: true };
      else store.quiz[num] = { score: 0, total: t, ts: Date.now(), ok: false };
    }
    store.lastTs = Date.now();
    saveStore();
  }
  function refreshProgressUI() {
    topChip();
    indexExtras();
    blockExtras();
  }
  /* Om URL:en har en hash #KOD (6 tecken) på startsidan: avkoda och använd tillståndet */
  function applyHashCode() {
    var PC = progressCodec();
    if (!PC || !isStartPage()) return;
    var h = location.hash || "";
    if (!/^#[A-Za-z0-9\-_]{6}$/.test(h)) return;
    var st = PC.decode(h.slice(1));
    if (!st) return;
    applyStates(st);
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
    refreshProgressUI();
  }
  /* Textruta i headern på startsidan: visar aktuell kod, Enter/ändring applicerar en ny kod */
  function codeBox() {
    var PC = progressCodec();
    if (!PC || !isStartPage()) return null;
    var box = document.createElement("span");
    box.className = "codebox";
    var lab = document.createElement("span");
    lab.className = "codelabel";
    lab.textContent = "Kod";
    box.appendChild(lab);
    var inp = document.createElement("input");
    inp.className = "codeinput";
    inp.type = "text";
    inp.value = PC.encode(statesFromStore());
    inp.setAttribute("spellcheck", "false");
    inp.setAttribute("autocomplete", "off");
    inp.setAttribute("aria-label", "Progressionkod, 6 tecken. Skriv in en kod och tryck Enter för att återställa framsteg.");
    inp.title = "Din progression som 6 tecken. Kopiera koden till en annan enhet, eller skriv in en kod här för att återställa framsteg.";
    function flash(ok) {
      box.classList.remove("ok", "err");
      void box.offsetWidth;
      box.classList.add(ok ? "ok" : "err");
      setTimeout(function () { box.classList.remove("ok", "err"); }, 1200);
    }
    function apply() {
      var st = PC.decode(inp.value);
      if (st) {
        applyStates(st);
        refreshProgressUI(); /* bygger om chipen, denna ruta visar då den nya koden */
      } else {
        inp.value = PC.encode(statesFromStore());
        flash(false);
      }
    }
    inp.addEventListener("change", apply);
    inp.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); apply(); }
      e.stopPropagation();
    });
    box.appendChild(inp);
    var cp = document.createElement("button");
    cp.type = "button";
    cp.className = "codecopy";
    cp.textContent = "Kopiera";
    cp.title = "Kopiera progressionkoden (t.ex. till en annan enhet)";
    cp.addEventListener("click", function () {
      var v = inp.value;
      var done = function () { cp.textContent = "Kopierad ✓"; setTimeout(function () { cp.textContent = "Kopiera"; }, 1200); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(done, done);
      else { inp.focus(); inp.select(); try { document.execCommand("copy"); } catch (e2) {} done(); }
    });
    box.appendChild(cp);
    return box;
  }

  /* ---------- Quiz: CTA längst ner på modulens sammanfattningssida ---------- */
  function initQuizCTA() {
    var file = location.pathname.split("/").pop();
    if (file === "quiz.html") return;
    if (/checkpoint|inlamning/i.test(file)) return; /* quiz-CTA bara pa sammanfattningssidan, inte pa checkpoint/inlamning */
    var num = moduleNumberFromTitle();
    if (!num || num > 21) return;
    var isSummary = /sammanfattning/i.test(file);
    if (!isSummary) {
      var nav = document.querySelector("nav.pagenav");
      var last = nav ? nav.querySelector("a:last-child") : null;
      if (!last || last.getAttribute("href").split("/").pop() !== file) return;
      if (/hb[-_]?play|forelasning/i.test(file)) return;
    }
    var main = document.querySelector("main");
    if (!main) return;
    var content = main.querySelector(".panel") || main;
    var saved = store.quiz[num];
    var wrap = document.createElement("div");
    wrap.className = "quizcta";
    var a = document.createElement("a");
    a.href = "quiz.html";
    a.className = "btn big full";
    a.textContent = (saved ? "Gör om modulquizet" : "Starta modulquizet") + (num === 21 ? " · 16 påståenden" : " · 6 frågor");
    wrap.appendChild(a);
    content.appendChild(wrap);
    var hint = document.createElement("p");
    hint.className = "hint quizcta-hint";
    hint.textContent = saved
      ? "Självrättande quiz, en fråga i taget med direkt återkoppling. Senaste sparade resultat: " + saved.score + " av " + saved.total + " rätt, " + (quizPassed(saved) ? "modulen är markerad som klar på startsidan (✓)." : "underkänd på startsidan (✗), gör om quizet tills du får alla rätt.")
      : "Självrättande quiz, en fråga i taget med direkt återkoppling. Resultatet sparas bara lokalt i denna webbläsare och modulen markeras som klar (✓) på startsidan först när du får alla rätt.";
    content.appendChild(hint);
  }

  /* ---------- Videoplatshållare (HB Play / Kaltura embed) ---------- */
  function initVideo() {
    var slot = document.querySelector(".video-slot[data-hbplay]");
    if (!slot) return;
    var num = moduleNumberFromTitle();
    if (!num) { var pm = /modul-([0-9]+)-/.exec(location.pathname); if (pm) num = parseInt(pm[1], 10); }
    if (!num) return;
    var entry = config.hb_play && config.hb_play["modul-" + num];
    var url = entry && typeof entry === "object" ? entry.url : entry;
    var titel = entry && typeof entry === "object" ? entry.titel : "";
    var ph = slot.querySelector(".placeholder");
    if (url && /^https:\/\//i.test(url)) {
      var f = document.createElement("iframe");
      f.src = url;
      f.setAttribute("allowfullscreen", "");
      f.setAttribute("allow", "fullscreen; autoplay; encrypted-media; picture-in-picture");
      f.title = titel || ("Föreläsning Modul " + num + " (HB Play)");
      if (ph) ph.parentNode.replaceChild(f, ph); else slot.appendChild(f);
      var cap = document.createElement("p");
      cap.className = "video-cap";
      cap.textContent = (titel || "Föreläsning Modul " + num) + " via HB Play.";
      slot.appendChild(cap);
    } else if (titel && ph) {
      var st = ph.querySelector(".video-titel");
      if (st) st.textContent = titel;
    }
  }

  /* ---------- Canvas-länkar från config ---------- */
  function initCanvasLinks() {
    var els = document.querySelectorAll("[data-canvas]");
    for (var i = 0; i < els.length; i++) {
      var el = els[i], key = el.getAttribute("data-canvas");
      var url = config.canvas && config.canvas[key];
      if (url && /^https:\/\//i.test(url)) {
        el.setAttribute("href", url);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener");
        el.classList.add("canvaslink");
      } else {
        var start = config.canvas && config.canvas.start;
        el.setAttribute("href", (start && /^https:\/\//i.test(start)) ? start : "#");
        el.classList.add("canvaslink-pending");
      }
    }
    var sb = document.querySelector("[data-kronox]");
    if (sb) {
      var su = (config.kurs && config.kurs.kronox) || config.kronox || "";
      if (/^https:\/\//i.test(su)) { sb.setAttribute("href", su); sb.setAttribute("target", "_blank"); sb.setAttribute("rel", "noopener"); }
      else if (config.canvas && /^https:\/\//i.test(config.canvas.start || "")) sb.setAttribute("href", config.canvas.start);
      else sb.setAttribute("href", "#");
    }
  }

  /* ---------- Nedladdningsknapp för AI-agenter ---------- */
  function forceDownload(href, filename) {
    fetch(href).then(function (r) { if (!r.ok) throw new Error("http"); return r.blob(); }).then(function (blob) {
      var u = URL.createObjectURL(blob);
      var t = document.createElement("a");
      t.href = u;
      t.download = filename;
      document.body.appendChild(t);
      t.click();
      t.remove();
      setTimeout(function () { URL.revokeObjectURL(u); }, 5000);
    }).catch(function () {
      var t = document.createElement("a");
      t.href = href;
      t.download = filename;
      document.body.appendChild(t);
      t.click();
      t.remove();
    });
  }
  function agentDlHandler(href, filename) {
    return function (e) {
      e.preventDefault();
      forceDownload(href, filename);
    };
  }
  function initAgentDownloads() {
    var links = document.querySelectorAll('a[href*="files/"][href$=".html"]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i], h = a.getAttribute("href");
      if (!/A323TG_/.test(h)) continue;
      if (a.parentNode && a.parentNode.querySelector("a.agentdl")) continue;
      var file = h.split("/").pop();
      if (a.style && a.style.minHeight === "64px") {
        /* Stor CTA blir tvådelad: vänster "Visa <namn>" öppnar agentfilen, höger "Ladda ner" tvingar nedladdning */
        var parent = a.parentNode;
        parent.style.display = "flex";
        a.style.flex = "1 1 auto";
        a.style.borderRadius = "10px 0 0 10px";
        a.removeAttribute("download");
        var name = a.textContent.replace(/^Ladda ner\s*/i, "").replace(/\s*\(HTML-fil\)\s*$/i, "").trim();
        a.textContent = "Visa " + name;
        var dl = document.createElement("a");
        dl.href = h;
        dl.className = "agentdl";
        dl.setAttribute("download", file);
        dl.textContent = "Ladda ner";
        dl.style.cssText = "display:flex;align-items:center;justify-content:center;min-height:64px;background:#152938;color:#fff;border-left:2px solid rgba(255,255,255,.4);border-radius:0 10px 10px 0;padding:10px 32px;min-width:160px;font-weight:bold;font-size:20px;text-align:center;text-decoration:none;white-space:nowrap;";
        dl.addEventListener("click", agentDlHandler(h, file));
        a.insertAdjacentElement("afterend", dl);
      } else {
        var dl2 = document.createElement("a");
        dl2.href = h;
        dl2.setAttribute("download", file);
        dl2.className = "btn small secondary agentdl";
        dl2.textContent = "Ladda ner";
        dl2.addEventListener("click", agentDlHandler(h, file));
        a.insertAdjacentElement("afterend", dl2);
      }
    }
  }

  /* ---------- Startsidans progression ---------- */
  function topChip() {
    var header = document.querySelector(".site-top .wrap");
    if (!header) return;
    var oldChip = header.querySelector(".profilechip");
    if (oldChip) oldChip.remove();
    var chip = document.createElement("span");
    chip.className = "profilechip";
    var mainPart = document.createElement("span");
    mainPart.className = "chipmain";
    var done = quizDoneCount();
    mainPart.appendChild(document.createTextNode("Moduler klara: " + done + "/21 "));
    var bar = document.createElement("span");
    bar.className = "chipbar";
    bar.setAttribute("role", "progressbar");
    bar.setAttribute("aria-valuenow", String(done));
    bar.setAttribute("aria-valuemin", "0");
    bar.setAttribute("aria-valuemax", "21");
    bar.setAttribute("aria-label", "Moduler klara");
    var fill = document.createElement("span");
    fill.style.width = Math.round(done / 21 * 100) + "%";
    bar.appendChild(fill);
    mainPart.appendChild(bar);
    mainPart.appendChild(document.createTextNode(" · "));
    var nextMod = null;
    if (modulesData) {
      modulesData.moduler.forEach(function (mod) {
        if (mod.num <= 21 && !quizPassed(store.quiz[mod.num]) && !nextMod) nextMod = mod;
      });
    }
    if (nextMod) {
      var a = document.createElement("a");
      a.href = moduleStart(nextMod);
      a.textContent = "Fortsätt · Modul " + nextMod.num;
      a.className = "btn small";
      mainPart.appendChild(a);
    } else if (modulesData) {
      mainPart.appendChild(document.createTextNode("Alla 21 quiz klara ✓"));
    }
    mainPart.appendChild(document.createTextNode(" · "));
    chip.appendChild(mainPart);
    var cb = codeBox();
    if (cb) chip.appendChild(cb);
    header.appendChild(chip);
  }
  function indexExtras() {
    if (!/index\.html$/.test(location.pathname) || !modulesData) return;
    var pageDir = location.pathname.replace(/[^/]*$/, "");
    var rootDir = new URL(BASE, location.href).pathname;
    if (pageDir !== rootDir) return;
    var secs = document.querySelectorAll('section[aria-labelledby^="hb-"]');
    for (var si = 0; si < secs.length; si++) {
      var s = secs[si];
      var lbl = s.getAttribute("aria-labelledby");
      var bid = lbl === "hb-r" ? "repetition" : "block-" + lbl.charAt(3);
      var mods2 = modulesData.moduler.filter(function (m) { return m.block === bid; });
      if (!mods2.length) continue;
      var klarI = mods2.filter(function (m) { return quizPassed(store.quiz[m.num]); }).length;
      var body = s.children[1];
      if (!body) continue;
      var oldProg = body.querySelectorAll(".secprog");
      for (var oi = 0; oi < oldProg.length; oi++) oldProg[oi].remove();
      var d = document.createElement("div");
      d.className = "secprog";
      var pct2 = Math.round(klarI / mods2.length * 100);
      d.innerHTML = '<div class="progressbar" role="progressbar" aria-valuenow="' + klarI + '" aria-valuemin="0" aria-valuemax="' + mods2.length + '" aria-label="Progression"><span style="width:' + pct2 + '%"></span></div><span class="secprog-txt">' + klarI + " av " + mods2.length + " moduler klara</span>";
      var list = body.querySelector("ul.modlist");
      if (list) body.insertBefore(d, list); else body.insertBefore(d, body.firstChild);
      var lis = s.querySelectorAll("a[href$='01_modulstart.html']");
      for (var li = 0; li < lis.length; li++) {
        var href = lis[li].getAttribute("href");
        var mod = null;
        mods2.forEach(function (mm) { if (href.indexOf("/" + mm.slug + "/") !== -1) mod = mm; });
        if (!mod) continue;
        var liEl = lis[li].parentNode;
        var ql = liEl.querySelector("a.quizlink[href$='quiz.html']");
        if (mod.num <= 21 && !ql) {
          liEl.appendChild(document.createTextNode(" · "));
          ql = document.createElement("a");
          ql.className = "quizlink";
          ql.href = bid + "/" + mod.slug + "/quiz.html";
          ql.textContent = "Quiz";
          liEl.appendChild(ql);
        }
        if (mod.num <= 21 && ql) {
          liEl.classList.remove("done", "fel");
          ql.classList.remove("done", "fel");
          var qr = store.quiz[mod.num];
          if (quizPassed(qr)) {
            liEl.classList.add("done");
            ql.classList.add("done");
            ql.textContent = "Quiz ✓";
          } else if (qr) {
            liEl.classList.add("fel");
            ql.classList.add("fel");
            ql.textContent = "Quiz ✗";
          } else {
            ql.textContent = "Quiz";
          }
        }
      }
    }
  }
  /* ---------- Blocköversikter (block-a..d och repetition): klar/fel per modul ---------- */
  function blockExtras() {
    if (!modulesData) return;
    if (!/\/(block-[a-d]|repetition)\/index\.html$/.test(location.pathname)) return;
    var cards = document.querySelectorAll(".card");
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var ql = card.querySelector("a.quizlink[href$='quiz.html']");
      if (!ql) continue;
      var href = ql.getAttribute("href");
      var mod = null;
      modulesData.moduler.forEach(function (m) { if (href.indexOf("/" + m.slug + "/") !== -1) mod = m; });
      if (!mod) continue;
      card.classList.remove("klar", "fel");
      ql.classList.remove("done", "fel");
      var qr = store.quiz[mod.num];
      if (quizPassed(qr)) {
        card.classList.add("klar");
        ql.classList.add("done");
        ql.textContent = "Quiz ✓";
      } else if (qr) {
        card.classList.add("fel");
        ql.classList.add("fel");
        ql.textContent = "Quiz ✗";
      } else {
        ql.textContent = "Quiz";
      }
    }
  }
  function footerLinks() {
    var foot = document.querySelector(".site-foot");
    if (!foot) return;
    foot.appendChild(document.createTextNode(" · "));
    var s = document.createElement("a");
    s.href = BASE + "settings.html";
    s.textContent = "Inställningar";
    foot.appendChild(s);
    foot.appendChild(document.createTextNode(" · "));
    var c = document.createElement("a");
    c.href = BASE + "canvas_lankar.html";
    c.textContent = "Canvas-länkar";
    foot.appendChild(c);
  }

  function init() {
    store = loadStore();
    cleanup();
    recordVisit();
    applyHashCode();
    topChip();
    initQuizCTA();
    initAgentDownloads();
    footerLinks();
    document.addEventListener("a323tg:quizdone", function () { store = loadStore(); refreshProgressUI(); });
    window.addEventListener("pageshow", function () { store = loadStore(); refreshProgressUI(); });
    window.addEventListener("focus", function () { store = loadStore(); refreshProgressUI(); });
    Promise.all([loadJSON(BASE + "config.json?v=" + VER), loadJSON(BASE + "data/modules.json?v=" + VER)]).then(function (res) {
      var tasks = [];
      if (!res[0]) tasks.push(loadScriptOnce(BASE + "data/config.js?v=" + VER).then(function () { res[0] = window.A323TG_CONFIG || null; }));
      if (!res[1]) tasks.push(loadScriptOnce(BASE + "data/modules.js?v=" + VER).then(function () { res[1] = window.A323TG_MODULES || null; }));
      return Promise.all(tasks).then(function () { return res; });
    }).then(function (res) {
      config = res[0] || {};
      modulesData = res[1];
      initCanvasLinks();
      initVideo();
      indexExtras();
      blockExtras();
      topChip();
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
