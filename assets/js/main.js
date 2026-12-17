/* =========================================================
   كل حاجة للمنظفات — سكربت الموقع
   ========================================================= */
(function () {
  "use strict";

  var cfg = window.SITE_CONFIG || {};

  /* ---------- 1) أرقام التواصل والواتساب ---------- */
  function digits(v) { return String(v || "").replace(/[^\d]/g, ""); }

  function waLink(text) {
    var num = digits(cfg.whatsapp);
    if (!num) return "";
    var msg = text
      ? "عايز أطلب: " + text + "\n" + (cfg.waMessage || "")
      : (cfg.waMessage || "");
    return "https://wa.me/" + num + (msg ? "?text=" + encodeURIComponent(msg) : "");
  }

  document.querySelectorAll("[data-wa]").forEach(function (el) {
    var link = waLink(el.getAttribute("data-product"));
    if (link) {
      el.setAttribute("href", link);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    } else {
      el.setAttribute("href", "#contact");
    }
  });

  var telNum = String(cfg.phone || "").replace(/[^\d+]/g, "");
  document.querySelectorAll("[data-tel]").forEach(function (el) {
    if (telNum) {
      el.setAttribute("href", "tel:" + telNum);
      if (cfg.phoneText && !el.children.length) el.textContent = "اتصال: " + cfg.phoneText;
    } else {
      el.setAttribute("href", "#contact");
    }
  });

  /* ---------- 2) حقول قسم التواصل ---------- */
  var fields = {
    whatsapp: cfg.phoneText || (digits(cfg.whatsapp) ? "+" + digits(cfg.whatsapp) : ""),
    phone: cfg.phoneText || (cfg.phone ? cfg.phone : ""),
    address: cfg.address || "",
    hours: cfg.hours || ""
  };

  document.querySelectorAll("[data-field]").forEach(function (el) {
    var key = el.getAttribute("data-field");
    var val = fields[key];
    if (val) {
      el.textContent = val;
      el.classList.remove("is-missing");
    } else {
      el.textContent = "يُضاف";
      el.classList.add("is-missing");
    }
  });

  /* ---------- 3) صندوق البيانات الناقصة + إظهار/إخفاء ---------- */
  document.querySelectorAll("[data-hide-if-empty]").forEach(function (el) {
    var f = el.querySelector("[data-field]");
    var filled = f ? !f.classList.contains("is-missing") : false;
    el.hidden = !filled;
  });

  var note = document.getElementById("contactNote");
  if (note) {
    var missing = [];
    if (!fields.whatsapp) missing.push("رقم الواتساب");
    if (!fields.phone) missing.push("رقم التليفون");
    if (!cfg.address) missing.push("العنوان");
    if (!cfg.hours) missing.push("مواعيد العمل");

    if (!missing.length) {
      note.remove();
    } else {
      var slot = note.querySelector("[data-missing-list]");
      if (slot) {
        slot.textContent = missing.length > 1
          ? missing.slice(0, -1).join(" و") + " و" + missing[missing.length - 1]
          : missing[0];
      }
    }
  }

  /* ---------- 4) الهيدر عند التمرير ---------- */
  var header = document.getElementById("siteHeader");
  var toTop = document.getElementById("toTop");

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (header) header.classList.toggle("is-stuck", y > 8);
    if (toTop) toTop.classList.toggle("is-visible", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- 5) قائمة الموبايل ---------- */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("primaryNav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
    });

    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "فتح القائمة");
      });
    });

    document.addEventListener("click", function (e) {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(e.target) || toggle.contains(e.target)) return;
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  }

  /* ---------- 6) ظهور العناصر عند التمرير ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el, i) {
      el.style.transitionDelay = (i % 3) * 70 + "ms";
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- 7) السنة في الفوتر ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
