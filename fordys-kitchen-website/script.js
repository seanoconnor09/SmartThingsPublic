/* ============================================================
   Fordy's Kitchen — interactions
   ============================================================ */
(function () {
  "use strict";

  /* ---------- product data ---------- */
  var PRODUCTS = [
    {
      name: "Forge Rub",
      tag: "Low & slow hero",
      emoji: "🔥",
      heat: "Medium",
      accent: "#e2421f",
      price: "£8",
      desc: "Smoked paprika, muscovado and toasted cumin. Built for brisket, ribs and anything that lives on a grill all afternoon.",
    },
    {
      name: "Bonfire Bonnet",
      tag: "Bring the heat",
      emoji: "🌶️",
      heat: "Hot",
      accent: "#c4341a",
      price: "£9",
      desc: "Scotch bonnet, fermented chilli and lime. Fruity up front, properly fierce on the finish. Handle with respect.",
    },
    {
      name: "Golden Hour",
      tag: "Everyday gold",
      emoji: "🟡",
      heat: "Mild",
      accent: "#f4a521",
      price: "£7",
      desc: "Turmeric, ginger and wild fennel. The one you'll reach for daily — roast veg, rice, eggs, everything.",
    },
    {
      name: "Black Garlic Salt",
      tag: "Umami bomb",
      emoji: "🧄",
      heat: "Mild",
      accent: "#9a7b5a",
      price: "£8",
      desc: "Slow-aged black garlic crushed into flaky sea salt. Finishing salt that makes plain food taste expensive.",
    },
    {
      name: "Souk Blend",
      tag: "Ras el spice",
      emoji: "✨",
      heat: "Medium",
      accent: "#d98324",
      price: "£8",
      desc: "Fourteen spices, one bag. Warm, aromatic and a little bit show-off. Tagines, lamb and roasted carrots adore it.",
    },
    {
      name: "Citrus Sumac",
      tag: "Zing factory",
      emoji: "🍋",
      heat: "Mild",
      accent: "#c64f2e",
      price: "£7",
      desc: "Tart sumac cut with dried lemon and a whisper of mint. Brightens fish, salads and anything beige in seconds.",
    },
  ];

  /* ---------- render cards ---------- */
  var cardsEl = document.querySelector(".cards");
  if (cardsEl) {
    var html = PRODUCTS.map(function (p, i) {
      return (
        '<article class="card reveal" style="--card-accent:' + p.accent + ';--d:' + (i % 3) + '">' +
          '<div class="card__top">' +
            '<span class="card__emoji">' + p.emoji + "</span>" +
            '<span class="card__heat">' + p.heat + "</span>" +
          "</div>" +
          '<span class="card__tag">' + p.tag + "</span>" +
          '<h3 class="card__name">' + p.name + "</h3>" +
          '<p class="card__desc">' + p.desc + "</p>" +
          '<div class="card__foot">' +
            '<span class="card__price">' + p.price + "</span>" +
            '<button class="card__add" type="button">Add to bag</button>' +
          "</div>" +
        "</article>"
      );
    }).join("");
    cardsEl.innerHTML = html;
  }

  /* ---------- add to bag feedback ---------- */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest(".card__add");
    if (!btn || btn.dataset.added) return;
    var original = btn.textContent;
    btn.textContent = "In the bag ✓";
    btn.dataset.added = "1";
    setTimeout(function () {
      btn.textContent = original;
      delete btn.dataset.added;
    }, 1400);
  });

  /* ---------- nav scroll state ---------- */
  var nav = document.getElementById("nav");
  var onScroll = function () {
    if (window.scrollY > 24) nav.classList.add("is-scrolled");
    else nav.classList.remove("is-scrolled");
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  var burger = document.getElementById("burger");
  var links = document.querySelector(".nav__links");
  if (burger && links) {
    burger.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      burger.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        links.classList.remove("is-open");
        burger.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- animated stat counters ---------- */
  var counters = document.querySelectorAll("[data-count]");
  var countObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target;
      var target = parseInt(el.getAttribute("data-count"), 10);
      var start = 0, dur = 1100, t0 = null;
      var step = function (ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(start + (target - start) * eased);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      countObs.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(function (c) { countObs.observe(c); });

  /* ---------- heat scale ---------- */
  var HEAT = {
    1: { name: "Barely There", flames: "🌶️", desc: "A gentle hum of warmth. Flavour-forward, friendly to everyone at the table." },
    2: { name: "Easy Going", flames: "🌶️🌶️", desc: "A soft, rounded heat that builds slowly. Comfortable for most palates." },
    3: { name: "Proper Warm", flames: "🌶️🌶️🌶️", desc: "A confident kick that wakes the dish up without stealing the show." },
    4: { name: "Now We're Talking", flames: "🌶️🌶️🌶️🌶️", desc: "Serious heat with a slow burn. Reach for the water — you'll want it." },
    5: { name: "Honest Danger", flames: "🌶️🌶️🌶️🌶️🌶️", desc: "Full send. Sweat on the brow, grin on the face. You were warned." },
  };
  var range = document.getElementById("heatRange");
  var flames = document.getElementById("heatFlames");
  var nameEl = document.getElementById("heatName");
  var descEl = document.getElementById("heatDesc");
  if (range) {
    var updateHeat = function () {
      var v = HEAT[range.value];
      flames.textContent = v.flames;
      nameEl.textContent = v.name;
      descEl.textContent = v.desc;
    };
    range.addEventListener("input", updateHeat);
    updateHeat();
  }

  /* ---------- newsletter ---------- */
  var form = document.getElementById("joinForm");
  var note = document.getElementById("joinNote");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = document.getElementById("email");
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      if (!ok) {
        note.textContent = "Hmm, that email doesn't look right. Try again?";
        note.classList.remove("is-success");
        email.focus();
        return;
      }
      note.textContent = "You're in. Welcome to the kitchen 🔥";
      note.classList.add("is-success");
      form.reset();
    });
  }

  /* ---------- year ---------- */
  var yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();
})();
