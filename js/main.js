(() => {
  let currentLang = localStorage.getItem("portfolio_lang") || "es";
  let currentFilter = "all";

  const htmlEl = document.documentElement;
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
  const savedTheme = localStorage.getItem("portfolio_theme");
  const initialTheme = savedTheme || "light";
  htmlEl.setAttribute("data-theme", initialTheme);

  themeToggleBtn.addEventListener("click", () => {
    const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", next);
    localStorage.setItem("portfolio_theme", next);
  });

  /* ---------- Language (ES / EN) ---------- */
  function t(key) {
    return (window.I18N[currentLang] && window.I18N[currentLang][key]) || key;
  }

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("portfolio_lang", lang);
    htmlEl.setAttribute("lang", lang);

    langBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      const val = t(key);
      if (el.tagName === "OPTION") {
        el.textContent = val;
      } else {
        el.innerHTML = val;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder));
    });

    renderProjects();
  }

  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  /* ---------- Projects Grid & Filter ---------- */
  function renderProjects() {
    const filtered = window.PROJECTS.filter(
      (p) => currentFilter === "all" || p.category === currentFilter
    );

    projectsGrid.innerHTML = filtered
      .map((project) => {
        const copy = project[currentLang];
        const tagsHtml = project.tags
          .map((tag) => `<span class="tag">${tag}</span>`)
          .join("");
        return `
          <article class="project-card" tabindex="0" data-id="${project.id}">
            <div class="project-thumb" style="background: ${project.gradient}">
              <div class="project-thumb-badge">
                ${project.icon}
                <span class="project-thumb-label">${copy.title}</span>
              </div>
              <div class="project-thumb-overlay">${t("project.viewDetails")} →</div>
            </div>
            <div class="project-body">
              <div class="project-meta-row">
                <span class="project-cat">${copy.categoryLabel}</span>
                <span class="origin-badge">${copy.originBadge}</span>
              </div>
              <h3 class="project-title">${copy.title}</h3>
              <p class="project-desc">${copy.shortDesc}</p>
              <div class="project-tags">${tagsHtml}</div>
            </div>
          </article>
        `;
      })
      .join("");

    projectsGrid.querySelectorAll(".project-card").forEach((card) => {
      const open = () => openModal(card.dataset.id);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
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
  function openModal(id) {
    const project = window.PROJECTS.find((p) => p.id === id);
    if (!project) return;
    const copy = project[currentLang];

    modalVisual.style.background = project.gradient;
    modalVisual.innerHTML = `<div class="project-thumb-badge">${project.icon}<span class="project-thumb-label">${copy.categoryLabel}</span></div>`;
    modalCategory.textContent = `${copy.categoryLabel} · ${copy.originBadge}`;
    modalTitle.textContent = copy.title;
    modalDesc.textContent = copy.fullDesc;
    modalHighlights.innerHTML = copy.highlights.map((item) => `<li>${item}</li>`).join("");
    modalTags.innerHTML = project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("");
    modalRepoLink.href = project.repo;

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeModal() {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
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

  window.addEventListener("scroll", () => {
    headerEl.classList.toggle("scrolled", window.scrollY > 30);

    const sections = document.querySelectorAll("main section[id]");
    let currentSection = "home";
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 160) {
        currentSection = sec.id;
      }
    });
    navItems.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentSection}`);
    });
  });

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
        setTimeout(() => {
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

      if (!res.ok) throw new Error("Request failed");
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
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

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
