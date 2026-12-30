/*
 * Two small pandas, a couple, sitting together under the tree.
 *  One long scarf goes round them both. They breathe, blink now and then,
 *  let a tiny heart go once in a while, and when tapped they lean in and
 *  nuzzle while a few tiny hearts float up. One of them also peeks over the
 *  top of an open letter. Movement is only transform and opacity on small
 *  elements of their own; a blink is two single repaints.
 */
(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const INK = "#33242A", FUR = "#FBF3E8", SHADE = "#E6D6C6";

  // the head, centred on 0,0 (about 46 wide)
  function head(o) {
    return '<g transform="rotate(' + (o.tilt || 0) + ')">' +
      '<circle cx="-15" cy="-15" r="7" fill="' + INK + '"/><circle cx="15" cy="-15" r="7" fill="' + INK + '"/>' +
      '<circle cx="-15" cy="-14.5" r="3.2" fill="#6A4C52"/><circle cx="15" cy="-14.5" r="3.2" fill="#6A4C52"/>' +
      '<ellipse cx="0" cy="1" rx="22.5" ry="19.5" fill="' + SHADE + '"/>' +
      '<ellipse cx="0" cy="0" rx="22.5" ry="19" fill="' + FUR + '"/>' +
      '<ellipse cx="-9.2" cy="1" rx="6" ry="6.8" transform="rotate(24 -9.2 1)" fill="' + INK + '"/>' +
      '<ellipse cx="9.2" cy="1" rx="6" ry="6.8" transform="rotate(-24 9.2 1)" fill="' + INK + '"/>' +
      '<g class="panda__open"><circle cx="-8.4" cy="1" r="2.9" fill="#FFF9F0"/><circle cx="8.4" cy="1" r="2.9" fill="#FFF9F0"/>' +
        '<circle cx="-8" cy="1.3" r="2" fill="#1E1216"/><circle cx="8" cy="1.3" r="2" fill="#1E1216"/>' +
        '<circle cx="-7.3" cy=".5" r=".75" fill="#fff"/><circle cx="8.7" cy=".5" r=".75" fill="#fff"/></g>' +
      '<g class="panda__shut" fill="none" stroke="#FFF1E2" stroke-width="1.5" stroke-linecap="round"><path d="M-11.4 2Q-8.4 -1.6 -5.4 2M5.4 2Q8.4 -1.6 11.4 2"/></g>' +
      // both wear glasses
      '<g fill="none" stroke="#1A1013" stroke-width="1.3"><rect x="-16" y="-5.6" width="13.6" height="12.6" rx="4.6"/><rect x="2.4" y="-5.6" width="13.6" height="12.6" rx="4.6"/><path d="M-2.4 -.6Q0 -2 2.4 -.6"/></g>' +
      '<path d="M-14 -3.4l3.4 -1M4.4 -3.4l3.4 -1" stroke="#fff" stroke-width="1" stroke-linecap="round" opacity=".55"/>' +
      '<ellipse cx="0" cy="7.4" rx="2.6" ry="1.8" fill="' + INK + '"/>' +
      '<path d="M0 9.2v1.4M-3.4 10.6Q-1.7 13 0 10.8Q1.7 13 3.4 10.6" fill="none" stroke="' + INK + '" stroke-width="1.1" stroke-linecap="round"/>' +
      '<ellipse cx="-15" cy="9" rx="3.6" ry="2.2" fill="#E39A98" opacity=".6"/><ellipse cx="15" cy="9" rx="3.6" ry="2.2" fill="#E39A98" opacity=".6"/>' +
      (o.bow ? '<g transform="translate(-12 -17) rotate(-22)"><path d="M0 0C-4 -6 -10 -5 -9.4 0S-4 5 0 0C4 -6 10 -5 9.4 0S4 5 0 0z" fill="#A8505C"/><circle r="2.1" fill="#7C3540"/></g>' : "") +
      "</g>";
  }

  function body(o) {
    return '<svg viewBox="0 0 60 74" focusable="false">' +
      '<ellipse cx="30" cy="70.5" rx="25" ry="3" fill="#1A070C" opacity=".35"/>' +
      '<ellipse cx="30" cy="53" rx="18" ry="17" fill="' + FUR + '"/>' +
      '<path d="M12.5 49Q30 36 47.5 49L46 56Q30 46 14 56z" fill="' + INK + '"/>' +
      '<ellipse cx="15.5" cy="66" rx="8" ry="5.6" fill="' + INK + '"/><ellipse cx="44.5" cy="66" rx="8" ry="5.6" fill="' + INK + '"/>' +
      '<ellipse cx="14.6" cy="66.6" rx="3.4" ry="2.4" fill="#8A666B"/><ellipse cx="45.4" cy="66.6" rx="3.4" ry="2.4" fill="#8A666B"/>' +
      '<g transform="translate(30 25)">' + head(o) + "</g>" +
      // paws: the right one of one panda reaches for the left one of the other
      '<path d="M15 57Q21 49 27 56" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/><path d="M45 57Q39 49 33 56" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M14 41Q30 50 46 41L47 46.5Q30 55.500 13 46.5z" fill="#9A4653"/><path d="M20 44.300l-.8 5M30 46.300v5.200M40 44.300l.8 5" stroke="#F0DFCF" stroke-width="1.500" opacity=".8"/>' +
      "</svg>";
  }

  // just the head and two paws, for peeking over an edge
  function peek() {
    return '<span class="panda panda--peek"><svg viewBox="0 0 60 52" focusable="false"><g transform="translate(30 25)">' + head({ bow: true, tilt: -5 }) + "</g>" +
      "</svg></span>";
  }

  // ── blinking: one quiet timer for every panda on the page ──
  function blink() {
    const all = Array.prototype.filter.call(document.querySelectorAll(".panda"), function (p) { return p.getClientRects().length; });
    const p = all[Math.floor(Math.random() * all.length)];
    if (p && !document.hidden) {
      p.classList.add("is-blinking");
      setTimeout(function () { p.classList.remove("is-blinking"); }, 150);
    }
    setTimeout(blink, 1700 + Math.random() * 2600);
  }

  // the two of them in one scarf
  function pair() {
    return '<span class="panda panda--a">' + body({ scarf: true, tilt: 7 }) + '</span><span class="panda panda--b">' + body({ bow: true, tilt: -9 }) + "</span>" +
      // one long scarf, shared: it goes round both, and a heart is knitted into its end
      '<svg class="pandas__scarf" viewBox="0 0 96 63" focusable="false"><path d="M36 38Q50 47 64 41" fill="none" stroke="#7C3540" stroke-width="6.400"/><path d="M36 37.500Q50 46 64 40.300" fill="none" stroke="#9A4653" stroke-width="5"/><path d="M43 39.500l-1 4.600M50 41.400v4.600M57 40.600l.9 4.500" stroke="#F0DFCF" stroke-width="1.300" opacity=".8"/>' +
      '<g transform="rotate(5 52 44)"><path d="M47.500 43h9v13.500h-9z" fill="#8E3F4B"/><path d="M52 53C49 50.800 48.400 49.600 48.600 48.300A1.800 1.800 0 0 1 52 48A1.800 1.800 0 0 1 55.400 48.300C55.600 49.600 55 50.800 52 53z" fill="#F0DFCF"/><path d="M49 56.500v2.300M52 56.500v2.300M55 56.500v2.300" stroke="#F0DFCF" stroke-width="1"/></g></svg>';
  }

  // for the keepsake letter: the same two, cuddled up inside a heart
  function keepsake() {
    return '<div class="keepsake" aria-hidden="true"><svg class="keepsake__heart" viewBox="0 0 200 176" focusable="false">' +
      '<path class="keepsake__fill" d="M100 168C40 122 12 90 12 54A44 44 0 0 1 100 44A44 44 0 0 1 188 54C188 90 160 122 100 168z"/>' +
      '<path class="keepsake__line" pathLength="1" d="M100 168C40 122 12 90 12 54A44 44 0 0 1 100 44A44 44 0 0 1 188 54C188 90 160 122 100 168z"/></svg>' +
      '<i class="keepsake__sprig"></i><i class="keepsake__sprig"></i>' +
      '<span class="pandas pandas--letter">' + pair() + "</span></div>";
  }

  function couple(host) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "pandas";
    b.setAttribute("aria-label", "Хоёр бяцхан панда");
    b.innerHTML = pair();
    let timer = 0;
    b.addEventListener("click", function () {
      if (b.classList.contains("is-cuddling")) return;
      b.classList.add("is-cuddling");
      clearTimeout(timer);
      timer = setTimeout(function () { b.classList.remove("is-cuddling"); }, 1900);
      if (reduceMotion) return;
      for (let k = 0; k < 3; k++) float(k);
    });
    function float(k) {
        const h = document.createElement("span");
        h.className = "pandas__heart";
        b.appendChild(h);
        const x = (k - 1) * 13, r = (k - 1) * 12;
        const drop = function () { h.remove(); };
        h.animate([
          { transform: "translate(0, 0) scale(.3)", opacity: 0 },
          { transform: "translate(" + x * 0.5 + "px, -12px) scale(1) rotate(" + r + "deg)", opacity: 1, offset: 0.3 },
          { transform: "translate(" + x + "px, " + (-38 - (k === 1 ? 10 : 0)) + "px) scale(.85) rotate(" + -r + "deg)", opacity: 0 }
        ], { duration: 1500, delay: 260 + k * 170, easing: "cubic-bezier(.25, .6, .4, 1)", fill: "both" }).finished.then(drop, drop);
    }
    host.appendChild(b);
    if (reduceMotion) return;
    setTimeout(blink, 6000);
    // now and then a single heart, by itself, while nothing else is open
    setInterval(function () {
      if (!document.hidden && !document.body.matches(".is-opening, .is-reading, .is-fireworks")) float(1);
    }, 7500);
  }

  window.Pandas = { couple: couple, peek: peek, keepsake: keepsake };
  const onLetter = document.getElementById("paperPeek");
  if (onLetter) onLetter.innerHTML = peek();
})();
