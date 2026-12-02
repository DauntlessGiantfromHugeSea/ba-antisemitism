/* =========================================================
   Interaktion
   ========================================================= */
(function () {
  "use strict";

  var $  = function (s, r) { return (r || document).querySelector(s); };
  /* Hinweis neben jeder Quelle zu einem Code: Codes zeigen ihre Bedeutung
     erst im Zusammenhang (BfV S. 21). */
  var KONTEXT = " · Immer im Kontext zu betrachten.";
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }

  /* Ein Zeichen aus assets/icons/ (Name ohne .svg). Die Datei dient als
     Maske, die Farbe kommt per currentColor aus der Umgebung. Die Klasse
     i-<name> mit dem Pfad steht in styles.css. Alle Zeichen der Seite
     laufen hier durch, damit Größe und Strich überall gleich sind. */
  function ico(name, cls) {
    var n = el("span", "ico i-" + String(name).replace(/\.svg$/, "") + (cls ? " " + cls : ""));
    n.setAttribute("aria-hidden", "true");
    return n;
  }
  /* Zeichen auf einer Scheibe (seit 01.12.2026 neutral in Fläche 2).
     Gilt für die großen Zeichen: Kacheln, Codes-Kopf, Werkzeuge,
     Wirkebenen. Die kleinen Zeichen auf den Lexikonkarten bleiben ohne. */
  function discIco(name, cls) {
    var d = el("span", "ico-disc" + (cls ? " " + cls : ""));
    d.setAttribute("aria-hidden", "true");
    d.appendChild(ico(name));
    return d;
  }
  var TOOL_BY_ID = {};
  if (typeof WERKZEUGE !== "undefined") {
    WERKZEUGE.forEach(function (w) { TOOL_BY_ID[w.id] = w; });
  }

  /* ---------------------------------------------------------
     0 — EINGANGSHINWEIS
     Nur per JS geoeffnet: Faellt JS aus, bleibt der Dialog zu
     und die Seite normal lesbar. Der Hinweis steht dann in der
     Fusszeile. Einmal pro Sitzung.
     --------------------------------------------------------- */
  (function () {
    var gate = $("#gate");
    if (!gate || typeof gate.showModal !== "function") return;

    var KEY = "zl-hinweis-gelesen";
    var seen = false;
    try { seen = sessionStorage.getItem(KEY) === "1"; } catch (e) {}
    if (seen) return;

    function done() {
      try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
      document.documentElement.classList.remove("gated");
    }

    document.documentElement.classList.add("gated");
    gate.addEventListener("close", done);
    /* Escape zaehlt als gelesen — einen Modal-Dialog nicht schliessbar
       zu machen waere ein Barrierefreiheitsproblem. */
    $("#gateOk").addEventListener("click", function () { gate.close(); });
    gate.showModal();
  })();

  /* ---------------------------------------------------------
     Karussell — geteilt von Posts und Handlungsschritten.
     Native scroll-snap; JS ergaenzt Skalierung nach Abstand zur
     Mitte, Maus-Ziehen, Blaettern und Positionsanzeige.
     --------------------------------------------------------- */
  function carousel(scroller, itemSel, prevSel, nextSel, posSel, onChange) {
    var cards = $$(itemSel, scroller);
    if (!cards.length) return;
    var posEl = $(posSel);
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var ticking = false, active = 0, pending = 0, down = false, notified = -1;

    function update() {
      ticking = false;
      var box = scroller.getBoundingClientRect();
      var mid = box.left + box.width / 2;
      var best = 0, bestD = Infinity;
      cards.forEach(function (c, i) {
        var r = c.getBoundingClientRect();
        var d = Math.abs((r.left + r.width / 2) - mid);
        var t = Math.min(d / (box.width / 2 || 1), 1);
        if (!reduce) {
          c.style.transform = "scale(" + (1 - t * 0.12).toFixed(3) + ")";
          c.style.opacity = (1 - t * 0.45).toFixed(3);
        }
        if (d < bestD) { bestD = d; best = i; }
      });
      cards.forEach(function (c, i) { c.classList.toggle("is-active", i === best); });
      active = best;
      if (!down) pending = best;
      if (posEl) posEl.textContent = (best + 1) + " / " + cards.length;
      /* Nur bei echtem Wechsel melden, nicht bei jedem Scroll-Frame. */
      if (onChange && best !== notified) { notified = best; onChange(best, cards); }
    }

    scroller.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });

    function snapTo(i) {
      cards[i].scrollIntoView({
        behavior: reduce ? "auto" : "smooth", inline: "center", block: "nearest"
      });
    }
    function go(dir) {
      pending = Math.min(cards.length - 1, Math.max(0, pending + dir));
      snapTo(pending);
    }
    var pv = $(prevSel), nx = $(nextSel);
    if (pv) pv.addEventListener("click", function () { go(-1); });
    if (nx) nx.addEventListener("click", function () { go(1); });

    /* Maus-Ziehen. Touch und Trackpad kann der Browser selbst. */
    var startX = 0, startLeft = 0, moved = 0;
    scroller.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse") return;
      if (e.target.closest("button, a")) return;
      down = true; moved = 0;
      startX = e.clientX; startLeft = scroller.scrollLeft;
      scroller.classList.add("dragging");
      scroller.setPointerCapture(e.pointerId);
    });
    scroller.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      scroller.scrollLeft = startLeft - dx;
    });
    function endDrag(e) {
      if (!down) return;
      down = false;
      scroller.classList.remove("dragging");
      try { scroller.releasePointerCapture(e.pointerId); } catch (err) {}
      var box = scroller.getBoundingClientRect();
      var mid = box.left + box.width / 2, best = 0, bestD = Infinity;
      cards.forEach(function (c, i) {
        var r = c.getBoundingClientRect();
        var d = Math.abs((r.left + r.width / 2) - mid);
        if (d < bestD) { bestD = d; best = i; }
      });
      pending = best; snapTo(best);
    }
    scroller.addEventListener("pointerup", endDrag);
    scroller.addEventListener("pointercancel", endDrag);
    scroller.addEventListener("click", function (e) {
      if (moved > 6) { e.preventDefault(); e.stopPropagation(); }
    }, true);

    update();
    window.addEventListener("resize", update);
  }

  /* ---------------------------------------------------------
     1 — SCAN: vier ausgedachte Beiträge im TikTok-Stil im Karussell,
         jeder einzeln scannbar
     --------------------------------------------------------- */
  var postsEl = $("#posts");
  var bubbleEl = $("#bubble");
  var wrapEl = postsEl.parentElement;
  var allToks = [];
  var postResets = [];

  function closeBubble() {
    bubbleEl.hidden = true;
    bubbleEl.classList.remove("open");
    allToks.forEach(function (o) { o.setAttribute("aria-expanded", "false"); });
  }

  /* Sprechblase am angeklickten Code. Liegt ausserhalb des Scrollers,
     sonst wuerde sie vom overflow abgeschnitten. */
  /* Seit dem 02.12.2026 trägt jeder Code im Post den Titel seines
     Lexikoneintrags (lex). Werkzeug und Bedeutung kommen aus dem Lexikon,
     damit der Scan genau dasselbe sagt wie die Lexikonkarte: bei den
     Plakat-Codes der Plakatsatz, sonst KURZ, KURZ_LEXIKON oder der erste
     Satz der Erklärung. */
  var CODE_BY_T = {};
  CODES.forEach(function (x) { CODE_BY_T[x.t] = x; });
  var PLAKAT_SATZ = {};
  if (typeof PLAKATE !== "undefined") PLAKATE.forEach(function (p) { PLAKAT_SATZ[p.t] = p.satz; });
  function bedeutung(x) {
    return PLAKAT_SATZ[x.t] || (typeof KURZ !== "undefined" && KURZ[x.t]) ||
      (typeof KURZ_LEXIKON !== "undefined" && KURZ_LEXIKON[x.t]) ||
      (x.d.match(/^.*?[^\d\s][.!?](?=\s+[A-ZÄÖÜ„"(]|$)/) || [x.d])[0];
  }
  POSTS.forEach(function (post) {
    post.parts.forEach(function (part) {
      if (part.mark && !CODE_BY_T[part.lex]) {
        console.warn("Scan: Code ohne Lexikoneintrag:", part.mark, part.lex);
      }
    });
  });

  /* Sprung von der Sprechblase zur Lexikonkarte.
     02.12.2026: Ziel ist die Karte selbst und nicht mehr der Abschnitt.
     Sie steht knapp unter der klebenden Kopfzeile, auch auf dem Handy, und
     bekommt den Fokus, damit Tastatur und Screenreader dort weitermachen.
     Seit dem Zusammenlegen von Lexikon und Erzählungen (02.12.2026, abends)
     öffnet der Sprung die Erzählung, zu der die Karte gehört. Gesucht wird
     über den genauen Titel, so zählt bei Rothschild und Rockefeller die
     richtige Karte. */
  var lexApi = null;
  function zumLexikon(t) {
    var sec = $("#lexikon");
    if (!sec) return;
    closeBubble();
    var card = lexApi ? lexApi.open(t) : null;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var ziel = card || sec;
    var kopf = $("#topbar");
    var abstand = (kopf ? kopf.getBoundingClientRect().height : 0) + 16;
    var y = ziel.getBoundingClientRect().top + window.pageYOffset - abstand;
    window.scrollTo({ top: Math.max(0, y), behavior: reduce ? "auto" : "smooth" });
    if (card) {
      card.setAttribute("tabindex", "-1");
      card.addEventListener("blur", function () { card.removeAttribute("tabindex"); }, { once: true });
      card.focus({ preventScroll: true });
    } else {
      var q = $("#lexiQ");
      if (q) q.focus({ preventScroll: true });
    }
  }

  function openBubble(tok, part) {
    bubbleEl.innerHTML = "";
    var x = CODE_BY_T[part.lex];
    var tool = x && TOOL_BY_ID[x.w];
    var h = el("p", "bub-term", part.mark);
    bubbleEl.appendChild(h);
    bubbleEl.appendChild(el("p", "bub-kind", tool ? tool.label : (part.kind || "Code")));
    bubbleEl.appendChild(el("p", "bub-note", x ? bedeutung(x) : (part.note || "")));
    if (x && $("#lexiQ")) {
      var lx = el("button", "bub-lex", "Im Lexikon: " + x.t + " ");
      lx.type = "button";
      var arr = el("span", null, "→");
      arr.setAttribute("aria-hidden", "true");
      lx.appendChild(arr);
      lx.addEventListener("click", function () { zumLexikon(x.t); });
      bubbleEl.appendChild(lx);
    }
    if (part.src) bubbleEl.appendChild(el("span", "src", "Quelle: " + part.src + KONTEXT));

    var close = el("button", "bub-x", "×");
    close.type = "button";
    close.setAttribute("aria-label", "Schließen");
    close.addEventListener("click", closeBubble);
    bubbleEl.appendChild(close);

    bubbleEl.hidden = false;
    bubbleEl.classList.add("open");

    var t = tok.getBoundingClientRect();
    var w = wrapEl.getBoundingClientRect();
    var bw = bubbleEl.offsetWidth;
    var left = (t.left - w.left) + t.width / 2 - bw / 2;
    left = Math.max(8, Math.min(left, w.width - bw - 8));
    bubbleEl.style.left = Math.round(left) + "px";
    bubbleEl.style.top = Math.round(t.bottom - w.top + 10) + "px";

    /* Zeiger auf den Code ausrichten */
    var tip = (t.left - w.left) + t.width / 2 - left;
    bubbleEl.style.setProperty("--tip", Math.round(Math.max(16, Math.min(tip, bw - 16))) + "px");
  }

  /* Herz als Strichzeichen, gleiche Linie wie die übrigen Zeichen. */
  function heart() {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("class", "post-heart");
    svg.setAttribute("aria-hidden", "true");
    var path = document.createElementNS(ns, "path");
    path.setAttribute("d", "M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z");
    svg.appendChild(path);
    return svg;
  }

  POSTS.forEach(function (post, pi) {
    var card = el("article", "post" + (post.format ? " is-" + post.format.toLowerCase() : ""));

    /* Kontextzeile: wo der ausgedachte Beitrag steht (seit 02.12.2026). */
    if (post.kontext) card.appendChild(el("p", "post-ctx", post.kontext));

    var head = el("div", "post-head");
    head.appendChild(el("span", "post-av", String(pi + 1)));
    var who = el("div");
    var line = el("span", "post-handle", post.handle);
    if (post.zeit) line.appendChild(el("span", "post-time", " · " + post.zeit));
    who.appendChild(line);
    who.appendChild(el("span", "post-meta", post.meta));
    head.appendChild(who);
    card.appendChild(head);

    var body = el("p", "post-body");
    var n = 0;
    post.parts.forEach(function (part) {
      if (part.txt) { body.appendChild(document.createTextNode(part.txt)); return; }
      n += 1;
      var idx = n;
      var b = el("button", "tok");
      b.type = "button";
      b.dataset.n = String(idx);
      b.setAttribute("aria-expanded", "false");
      b.disabled = true;
      b.appendChild(document.createTextNode(part.mark));
      b.addEventListener("click", function (e) {
        e.stopPropagation();
        var wasOpen = b.getAttribute("aria-expanded") === "true";
        closeBubble();
        if (wasOpen) return;
        b.setAttribute("aria-expanded", "true");
        openBubble(b, part);
      });
      allToks.push(b);
      body.appendChild(b);
    });
    card.appendChild(body);

    /* Herzen und Antworten wie unter einem Beitrag in der App, erfunden
       wie der Beitrag selbst. Nur Anzeige, nichts davon ist klickbar. */
    if (post.herzen) {
      var stats = el("p", "post-stats");
      var hz = el("span", "post-stat");
      hz.appendChild(heart());
      hz.appendChild(el("span", null, post.herzen));
      hz.setAttribute("aria-label", post.herzen + " Herzen");
      stats.appendChild(hz);
      if (post.antw != null) {
        var an = el("span", "post-stat",
          post.format === "Kommentar" ? post.antw + " Antworten" : post.antw + " Kommentare");
        stats.appendChild(an);
      }
      card.appendChild(stats);
    }

    var bar = el("div", "post-bar");
    var btn = el("button", "btn mark", "Codes markieren");
    btn.type = "button";
    var count = el("span", "post-count", n + " versteckt");
    bar.appendChild(btn);
    bar.appendChild(count);
    card.appendChild(bar);

    /* Gegenrede — erst nach dem Scan sichtbar. */
    var reply = el("div", "post-reply");
    reply.appendChild(el("p", "post-reply-h", "Was du antworten kannst"));
    reply.appendChild(el("p", null, post.reply));
    reply.appendChild(el("span", "src", "Quelle: " + post.replySrc));
    card.appendChild(reply);

    var toks = $$(".tok", card);
    btn.addEventListener("click", function () {
      if (card.classList.contains("scanned")) {
        card.classList.remove("scanned");
        toks.forEach(function (t) { t.disabled = true; t.setAttribute("aria-expanded", "false"); });
        btn.textContent = "Codes markieren";
        btn.classList.add("mark");
        count.textContent = n + " versteckt";
        closeBubble();
        return;
      }
      card.classList.add("scanning");
      btn.disabled = true;
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.setTimeout(function () {
        card.classList.remove("scanning");
        card.classList.add("scanned");
        toks.forEach(function (t) { t.disabled = false; });
        btn.disabled = false;
        btn.textContent = "Zurücksetzen";
        btn.classList.remove("mark");
        count.textContent = n + " gefunden";
      }, reduce ? 10 : 1000);
    });

    /* Zuruecksetzen, wenn die Karte aus dem Fokus scrollt. */
    postResets.push(function () {
      if (!card.classList.contains("scanned")) return;
      card.classList.remove("scanned");
      toks.forEach(function (t) {
        t.disabled = true;
        t.setAttribute("aria-expanded", "false");
      });
      btn.textContent = "Codes markieren";
      btn.classList.add("mark");
      count.textContent = n + " versteckt";
    });

    card.appendChild(el("div", "scanline"));
    postsEl.appendChild(card);
  });

  postsEl.addEventListener("scroll", closeBubble, { passive: true });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeBubble();
  });

  /* Beim Blaettern klappen die anderen Karten wieder zu — sonst bleibt
     eine aufgeklappte Erklaerung hinter einem stehen. */
  carousel(postsEl, ".post", "#postPrev", "#postNext", "#postPos",
    function (activeIndex) {
      var changed = false;
      postResets.forEach(function (reset, i) {
        if (i !== activeIndex) {
          var before = POSTS_SCANNED(i);
          reset();
          if (before) changed = true;
        }
      });
      closeBubble();
    });

  function POSTS_SCANNED(i) {
    var c = $$(".post", postsEl)[i];
    return !!(c && c.classList.contains("scanned"));
  }

  /* ---------------------------------------------------------
     2 — TEST
     --------------------------------------------------------- */
  var OPTS = [
    { id: "ok",   key: "A", label: "Unproblematisch" },
    { id: "grau", key: "B", label: "Kommt auf den Kontext an" },
    { id: "code", key: "C", label: "Antisemitischer Code" }
  ];

  var qi = 0, score = 0, answered = false;
  var qPrompt  = $("#qPrompt");
  var qCtx     = $("#qCtx");
  var qChoices = $("#qChoices");
  var qVerdict = $("#qVerdict");
  var qFoot    = $("#qFoot");
  var qPos     = $("#qPos");
  var qScore   = $("#qScore");
  var qBar     = $("#qBar");

  function renderQuestion() {
    answered = false;
    var item = QUIZ[qi];
    qPrompt.textContent = item.q;
    qCtx.textContent = item.ctx;
    qVerdict.innerHTML = "";
    qFoot.innerHTML = "";
    qPos.textContent = (qi + 1) + " / " + QUIZ.length;
    qScore.textContent = score + " richtig";
    qBar.style.width = (qi / QUIZ.length * 100) + "%";

    qChoices.innerHTML = "";
    OPTS.forEach(function (o) {
      var b = el("button", "choice");
      b.type = "button";
      b.appendChild(el("span", "key", o.key));
      b.appendChild(el("span", null, o.label));
      b.addEventListener("click", function () { answer(o.id); });
      qChoices.appendChild(b);
    });
  }

  function answer(picked) {
    if (answered) return;
    answered = true;
    var item = QUIZ[qi];
    var right = picked === item.a;
    if (right) score += 1;

    OPTS.forEach(function (o, idx) {
      var b = qChoices.children[idx];
      b.disabled = true;
      if (o.id === item.a) b.classList.add("is-correct");
      else if (o.id === picked) b.classList.add("is-wrong");
      else b.classList.add("dim");
    });

    var tone = item.a === "grau" ? "grey" : (right ? "ok" : "no");
    var v = el("div", "verdict " + tone);
    var head = right ? "Richtig" : "Nicht ganz";
    v.appendChild(el("p", "head", head));
    v.appendChild(el("p", null, item.why));
    v.appendChild(el("span", "src", "Quelle: " + item.src + KONTEXT));
    qVerdict.appendChild(v);

    qScore.textContent = score + " richtig";
    qBar.style.width = ((qi + 1) / QUIZ.length * 100) + "%";

    var next = el("button", "btn mark",
      qi + 1 < QUIZ.length ? "Weiter" : "Ergebnis");
    next.type = "button";
    next.addEventListener("click", function () {
      qi += 1;
      if (qi < QUIZ.length) renderQuestion();
      else renderResult();
    });
    qFoot.appendChild(next);
    next.focus();
  }

  function renderResult() {
    qPos.textContent = "Abgeschlossen";
    qChoices.innerHTML = "";
    qVerdict.innerHTML = "";
    qFoot.innerHTML = "";
    qCtx.textContent = "";
    qPrompt.textContent = "";
    qPrompt.style.display = "none";

    var wrap = el("div", "result");
    var big = el("div", "big");
    big.appendChild(document.createTextNode(String(score)));
    var of = el("span", "of");
    of.textContent = " / " + QUIZ.length;
    big.appendChild(of);
    wrap.appendChild(big);

    var q = score / QUIZ.length;
    var msg;
    if (q >= .9)      msg = "Du erkennst auch die Graubereiche. Das ist der schwierige Teil.";
    else if (q >= .6) msg = "Die klaren Codes erkennst du. Schwierig wird es da, wo der Kontext entscheidet.";
    else if (q >= .3) msg = "Die meisten Codes wirken, weil sie beim ersten Lesen harmlos aussehen.";
    else              msg = "Ganz normal. Genau deshalb funktionieren Codes: Sie sind gemacht, um nicht aufzufallen.";
    var p = el("p", null, msg);
    p.style.marginTop = "1.25rem";
    wrap.appendChild(p);

    var again = el("button", "btn", "Test wiederholen");
    again.type = "button";
    again.style.marginTop = "1.5rem";
    again.addEventListener("click", function () {
      qi = 0; score = 0;
      qPrompt.style.display = "";
      qVerdict.innerHTML = "";
      renderQuestion();
      $("#test").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    wrap.appendChild(again);

    qVerdict.appendChild(wrap);
    qBar.style.width = "100%";
  }

  renderQuestion();

  /* ---------------------------------------------------------
     3 — LEXIKON mit Erzählungen (02.12.2026)
     Ein Bereich statt zwei. Die sieben Kacheln (sechs Erzählungen und das
     Werkzeugfeld Zeichen & Zahlen) sind der Einstieg. Ein Klick zeigt
     darunter die Codes dieser Erzählung als Lexikonkarten, in der
     Reihenfolge aus CODES. Die Suche findet über alle Einträge, die
     Plakat-Codes vorn, danach alphabetisch. Ohne Auswahl steht keine Karte
     da, der Knopf „Alle Einträge zeigen“ öffnet die ganze Liste.
     Jede Karte: Werkzeug mit Zeichen in Mono, Titel ungestrichen, ein Satz
     Bedeutung (bei den vier Plakat-Codes der Plakatsatz, sonst KURZ,
     KURZ_LEXIKON oder der erste Satz der Erklärung), Erklärung und Quelle
     zum Aufklappen. Es gibt keine neuen Texte, nur vorhandene.
     Die frühere Filterleiste nach Art (Emoji, Wort, Zahl, Zeichen) ist weg.
     Die Art steht weiter auf der Karte und im Suchtext, „Emoji“ findet
     also alle Emojis.
     --------------------------------------------------------- */
  (function () {
    var glyphsEl = $("#glyphs"), lexiEl = $("#lexi"), headEl = $("#drillHead");
    if (!glyphsEl || !lexiEl || !headEl) return;
    var lexiQ = $("#lexiQ"), countEl = $("#lexiCount"), allBtn = $("#lexiAll");

    var PLAKAT_BY_T = {};
    if (typeof PLAKATE !== "undefined") PLAKATE.forEach(function (p) { PLAKAT_BY_T[p.t] = p; });
    var CAT_BY_ID = {};
    CATEGORIES.forEach(function (c) { CAT_BY_ID[c.id] = c; });
    var EMO_RE = /\p{Extended_Pictographic}/u;
    var ART_LABEL = { emoji: "Emoji", wort: "Wort", zahl: "Zahl", zeichen: "Zeichen" };
    var artOf = function (x) {
      if (x.w === "zahl") return "zahl";
      if (EMO_RE.test(x.t) || /Emoji/.test(x.t)) return "emoji";
      if (x.w === "zeichen") return "zeichen";
      return "wort";
    };
    var firstSentence = function (d) {
      return (d.match(/^.*?[^\d\s][.!?](?=\s+[A-ZÄÖÜ„"(]|$)/) || [d])[0];
    };
    var plain = function (t) { return String(t).replace(/\u00AD/g, ""); };
    var sortKey = function (t) { return t.replace(/^[^0-9A-Za-zÄÖÜäöü]+/, "").toLowerCase(); };
    var norm = function (t) { return plain(t).toLowerCase(); };
    var pkRank = function (x) {
      if (typeof PLAKATE === "undefined") return 99;
      for (var k = 0; k < PLAKATE.length; k++) if (PLAKATE[k].t === x.t) return k;
      return 99;
    };

    /* Alle Karten einmal bauen. Angezeigt wird je nach Auswahl ein Teil. */
    var items = CODES.map(function (x) {
      var pk = PLAKAT_BY_T[x.t];
      var art = artOf(x);
      var tool = TOOL_BY_ID[x.w];
      var cat = CAT_BY_ID[x.c];
      var kurz = pk ? pk.satz : ((typeof KURZ !== "undefined" && KURZ[x.t]) ||
        (typeof KURZ_LEXIKON !== "undefined" && KURZ_LEXIKON[x.t]) || firstSentence(x.d));

      var li = el("li", "lx" + (x.lvl === "kontext" ? " is-kontext" : ""));
      var top = el("p", "lx-tool");
      if (tool) top.appendChild(ico("werkzeug-" + tool.id));
      /* Die Art nur nennen, wenn das Werkzeug sie nicht schon sagt
         (Zahlencode, Optisches Zeichen). */
      var toolTxt = tool ? tool.label : "";
      var showArt = !toolTxt || toolTxt.toLowerCase().indexOf(ART_LABEL[art].toLowerCase()) === -1;
      top.appendChild(el("span", null, toolTxt + (toolTxt && showArt ? " · " : "") + (showArt ? ART_LABEL[art] : "")));
      li.appendChild(top);

      var h = el("h3", "lx-t");
      x.t.split(" / ").forEach(function (part, k) {
        if (k) h.appendChild(document.createTextNode(" / "));
        h.appendChild(el("span", EMO_RE.test(part) ? "emo" : null, part));
      });
      li.appendChild(h);
      if (x.lvl === "kontext") li.appendChild(el("span", "lvl", "Kommt auf den Kontext an"));
      li.appendChild(el("p", "lx-k", kurz));

      var det = el("details", "lx-more");
      det.appendChild(el("summary", null, "Erklärung und Quelle"));
      det.appendChild(el("p", "lx-d", x.d));
      det.appendChild(el("span", "src", "Quelle: " + (pk ? pk.src + " · " : "") + x.src + KONTEXT));
      li.appendChild(det);
      if (pk) {
        var a = el("a", "lx-pk", "Zur Plakatseite ");
        a.href = pk.seite;
        var arr = el("span", null, "→");
        arr.setAttribute("aria-hidden", "true");
        a.appendChild(arr);
        li.appendChild(a);
      }
      return {
        x: x, li: li,
        hay: norm([x.t, kurz, x.d, tool ? tool.label : "", ART_LABEL[art], cat ? cat.label : ""].join(" "))
      };
    });
    var alpha = items.slice().sort(function (a, b) {
      return (pkRank(a.x) - pkRank(b.x)) || sortKey(a.x.t).localeCompare(sortKey(b.x.t), "de");
    });

    /* Kacheln: Knopf mit Zahl, Zeichen und Name. Seit dem 21.11.2026 zeigt
       jede Kachel ein neutrales Zeichen, das den Mechanismus der Erzählung
       zeigt und keinen Code. */
    CATEGORIES.forEach(function (cat) {
      var n = CODES.filter(function (x) { return x.c === cat.id; }).length;
      var tile = el("div", "glyph-tile");
      tile.dataset.cat = cat.id;
      var b = el("button", "glyph");
      b.type = "button";
      b.dataset.cat = cat.id;
      b.setAttribute("aria-pressed", "false");
      b.setAttribute("aria-controls", "lexiOut");
      if (cat.icon) b.appendChild(discIco(cat.icon, "gl-ico"));
      else b.classList.add("no-ico");
      var lab = el("span", "gl-label", cat.label);
      if (cat.tool) lab.appendChild(el("small", "gl-tag", "Werkzeug, keine Erzählung"));
      b.appendChild(lab);
      b.appendChild(el("span", "gl-n", String(n)));
      b.addEventListener("click", function () { toggleCat(cat.id, true); });
      tile.appendChild(b);
      glyphsEl.appendChild(tile);
    });

    /* mode: "none" (nichts gewählt), "cat" (eine Erzählung),
       "search" (Suche) oder "all" (ganze Liste). */
    var mode = "none", curCat = null;

    function render() {
      var q = norm(lexiQ ? lexiQ.value.trim() : "");
      var list = [];
      if (mode === "cat") list = items.filter(function (it) { return it.x.c === curCat; });
      else if (mode === "search") list = alpha.filter(function (it) { return it.hay.indexOf(q) !== -1; });
      else if (mode === "all") list = alpha;

      $$(".glyph", glyphsEl).forEach(function (g) {
        g.setAttribute("aria-pressed", String(mode === "cat" && g.dataset.cat === curCat));
      });
      $$(".glyph-tile", glyphsEl).forEach(function (t) {
        t.classList.toggle("is-on", mode === "cat" && t.dataset.cat === curCat);
      });

      /* Kopf der gewählten Erzählung: Zeichen, Satz, Quelle, Schließen. */
      headEl.innerHTML = "";
      headEl.hidden = mode !== "cat";
      var cat = mode === "cat" ? CAT_BY_ID[curCat] : null;
      if (cat) {
        if (cat.icon) headEl.appendChild(discIco(cat.icon, "drill-ico"));
        var txt = el("div", "drill-txt");
        txt.appendChild(el("p", "drill-claim", cat.claim));
        if (cat.catSrc) txt.appendChild(el("span", "src", "Quelle: " + cat.catSrc));
        headEl.appendChild(txt);
        var close = el("button", "btn", "Schließen");
        close.type = "button";
        close.addEventListener("click", function () {
          var id = curCat;
          toggleCat(id, false);
          var g = $('.glyph[data-cat="' + id + '"]', glyphsEl);
          if (g) g.focus();
        });
        headEl.appendChild(close);
      }

      lexiEl.textContent = "";
      list.forEach(function (it) { lexiEl.appendChild(it.li); });

      var total = items.length;
      if (countEl) {
        if (mode === "cat") countEl.textContent = plain(cat.label) + ": " + list.length + (list.length === 1 ? " Eintrag" : " Einträge");
        else if (mode === "search") countEl.textContent = list.length ? list.length + " von " + total + " Einträgen" : "Nichts gefunden. Versuch ein anderes Wort.";
        else if (mode === "all") countEl.textContent = "Alle " + total + " Einträge. Die Plakat-Codes stehen vorn, danach geht es nach dem Alphabet.";
        else countEl.textContent = total + " Einträge aus Fachquellen, jeder mit Beleg.";
      }
      if (allBtn) {
        allBtn.hidden = false;
        allBtn.textContent = mode === "all" ? "Liste schließen" : "Alle " + total + " Einträge zeigen";
        allBtn.setAttribute("aria-expanded", String(mode === "all"));
      }
    }

    /* Liegt der Anfang der Codes unter dem Bildschirm (etwa auf dem Handy
       unter den Kacheln), rückt die Seite ihn in den Blick. */
    function bringIntoView() {
      var r = headEl.getBoundingClientRect();
      if (r.top < window.innerHeight - 120) return;
      var kopf = $("#topbar");
      var abstand = (kopf ? kopf.getBoundingClientRect().height : 0) + 16;
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: r.top + window.pageYOffset - abstand, behavior: reduce ? "auto" : "smooth" });
    }

    function toggleCat(id, fromTile) {
      var same = mode === "cat" && curCat === id;
      mode = same ? "none" : "cat";
      curCat = same ? null : id;
      if (lexiQ) lexiQ.value = "";
      render();
      if (!same && fromTile) bringIntoView();
    }

    if (lexiQ) lexiQ.addEventListener("input", function () {
      mode = lexiQ.value.trim() ? "search" : "none";
      curCat = null;
      render();
    });
    if (allBtn) allBtn.addEventListener("click", function () {
      mode = mode === "all" ? "none" : "all";
      curCat = null;
      if (lexiQ) lexiQ.value = "";
      render();
    });

    /* Für den Sprung aus dem Scan: Erzählung der Karte öffnen und die
       Karte zurückgeben. */
    lexApi = {
      open: function (t) {
        var hit = null;
        items.forEach(function (it) { if (!hit && it.x.t === t) hit = it; });
        if (!hit) return null;
        mode = "cat"; curCat = hit.x.c;
        if (lexiQ) lexiQ.value = "";
        render();
        return hit.li;
      }
    };

    render();
  })();

  /* ---------------------------------------------------------
     4 — MECHANIK · ZAHLEN · WAS TUN
     Jede Aussage trägt ihre Herkunft.
     --------------------------------------------------------- */
  /* Die vier Stilmittel der Propaganda-Collage (MECHANIK), direkt unter
     der Bildnotiz und vor den Werkzeugen. Jede Karte mit eigener Quelle. */
  var stilEl = $("#stil");
  if (stilEl) {
    MECHANIK.forEach(function (m) {
      var d = el("div", "mech-item stil-item");
      d.appendChild(el("h4", null, m.h));
      d.appendChild(el("p", null, m.p));
      d.appendChild(el("span", "src", "Quelle: " + m.src));
      stilEl.appendChild(d);
    });
  }

  /* Die sechs Werkzeuge der Umwegkommunikation (BfV S. 71 f.). */
  var mechEl = $("#mech");
  TOOLS.forEach(function (m, i) {
    var d = el("div", "mech-item");
    var top = el("div", "mech-top");
    var w = typeof WERKZEUGE !== "undefined" ? WERKZEUGE[i] : null;
    if (w && !w.rand) top.appendChild(discIco("werkzeug-" + w.id, "mech-ico"));
    top.appendChild(el("span", "n", m.n));
    d.appendChild(top);
    d.appendChild(el("h4", null, m.h));
    d.appendChild(el("p", null, m.p));
    /* Beispiele sind Einträge aus CODES. Sie stehen gestrichen und immer
       mit ihrer Kurzbedeutung aus KURZ, damit kein Code ohne Erklärung
       bleibt (so auch „109 / 110“, „271k / 271.000 / 271“ und „88“ bei
       Werkzeug 5, Stand 16.11.2026). */
    var ex = el("ul", "ex");
    (m.codes || []).forEach(function (t) {
      if (typeof KURZ === "undefined" || !KURZ[t]) return;
      var li = el("li");
      li.appendChild(el("s", "strike", t));
      li.appendChild(el("span", "ex-k", KURZ[t]));
      ex.appendChild(li);
    });
    d.appendChild(ex);
    d.appendChild(el("span", "src", "Quelle: BfV, S. 71 f."));
    mechEl.appendChild(d);
  });

  /* Die vier Wirkebenen (BfV S. 73) als Reihe mit Zeichen. */
  var levelsEl = $("#levels");
  if (levelsEl && typeof LEVELS !== "undefined") {
    LEVELS.forEach(function (l, i) {
      var li = el("li", "level");
      var top = el("div", "level-top");
      top.appendChild(el("span", "level-n", "Ebene " + (i + 1)));
      if (l.icon) top.appendChild(discIco(l.icon, "level-ico"));
      li.appendChild(top);
      li.appendChild(el("h5", null, l.h));
      li.appendChild(el("p", null, l.p));
      levelsEl.appendChild(li);
    });
  }

  var factsEl = $("#facts");
  FACTS.forEach(function (f) {
    var d = el("div", "fact");
    d.appendChild(el("span", /\d/.test(f.n) ? "fig" : "fig word", f.n));
    d.appendChild(el("p", null, f.p));
    d.appendChild(el("span", "src", "Quelle: " + f.src));
    factsEl.appendChild(d);
  });

  /* Was tun: fünf Schritte als Ablauf (Liste mit Linie und Pfeilen). */
  var actsEl = $("#acts");
  ACTIONS.forEach(function (a, i) {
    var d = el("li", "step");
    d.appendChild(el("span", "step-n", String(i + 1)));
    d.appendChild(el("h3", null, a.h));
    d.appendChild(el("p", null, a.p));
    d.appendChild(el("span", "src", "Quelle: " + a.src));
    actsEl.appendChild(d);
  });


  /* ---------------------------------------------------------
     Häufige Fragen — Details/Summary, kein eigenes JS nötig
     --------------------------------------------------------- */
  var faqEl = $("#faq");
  if (faqEl) {
    FAQ.forEach(function (item) {
      var d = el("details", "faq-item");
      var sum = el("summary");
      sum.appendChild(el("span", "faq-q", item.q));
      sum.appendChild(el("span", "faq-plus", "+"));
      d.appendChild(sum);
      var body = el("div", "faq-a");
      body.appendChild(el("p", null, item.a));
      body.appendChild(el("span", "src", "Quelle: " + item.src));
      d.appendChild(body);
      /* Immer nur eine Frage offen. */
      d.addEventListener("toggle", function () {
        if (!d.open) return;
        $$(".faq-item", faqEl).forEach(function (o) { if (o !== d) o.open = false; });
      });
      faqEl.appendChild(d);
    });
  }

  /* ---------------------------------------------------------
     6 — KOPFLEISTE
     Rand beim Scrollen, Lesefortschritt, aktiver Abschnitt.
     --------------------------------------------------------- */
  var topbar = $("#topbar");
  var readBar = $("#readBar");
  var navLinks = $$(".nav a");
  var headTicking = false;

  function onScroll() {
    headTicking = false;
    var y = window.scrollY || window.pageYOffset;
    if (topbar) topbar.classList.toggle("scrolled", y > 8);
    if (readBar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      readBar.style.transform = "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0).toFixed(4) + ")";
    }
  }
  window.addEventListener("scroll", function () {
    if (!headTicking) { headTicking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  if ("IntersectionObserver" in window && navLinks.length) {
    var navIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) {
          var on = a.getAttribute("href") === "#" + e.target.id;
          a.classList.toggle("is-current", on);
          if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    navLinks.forEach(function (a) {
      var sec = document.querySelector(a.getAttribute("href"));
      if (sec) navIO.observe(sec);
    });
  }

  /* ---------------------------------------------------------
     7 — MENÜ auf schmalen Schirmen
     Vollbild-Ebene. Escape und Linkklick schließen.
     --------------------------------------------------------- */
  var menuBtn = $("#menuBtn");
  var nav = $("#nav");
  if (menuBtn && nav) {
    var setMenu = function (open) {
      menuBtn.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("open", open);
      document.documentElement.classList.toggle("menu-open", open);
      menuBtn.querySelector(".menu-lbl").textContent = open ? "Schließen" : "Menü";
    };
    menuBtn.addEventListener("click", function () {
      setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
    });
    navLinks.forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 896 && nav.classList.contains("open")) setMenu(false);
    });
  }

  /* ---------------------------------------------------------
     10 — SCROLL-REVEAL und der gezogene Strich stehen seit dem
     01.12.2026 in assets/motion.js. Die Datei lädt nach app.js und
     meldet sich über window.__rvReady.
     --------------------------------------------------------- */
})();
