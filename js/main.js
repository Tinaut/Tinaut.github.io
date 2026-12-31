(() => {
  const getStorage = (key) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  };

  const setStorage = (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Ignorar si el navegador bloquea el almacenamiento
    }
  };

  let currentLang = getStorage("portfolio_lang") || "es";
  let currentFilter = "all";
  let activeProjectId = null;
  let lastFocusedElement = null;
  let copyTimer = null;

  const htmlEl = document.documentElement;
  const scrollProgressEl = document.getElementById("scroll-progress");
  const headerEl = document.getElementById("site-header");
  const navLinksEl = document.getElementById("nav-links");
  const menuToggleBtn = document.getElementById("menu-toggle");
  const themeToggleBtn = document.getElementById("theme-toggle");
  const projectsGrid = document.getElementById("projects-grid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const langBtns = document.querySelectorAll(".lang-btn");
  const navItems = document.querySelectorAll(".nav-link");
  const yearEl = document.getElementById("year");

  // Modal elements
  const modal = document.getElementById("project-modal");
  const modalCard = modal.querySelector(".modal-card");
  const modalClose = document.getElementById("modal-close");
  const modalVisual = document.getElementById("modal-visual");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalTags = document.getElementById("modal-tags");
  const modalRepoLink = document.getElementById("modal-repo-link");

  // Contact form elements
  const contactForm = document.getElementById("contact-form");
  const submitBtn = document.getElementById("submit-btn");
  const formStatus = document.getElementById("form-status");
  const copyEmailBtn = document.getElementById("copy-email-btn");

  yearEl.textContent = new Date().getFullYear();

  /* ---------- Theme ---------- */
  const savedTheme = getStorage("portfolio_theme");
  const initialTheme = savedTheme || "light";
  htmlEl.setAttribute("data-theme", initialTheme);
  themeToggleBtn.setAttribute("aria-pressed", String(initialTheme === "dark"));

  themeToggleBtn.addEventListener("click", () => {
    const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", next);
    themeToggleBtn.setAttribute("aria-pressed", String(next === "dark"));
    setStorage("portfolio_theme", next);
  });

  /* ---------- Language (ES / EN) ---------- */
  function t(key) {
    return (window.I18N[currentLang] && window.I18N[currentLang][key]) || key;
  }

  function renderBoldText(el, rawText) {
    el.textContent = "";
    const parts = rawText.split(/(<strong>.*?<\/strong>)/g);
    parts.forEach((part) => {
      const match = part.match(/^<strong>(.*)<\/strong>$/);
      if (match) {
        const strong = document.createElement("strong");
        strong.textContent = match[1];
        el.appendChild(strong);
      } else if (part) {
        el.appendChild(document.createTextNode(part));
      }
    });
  }

  function applyLanguage(lang) {
    currentLang = lang;
    setStorage("portfolio_lang", lang);
    htmlEl.setAttribute("lang", lang);
    document.title = t("meta.title");

    langBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      const val = t(key);
      if (key === "about.p1") {
        renderBoldText(el, val);
      } else {
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const label = t(el.dataset.i18nAria);
      el.setAttribute("aria-label", label);
      if (el.hasAttribute("title")) {
        el.setAttribute("title", label);
      }
    });

    if (formStatus.textContent) {
      formStatus.className = "form-status";
      formStatus.textContent = "";
    }

    renderProjects();

    if (!modal.hidden && activeProjectId) {
      openModal(activeProjectId, false);
    }
  }

  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  /* ---------- Projects Grid & Filter ---------- */
  function createTagElement(tagText) {
    const span = document.createElement("span");
    span.className = "tag";
    span.textContent = tagText;
    return span;
  }

  function createSvgNode(svgMarkup) {
    const doc = new DOMParser().parseFromString(svgMarkup, "image/svg+xml");
    const svg = doc.documentElement;
    return svg && svg.nodeName.toLowerCase() === "svg"
      ? document.importNode(svg, true)
      : document.createElement("span");
  }

  function renderProjects() {
    const filtered = window.PROJECTS.filter(
      (p) => currentFilter === "all" || p.category === currentFilter
    );

    projectsGrid.textContent = "";
    const fragment = document.createDocumentFragment();

    filtered.forEach((project) => {
      const copy = project[currentLang];

      const card = document.createElement("article");
      card.className = "project-card";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-haspopup", "dialog");
      card.dataset.id = project.id;

      const thumb = document.createElement("div");
      thumb.className = "project-thumb";
      thumb.style.background = project.gradient;

      const badge = document.createElement("div");
      badge.className = "project-thumb-badge";

      const mockup = document.createElement("div");
      mockup.className = `mockup-frame mockup-${project.mockup || "window"}`;
      mockup.appendChild(createSvgNode(project.icon));

      const thumbLabel = document.createElement("span");
      thumbLabel.className = "project-thumb-label";
      thumbLabel.textContent = copy.title;
      mockup.appendChild(thumbLabel);
      badge.appendChild(mockup);

      const overlay = document.createElement("div");
      overlay.className = "project-thumb-overlay";
      overlay.textContent = `${t("project.viewDetails")} →`;

      thumb.append(badge, overlay);

      const body = document.createElement("div");
      body.className = "project-body";

      const metaRow = document.createElement("div");
      metaRow.className = "project-meta-row";

      const catSpan = document.createElement("span");
      catSpan.className = "project-cat";
      catSpan.textContent = copy.categoryLabel;

      const originSpan = document.createElement("span");
      originSpan.className = "origin-badge";
      originSpan.textContent = copy.originBadge;

      metaRow.append(catSpan, originSpan);

      const titleEl = document.createElement("h3");
      titleEl.className = "project-title";
      titleEl.textContent = copy.title;

      const descEl = document.createElement("p");
      descEl.className = "project-desc";
      descEl.textContent = copy.shortDesc;

      const tagsEl = document.createElement("div");
      tagsEl.className = "project-tags";
      project.tags.forEach((tag) => tagsEl.appendChild(createTagElement(tag)));

      body.append(metaRow, titleEl, descEl, tagsEl);
      card.append(thumb, body);

      const open = () => openModal(project.id);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });

      fragment.appendChild(card);
    });

    projectsGrid.appendChild(fragment);
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects();
    });
  });

  /* ---------- Project Modal ---------- */
  function openModal(id, moveFocus = true) {
    const project = window.PROJECTS.find((p) => p.id === id);
    if (!project) return;

    if (moveFocus) {
      lastFocusedElement = document.activeElement;
    }
    activeProjectId = id;
    const copy = project[currentLang];

    modalVisual.style.background = project.gradient;
    modalVisual.textContent = "";
    const visualBadge = document.createElement("div");
    visualBadge.className = "project-thumb-badge";
    visualBadge.appendChild(createSvgNode(project.icon));
    const visualLabel = document.createElement("span");
    visualLabel.className = "project-thumb-label";
    visualLabel.textContent = copy.categoryLabel;
    visualBadge.appendChild(visualLabel);
    modalVisual.appendChild(visualBadge);

    modalCategory.textContent = `${copy.categoryLabel} · ${copy.originBadge}`;
    modalTitle.textContent = copy.title;
    modalDesc.textContent = copy.fullDesc;

    modalHighlights.textContent = "";
    copy.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalTags.textContent = "";
    project.tags.forEach((tag) => modalTags.appendChild(createTagElement(tag)));

    if (project.repo) {
      modalRepoLink.href = project.repo;
      modalRepoLink.hidden = false;
    } else {
      modalRepoLink.removeAttribute("href");
      modalRepoLink.hidden = true;
    }

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (moveFocus) {
      modalClose.focus();
    }
  }

  function closeModal() {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    activeProjectId = null;
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  }

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") {
      closeModal();
      return;
    }
    if (e.key === "Tab") {
      const focusable = modalCard.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* ---------- Navigation & Scroll ---------- */
  menuToggleBtn.addEventListener("click", () => {
    const isOpen = navLinksEl.classList.toggle("open");
    menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinksEl.classList.remove("open");
      menuToggleBtn.setAttribute("aria-expanded", "false");
    });
  });

  const sections = document.querySelectorAll("main section[id]");
  window.addEventListener("scroll", () => {
    headerEl.classList.toggle("scrolled", window.scrollY > 30);

    if (scrollProgressEl) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0;
      scrollProgressEl.style.width = `${pct}%`;
    }

    let currentSection = "home";
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 160) {
        currentSection = sec.id;
      }
    });
    navItems.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentSection}`);
    });
  }, { passive: true });

  /* ---------- Scroll Reveal ---------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  /* ---------- Copy Email ---------- */
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = (window.PORTFOLIO_CONFIG && window.PORTFOLIO_CONFIG.fallbackEmail) || "jorgetinaut@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = t("contact.copied");
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
          copyEmailBtn.textContent = t("contact.copy");
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  /* ---------- Contact Form ---------- */
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    formStatus.className = "form-status";
    formStatus.textContent = "";

    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const subject = contactForm.subject.value.trim();
    const message = contactForm.message.value.trim();
    const botcheck = contactForm.botcheck.checked;

    if (botcheck) return;
    if (!name || !email || !subject || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formStatus.classList.add("error");
      formStatus.textContent = t("form.invalid");
      return;
    }

    const cfg = window.PORTFOLIO_CONFIG || {};
    const hasWeb3Forms = cfg.provider === "web3forms" && cfg.web3formsKey;
    const hasFormspree = cfg.provider === "formspree" && cfg.formspreeEndpoint;

    if (!hasWeb3Forms && !hasFormspree) {
      formStatus.classList.add("success");
      formStatus.textContent = t("form.mailto");
      const mailtoUrl = `mailto:${cfg.fallbackEmail || "jorgetinaut@gmail.com"}?subject=${encodeURIComponent(`[Portfolio] ${subject} - ${name}`)}&body=${encodeURIComponent(`Nombre: ${name}\nEmail: ${email}\n\n${message}`)}`;
      window.location.href = mailtoUrl;
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = t("form.sending");

    try {
      let res;
      if (hasWeb3Forms) {
        res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: cfg.web3formsKey,
            botcheck: false,
            name,
            email,
            subject: `[Portfolio] ${subject}`,
            message
          })
        });
      } else {
        res = await fetch(cfg.formspreeEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, subject, message })
        });
      }

      const data = await res.json().catch(() => ({}));
      if (!res.ok || (hasWeb3Forms && !data.success)) {
        throw new Error(data.message || "Request failed");
      }

      formStatus.classList.add("success");
      formStatus.textContent = t("form.success");
      contactForm.reset();
    } catch {
      formStatus.classList.add("error");
      formStatus.textContent = t("form.error");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = t("form.submit");
    }
  });

  /* ---------- Init ---------- */
  applyLanguage(currentLang);

  /* ---------- Custom Cursor (Waxon-style) ---------- */
  const cursorInner = document.querySelector(".cursor-inner");
  const cursorOuter = document.querySelector(".cursor-outer");
  const isFinePointer = window.matchMedia("(any-hover: hover) and (any-pointer: fine)").matches;

  if (cursorInner && cursorOuter && isFinePointer) {
    document.body.classList.add("has-custom-cursor");
    let mouseX = -100;
    let mouseY = -100;
    let outerX = -100;
    let outerY = -100;
    let hasMoved = false;
    let rafId = null;

    const animateCursor = () => {
      const dx = mouseX - outerX;
      const dy = mouseY - outerY;
      outerX += dx * 0.18;
      outerY += dy * 0.18;
      cursorOuter.style.transform = `translate3d(${outerX}px, ${outerY}px, 0) translate(-50%, -50%)`;

      if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
        rafId = requestAnimationFrame(animateCursor);
      } else {
        outerX = mouseX;
        outerY = mouseY;
        cursorOuter.style.transform = `translate3d(${outerX}px, ${outerY}px, 0) translate(-50%, -50%)`;
        rafId = null;
      }
    };

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!hasMoved) {
        outerX = mouseX;
        outerY = mouseY;
        hasMoved = true;
        cursorInner.classList.add("visible");
        cursorOuter.classList.add("visible");
      }
      cursorInner.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      if (!rafId) {
        rafId = requestAnimationFrame(animateCursor);
      }
    }, { passive: true });

    document.addEventListener("mouseleave", () => {
      cursorInner.classList.remove("visible");
      cursorOuter.classList.remove("visible");
    });

    document.addEventListener("mouseenter", () => {
      if (hasMoved) {
        cursorInner.classList.add("visible");
        cursorOuter.classList.add("visible");
      }
    });

    document.addEventListener("mouseover", (e) => {
      const interactive = e.target.closest("a, button, .project-card");
      document.body.classList.toggle("cursor-hover", Boolean(interactive));
    });
  }
})();
