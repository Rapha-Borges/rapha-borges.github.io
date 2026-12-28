(function () {
  try {
    var t = localStorage.getItem("r11s_theme");
    if (t === "dark" || t === "light") {
      document.documentElement.setAttribute("data-theme", t);
    }
  } catch (e) {}
})();
