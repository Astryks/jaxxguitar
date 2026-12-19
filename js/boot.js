// Early boot script for Jaxx Guitar. Loaded as a classic (blocking) script in
// <head>, before the app modules. It lives in a file instead of inline
// <script> tags so the page's Content-Security-Policy can forbid inline
// scripts (a strong defence against injected-script / XSS attacks).
(function () {
  // Inside the iOS app (Capacitor) hide the web-only SEO landing content.
  if (location.protocol === "capacitor:" || window.Capacitor) document.documentElement.classList.add("native");

  // Inside the iOS app, files are served by the app itself (capacitor://),
  // and fetch() can report status 0 instead of 200 for them even though the
  // file arrived. Libraries that insist on 200 (the piano samples, the
  // transcription model) then silently skip the file. Treat a status-0
  // response that has content as a normal 200.
  if (location.protocol === "capacitor:" && window.fetch) {
    var nativeFetch = window.fetch.bind(window);
    window.fetch = function () {
      return nativeFetch.apply(null, arguments).then(function (r) {
        if (r.status !== 0) return r;
        return r.blob().then(function (b) {
          if (!b.size) return r;
          return new Response(b, { status: 200, statusText: "OK", headers: { "Content-Type": b.type || "application/octet-stream" } });
        });
      });
    };
  }

  // Dismissible "turn your phone sideways" tip (was an inline onclick).
  document.addEventListener("click", function (e) {
    var t = e.target;
    var tip = t && t.closest ? t.closest(".jg-rotate-tip") : null;
    if (tip) tip.remove();
  });

  if ("serviceWorker" in navigator && !window.Capacitor) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function (err) {
        console.warn("Jaxx Guitar: service worker registration failed", err);
      });
    });
  }
})();
