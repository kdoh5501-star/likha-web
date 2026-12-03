/* LIKHA intro video popup — shown on the home page, "오늘 하루 보지 않기" supported. */
(function () {
  var KEY = "likha_promo_hide_until";
  var V = {
    wide: { src: "assets/video/likha-intro-16x9.mp4", poster: "assets/video/likha-intro-16x9.webp", ratio: "16 / 9" },
    tall: { src: "assets/video/likha-ad-9x16.mp4", poster: "assets/video/likha-ad-9x16.webp", ratio: "9 / 16" }
  };
  function hidden() { try { return Date.now() < +(localStorage.getItem(KEY) || 0); } catch (e) { return false; } }
  function hideToday() {
    var d = new Date(); d.setHours(24, 0, 0, 0);
    try { localStorage.setItem(KEY, String(d.getTime())); } catch (e) { }
  }
  function isHome() { var h = location.hash; return !h || h === "#" || h === "#home"; }
  var ICON_X = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  var ICON_MUTE = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l4 6M21 9l-4 6"/></svg>';
  var ICON_SOUND = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
  var ICON_REPLAY = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v5h5"/></svg>';
  var root = null, lastFocus = null;

  function open(opts) {
    if (root) return;
    opts = opts || {};
    var v = (window.matchMedia && matchMedia("(max-width: 719px)").matches) ? V.tall : V.wide;
    lastFocus = document.activeElement;
    root = document.createElement("div");
    root.className = "promo";
    root.innerHTML =
      '<div class="promo-dim" data-close></div>' +
      '<div class="promo-box" role="dialog" aria-modal="true" aria-label="LIKHA 소개 영상" style="--ratio:' + v.ratio + '">' +
      '<button type="button" class="promo-x" data-close aria-label="닫기">' + ICON_X + '</button>' +
      '<div class="promo-media"><video playsinline muted autoplay preload="auto" poster="' + v.poster + '" src="' + v.src + '"></video>' +
      '<button type="button" class="promo-sound" aria-label="소리 켜기">' + ICON_MUTE + '<span>소리 켜기</span></button>' +
      '<button type="button" class="promo-replay" aria-label="다시 보기" hidden>' + ICON_REPLAY + '<span>다시 보기</span></button>' +
      '<div class="promo-bar"><i></i></div></div>' +
      '<div class="promo-foot">' +
      '<label class="promo-today"><input type="checkbox"> 오늘 하루 보지 않기</label>' +
      '<div class="promo-acts"><a class="promo-cta" href="#category-all">서비스 둘러보기</a></div>' +
      '</div></div>';
    document.body.appendChild(root);
    document.documentElement.classList.add("promo-open");
    var video = root.querySelector("video"), snd = root.querySelector(".promo-sound"),
      rep = root.querySelector(".promo-replay"), bar = root.querySelector(".promo-bar i"),
      today = root.querySelector(".promo-today input");
    if (opts.sound) { video.muted = false; }
    function syncSound() { snd.innerHTML = (video.muted ? ICON_MUTE + "<span>소리 켜기</span>" : ICON_SOUND + "<span>소리 끄기</span>"); snd.setAttribute("aria-label", video.muted ? "소리 켜기" : "소리 끄기"); }
    syncSound();
    var p = video.play(); if (p && p.catch) p.catch(function () { video.muted = true; syncSound(); video.play().catch(function () { }); });
    snd.onclick = function () { video.muted = !video.muted; if (video.paused) video.play(); syncSound(); };
    video.onclick = function () { if (video.paused) video.play(); else video.pause(); };
    video.ontimeupdate = function () { if (video.duration) bar.style.width = (video.currentTime / video.duration * 100) + "%"; };
    video.onended = function () { rep.hidden = false; };
    rep.onclick = function () { rep.hidden = true; video.currentTime = 0; video.play(); };
    root.addEventListener("click", function (e) {
      if (e.target.closest("[data-close]")) close();
      if (e.target.closest(".promo-cta")) close();
    });
    today.onchange = function () { if (today.checked) { hideToday(); close(); } };
    document.addEventListener("keydown", onKey);
    setTimeout(function () { root && root.classList.add("in"); root && root.querySelector(".promo-x").focus(); }, 20);
  }
  function onKey(e) { if (e.key === "Escape") close(); }
  function close() {
    if (!root) return;
    var r = root; root = null;
    var v = r.querySelector("video"); if (v) v.pause();
    r.classList.remove("in");
    document.documentElement.classList.remove("promo-open");
    document.removeEventListener("keydown", onKey);
    setTimeout(function () { r.remove(); }, 250);
    if (lastFocus && lastFocus.focus) try { lastFocus.focus(); } catch (e) { }
  }
  window.LIKHA_PROMO = { open: open, close: close };
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-promo]");
    if (t) { e.preventDefault(); open({ sound: true }); }
  });
  function auto() { if (isHome() && !hidden()) setTimeout(function () { if (isHome()) open(); }, 900); }
  if (document.readyState === "complete") auto(); else addEventListener("load", auto);
})();
