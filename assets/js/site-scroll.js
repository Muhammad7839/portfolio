/* Restrained desktop wheel smoothing; touch, keyboard and reduced motion stay native. */
(function() {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var finePointer = window.matchMedia("(pointer: fine)");
  var canHover = window.matchMedia("(hover: hover)");

  if (reduceMotion.matches || !finePointer.matches || !canHover.matches || typeof window.Lenis !== "function") {
    return;
  }

  /* lerp, not duration. A fixed-duration tween restarts its easing on every
     wheel event, and a trackpad sends dozens of small ones, so the page kept
     re-accelerating and trailed the fingers. lerp follows the target every
     frame, which reads as direct (about 90% of the way in a quarter second). A multiplier of 1 keeps the distance per
     notch the same as native scrolling instead of 14% short. */
  var lenis = new window.Lenis({
    autoRaf: true,
    anchors: true,
    lerp: 0.14,
    smoothWheel: true,
    syncTouch: false,
    wheelMultiplier: 1,
    allowNestedScroll: true,
    stopInertiaOnNavigate: true
  });

  document.documentElement.dataset.smoothScroll = "active";
  /* Expose the instance so in-page jumps (e.g. the project constellation)
     scroll through Lenis instead of fighting it with native scrollIntoView. */
  window.__lenisInstance = lenis;

  reduceMotion.addEventListener("change", function(event) {
    if (!event.matches) return;
    lenis.destroy();
    window.__lenisInstance = null;
    delete document.documentElement.dataset.smoothScroll;
  });
})();
