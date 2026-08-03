/* ================================================================
   ANÓNIMO COCINA & BAR — script.js
   ================================================================ */
(function(){
  "use strict";

  const WHATSAPP_URL = "https://api.whatsapp.com/send?phone=573115476363&text=Hola%20Anonimo%20Cocina%20%26%20Bar%2C%20%C2%A1Estoy%20interesad%40%20en%20una%20reserva!%20%F0%9F%96%A4.";

  /* ---------------------------------------------------------
     1) LOADER
  --------------------------------------------------------- */
  window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    setTimeout(() => {
      loader.classList.add("done");
      document.body.style.overflow = "";
      revealAllVisible();
    }, 1500);
  });
  document.body.style.overflow = "hidden";
  setTimeout(() => { document.body.style.overflow = ""; }, 2600); // safety fallback

  /* ---------------------------------------------------------
     2) HEADER SCROLL STATE
  --------------------------------------------------------- */
  const header = document.getElementById("siteHeader");
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScroll, { passive:true });
  onScroll();

  /* ---------------------------------------------------------
     3) MOBILE NAV
  --------------------------------------------------------- */
  const burger = document.getElementById("burgerBtn");
  const mobileNav = document.getElementById("mobileNav");
  burger.addEventListener("click", () => {
    const open = mobileNav.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "";
  });
  mobileNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    burger.classList.remove("open");
    document.body.style.overflow = "";
  }));

  /* ---------------------------------------------------------
     4) REVEAL ON SCROLL
  --------------------------------------------------------- */
  const revealTargets = () => document.querySelectorAll(".reveal-up:not(.in)");
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if(e.isIntersecting){
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  }, { threshold:.15, rootMargin:"0px 0px -60px 0px" });

  function observeReveals(){ revealTargets().forEach(el => io.observe(el)); }
  function revealAllVisible(){ observeReveals(); }
  observeReveals();

  /* ---------------------------------------------------------
     5) STAT COUNTERS
  --------------------------------------------------------- */
  const counters = document.querySelectorAll(".stat-num");
  const counterIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      let cur = 0;
      const step = Math.max(1, Math.round(target / 40));
      const tick = () => {
        cur += step;
        if(cur >= target){ el.textContent = target; return; }
        el.textContent = cur;
        requestAnimationFrame(tick);
      };
      tick();
      counterIO.unobserve(el);
    });
  }, { threshold:.6 });
  counters.forEach(c => counterIO.observe(c));

  /* ---------------------------------------------------------
     6) MENU — build tabs & panels from MENU_DATA
  --------------------------------------------------------- */
  const tabsEl = document.getElementById("menuTabs");
  const panelsEl = document.getElementById("menuPanels");

  function money(v){ return v || ""; }

  function renderSimpleItems(items){
    return `<div class="menu-simple-grid">${
      items.map(it => `
        <div class="menu-simple-item">
          <span>${it.name}</span>
          ${it.price ? `<span>${money(it.price)}</span>` : ""}
        </div>`).join("")
    }</div>`;
  }

  function renderFullItems(items){
    return `<div class="menu-grid">${
      items.map(it => `
        <div class="menu-item ${it.featured ? "featured":""}">
          <div class="menu-item-main">
            <div class="menu-item-top">
              <span class="menu-item-name">${it.name}</span>
              ${it.price ? `<span class="menu-item-price">${it.price}</span>` : ""}
            </div>
            ${it.desc ? `<p class="menu-item-desc">${it.desc}</p>` : ""}
          </div>
        </div>`).join("")
    }</div>`;
  }

  function renderPanel(cat){
    let html = "";
    if(cat.intro){ html += `<p class="menu-intro">${cat.intro}</p>`; }

    if(cat.groups){
      cat.groups.forEach(g => {
        const useSimple = g.items.every(it => !it.desc || it.desc.length < 1) && g.items.length > 4;
        html += `<div class="menu-group">
          <p class="menu-group-title">${g.title}</p>
          ${g.note ? `<p class="menu-group-note">${g.note}</p>` : ""}
          ${g.items.some(it=>it.desc) ? renderFullItems(g.items) : renderSimpleItems(g.items)}
        </div>`;
      });
    } else if(cat.items){
      html += renderFullItems(cat.items);
    }
    return html;
  }

  function initMenu(){
    MENU_DATA.forEach((cat, i) => {
      const tab = document.createElement("button");
      tab.className = "menu-tab" + (i===0 ? " active":"");
      tab.textContent = cat.label;
      tab.setAttribute("role","tab");
      tab.dataset.target = cat.id;
      tab.addEventListener("click", () => switchTab(cat.id));
      tabsEl.appendChild(tab);

      const panel = document.createElement("div");
      panel.className = "menu-panel" + (i===0 ? " active":"");
      panel.id = "panel-" + cat.id;
      panel.innerHTML = renderPanel(cat);
      panelsEl.appendChild(panel);
    });
  }

  function switchTab(id){
    document.querySelectorAll(".menu-tab").forEach(t => t.classList.toggle("active", t.dataset.target === id));
    document.querySelectorAll(".menu-panel").forEach(p => p.classList.toggle("active", p.id === "panel-" + id));
  }

  initMenu();

  /* ---------------------------------------------------------
     7) REVIEWS CAROUSEL
  --------------------------------------------------------- */
  const track = document.getElementById("reviewsTrack");
  const dotsEl = document.getElementById("reviewsDots");

  REVIEWS_DATA.forEach((r) => {
    const card = document.createElement("div");
    card.className = "review-card";
    card.innerHTML = `
      <div class="review-stars">${"★".repeat(r.rating)}${"☆".repeat(5-r.rating)}</div>
      <p class="review-text">"${r.text}"</p>
      <div class="review-who">
        <div class="review-avatar">${r.initial}</div>
        <div class="review-name">${r.name}</div>
      </div>`;
    track.appendChild(card);
  });

  REVIEWS_DATA.forEach((_, i) => {
    const dot = document.createElement("span");
    if(i===0) dot.classList.add("active");
    dot.addEventListener("click", () => {
      const card = track.children[i];
      track.scrollTo({ left: card.offsetLeft - 32, behavior:"smooth" });
    });
    dotsEl.appendChild(dot);
  });

  let dotTicking = false;
  track.addEventListener("scroll", () => {
    if(dotTicking) return;
    dotTicking = true;
    requestAnimationFrame(() => {
      const idx = Math.round(track.scrollLeft / (track.children[0].offsetWidth + 26));
      [...dotsEl.children].forEach((d,i) => d.classList.toggle("active", i===idx));
      dotTicking = false;
    });
  }, { passive:true });

  /* ---------------------------------------------------------
     8) FOOTER YEAR
  --------------------------------------------------------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------------------------------------------------------
     9) ANÓNIMO IA — CHAT WIDGET
  --------------------------------------------------------- */
  const aiToggle = document.getElementById("aiToggle");
  const aiChat = document.getElementById("aiChat");
  const aiClose = document.getElementById("aiClose");
  const aiBody = document.getElementById("aiBody");
  const aiForm = document.getElementById("aiForm");
  const aiInput = document.getElementById("aiInput");
  const aiQuick = document.getElementById("aiQuick");

  const QUICK_REPLIES = [
    { label:"Ver el menú", value:"menu" },
    { label:"Horarios", value:"horario" },
    { label:"Reservar", value:"reservar" },
    { label:"Ubicación", value:"ubicacion" },
    { label:"Cócteles", value:"cocteles" }
  ];

  function renderQuick(){
    aiQuick.innerHTML = "";
    QUICK_REPLIES.forEach(q => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = q.label;
      b.addEventListener("click", () => handleUserMessage(q.label, q.value));
      aiQuick.appendChild(b);
    });
  }

  function addMsg(text, who){
    const div = document.createElement("div");
    div.className = "ai-msg " + who;
    div.innerHTML = text;
    aiBody.appendChild(div);
    aiBody.scrollTop = aiBody.scrollHeight;
    return div;
  }

  function showTyping(){
    const t = document.createElement("div");
    t.className = "ai-typing";
    t.id = "aiTypingIndicator";
    t.innerHTML = "<span></span><span></span><span></span>";
    aiBody.appendChild(t);
    aiBody.scrollTop = aiBody.scrollHeight;
  }
  function hideTyping(){
    const t = document.getElementById("aiTypingIndicator");
    if(t) t.remove();
  }

  let chatOpened = false;
  function openChat(){
    aiChat.classList.add("open");
    aiChat.setAttribute("aria-hidden","false");
    if(!chatOpened){
      chatOpened = true;
      renderQuick();
      showTyping();
      setTimeout(() => {
        hideTyping();
        addMsg("¡Hola! Soy <strong>Anónimo IA</strong> 🖤 Tu anfitrión virtual. Puedo contarte sobre el menú, horarios, ubicación o ayudarte a reservar. ¿En qué te ayudo?", "bot");
      }, 700);
    }
  }
  function closeChat(){
    aiChat.classList.remove("open");
    aiChat.setAttribute("aria-hidden","true");
  }

  aiToggle.addEventListener("click", () => {
    aiChat.classList.contains("open") ? closeChat() : openChat();
  });
  aiClose.addEventListener("click", closeChat);

  /* ---- simple keyword-based reply engine ---- */
  function botReply(raw){
    const msg = raw.toLowerCase();

    const has = (...words) => words.some(w => msg.includes(w));

    if(has("hola","buenas","hey","qué tal","que tal")){
      return "¡Hola! Bienvenid@ a Anónimo Cocina & Bar 🖤 ¿Quieres ver el menú, conocer los horarios o hacer una reserva?";
    }
    if(has("menu","menú","carta","platos","comida")){
      document.getElementById("menu").scrollIntoView({ behavior:"smooth" });
      closeChat();
      return "Te llevo a nuestro menú completo 🍽️";
    }
    if(has("coctel","cóctel","cocteles","cócteles","trago","bebida","bar")){
      return `Tenemos coctelería de autor: <strong>Mexiteq</strong>, <strong>Fresvok</strong>, <strong>Guaro Sex</strong> y clásicos como Mojito, Margarita y Gin Tonic, además de una gran carta de vinos, whiskies y tequilas. Puedes ver todo en la sección <a href="#menu">Menú → Bar</a>.`;
    }
    if(has("horario","hora","abren","cierran","abierto")){
      return "Estamos abiertos <strong>todos los días de 11:00 a.m. a 12:00 a.m.</strong> 🕚";
    }
    if(has("ubicacion","ubicación","direccion","dirección","donde","dónde","queda","mapa")){
      document.getElementById("reservas").scrollIntoView({ behavior:"smooth" });
      closeChat();
      return "Estamos en <strong>Calle 93 # 43 - 41, Barranquilla</strong>. Te muestro el mapa 📍";
    }
    if(has("reserva","reservar","mesa","cumpleaños","cumpleanos","evento","celebracion","celebración")){
      return `Con gusto. Para reservar tu mesa o coordinar un evento, escríbenos directo por WhatsApp: <a href="${WHATSAPP_URL}" target="_blank" rel="noopener">Reservar por WhatsApp →</a>`;
    }
    if(has("precio","cuanto cuesta","cuánto cuesta","vale","cop","$")){
      return "Los precios de nuestros platos van desde $15.900 (menú infantil) hasta cortes premium y botellas de autor. Todo el detalle está en la sección <a href='#menu'>Menú</a>.";
    }
    if(has("vegetariano","vegano","sin gluten","alergia","alergias")){
      return "Contamos con opciones de mariscos, pastas y ensaladas que pueden adaptarse. Cuéntanos tu restricción por WhatsApp y el equipo de cocina te asesora directamente.";
    }
    if(has("domicilio","rappi","delivery","a domicilio")){
      return "Sí, tenemos servicio a domicilio disponible a través de Rappi. Para pedidos especiales también puedes escribirnos por WhatsApp.";
    }
    if(has("instagram","redes","seguirte","seguirlos")){
      return `Síguenos en Instagram: <a href="https://www.instagram.com/anonimopub/" target="_blank" rel="noopener">@anonimopub</a> 📸`;
    }
    if(has("gracias","genial","perfecto","excelente")){
      return "¡Con gusto! Cualquier otra cosa que necesites, aquí estoy 🖤";
    }
    if(has("burger","hamburguesa")){
      return "Nuestra estrella es la <strong>Anónimo Burger</strong>: doble carne black angus, queso Filadelfia y salsa chipotle de tamarindo ($47.000). También tenemos 4 burgers de autor y 4 tradicionales.";
    }

    return `No estoy segur@ de haber entendido eso, pero puedo ayudarte con el menú, horarios, ubicación o reservas. Si prefieres hablar con nuestro equipo directamente: <a href="${WHATSAPP_URL}" target="_blank" rel="noopener">escríbenos por WhatsApp →</a>`;
  }

  function handleUserMessage(displayText, rawValue){
    addMsg(displayText, "user");
    showTyping();
    const delay = 500 + Math.random()*500;
    setTimeout(() => {
      hideTyping();
      addMsg(botReply(rawValue !== undefined ? rawValue : displayText), "bot");
    }, delay);
  }

  aiForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = aiInput.value.trim();
    if(!val) return;
    handleUserMessage(val);
    aiInput.value = "";
  });

  /* Keyword shortcuts for quick-reply values that aren't literal text */
  const _origBotReply = botReply;

})();
