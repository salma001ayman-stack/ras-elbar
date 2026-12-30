/* lock.js — the page behaves like an app on a phone: it never zooms, bounces, or opens the browser's
   long-press menus. Loaded first, as a plain script. The chair's window and "in your room" keep their
   own pinch: they listen to pointers, which nothing here stops. */
(function () {
  var no = function (e) { if (e.cancelable) e.preventDefault(); }, hard = { passive: false, capture: true };
  // iPhone ignores user-scalable=no, so its pinch is stopped here
  ["gesturestart", "gesturechange", "gestureend"].forEach(function (t) { document.addEventListener(t, no, hard); });
  document.addEventListener("touchstart", function (e) { if (e.touches.length > 1) no(e); }, hard);
  document.addEventListener("touchmove", function (e) { if (e.touches.length > 1 || (e.scale && e.scale !== 1)) no(e); }, hard);
  // ctrl + wheel is also how a trackpad reports a pinch
  document.addEventListener("wheel", function (e) { if (e.ctrlKey) no(e); }, hard);
  // a held finger on a picture or button does nothing; words can still be selected
  document.addEventListener("contextmenu", function (e) { if (matchMedia("(pointer:coarse)").matches && !(e.target.closest && e.target.closest(".txt,dl,.note,.outro,input"))) no(e); });
  document.addEventListener("dragstart", no);
  // if a phone zoomed anyway (turned round, or an accessibility setting), come back to the normal size
  var v = window.visualViewport, m = document.querySelector('meta[name="viewport"]'), late = 0;
  if (v && m) v.addEventListener("resize", function () {
    clearTimeout(late);
    if (v.scale > 1.01) late = setTimeout(function () { var c = m.content; m.content = c + ",minimum-scale=1"; requestAnimationFrame(function () { m.content = c; }); }, 250);
  });
})();
