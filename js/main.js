(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Manta de LEDs do hero (SVG gerado) ---------- */
  function buildMat(svg) {
    var ns = "http://www.w3.org/2000/svg";
    var pitch = 11;
    // Duas peças: cabeça/pescoço e corpo (proporção da manta de referência)
    var pieces = [
      { x: 58, y: 6, w: 104, h: 86 },
      { x: 10, y: 100, w: 200, h: 340 }
    ];
    var leds = [];
    pieces.forEach(function (p) {
      var r = document.createElementNS(ns, "rect");
      r.setAttribute("x", p.x); r.setAttribute("y", p.y);
      r.setAttribute("width", p.w); r.setAttribute("height", p.h);
      r.setAttribute("rx", 12);
      r.setAttribute("fill", "#120607");
      r.setAttribute("stroke", "#2a0d0e");
      r.setAttribute("stroke-width", "2");
      svg.appendChild(r);
      for (var y = p.y + 10; y <= p.y + p.h - 8; y += pitch) {
        for (var x = p.x + 10; x <= p.x + p.w - 8; x += pitch) {
          var c = document.createElementNS(ns, "circle");
          c.setAttribute("cx", x); c.setAttribute("cy", y); c.setAttribute("r", 2.6);
          c.setAttribute("class", "led");
          svg.appendChild(c);
          leds.push({ el: c, y: y });
        }
      }
    });
    return leds;
  }

  var matSvg = document.getElementById("mat-leds");
  var stage = document.querySelector(".mat-stage");
  if (matSvg && stage) {
    var leds = buildMat(matSvg);
    var counter = document.getElementById("led-count");
    if (reduce) {
      leds.forEach(function (l) { l.el.classList.add("on"); });
      stage.style.setProperty("--glow", 1);
    } else {
      // Acende de cima para baixo, em ondas
      leds.sort(function (a, b) { return a.y - b.y; });
      var i = 0;
      var step = Math.ceil(leds.length / 60);
      (function light() {
        for (var k = 0; k < step && i < leds.length; k++, i++) leds[i].el.classList.add("on");
        stage.style.setProperty("--glow", (i / leds.length).toFixed(2));
        if (i < leds.length) setTimeout(light, 28);
      })();
      // Brilho "respirando" depois de acesa
      setInterval(function () {
        var n = 14;
        while (n--) {
          var l = leds[Math.floor(Math.random() * leds.length)].el;
          l.classList.remove("on");
          (function (el) { setTimeout(function () { el.classList.add("on"); }, 380); })(l);
        }
      }, 900);
    }
    if (counter) counter.textContent = leds.length;
  }

  /* ---------- VSL: carrega o YouTube só ao clicar ---------- */
  document.querySelectorAll(".video").forEach(function (v) {
    var poster = v.getAttribute("data-poster");
    if (poster) v.style.backgroundImage = "url('" + poster + "')";
    var btn = v.querySelector(".video__play");
    var embed = v.getAttribute("data-embed");
    if (!btn) return;
    if (!embed) { btn.disabled = true; return; }
    v.classList.add("has-embed");
    btn.addEventListener("click", function () {
      var f = document.createElement("iframe");
      f.src = embed;
      f.title = "Vídeo da Bios Manta de LEDs";
      f.allow = "autoplay; encrypted-media; picture-in-picture";
      f.allowFullscreen = true;
      v.appendChild(f);
      btn.remove();
    });
  });

  /* ---------- Galeria do aparelho ---------- */
  var mainImg = document.getElementById("gallery-main");
  document.querySelectorAll(".gallery__thumbs button").forEach(function (b) {
    b.addEventListener("click", function () {
      mainImg.src = b.getAttribute("data-src");
      mainImg.alt = b.getAttribute("data-alt");
      document.querySelectorAll(".gallery__thumbs button").forEach(function (x) { x.classList.toggle("active", x === b); });
    });
  });

  /* ---------- Aparecer ao rolar ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Ondas animadas só quando visíveis ---------- */
  var how = document.getElementById("como-funciona");
  if (how && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { how.classList.toggle("animated", e.isIntersecting); });
    }).observe(how);
  }

  /* ---------- Mapa do corpo ---------- */
  var zones = {
    cabeca: {
      t: "Cabeça e pescoço",
      d: "Peça própria que envolve a nuca, o pescoço e as laterais do rosto. Região que acumula a tensão do dia a dia e do trabalho no computador."
    },
    ombros: {
      t: "Ombros e braços",
      d: "As laterais da manta cobrem ombros e braços ao mesmo tempo, sem precisar reposicionar o aparelho."
    },
    tronco: {
      t: "Costas e tronco",
      d: "A maior área de LEDs da manta. Uma sessão cobre toda a coluna torácica e o tronco de uma vez."
    },
    lombar: {
      t: "Lombar e quadril",
      d: "Região muito procurada por quem passa o dia sentado ou pratica esporte. A manta envolve a lombar e o quadril por inteiro."
    },
    pernas: {
      t: "Coxas, joelhos e pernas",
      d: "Grandes grupos musculares recebem luz na mesma sessão, o que interessa a quem treina e a clínicas de recuperação."
    },
    pes: {
      t: "Panturrilhas e pés",
      d: "A manta vai até a ponta dos pés, completando a aplicação de corpo inteiro."
    }
  };
  var info = document.getElementById("zone-info");
  var zoneEls = document.querySelectorAll("[data-zone]");
  function selectZone(key) {
    var z = zones[key];
    if (!z || !info) return;
    info.innerHTML = "<h3>" + z.t + "</h3><p>" + z.d + "</p>";
    zoneEls.forEach(function (el) {
      var on = el.getAttribute("data-zone") === key;
      if (el.tagName === "BUTTON") el.setAttribute("aria-pressed", on);
      else el.classList.toggle("active", on);
    });
  }
  zoneEls.forEach(function (el) {
    var key = el.getAttribute("data-zone");
    el.addEventListener("click", function () { selectZone(key); });
    if (el.tagName !== "BUTTON") {
      el.addEventListener("mouseenter", function () { selectZone(key); });
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectZone(key); }
      });
    }
  });
  selectZone("tronco");

  /* ---------- Onde atua: regiões em círculo ---------- */
  var areaInfo = document.getElementById("area-info");
  var areaBtns = document.querySelectorAll(".area");
  function selectArea(btn) {
    var key = btn.getAttribute("data-area");
    areaBtns.forEach(function (b) { b.setAttribute("aria-pressed", b === btn); });
    document.querySelectorAll(".areas__lines [data-area]").forEach(function (el) {
      el.classList.toggle("on", el.getAttribute("data-area") === key);
    });
    if (areaInfo) areaInfo.innerHTML = "<strong>" + btn.textContent.trim() + ".</strong> " + btn.getAttribute("data-text");
  }
  areaBtns.forEach(function (b) {
    b.addEventListener("click", function () { selectArea(b); });
    b.addEventListener("mouseenter", function () { selectArea(b); });
    b.addEventListener("focus", function () { selectArea(b); });
  });
  var firstArea = document.querySelector('.area[data-area="costas"]');
  if (firstArea) selectArea(firstArea);

  /* ---------- Menu no celular ---------- */
  var toggle = document.querySelector(".nav__toggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", false); }
    });
  }

  /* ---------- Barra de compra fixa (celular) ---------- */
  var bar = document.querySelector(".buybar");
  var hero = document.querySelector(".hero");
  if (bar && hero && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      bar.classList.toggle("show", !entries[0].isIntersecting);
    }).observe(hero);
  }

  /* ---------- Contadores ---------- */
  var nums = document.querySelectorAll("[data-count]");
  function animateNum(el) {
    var end = parseFloat(el.getAttribute("data-count"));
    var dec = (el.getAttribute("data-count").split(".")[1] || "").length;
    var prefix = el.getAttribute("data-prefix") || "";
    var suffix = el.getAttribute("data-suffix") || "";
    if (reduce) { el.textContent = prefix + end.toLocaleString("pt-BR", { minimumFractionDigits: dec }) + suffix; return; }
    var t0 = null;
    function frame(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / 1400, 1);
      var v = end * (1 - Math.pow(1 - p, 3));
      el.textContent = prefix + v.toLocaleString("pt-BR", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  if ("IntersectionObserver" in window) {
    var nio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { animateNum(e.target); nio.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { nio.observe(n); });
  } else {
    nums.forEach(animateNum);
  }

  /* ---------- Rastreamento (contas a definir) ---------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-track]");
    if (!a) return;
    var ev = a.getAttribute("data-track");
    if (window.fbq) window.fbq("track", ev);
    if (window.dataLayer) window.dataLayer.push({ event: ev });
  });

  /* ---------- Linha do tempo das pesquisas: acende bolinha por bolinha ---------- */
  var tl = document.querySelector(".studies");
  var tlBar = tl && tl.querySelector(".studies__progress");
  if (tl && tlBar) {
    var tlCards = tl.querySelectorAll(".study");
    tl.classList.add("is-anim");
    var tlTick = false;
    var tlUpdate = function () {
      tlTick = false;
      var r = tl.getBoundingClientRect();
      var fill = Math.max(0, Math.min(r.height, window.innerHeight * 0.6 - r.top));
      tlBar.style.height = fill + "px";
      tlCards.forEach(function (c) {
        var node = c.offsetTop + 45; // centro da bolinha
        c.classList.toggle("is-on", fill >= node);
      });
    };
    var tlQueue = function () {
      if (!tlTick) { tlTick = true; requestAnimationFrame(tlUpdate); }
    };
    window.addEventListener("scroll", tlQueue, { passive: true });
    window.addEventListener("resize", tlQueue);
    tlUpdate();
  }

  /* ---------- Abas dos artigos científicos ---------- */
  var tabList = document.querySelector("[data-tabs]");
  if (tabList) {
    var tabBtns = Array.prototype.slice.call(tabList.querySelectorAll(".tabs__btn"));
    var tabRoot = tabList.parentNode;
    var showTab = function (btn) {
      var key = btn.getAttribute("data-tab");
      tabBtns.forEach(function (b) {
        var on = b === btn;
        b.setAttribute("aria-selected", on ? "true" : "false");
        b.tabIndex = on ? 0 : -1;
      });
      tabRoot.querySelectorAll("[data-tabpanel]").forEach(function (p) {
        p.hidden = p.getAttribute("data-tabpanel") !== key;
      });
    };
    tabBtns.forEach(function (b, i) {
      b.addEventListener("click", function () { showTab(b); });
      b.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!d) return;
        var n = tabBtns[(i + d + tabBtns.length) % tabBtns.length];
        showTab(n); n.focus();
      });
    });
    showTab(tabBtns[0]);
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
