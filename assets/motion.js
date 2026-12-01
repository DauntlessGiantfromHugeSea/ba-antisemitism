/* =========================================================
   Bewegung (01.12.2026)
   Ohne externe Bibliothek: CSS-Übergänge und ein IntersectionObserver.
   Zwei Bausteine:
   - draw: Ein Element mit data-draw kommt in den Blick. Der rote Strich
     wird über das Emoji oder Wort gezogen, Code und Strich erscheinen
     dabei gemeinsam, danach blenden Label und Satz (.draw-after) ein.
   - show: Ein Abschnitt mit der Klasse .rv blendet ruhig ein.
   Die Zustände stehen in styles.css (Suche nach „Bewegung“). Bei
   prefers-reduced-motion, ohne IntersectionObserver und ohne JavaScript
   steht alles sofort fertig da.

   GSAP später: Nur die beiden Funktionen in Motion ersetzen, zum Beispiel
   draw mit einer gsap.timeline() für Strich, Code und Satz und show mit
   gsap.from(node, { y: 20, opacity: 0 }). Dann die Übergänge für
   [data-draw] und .rv in styles.css abschalten. Der Rest bleibt gleich.
   ========================================================= */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  var Motion = {
    draw: function (node) { node.classList.add("drawn"); },
    show: function (node) { node.classList.add("in"); }
  };
  window.ZLMotion = Motion;

  var list = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };
  var draws = list("[data-draw]");
  var reveals = list(".rv");

  /* Meldet dem Sicherheitsnetz im Kopf der Seite, dass die Bewegung läuft.
     Sonst nimmt es nach 2 s die Klasse js weg und zeigt alles statisch. */
  window.__rvReady = true;

  if (reduce || !("IntersectionObserver" in window)) {
    draws.forEach(Motion.draw);
    reveals.forEach(Motion.show);
    return;
  }

  function start() {
    var showIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        showIO.unobserve(e.target);
        Motion.show(e.target);
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.06 });
    reveals.forEach(function (n) { showIO.observe(n); });

    /* Gezogen wird erst, wenn der Code gut im Blick ist. */
    var drawIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        drawIO.unobserve(e.target);
        Motion.draw(e.target);
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.4 });
    draws.forEach(function (n) { drawIO.observe(n); });
  }

  /* Hinter dem Eingangshinweis liefe alles ungesehen ab. */
  var gate = document.getElementById("gate");
  if (root.classList.contains("gated") && gate) {
    gate.addEventListener("close", start, { once: true });
  } else {
    start();
  }
})();
