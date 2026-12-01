/* =========================================================
   Bewegung (01.12.2026)
   Mit GSAP 3.12.5 und ScrollTrigger aus assets/vendor/gsap-3.12.5/
   (lokal, kein CDN, siehe README). Fehlt GSAP, läuft dieselbe Bewegung
   mit CSS-Übergängen und einem IntersectionObserver.

   Drei Bausteine:
   - draw: Ein Element mit data-draw kommt in den Blick. Der rote Strich
     wird über das Emoji oder Wort gezogen, Code und Strich erscheinen
     dabei gemeinsam, danach blenden Label und Satz (.draw-after) ein.
   - story: Die drei Schritte „So geht's“ (.how) erzählen nacheinander:
     Linie ziehen, Zahl steigt auf, Satz und Text kommen dazu.
   - show: Ein Abschnitt mit der Klasse .rv blendet ruhig ein.

   Bei prefers-reduced-motion und ohne IntersectionObserver steht alles
   sofort fertig da. Ohne JavaScript greift keine dieser Regeln, die Seite
   ist dann statisch und vollständig lesbar.
   ========================================================= */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var gsap = window.gsap;
  var ST = window.ScrollTrigger;
  var useGsap = !reduce && !!gsap && !!ST;

  var list = function (sel, r) { return Array.prototype.slice.call((r || document).querySelectorAll(sel)); };
  var draws = list("[data-draw]");
  var reveals = list(".rv");
  var stories = list(".how");

  /* Meldet dem Sicherheitsnetz im Kopf der Seite, dass die Bewegung läuft.
     Sonst nimmt es nach 2 s die Klasse js weg und zeigt alles statisch. */
  window.__rvReady = true;

  /* ---------- ohne Bewegung ---------- */
  if (reduce || !("IntersectionObserver" in window)) {
    draws.forEach(function (n) { n.classList.add("drawn"); });
    reveals.forEach(function (n) { n.classList.add("in"); });
    return;
  }

  /* ---------- Bausteine mit GSAP ---------- */
  var codeOf = function (el) { return el.matches("mark") ? el : el.querySelector(".code-x"); };
  var afterOf = function (el) {
    var box = el.querySelector(".draw-after");
    return box ? (box.children.length ? Array.prototype.slice.call(box.children) : [box]) : [];
  };

  function prepGsap() {
    root.classList.add("gsap");
    gsap.registerPlugin(ST);
    draws.forEach(function (el) {
      var code = codeOf(el);
      if (code) gsap.set(code, { opacity: 0 });
      gsap.set(el, { "--draw": 0 });
      var after = afterOf(el);
      if (after.length) gsap.set(after, { opacity: 0, y: 12 });
      el.classList.add("drawn");
    });
    stories.forEach(function (how) {
      /* Die Sequenz übernimmt das Einblenden der Liste. */
      how.classList.add("in");
      list(".how-step", how).forEach(function (step) {
        gsap.set(step, { "--line": 0 });
        gsap.set(step.querySelectorAll(".how-n, h3, p, .src"), { opacity: 0, y: 18 });
      });
    });
  }

  var Motion = {
    /* Strich ziehen, Code mit einblenden, dann Label und Satz. */
    draw: function (el) {
      if (!useGsap) { el.classList.add("drawn"); return; }
      var code = codeOf(el);
      var tl = gsap.timeline();
      if (code) tl.to(code, { opacity: 1, duration: 0.45, ease: "power2.in" }, 0);
      tl.to(el, { "--draw": 1, duration: 0.6, ease: "power2.inOut" }, 0);
      var after = afterOf(el);
      if (after.length) tl.to(after, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", stagger: 0.1 }, 0.45);
      return tl;
    },
    /* Die drei Schritte als kleine Erzählung, einer nach dem anderen. */
    story: function (how) {
      if (!useGsap) return;
      var tl = gsap.timeline();
      list(".how-step", how).forEach(function (step, i) {
        var at = i * 0.55;
        tl.to(step, { "--line": 1, duration: 0.5, ease: "power2.inOut" }, at)
          .to(step.querySelector(".how-n"), { opacity: 1, y: 0, duration: 0.45, ease: "back.out(1.6)" }, at + 0.15)
          .to(step.querySelectorAll("h3, p, .src"), { opacity: 1, y: 0, duration: 0.45, ease: "power2.out", stagger: 0.08 }, at + 0.3);
      });
      return tl;
    },
    show: function (node) { node.classList.add("in"); }
  };
  window.ZLMotion = Motion;

  function start() {
    var showIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        showIO.unobserve(e.target);
        Motion.show(e.target);
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.06 });
    reveals.forEach(function (n) { if (!n.classList.contains("in")) showIO.observe(n); });

    if (useGsap) {
      /* Was schon oberhalb des Fensters liegt (etwa nach einem Sprung zu
         #lexikon), steht sofort fertig da. */
      var passed = function (el) { return el.getBoundingClientRect().bottom < 0; };
      draws.forEach(function (el) {
        if (passed(el)) { Motion.draw(el).progress(1); return; }
        ST.create({ trigger: el, start: "top 82%", once: true, onEnter: function () { Motion.draw(el); } });
      });
      stories.forEach(function (how) {
        if (passed(how)) { Motion.story(how).progress(1); return; }
        ST.create({ trigger: how, start: "top 75%", once: true, onEnter: function () { Motion.story(how); } });
      });
      return;
    }

    /* Ohne GSAP: gezogen wird, wenn der Code gut im Blick ist. */
    var drawIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        drawIO.unobserve(e.target);
        Motion.draw(e.target);
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.4 });
    draws.forEach(function (n) { drawIO.observe(n); });
  }

  if (useGsap) prepGsap();

  /* Hinter dem Eingangshinweis liefe alles ungesehen ab. */
  var gate = document.getElementById("gate");
  if (root.classList.contains("gated") && gate) {
    gate.addEventListener("close", function () {
      start();
      if (useGsap) ST.refresh();
    }, { once: true });
  } else {
    start();
  }
})();
