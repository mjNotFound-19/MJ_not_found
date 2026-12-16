// The DUM-E clip plays muted on a loop while it is on screen. Its controls appear only while a mouse is over it or it
// has keyboard focus; on touch, a tap shows them for a few seconds. Without JS the video keeps its native controls.
// Until frames are actually playing, a play button sits on the poster, so a clip that is still loading or whose
// autoplay was skipped or blocked (reduced motion, Low Power Mode, data saver) reads as a video, not a screenshot.
// A file of its own because the page's Content-Security-Policy allows scripts from this site only, not inline ones.
(() => {
  const video = document.querySelector(".dume-video video");
  if (!video) return;
  const figure = video.parentElement;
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

  // The play button. "playing" (not "play") hides it: that fires once frames are moving, not when play() is asked.
  const button = document.createElement("button");
  button.type = "button";
  button.className = "dume-play";
  const icon = document.createElement("span");
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = "▶";
  button.append(icon, " Play the 14 s clip");
  figure.append(button);
  const sync = () => figure.classList.toggle("is-playing", !video.paused && !video.ended);
  video.addEventListener("playing", sync);
  video.addEventListener("pause", sync);
  video.addEventListener("ended", sync);
  // If even a click can't start it, hand over to the browser's own controls.
  button.addEventListener("click", () => { video.play().catch(() => show(true)); });

  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  // Start loading a screen or so before the card arrives, so the clip is ready by the time it's in view.
  const early = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    early.disconnect();
    video.preload = "auto";
  }, { rootMargin: "600px 0px" });
  early.observe(video);
  new IntersectionObserver(([entry]) => {
    // A blocked autoplay just leaves the play button showing.
    if (entry.isIntersecting) video.play().catch(() => {});
    else video.pause();
  }, { threshold: 0.25 }).observe(video);
})();
