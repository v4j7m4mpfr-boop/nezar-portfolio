(() => {
  "use strict";
  const intro = document.querySelector("#studio-intro");
  if (document.documentElement.classList.contains("intro-pending") && intro) {
    try { sessionStorage.setItem("nezar-intro-seen", "1"); } catch (_) {}
    window.setTimeout(() => {
      intro.classList.add("is-leaving");
      window.setTimeout(() => {
        intro.remove();
        document.documentElement.classList.remove("intro-pending");
      }, 850);
    }, 2350);
  } else if (intro) {
    intro.remove();
  }
  const menu = document.querySelector("#menu-dialog");
  const menuButton = document.querySelector(".menu-button");
  const caseDialog = document.querySelector("#case-dialog");
  const caseContent = document.querySelector("#case-content");
  const projects = new Map(window.STUDIO_PROJECTS.map(project => [project.id, project]));
  let caseTrigger = null;

  document.querySelector("#year").textContent = new Date().getFullYear();


  menuButton.addEventListener("click", () => menu.showModal());
  menu.querySelector("[data-close]").addEventListener("click", () => menu.close());
  menu.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => menu.close());
  });
  menu.addEventListener("close", () => {
    if (!location.hash || location.hash === "#home") menuButton.focus({ preventScroll: true });
  });

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function openProject(id, trigger) {
    const project = projects.get(id);
    if (!project) return;
    caseTrigger = trigger;
    caseContent.replaceChildren();

    const copy = element("div", "case-copy");
    const header = element("div", "case-header");
    const heading = element("div");
    heading.append(element("p", "eyebrow muted", project.category));
    const title = element("h2", "", project.title);
    title.id = "case-title";
    heading.append(title);
    const close = element("button", "close-button", "×");
    close.type = "button";
    close.setAttribute("aria-label", "Close project details");
    close.addEventListener("click", () => caseDialog.close());
    header.append(heading, close);
    const image = element("img");
    image.src = project.image;
    image.alt = project.title + " website screenshot";
    image.width = 1346;
    image.height = 760;
    const toolbar = element("div", "case-toolbar");
    toolbar.append(header);
    caseContent.append(toolbar, image);

    copy.append(element("p", "eyebrow muted case-kicker", "PROJECT / " + project.id.toUpperCase()));
    copy.append(element("p", "case-lead", project.summary));
    const meta = element("dl", "case-meta");
    [["The brief", project.challenge], ["The direction", project.approach], ["Scope", project.deliverables], ["Status", project.status]].forEach(([label, value]) => {
      if (!value) return;
      const group = element("div");
      group.append(element("dt", "", label), element("dd", "", value));
      meta.append(group);
    });
    const tags = element("div", "case-tags");
    (project.tags || []).forEach(tag => tags.append(element("span", "", tag)));
    copy.append(meta, tags, element("p", "case-note", project.note));
    if (project.live) {
      const link = element("a", "case-link", project.live.startsWith("projects/") ? "OPEN PROJECT" : "VISIT WEBSITE");
      link.href = project.live;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      copy.append(link);
    } else {
      copy.append(element("p", "eyebrow muted", "STOREFRONT COMING SOON"));
    }
    caseContent.append(copy);
    caseDialog.showModal();
    caseDialog.scrollTop = 0;
    close.focus({ preventScroll: true });
  }

  const archive = document.querySelector("#archive-grid");
  ["velturi", "sorella", "northstar", "elsewhere", "playform"].forEach(id => {
    const project = projects.get(id);
    if (!project) return;
    const button = element("button", "archive-card");
    button.type = "button";
    button.dataset.project = id;
    const image = element("img");
    image.src = project.image;
    image.alt = "";
    image.loading = "lazy";
    image.width = 1366;
    image.height = 768;
    button.append(image, element("strong", "", project.title), element("small", "", project.category));
    archive.append(button);
  });

  document.querySelector(".work").addEventListener("click", event => {
    const trigger = event.target.closest("[data-project]");
    if (trigger) openProject(trigger.dataset.project, trigger);
  });
  caseDialog.addEventListener("close", () => {
    if (caseTrigger) caseTrigger.focus({ preventScroll: true });
    caseTrigger = null;
  });
  [menu, caseDialog].forEach(dialog => {
    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
  });

  const services = [...document.querySelectorAll(".service")];
  services.forEach(service => {
    service.addEventListener("toggle", () => {
      if (service.open) services.filter(other => other !== service).forEach(other => { other.open = false; });
    });
  });

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  if ("IntersectionObserver" in window && !reduced.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        if (entry.target.matches(".about-photo")) {
          const portrait = entry.target.querySelector("img");
          entry.target.animate(
            [
              { opacity: 0, clipPath: "inset(0 0 100% 0)", transform: "translateY(24px)" },
              { opacity: 1, clipPath: "inset(0 0 0 0)", transform: "translateY(0)" }
            ],
            { duration: 1050, easing: "cubic-bezier(.16,1,.3,1)", fill: "both" }
          );
          if (portrait) portrait.animate(
            [{ transform: "scale(1.09)" }, { transform: "scale(1)" }],
            { duration: 1450, easing: "cubic-bezier(.16,1,.3,1)", fill: "both" }
          );
        } else {
          entry.target.animate(
            [{ opacity: .65, transform: "translateY(10px)" }, { opacity: 1, transform: "translateY(0)" }],
            { duration: 420, easing: "cubic-bezier(.2,.7,.2,1)" }
          );
        }
        observer.unobserve(entry.target);
      });
    }, { threshold: .12 });
    document.querySelectorAll(".feature, .nova-feature, .about-photo, .about-copy, .service-list, .contact h2").forEach(node => observer.observe(node));
  }
})();
