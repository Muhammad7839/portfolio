/* Count-up proof, restrained staggered reveals, and pointer-aware card lighting. */
(function() {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var finePointer = window.matchMedia("(pointer: fine)");
  var cardSelector = [
    ".spotlight-card",
    ".quick-card",
    ".timeline-card",
    ".skill-card",
    ".contact-card",
    ".info-card",
    ".credibility-item",
    ".proof-item"
  ].join(",");

  /* A section that holds cards used to reveal AND have every card inside it
     reveal too: two stacked fades and two stacked lifts on the same pixels,
     with the inner delay fighting the outer one. Now a section that contains
     cards hands the job down: its heading and footer reveal on their own, and
     each card reveals once. */
  function collectRevealTargets() {
    var targets = [];
    Array.prototype.forEach.call(document.querySelectorAll("[data-reveal]"), function(section) {
      if (!section.querySelector(cardSelector)) {
        targets.push(section);
        return;
      }
      Array.prototype.forEach.call(section.children, function(child) {
        if (!child.matches(cardSelector) && !child.querySelector(cardSelector)) targets.push(child);
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll(cardSelector), function(card) {
      targets.push(card);
    });
    return targets;
  }
  var revealTargets = collectRevealTargets();
  var counters = Array.prototype.slice.call(document.querySelectorAll("[data-count]"));

  document.documentElement.classList.add("has-js");

  /* Pointer light, batched to one write per frame. Pointer events can arrive
     faster than the display refreshes, and each one used to read layout and
     restyle the card straight away. */
  if (finePointer.matches && !reduceMotion.matches) {
    var glowCard = null;
    var glowX = 0;
    var glowY = 0;
    var glowFrame = 0;

    var paintGlow = function() {
      glowFrame = 0;
      if (!glowCard) return;
      var rect = glowCard.getBoundingClientRect();
      glowCard.style.setProperty("--glow-x", glowX - rect.left + "px");
      glowCard.style.setProperty("--glow-y", glowY - rect.top + "px");
    };

    document.addEventListener("pointermove", function(event) {
      var card = event.target && event.target.closest ? event.target.closest(cardSelector) : null;
      if (!card) return;
      glowCard = card;
      glowX = event.clientX;
      glowY = event.clientY;
      if (!glowFrame) glowFrame = window.requestAnimationFrame(paintGlow);
    }, { passive: true });
  }

  function showFinalCount(element) {
    element.textContent = element.dataset.count + (element.dataset.countSuffix || "");
  }

  function animateCount(element) {
    var target = parseInt(element.dataset.count, 10);
    var suffix = element.dataset.countSuffix || "";
    var start = 0;
    var duration = 2500;

    if (isNaN(target)) return;

    function step(now) {
      if (!start) start = now;
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var text = Math.round(target * eased) + suffix;
      /* Write only when the number actually changes; "3" changes three
         times in 2.5s and should not relayout the strip on every frame. */
      if (element.textContent !== text) element.textContent = text;
      if (progress < 1) window.requestAnimationFrame(step);
    }

    window.requestAnimationFrame(step);
  }

  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    counters.forEach(showFinalCount);
    revealTargets.forEach(function(target) {
      target.classList.add("reveal-visible");
    });
    return;
  }

  var countObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (!entry.isIntersecting) return;
      countObserver.unobserve(entry.target);
      animateCount(entry.target);
    });
  }, { threshold: 0.45 });
  counters.forEach(function(counter) {
    countObserver.observe(counter);
  });

  var revealObserver = new IntersectionObserver(function(entries) {
    var visible = entries.filter(function(entry) {
      return entry.isIntersecting;
    }).sort(function(a, b) {
      return a.boundingClientRect.top - b.boundingClientRect.top;
    });

    visible.forEach(function(entry, index) {
      revealObserver.unobserve(entry.target);
      reveal(entry.target, Math.min(index, 5) * 70);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

  /* The reveal transition lives on a temporary class. It used to sit on the
     cards permanently, together with an inline transition-delay that was
     never cleared, so every later hover waited up to 300ms before the card
     moved and ran on the slow reveal curve. Once the entrance is over the
     card gets its own quick hover transitions back. */
  function reveal(target, delay) {
    var done = false;
    var finish = function(event) {
      if (done || (event && event.target !== target)) return;
      done = true;
      target.removeEventListener("transitionend", finish);
      target.classList.remove("reveal-in");
      target.style.removeProperty("--reveal-delay");
    };

    target.style.setProperty("--reveal-delay", delay + "ms");
    target.classList.add("reveal-in", "reveal-visible");
    target.classList.remove("reveal-pending");
    target.addEventListener("transitionend", finish);
    window.setTimeout(finish, delay + 900);
  }

  /* All the measuring first, then all the class changes. Interleaving them
     made the browser recalculate layout once per card on load. */
  var fold = window.innerHeight * 0.94;
  var aboveFold = revealTargets.map(function(target) {
    return target.getBoundingClientRect().top <= fold;
  });
  revealTargets.forEach(function(target, index) {
    if (aboveFold[index]) {
      target.classList.add("reveal-visible");
      return;
    }
    target.classList.add("reveal-pending");
    revealObserver.observe(target);
  });

  /* Infinite twinkles keep repainting even when scrolled far away. Pause
     them while their section is off screen. */
  var ambientObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      entry.target.classList.toggle("is-offscreen", !entry.isIntersecting);
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll(".constellation, .github-live"), function(section) {
    ambientObserver.observe(section);
  });
})();

/* Scroll progress indicator (independent of the reveal module's early returns). */
(function() {
  if (!document.body) return;
  var bar = document.createElement("div");
  bar.className = "scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);

  var ticking = false;

  function update() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var progress = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
    bar.style.transform = "scaleX(" + progress.toFixed(4) + ")";
    ticking = false;
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
})();
