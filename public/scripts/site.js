(function () {
  var root = document.documentElement;
  var toastEl = document.getElementById("toast");
  var srEl = document.getElementById("sr-announce");
  var toastTimer;
  var toastClearTimer;
  var srTimer;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = "";
    window.clearTimeout(toastTimer);
    window.clearTimeout(toastClearTimer);
    window.requestAnimationFrame(function () {
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.classList.add("show");
    });
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove("show");
      toastClearTimer = window.setTimeout(function () {
        if (toastEl) toastEl.textContent = "";
      }, 250);
    }, 2200);
  }

  function announceSr(msg) {
    if (!srEl) return;
    srEl.textContent = "";
    window.clearTimeout(srTimer);
    window.requestAnimationFrame(function () {
      if (!srEl) return;
      srEl.textContent = msg;
    });
    srTimer = window.setTimeout(function () {
      if (srEl) srEl.textContent = "";
    }, 1500);
  }

  function syncThemeButtons() {
    var theme = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    var buttons = document.querySelectorAll("[data-theme-toggle]");
    buttons.forEach(function (btn) {
      var toDark = btn.getAttribute("data-to-dark") || "Switch to dark theme";
      var toLight = btn.getAttribute("data-to-light") || "Switch to light theme";
      var labelDark = btn.getAttribute("data-label-dark") || "dark";
      var labelLight = btn.getAttribute("data-label-light") || "light";
      btn.setAttribute("aria-label", theme === "light" ? toDark : toLight);
      var iconEl = btn.querySelector("[data-theme-icon]");
      var textEl = btn.querySelector("[data-theme-text]");
      if (iconEl) iconEl.textContent = theme === "light" ? "◐" : "☀";
      if (textEl) textEl.textContent = theme === "light" ? labelDark : labelLight;
    });
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  document.addEventListener("click", function (e) {
    var target = e.target;
    if (!target || typeof target.closest !== "function") return;

    var themeBtn = target.closest("[data-theme-toggle]");
    if (themeBtn) {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("r11s_theme", next);
      } catch (err) {}
      syncThemeButtons();
      var announceMsg =
        next === "dark"
          ? themeBtn.getAttribute("data-announce-dark") || "Dark theme enabled"
          : themeBtn.getAttribute("data-announce-light") || "Light theme enabled";
      announceSr(announceMsg);
      return;
    }

    var langLink = target.closest("[data-lang-link]");
    if (langLink && window.location.hash) {
      var href = langLink.getAttribute("href");
      if (href && href.indexOf("#") === -1) {
        langLink.setAttribute("href", href + window.location.hash);
      }
      return;
    }

    var copyBtn = target.closest("#copyMail");
    if (copyBtn) {
      var addr = "raphael@r11s.com.br";
      var copied = copyBtn.getAttribute("data-copied") || "Email copied";
      var fallback = copyBtn.getAttribute("data-fallback") || addr;
      var notify = function (ok) {
        showToast(ok ? copied : fallback);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(addr).then(
          function () {
            notify(true);
          },
          function () {
            notify(fallbackCopy(addr));
          }
        );
      } else {
        notify(fallbackCopy(addr));
      }
    }
  });

  syncThemeButtons();

  var sectionIds = ["work", "approach", "career", "education", "writing", "tools", "contact"];
  var mtocEl = document.getElementById("mtoc");
  var reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  var current = null;

  function updateSpy() {
    var links = document.querySelectorAll("#toc a, #mtoc a");
    links.forEach(function (a) {
      if (current && a.getAttribute("href") === "#" + current) {
        a.setAttribute("aria-current", "location");
        if (
          mtocEl &&
          mtocEl.contains(a) &&
          mtocEl.offsetParent !== null &&
          mtocEl.scrollWidth > mtocEl.clientWidth
        ) {
          a.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: reducedMotionQuery.matches ? "auto" : "smooth",
          });
        }
      } else {
        a.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            current = en.target.id;
            updateSpy();
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    sectionIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }
})();
