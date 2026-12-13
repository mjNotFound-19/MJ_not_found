// The DUM-E clip plays muted on a loop while it is on screen. Its controls appear only while a mouse is over it or it
// has keyboard focus; on touch, a tap shows them for a few seconds. Without JS the video keeps its native controls.
// A file of its own because the page's Content-Security-Policy allows scripts from this site only, not inline ones.
(() => {
  const video = document.querySelector(".dume-video video");
  if (!video) return;
  let idle = 0;
  const show = (on) => { video.controls = on; };
  show(false);
  video.tabIndex = 0;
  video.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") show(true); });
  video.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") show(false); });
  video.addEventListener("pointerup", (e) => {
    if (e.pointerType === "mouse") return;
    show(true);
    clearTimeout(idle);
    idle = setTimeout(() => show(false), 3000);
  });
  video.addEventListener("focus", () => show(true));
  video.addEventListener("blur", () => show(false));
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) video.play().catch(() => {});
    else video.pause();
  }, { threshold: 0.25 }).observe(video);
})();
