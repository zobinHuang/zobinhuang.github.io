// Renders content.js into the page and handles the language switch.
// English is the default; the choice is remembered, and ?lang=zh works as a link.

(function () {
  const LANGS = ["en", "zh"];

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

  function linksHTML(links, lang) {
    return (links || [])
      .map(l => `<a href="${l.href}">${t(l.label, lang)}</a>`)
      .join(" · ");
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

    document.getElementById("bio").innerHTML =
      t(SITE.bio, lang).map(p => `<p>${p}</p>`).join("");

    document.getElementById("contact").innerHTML = linksHTML(SITE.contact, lang);

    document.getElementById("projects").innerHTML = SITE.projects.map(p => `
      <article class="project">
        <h3>${t(p.title, lang)}</h3>
        ${p.images && p.images.length ? `<div class="gallery">${
          p.images.map(src => `<img src="${src}" alt="${t(p.title, lang)}" loading="lazy">`).join("")
        }</div>` : ""}
        <p>${t(p.text, lang)}</p>
        ${p.links && p.links.length ? `<p>${linksHTML(p.links, lang)}</p>` : ""}
      </article>`).join("");

    document.getElementById("papers").innerHTML = SITE.papers.map(p => `
      <li>
        ${[p.title, p.authors, p.venue].map(endWithPeriod).join(" ")}
        ${p.links && p.links.length ? linksHTML(p.links, lang) : ""}
      </li>`).join("");

    document.querySelectorAll("[data-lang]").forEach(a => {
      a.classList.toggle("current", a.dataset.lang === lang);
    });
  }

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
