// Renders content.js into the page and handles the language switch.
// English is the default; the choice is remembered, and ?lang=zh works as a link.

(function () {
  const LANGS = ["en", "zh"];

  // Logos are drawn inline from here, so the page loads nothing from other sites.
  const ICONS = {
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="1"/><path d="M2 5l10 8 10-8"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>'
  };

  function pickLang() {
    const q = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(q)) return q;
    const saved = localStorage.getItem("lang");
    if (LANGS.includes(saved)) return saved;
    return "en";
  }

  function t(v, lang) {
    if (v == null) return "";
    return typeof v === "string" ? v : (v[lang] ?? v.en ?? "");
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  // Only https links and links inside this site are allowed; anything else
  // (javascript:, data:, plain http) is dropped.
  function safeHref(href) {
    if (!href) return null;
    try {
      const u = new URL(href, location.href);
      if (u.protocol === "https:") return u.href;
      if (u.origin === location.origin) return u.href;
    } catch (e) { /* not a URL */ }
    return null;
  }

  // An outside link opens in a new tab with no access back to this page and no referrer.
  function linkHTML(href, inner) {
    const safe = safeHref(href);
    if (!safe) return inner;
    const outside = new URL(safe).origin !== location.origin;
    const extra = outside ? ' target="_blank" rel="noopener noreferrer nofollow"' : "";
    return `<a href="${esc(safe)}"${extra}>${inner}</a>`;
  }

  function linksHTML(links, lang) {
    return (links || [])
      .map(l => linkHTML(l.href, esc(t(l.label, lang))))
      .join("");
  }

  function contactHTML(lang) {
    return SITE.contact.map((c, i) => {
      const inner = `<span class="icon">${ICONS[c.icon] || ""}</span>${esc(t(c.label, lang))}`;
      if (c.email) return `<a href="#" class="contact" data-mail="${i}">${inner}</a>`;
      return linkHTML(c.href, inner).replace("<a ", '<a class="contact" ');
    }).join("");
  }

  // Turns [[name]] into that place's logo.
  function withLogos(html) {
    const img = k => SITE.logos && SITE.logos[k]
      ? `<img class="logo" src="${esc(SITE.logos[k])}" alt="">` : "";
    // Keep each logo on the same line as the word or link after it.
    return html.replace(/\[\[(\w+)\]\]\s*(<a\b[^>]*>.*?<\/a>|[^\s<]+)?/g, (m, k, next) =>
      next ? `<span class="nowrap">${img(k)} ${next}</span>` : img(k));
  }

  // Links written by hand in the content get the same rules as the rest.
  function hardenLinks(root) {
    root.querySelectorAll("a[href]").forEach(a => {
      const safe = safeHref(a.getAttribute("href"));
      if (!safe) { a.replaceWith(...a.childNodes); return; }
      a.setAttribute("href", safe);
      if (new URL(safe).origin !== location.origin) {
        a.target = "_blank";
        a.rel = "noopener noreferrer nofollow";
      }
    });
  }

  // A picture path, or { video, poster } for a silent looping animation.
  function mediaHTML(m, alt) {
    if (typeof m === "string") return `<img src="${esc(m)}" alt="${esc(alt)}" loading="lazy">`;
    return `<video src="${esc(m.video)}"${m.poster ? ` poster="${esc(m.poster)}"` : ""} autoplay muted loop playsinline preload="metadata" aria-label="${esc(alt)}"></video>`;
  }

  function endWithPeriod(s) {
    return /[.?!]$/.test(s) ? s : s + ".";
  }

  function render(lang) {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = t(SITE.name, lang);

    document.querySelectorAll("[data-text]").forEach(el => {
      el.innerHTML = t(SITE[el.dataset.text], lang);
    });

    const bio = document.getElementById("bio");
    bio.innerHTML = t(SITE.bio, lang).map(p => `<p>${withLogos(p)}</p>`).join("");
    hardenLinks(bio);

    document.getElementById("contact").innerHTML = contactHTML(lang);

    document.getElementById("projects").innerHTML = SITE.projects.map(p => `
      <article class="project">
        <div class="project-text">
          <h3>${t(p.title, lang)}</h3>
          <p>${t(p.text, lang)}</p>
          ${p.links && p.links.length ? `<p class="links">${linksHTML(p.links, lang)}</p>` : ""}
        </div>
        ${p.media && p.media.length ? `<div class="project-images">${
          p.media.map(m => mediaHTML(m, t(p.title, lang))).join("")
        }</div>` : ""}
      </article>`).join("");

    const news = document.getElementById("news");
    news.innerHTML = SITE.news.map(n => {
      const date = t(n.date, lang);
      return `
      <li>
        <p>${date ? `<b>${esc(date)}</b> ` : ""}${t(n.text, lang)}</p>
        ${n.links && n.links.length ? `<p class="links">${linksHTML(n.links, lang)}</p>` : ""}
        ${n.images && n.images.length ? `<div class="news-images">${
          n.images.map(src => mediaHTML(src, "")).join("")
        }</div>` : ""}
      </li>`;
    }).join("");
    hardenLinks(news);

    document.getElementById("papers").innerHTML = SITE.papers.map(p => `
      <li>
        ${[p.title, p.authors, p.venue].map(endWithPeriod).join(" ")}
        ${p.links && p.links.length ? `<span class="links">${linksHTML(p.links, lang)}</span>` : ""}
      </li>`).join("");

    document.querySelectorAll("[data-lang]").forEach(a => {
      a.classList.toggle("current", a.dataset.lang === lang);
    });
  }

  // The email address is joined only when someone clicks it.
  document.getElementById("contact").addEventListener("click", e => {
    const a = e.target.closest("[data-mail]");
    if (!a) return;
    e.preventDefault();
    const m = SITE.contact[Number(a.dataset.mail)].email;
    location.href = "mailto:" + m.user + "@" + m.domain;
  });

  document.querySelectorAll("[data-lang]").forEach(a => {
    a.addEventListener("click", e => {
      e.preventDefault();
      const lang = a.dataset.lang;
      localStorage.setItem("lang", lang);
      const url = new URL(location.href);
      if (lang === "en") url.searchParams.delete("lang"); else url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
      render(lang);
    });
  });

  render(pickLang());
})();
