(function () {
  if (window.location.hostname !== "r11s.com.br") return;
  if (navigator.globalPrivacyControl || navigator.doNotTrack === "1") return;
  var current = document.currentScript;
  var token = current && current.getAttribute("data-cf-token");
  if (!token) return;
  var s = document.createElement("script");
  s.type = "module";
  s.src = "https://static.cloudflareinsights.com/beacon.min.js";
  s.referrerPolicy = "strict-origin-when-cross-origin";
  s.setAttribute("data-cf-beacon", JSON.stringify({ token: token }));
  document.head.appendChild(s);
})();
