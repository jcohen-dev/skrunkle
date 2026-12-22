"use strict";
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var canvas = $("#unity-canvas");
  var loader = $("#loader");
  var fill = $("#progress-fill");
  var pct = $("#progress-pct");
  var footer = $("#credit");
  var hint = $("#key-hint");

  function show(el) { if (el) el.hidden = false; }
  function hide(el) { if (el) el.hidden = true; }

  var page = {
    supported: function () {
      try {
        return !!document.createElement("canvas").getContext("webgl2");
      } catch (e) {
        return false;
      }
    },
    onProgress: function (p) {
      var v = Math.round(p * 100) + "%";
      fill.style.width = v;
      pct.textContent = v;
    },
    onReady: function (instance) {
      hide($("#loader-status"));
      hide($("#progress-track"));
      hide($("#progress-pct"));
      show($("#tap-start"));
      loader.classList.add("ready");
      loader.addEventListener("click", function () {
        // The click is a user gesture, so the browser lets Unity's audio start; tell the game to begin the music.
        try {
          if (instance && typeof instance.SendMessage === "function") {
            instance.SendMessage("Skrunkle", "OnWebAudioUnlocked");
          }
        } catch (e) { /* the game also unlocks on its first press */ }
        if (loader.parentNode) loader.parentNode.removeChild(loader);
        canvas.focus();
      }, { once: true });
    },
    onInitError: function () {
      if (loader && loader.parentNode) hide(loader);
      show($("#err-init"));
    },
    onRuntimeError: function () {
      show($("#err-runtime"));
    }
  };
  window.SkrunklePage = page;

  var buttons = document.querySelectorAll(".reload");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () { location.reload(); });
  }

  canvas.addEventListener("pointerdown", function () { canvas.focus(); });

  var blocked = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " ", "Spacebar"];
  var hintDone = false;
  window.addEventListener("keydown", function (e) {
    if (blocked.indexOf(e.key) !== -1) e.preventDefault();
    if (!hintDone) {
      var k = (e.key || "").toLowerCase();
      if (k === "w" || k === "a" || k === "s" || k === "d" || k.indexOf("arrow") === 0) {
        hintDone = true;
        hint.classList.add("hint-gone");
      }
    }
  }, { passive: false });

  function measure() {
    document.documentElement.style.setProperty("--footer-h", footer.offsetHeight + "px");
  }
  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(measure).observe(footer);
  }
  window.addEventListener("resize", measure);
  measure();
})();
